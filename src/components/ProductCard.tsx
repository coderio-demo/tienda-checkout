import { formatMoney } from '../format/currency';
import { es } from '../i18n/es';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAdd: (productId: string) => void;
}

export function ProductCard({ product, onAdd }: ProductCardProps) {
  return (
    <article className="card">
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <p className="muted">
        {es.catalog.stock}: {product.stock}
      </p>
      <p className="price">{formatMoney(product.price)}</p>
      <button type="button" onClick={() => onAdd(product.id)}>
        {es.catalog.add}
      </button>
    </article>
  );
}
