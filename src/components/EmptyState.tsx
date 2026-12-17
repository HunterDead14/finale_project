import type { ReactNode } from 'react';

interface EmptyStateProps {
  title: string;
  text?: string;
  actionLabel?: string;
  onAction?: () => void;
  children?: ReactNode;
}

export function EmptyState({ title, text, actionLabel, onAction, children }: EmptyStateProps) {
  return (
    <div className="empty-state is-visible">
      <p className="empty-title">{title}</p>
      {text && <p className="empty-sub">{text}</p>}
      {actionLabel && onAction && (
        <button type="button" className="btn-secondary" onClick={onAction}>
          {actionLabel}
        </button>
      )}
      {children}
    </div>
  );
}
