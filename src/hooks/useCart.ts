import { useState, useEffect, useRef } from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db, ensureSignedIn, whenAuthSettled } from '../lib/firebase';
import { useAuth } from '../contexts/AuthContext';
import { isPurchasable, PRODUCTS } from '../constants';
import { trackEvent } from '../lib/analytics';
import { clampQuantity, mergeCarts } from '../lib/cart';
import type { Product, CartItem, Translation } from '../types';

/** Refuse les produits inconnus ou pas encore en vente (d'après le catalogue, pas l'objet reçu). */
const canBuy = (id: string) => PRODUCTS.some((p) => p.id === id && isPurchasable(p));

export const useCart = () => {
  const { user } = useAuth();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutError, setCheckoutError] = useState(false);
  const checkingOut = useRef(false); // bloque le double clic avant même le nouveau rendu
  const checkoutAttempt = useRef(0); // change quand l'essai en cours est annulé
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
        const remoteCart = stored
          .filter((item) => canBuy(item.id))
          .map((item) => ({ ...item, quantity: clampQuantity(item.quantity) }));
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

  // L'erreur de paiement ne concerne plus un panier modifié ou un tiroir refermé.
  useEffect(() => {
    setCheckoutError(false);
  }, [cart, isCartOpen]);

  // Tiroir refermé pendant le chargement : le paiement demandé est abandonné, sans redirection.
  useEffect(() => {
    if (isCartOpen || !checkingOut.current) return;
    checkoutAttempt.current += 1;
    checkingOut.current = false;
    setIsCheckingOut(false);
  }, [isCartOpen]);

  // Retour depuis la page de paiement (page restaurée par le navigateur) : bouton à nouveau actif.
  useEffect(() => {
    const reset = () => {
      checkingOut.current = false;
      setIsCheckingOut(false);
    };
    window.addEventListener('pageshow', reset);
    return () => window.removeEventListener('pageshow', reset);
  }, []);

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
        return prev.map((item) => (item.id === product.id ? { ...item, quantity: clampQuantity(item.quantity + 1) } : item));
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
          return { ...item, quantity: clampQuantity(item.quantity + delta) };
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
    if (cart.length === 0 || checkingOut.current) return;
    checkingOut.current = true;
    const attempt = ++checkoutAttempt.current;
    setIsCheckingOut(true);
    setCheckoutError(false);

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
      if (attempt !== checkoutAttempt.current) return;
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
      if (attempt !== checkoutAttempt.current) return;

      if (!data.url) throw new Error(data.error || 'Failed to create checkout session');
      // Le bouton reste en chargement pendant la redirection (voir pageshow).
      window.location.href = data.url;
    } catch (error) {
      console.error('Checkout error:', error);
      if (attempt !== checkoutAttempt.current) return;
      checkingOut.current = false;
      setIsCheckingOut(false);
      setCheckoutError(true);
    }
  };

  return {
    cart,
    isCartOpen,
    setIsCartOpen,
    isCheckingOut,
    checkoutError,
    addToCart,
    updateQty,
    removeFromCart,
    clearCart,
    cartCount,
    handleCheckout,
  };
};
