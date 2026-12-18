import { RefreshCw } from 'lucide-react';

interface ErrorStateProps {
  title?: string;
  titleAs?: 'h1' | 'p';
  text?: string | null;
  onRetry?: () => void;
  retryLabel?: string;
}

export function ErrorState({
  title = 'Щось пішло не так.',
  titleAs = 'p',
  text,
  onRetry,
  retryLabel = 'Спробувати ще раз',
}: ErrorStateProps) {
  return (
    <div className="empty-state error-state" role="alert">
      {titleAs === 'h1' ? (
        <h1 className="empty-title">{title}</h1>
      ) : (
        <p className="empty-title">{title}</p>
      )}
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
