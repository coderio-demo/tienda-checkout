import { formatMoney } from '../format/currency';
import { es } from '../i18n/es';
import type { Order } from '../types';

interface ConfirmationProps {
  order: Order;
  onBack: () => void;
}

export function Confirmation({ order, onBack }: ConfirmationProps) {
  return (
    <section>
      <h2>{es.confirmation.title}</h2>
      <p>
        {es.confirmation.order}: <strong>{order.id}</strong>
      </p>
      <table>
        <thead>
          <tr>
            <th>{es.confirmation.product}</th>
            <th>{es.confirmation.qty}</th>
            <th>{es.confirmation.gross}</th>
            <th>{es.confirmation.discount}</th>
            <th>{es.confirmation.tax}</th>
            <th>{es.confirmation.lineTotal}</th>
          </tr>
        </thead>
        <tbody>
          {order.lines.map((line) => (
            <tr key={line.productId}>
              <td>{line.name}</td>
              <td>{line.quantity}</td>
              <td>{formatMoney(line.gross)}</td>
              <td>{line.discount > 0 ? `-${formatMoney(line.discount)}` : '-'}</td>
              <td>{formatMoney(line.tax)}</td>
              <td>{formatMoney(line.total)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan={5}>{es.confirmation.shipping}</td>
            <td>{order.shipping === 0 ? es.summary.free : formatMoney(order.shipping)}</td>
          </tr>
          <tr>
            <td colSpan={5}>{es.confirmation.charged}</td>
            <td>
              <strong>{formatMoney(order.chargedTotal)}</strong>
            </td>
          </tr>
        </tfoot>
      </table>
      <button type="button" onClick={onBack}>
        {es.confirmation.back}
      </button>
    </section>
  );
}
