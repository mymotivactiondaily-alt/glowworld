import { useState, useEffect, useRef } from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db, ensureSignedIn, whenAuthSettled } from '../lib/firebase';
import { useAuth } from '../contexts/AuthContext';
import { isPurchasable, PRODUCTS } from '../constants';
import { trackEvent } from '../lib/analytics';
import type { Product, CartItem, Translation } from '../types';

/**
 * Réunit le panier enregistré et le panier à l'écran.
 * `sameShopper` : les deux peuvent contenir les mêmes articles (on garde la plus grande quantité) ;
 * sinon les articles à l'écran sont de nouveaux ajouts (on additionne).
 */
const mergeCarts = (remote: CartItem[], local: CartItem[], sameShopper: boolean): CartItem[] => {
  const merged = [...remote];
  for (const item of local) {
    const i = merged.findIndex((m) => m.id === item.id);
    if (i < 0) merged.push(item);
    else {
      const quantity = sameShopper ? Math.max(merged[i].quantity, item.quantity) : merged[i].quantity + item.quantity;
      merged[i] = { ...merged[i], quantity };
    }
  }
  return merged;
};

/** Refuse les produits inconnus ou pas encore en vente (d'après le catalogue, pas l'objet reçu). */
const canBuy = (id: string) => PRODUCTS.some((p) => p.id === id && isPurchasable(p));

export const useCart = () => {
  const { user } = useAuth();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const uid = user?.uid;
  // Compte dont le panier enregistré a été lu : on n'écrit jamais avant cette lecture.
  const [syncedUid, setSyncedUid] = useState<string | null>(null);
  const [loadAttempt, setLoadAttempt] = useState(0);
  const loadFailed = useRef(false);
  const lastSynced = useRef<{ uid: string; anonymous: boolean } | null>(null);
  const hasChanges = useRef(false); // rien n'est écrit tant que le client n'a rien changé
  const paidOnArrival = useRef(false);
  const paidUid = useRef<string | null>(null);

  const markChanged = () => {
    hasChanges.current = true;
    if (loadFailed.current) {
      loadFailed.current = false;
      setLoadAttempt((n) => n + 1);
    }
  };

  // Lecture du panier enregistré quand le compte change
  useEffect(() => {
    if (!user) {
      setSyncedUid(null);
      return;
    }
    let cancelled = false;
    const loadCart = async () => {
      try {
        if (paidOnArrival.current) await auth.authStateReady();
        const cartSnap = await getDoc(doc(db, 'carts', user.uid));
        if (cancelled) return;
        // Juste après un paiement, l'ancien panier n'est pas repris (le serveur le vide).
        const stored = paidUid.current === user.uid ? [] : ((cartSnap.data()?.items || []) as CartItem[]);
        // Un panier enregistré avant peut contenir des produits qui ne sont plus en vente.
        const remoteCart = stored.filter((item) => canBuy(item.id));
        const previous = lastSynced.current;
        setCart((local) => {
          if (remoteCart.length === 0) return local;
          // Passage d'un vrai compte à un autre : on ne mélange pas leurs paniers.
          if (previous && !previous.anonymous && previous.uid !== user.uid) return remoteCart;
          return mergeCarts(remoteCart, local, previous !== null);
        });
        lastSynced.current = { uid: user.uid, anonymous: user.isAnonymous };
        setSyncedUid(user.uid);
      } catch (error) {
        loadFailed.current = true;
        console.error('Error loading cart:', error);
      }
    };
    loadCart();
    return () => {
      cancelled = true;
    };
  }, [uid, loadAttempt]);

  // Un panier qui suit le client vers un autre compte (anonyme -> Google) doit y être enregistré.
  const cartRef = useRef(cart);
  cartRef.current = cart;
  useEffect(() => {
    if (lastSynced.current && lastSynced.current.uid !== uid && cartRef.current.length > 0) {
      hasChanges.current = true;
    }
  }, [uid]);

  // Enregistre les changements faits par le client (y compris un panier qu'il vide)
  useEffect(() => {
    if (!uid || syncedUid !== uid || !hasChanges.current) return;

    const saveCart = async () => {
      try {
        await setDoc(doc(db, 'carts', uid), {
          items: cart,
          updatedAt: new Date().toISOString(),
        });
      } catch (error) {
        console.error('Error saving cart:', error);
      }
    };

    const timeoutId = setTimeout(saveCart, 1000); // Debounce saves
    return () => clearTimeout(timeoutId);
  }, [cart, uid, syncedUid]);

  const addToCart = (product: Product) => {
    if (!canBuy(product.id)) return;
    markChanged();
    // L'article s'affiche tout de suite ; il sera enregistré dès que le compte existe.
    ensureSignedIn().catch((error) => console.error('Anonymous sign-in failed:', error));
    trackEvent('add_to_cart', {
      item_id: product.id,
      item_name: product.name.fr,
      price: product.price ?? 0,
      currency: 'EUR',
    });
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQty = (id: string, delta: number) => {
    markChanged();
    setCart((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const newQty = Math.max(1, item.quantity + delta);
          return { ...item, quantity: newQty };
        }
        return item;
      }),
    );
  };

  const removeFromCart = (id: string) => {
    markChanged();
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  /** Après paiement (/success) : vide l'écran sans rien écrire, le serveur vide le panier enregistré. */
  const clearCart = () => {
    hasChanges.current = false;
    paidOnArrival.current = true;
    auth.authStateReady().then(() => {
      paidUid.current = auth.currentUser?.uid ?? null;
    });
    setCart([]);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = async (t: Translation) => {
    if (cart.length === 0) return;
    setIsCheckingOut(true);

    trackEvent('begin_checkout', {
      value: cart.reduce((sum, item) => sum + (item.price ?? 0) * item.quantity, 0),
      currency: 'EUR',
      items: cart.map((item) => ({
        item_id: item.id,
        item_name: item.name.fr,
        price: item.price ?? 0,
        quantity: item.quantity,
      })),
    });

    try {
      await whenAuthSettled().catch(() => {});
      const response = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          items: cart, 
          lang: t._lang,
          userId: auth.currentUser?.uid,
          userEmail: auth.currentUser?.email 
        }),
      });

      const data = await response.json();

      if (data.url) {
        window.location.href = data.url;
      } else {
        throw new Error(data.error || 'Failed to create checkout session');
      }
    } catch (error) {
      console.error('Checkout error:', error);
      alert(t._lang === 'fr' 
        ? `Erreur lors du paiement : ${error instanceof Error ? error.message : 'Détail inconnu'}` 
        : `Payment error: ${error instanceof Error ? error.message : 'Unknown detail'}`);
    } finally {
      setIsCheckingOut(false);
    }
  };

  return {
    cart,
    isCartOpen,
    setIsCartOpen,
    isCheckingOut,
    addToCart,
    updateQty,
    removeFromCart,
    clearCart,
    cartCount,
    handleCheckout,
  };
};
