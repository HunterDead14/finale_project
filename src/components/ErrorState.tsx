import { RefreshCw } from 'lucide-react';

interface ErrorStateProps {
  title?: string;
  text?: string | null;
  onRetry?: () => void;
  retryLabel?: string;
}

export function ErrorState({
  title = 'Щось пішло не так.',
  text,
  onRetry,
  retryLabel = 'Спробувати ще раз',
}: ErrorStateProps) {
  return (
    <div className="empty-state error-state" role="alert">
      <p className="empty-title">{title}</p>
      {text && <p className="empty-sub">{text}</p>}
      {onRetry && (
        <button type="button" className="btn-secondary" onClick={onRetry}>
          <RefreshCw size={14} aria-hidden="true" />
          {retryLabel}
        </button>
      )}
    </div>
  );
}
