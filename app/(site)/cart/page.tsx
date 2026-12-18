import type { Metadata } from 'next';
import CartPage from '../../../src/views/CartPage';

export const metadata: Metadata = {
  title: 'Кошик — N!KO Store',
};

export default function Page() {
  return <CartPage />;
}
