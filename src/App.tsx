import { useState } from 'react';
import { useCart } from './cart/cartContext';
import { Catalog } from './components/Catalog';
import { CartView } from './components/CartView';
import { Confirmation } from './components/Confirmation';
import { Header } from './components/Header';
import { placeOrder } from './orders/placeOrder';
import type { Order } from './types';

type View = 'catalog' | 'cart' | 'confirmation';

export function App() {
  const { state, dispatch } = useCart();
  const [view, setView] = useState<View>('catalog');
  const [order, setOrder] = useState<Order | null>(null);

  function handleCheckout() {
    const placed = placeOrder(state.items, state.couponCode);
    setOrder(placed);
    dispatch({ type: 'clear' });
    setView('confirmation');
  }

  return (
    <div className="app">
      <Header current={view} onNavigate={(next) => setView(next)} />
      <main>
        {view === 'catalog' && <Catalog />}
        {view === 'cart' && (
          <CartView onCheckout={handleCheckout} onContinue={() => setView('catalog')} />
        )}
        {view === 'confirmation' && order && (
          <Confirmation order={order} onBack={() => setView('catalog')} />
        )}
      </main>
    </div>
  );
}
