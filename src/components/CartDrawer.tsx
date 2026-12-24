import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useIsPresent, useReducedMotion } from 'motion/react';
import { MaterialBadge } from './MaterialBadge';
import { fillOffer, OFFER } from '../config/offers';
import { cartLines, formatEuro, freeShipping, shippingCents, subtotalCents, type CartLine } from '../lib/cart';
import { MAX_QUANTITY } from '../server/checkout';
import type { CartItem, Lang, Translation } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  t: Translation;
  onCheckout: () => void;
  isCheckingOut: boolean;
  checkoutError: boolean;
}

export const CartDrawer = ({ isOpen, onClose, ...props }: CartDrawerProps) => {
  const { pathname } = useLocation();
  const previousPath = useRef(pathname);

  // Le tiroir se ferme quand on change de page.
  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    onClose();
  }, [pathname, onClose]);

  return createPortal(
    <AnimatePresence>{isOpen && <Panel key="cart" onClose={onClose} {...props} />}</AnimatePresence>,
    document.body,
  );
};

const Panel = ({
  onClose,
  cart,
  onUpdateQty,
  onRemove,
  t,
  onCheckout,
  isCheckingOut,
  checkoutError,
}: Omit<CartDrawerProps, 'isOpen'> & { key?: string }) => {
  const lang = t._lang as Lang;
  const isPresent = useIsPresent(); // false pendant l'animation de fermeture
  const reducedMotion = useReducedMotion();
  const transition = { duration: reducedMotion ? 0 : 0.2 };

  const panelRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const closeAction = useRef(onClose);
  closeAction.current = onClose;
  // Après un retrait : id de la ligne dont le bouton « Retirer » reçoit le focus ('' : le titre).
  const focusAfterRemove = useRef<string | null>(null);

  // Comportement de fenêtre modale : focus, Échap, piège à focus, fond inactif, défilement bloqué.
  useEffect(() => {
    if (!isPresent) return;
    const trigger = document.activeElement as HTMLElement | null;
    const page = document.getElementById('root');
    const previousOverflow = document.body.style.overflow;
    page?.setAttribute('inert', '');
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') return closeAction.current();
      if (e.key !== 'Tab' || !panelRef.current) return;
      const items = panelRef.current.querySelectorAll<HTMLElement>('a[href], button');
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      const outside = !panelRef.current.contains(active);
      if (e.shiftKey && (outside || active === first || active === titleRef.current)) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && (outside || active === last)) {
        e.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      page?.removeAttribute('inert');
      document.body.style.overflow = previousOverflow;
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
    };
  }, [isPresent]);

  useEffect(() => {
    const id = focusAfterRemove.current;
    if (id === null) return;
    focusAfterRemove.current = null;
    const next = id && panelRef.current?.querySelector<HTMLElement>(`[data-remove="${CSS.escape(id)}"]`);
    (next || titleRef.current)?.focus();
  }, [cart]);

  const lines = cartLines(cart);
  const subtotal = subtotalCents(lines);
  const shipping = freeShipping(subtotal);
  const fee = shippingCents(subtotal);
  const blocked = lines.some((line) => !line.available);

  const remove = (index: number) => {
    focusAfterRemove.current = lines[index + 1]?.id ?? '';
    onRemove(lines[index].id);
  };

  const pay = () => {
    if (!isCheckingOut && !blocked) onCheckout();
  };

  const [emptyStart, emptyAccent = ''] = t.cart_empty.split('*');
  const errorCut = t.cart_checkout_error.indexOf('. ') + 1;

  return (
    <>
      <motion.div
        className="cart-veil"
        aria-hidden="true"
        onClick={onClose}
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={transition}
      />
      <motion.div
        ref={panelRef}
        className="cart-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        initial={reducedMotion ? false : { x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: reducedMotion ? 0 : '100%' }}
        transition={transition}
      >
        <div className="cart-header">
          <h2 id="cart-title" ref={titleRef} tabIndex={-1}>
            {t.cart_title}
          </h2>
          <button ref={closeRef} type="button" className="cart-close" aria-label={t.cart_close_aria} onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="cart-empty">
            <p className="cart-empty-title">
              {emptyStart}
              <em>{emptyAccent}</em>
            </p>
            <p className="cart-empty-desc">{t.cart_empty_desc}</p>
            <Link to="/catalog" className="cart-empty-catalog" onClick={onClose}>
              {t.cart_empty_catalog} <span aria-hidden="true">&rarr;</span>
            </Link>
            <Link to="/quiz" className="cart-link" onClick={onClose}>
              {t.home_quiz_cta}
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-ship">
              <p id="cart-ship-text" aria-live="polite">
                {shipping.reached ? (
                  <>
                    <span aria-hidden="true">✓ </span>
                    {t.cart_ship_free}
                  </>
                ) : (
                  fillOffer(t.cart_ship_remaining, lang, { amount: formatEuro(shipping.remainingCents, lang) })
                )}
              </p>
              <div
                className="cart-bar"
                role="progressbar"
                aria-labelledby="cart-ship-text"
                aria-valuemin={0}
                aria-valuemax={OFFER.freeShippingFrom}
                aria-valuenow={Math.min(OFFER.freeShippingFrom, subtotal / 100)}
                aria-valuetext={`${formatEuro(subtotal, lang)} / ${formatEuro(OFFER.freeShippingFrom * 100, lang)}`}
              >
                <div style={{ width: `${shipping.percent}%` }} />
              </div>
            </div>

            <ul className="cart-lines">
              {lines.map((line, index) => (
                <Line key={line.id} line={line} t={t} onUpdateQty={onUpdateQty} onRemove={() => remove(index)} />
              ))}
            </ul>

            <div className="cart-footer">
              <dl className="cart-summary">
                <div>
                  <dt>{t.cart_subtotal}</dt>
                  <dd>{formatEuro(subtotal, lang)}</dd>
                </div>
                <div>
                  <dt>{t.cart_shipping}</dt>
                  <dd>{shipping.reached ? t.cart_shipping_free : formatEuro(fee, lang)}</dd>
                </div>
                <div className="cart-grand-total">
                  <dt>{t.cart_total}</dt>
                  <dd>{formatEuro(subtotal + fee, lang)}</dd>
                </div>
              </dl>
              <p className="cart-discount-note">{t.cart_discount_note}</p>
              {checkoutError && (
                <div className="cart-error" role="alert">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7.5V13M12 16.5v.1" />
                  </svg>
                  <span>
                    <strong>{t.cart_checkout_error.slice(0, errorCut)}</strong>
                    {t.cart_checkout_error.slice(errorCut)}
                  </span>
                </div>
              )}
              <button type="button" className="cart-pay" aria-disabled={isCheckingOut || blocked} onClick={pay}>
                {isCheckingOut && (
                  <svg className="cart-spinner" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                    <path d="M12 3a9 9 0 1 1-9 9" />
                  </svg>
                )}
                {isCheckingOut ? t.cart_checkout_loading : checkoutError ? t.cart_checkout_retry : t.cart_checkout}
              </button>
              <p className="cart-hint">{fillOffer(t.cart_promo_hint, lang)}</p>
              <div className="cart-continue">
                <button type="button" className="cart-link" onClick={onClose}>
                  {t.cart_continue}
                </button>
              </div>
            </div>
          </>
        )}
      </motion.div>
    </>
  );
};

