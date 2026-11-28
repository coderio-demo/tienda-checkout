import { useState } from 'react';
import type { FormEvent } from 'react';
import { findCoupon } from '../data/coupons';
import { formatMoney } from '../format/currency';
import { es } from '../i18n/es';
import { isCouponEligible } from '../pricing';

interface CouponFormProps {
  appliedCode: string | null;
  subtotal: number;
  onApply: (code: string) => void;
  onClear: () => void;
}

export function CouponForm({ appliedCode, subtotal, onApply, onClear }: CouponFormProps) {
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const coupon = findCoupon(code);
    if (!coupon) {
      setError(es.coupon.invalid);
      return;
    }
    if (!isCouponEligible(coupon, subtotal)) {
      setError(`${es.coupon.minimum} ${formatMoney(coupon.minSubtotal)}`);
      return;
    }
    setError(null);
    onApply(coupon.code);
    setCode('');
  }

  if (appliedCode) {
    return (
      <p>
        {es.coupon.applied}: <strong>{appliedCode}</strong>{' '}
        <button type="button" onClick={onClear}>
          {es.coupon.remove}
        </button>
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="coupon">
      <label>
        {es.coupon.label}
        <input value={code} onChange={(event) => setCode(event.target.value)} />
      </label>
      <button type="submit">{es.coupon.apply}</button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}
