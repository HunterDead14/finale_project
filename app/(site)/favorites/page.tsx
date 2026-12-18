import type { Metadata } from 'next';
import FavoritesPage from '../../../src/views/FavoritesPage';

export const metadata: Metadata = {
  title: 'Обране — N!KO Store',
};

export default function Page() {
  return <FavoritesPage />;
}