interface LineProps {
  key?: string;
  line: CartLine;
  t: Translation;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: () => void;
}

const Line = ({ line, t, onUpdateQty, onRemove }: LineProps) => {
  const lang = t._lang as Lang;
  const { id, quantity, product, available } = line;
  const name = product ? product.name[lang] : '';
  const atMin = quantity <= 1;
  const atMax = quantity >= MAX_QUANTITY;

  return (
    <li className="cart-line">
      <div>
        <div className="cart-photo">
          {product?.image ? <img src={product.image} alt="" /> : <span>{t.cart_photo_soon}</span>}
        </div>
        {product?.image && <p className="cart-ai-note">{t.photo_ai_note}</p>}
      </div>
      <div className="cart-info">
        {product && <h3>{name}</h3>}
        {product && (
          <div className="cart-meta">
            <MaterialBadge material={product.material} t={t} />
            {available && <span>{formatEuro(line.unitCents, lang)}</span>}
          </div>
        )}
        {available ? (
          <div className="cart-row">
            <div className="cart-qty">
              <button
                type="button"
                aria-label={fillOffer(t.cart_qty_decrease_aria, lang, { name })}
                aria-disabled={atMin}
                onClick={() => !atMin && onUpdateQty(id, -1)}
              >
                &minus;
              </button>
              <span aria-live="polite">{quantity}</span>
              <button
                type="button"
                aria-label={fillOffer(t.cart_qty_increase_aria, lang, { name })}
                aria-disabled={atMax}
                onClick={() => !atMax && onUpdateQty(id, 1)}
              >
                +
              </button>
            </div>
            <span className="cart-total">{formatEuro(line.totalCents, lang)}</span>
          </div>
        ) : (
          <p className="cart-unavailable">{t.cart_item_unavailable}</p>
        )}
        <div className="cart-remove-row">
          <button
            type="button"
            className="cart-link"
            data-remove={id}
            aria-label={name ? fillOffer(t.cart_remove_aria, lang, { name }) : undefined}
            onClick={onRemove}
          >
            {t.cart_remove}
          </button>
          {available && atMax && <span>{t.cart_qty_max}</span>}
        </div>
      </div>
    </li>
  );
};
