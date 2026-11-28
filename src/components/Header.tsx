import { useCart } from '../cart/cartContext';
import { selectItemCount } from '../cart/selectors';
import { es } from '../i18n/es';

type View = 'catalog' | 'cart' | 'confirmation';

interface HeaderProps {
  current: View;
  onNavigate: (view: 'catalog' | 'cart') => void;
}

export function Header({ current, onNavigate }: HeaderProps) {
  const { state } = useCart();
  const count = selectItemCount(state);
  return (
    <header className="header">
      <h1>{es.appName}</h1>
      <nav>
        <button type="button" aria-current={current === 'catalog'} onClick={() => onNavigate('catalog')}>
          {es.nav.catalog}
        </button>
        <button type="button" aria-current={current === 'cart'} onClick={() => onNavigate('cart')}>
          {es.nav.cart} ({count})
        </button>
      </nav>
    </header>
  );
}
