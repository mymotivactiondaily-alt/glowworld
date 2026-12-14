import { Link } from 'react-router-dom';
import type { CartItem, Translation } from '../types';
import { PRODUCTS } from '../constants';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  t: Translation;
  onCheckout: () => void;
  isCheckingOut: boolean;
  onAddToCart: (product: any) => void;
}

export const CartDrawer = ({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemove,
  t,
  onCheckout,
  isCheckingOut,
  onAddToCart,
}: CartDrawerProps) => {
  const lang = t._lang as 'fr' | 'en' | 'es';
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Upsell: show if cart has exactly 1 set product and no second set
  const setInCart = cart.filter((item) => item.id.startsWith('clip-set'));
  const upsellProduct = PRODUCTS.find((p) => p.id === 'clip-set-5');
  const showUpsell = setInCart.length === 1 && upsellProduct && !cart.find((i) => i.id === upsellProduct.id);

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40"
          style={{ backgroundColor: 'rgba(0,0,0,0.4)' }}
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        className="fixed top-0 right-0 h-full w-full max-w-sm z-50 flex flex-col transition-transform duration-300"
        style={{
          backgroundColor: '#FFFFFF',
          transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
          boxShadow: '-4px 0 20px rgba(0,0,0,0.1)',
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-5 py-4 border-b"
          style={{ borderColor: '#E8E0D8' }}
        >
          <h2 className="font-semibold text-base" style={{ color: '#1A1A1A' }}>
            {t.cart_title}
          </h2>
          <button
            onClick={onClose}
            className="p-1 rounded hover:bg-black/5 transition-colors"
            aria-label="Fermer le panier"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="#1A1A1A" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <p className="text-sm" style={{ color: '#6B5B4E' }}>
                {t.cart_empty}
              </p>
              <Link
                to="/catalog"
                onClick={onClose}
                className="px-5 py-2 rounded-lg text-white text-sm font-medium"
                style={{ backgroundColor: '#C8785A' }}
              >
                {t.cart_continue}
              </Link>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-3 items-start">
                  {/* Placeholder */}
                  <div
                    className="w-14 h-14 rounded-lg flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg, #D4A574, #C8785A)' }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate" style={{ color: '#1A1A1A' }}>
                      {item.name[lang] ?? item.name.fr}
                    </p>
                    <p className="text-sm" style={{ color: '#C8785A' }}>
                      {item.price.toFixed(2)} €
                    </p>
                    {/* Quantity controls */}
                    <div className="flex items-center gap-2 mt-1">
                      <button
                        onClick={() => onUpdateQty(item.id, -1)}
                        className="w-6 h-6 rounded border flex items-center justify-center text-sm font-medium"
                        style={{ borderColor: '#E8E0D8', color: '#1A1A1A' }}
                      >
                        −
                      </button>
                      <span className="text-sm w-4 text-center" style={{ color: '#1A1A1A' }}>
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQty(item.id, 1)}
                        className="w-6 h-6 rounded border flex items-center justify-center text-sm font-medium"
                        style={{ borderColor: '#E8E0D8', color: '#1A1A1A' }}
                      >
                        +
                      </button>
                      <button
                        onClick={() => onRemove(item.id)}
                        className="ml-auto text-xs hover:underline"
                        style={{ color: '#6B5B4E' }}
                      >
                        Supprimer
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Upsell */}
              {showUpsell && upsellProduct && (
                <div
                  className="p-3 rounded-xl border mt-2"
                  style={{ backgroundColor: '#FDF5EE', borderColor: '#D4A574' }}
                >
                  <p className="text-xs font-semibold mb-1" style={{ color: '#C8785A' }}>
                    {t.cart_upsell_title}
                  </p>
                  <p className="text-xs mb-2" style={{ color: '#6B5B4E' }}>
                    {t.cart_upsell_desc}
                  </p>
                  <button
                    onClick={() => onAddToCart(upsellProduct)}
                    className="text-xs font-medium underline"
                    style={{ color: '#C8785A' }}
                  >
                    {t.cart_upsell_cta}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="px-5 py-4 border-t" style={{ borderColor: '#E8E0D8' }}>
            <div className="flex justify-between mb-4 text-sm font-semibold" style={{ color: '#1A1A1A' }}>
              <span>{t.cart_total}</span>
              <span>{subtotal.toFixed(2)} €</span>
            </div>
            <button
              onClick={onCheckout}
              disabled={isCheckingOut}
              className="w-full py-3 rounded-xl text-white font-semibold text-sm transition-opacity hover:opacity-90 disabled:opacity-60"
              style={{ backgroundColor: '#C8785A' }}
            >
              {isCheckingOut ? '...' : t.cart_checkout}
            </button>
          </div>
        )}
      </div>
    </>
  );
};
