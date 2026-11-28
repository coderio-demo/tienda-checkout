import { useCart } from '../cart/cartContext';
import { selectLines, selectTotals } from '../cart/selectors';
import { es } from '../i18n/es';
import { CartLine } from './CartLine';
import { CouponForm } from './CouponForm';
import { OrderSummary } from './OrderSummary';

interface CartViewProps {
  onCheckout: () => void;
  onContinue: () => void;
}

export function CartView({ onCheckout, onContinue }: CartViewProps) {
  const { state, dispatch } = useCart();
  const lines = selectLines(state);
  const totals = selectTotals(state);

  if (lines.length === 0) {
    return (
      <section>
        <h2>{es.cart.title}</h2>
        <p>{es.cart.empty}</p>
        <button type="button" onClick={onContinue}>
          {es.cart.continueShopping}
        </button>
      </section>
    );
  }

  return (
    <section>
      <h2>{es.cart.title}</h2>
      <ul className="cart-lines">
        {lines.map((line) => (
          <CartLine
            key={line.productId}
            line={line}
            onQuantity={(productId, quantity) => dispatch({ type: 'setQuantity', productId, quantity })}
            onRemove={(productId) => dispatch({ type: 'remove', productId })}
          />
        ))}
      </ul>
      <CouponForm
        appliedCode={state.couponCode}
        subtotal={totals.subtotal}
        onApply={(code) => dispatch({ type: 'applyCoupon', code })}
        onClear={() => dispatch({ type: 'clearCoupon' })}
      />
      <OrderSummary totals={totals} />
      <button type="button" className="primary" onClick={onCheckout}>
        {es.cart.checkout}
      </button>
    </section>
  );
}
