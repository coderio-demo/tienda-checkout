import { formatMoney } from '../format/currency';
import { es } from '../i18n/es';
import type { CartTotals } from '../types';

export function OrderSummary({ totals }: { totals: CartTotals }) {
  return (
    <section className="summary" aria-label={es.summary.title}>
      <h3>{es.summary.title}</h3>
      <dl>
        <dt>{es.summary.subtotal}</dt>
        <dd>{formatMoney(totals.subtotal)}</dd>
        {totals.discount > 0 && (
          <>
            <dt>{es.summary.discount}</dt>
            <dd>-{formatMoney(totals.discount)}</dd>
          </>
        )}
        <dt>{es.summary.tax}</dt>
        <dd>{formatMoney(totals.tax)}</dd>
        <dt>{es.summary.shipping}</dt>
        <dd>{totals.shipping === 0 ? es.summary.free : formatMoney(totals.shipping)}</dd>
        <dt>{es.summary.total}</dt>
        <dd>
          <strong>{formatMoney(totals.total)}</strong>
        </dd>
      </dl>
    </section>
  );
}
