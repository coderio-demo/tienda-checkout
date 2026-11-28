import { useCart } from '../cart/cartContext';
import { products } from '../data/products';
import { es } from '../i18n/es';
import { ProductCard } from './ProductCard';

export function Catalog() {
  const { dispatch } = useCart();
  return (
    <section>
      <h2>{es.catalog.title}</h2>
      <div className="grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAdd={(productId) => dispatch({ type: 'add', productId })}
          />
        ))}
      </div>
    </section>
  );
}
