import { formatMoney } from '../format/currency';
import { es } from '../i18n/es';
import type { PricedLine } from '../types';

interface CartLineProps {
  line: PricedLine;
  onQuantity: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
}

export function CartLine({ line, onQuantity, onRemove }: CartLineProps) {
  return (
    <li className="cart-line">
      <span className="grow">{line.name}</span>
      <label>
        {es.cart.quantity}
        <input
          type="number"
          min={1}
          max={99}
          value={line.quantity}
          onChange={(event) => onQuantity(line.productId, Number(event.target.value))}
        />
      </label>
      <span>{formatMoney(line.unitPrice)}</span>
      <strong>{formatMoney(line.gross)}</strong>
      <button type="button" onClick={() => onRemove(line.productId)}>
        {es.cart.remove}
      </button>
    </li>
  );
}
