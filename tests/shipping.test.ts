import { describe, expect, it } from 'vitest';
import { shippingFor } from '../src/pricing/shipping';

describe('shipping', () => {
  it('is free for an empty cart', () => {
    expect(shippingFor(0)).toBe(0);
  });

  it('charges the flat rate below the threshold', () => {
    expect(shippingFor(249.99)).toBe(12.5);
  });

  it('is free at or above the threshold', () => {
    expect(shippingFor(250)).toBe(0);
    expect(shippingFor(400)).toBe(0);
  });
});
