import type { Metadata } from 'next';
import { SiteLayout } from '../src/layouts/SiteLayout';
import NotFoundPage from '../src/views/NotFoundPage';

export const metadata: Metadata = {
  title: 'Сторінку не знайдено — N!KO Store',
};

export default function NotFound() {
  return (
    <SiteLayout>
      <NotFoundPage />
    </SiteLayout>
  );
}
