'use client';

import { ErrorState } from '../src/components/ui/ErrorState';

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  return (
    <div className="page-shell">
      <ErrorState
        title="Щось пішло не так."
        text={error.message || 'Сталася непередбачена помилка. Спробуйте ще раз.'}
        onRetry={reset}
      />
    </div>
  );
}
