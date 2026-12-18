import type { Metadata } from 'next';
import CheckoutPage from '../../../src/views/CheckoutPage';

export const metadata: Metadata = {
  title: 'Оформлення — N!KO Store',
};

export default function Page() {
  return <CheckoutPage />;
}
