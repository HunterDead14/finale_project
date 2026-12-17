interface PageLoaderProps {
  label?: string;
}

export function PageLoader({ label = 'Завантажуємо сторінку…' }: PageLoaderProps) {
  return (
    <div className="page-loader" role="status" aria-live="polite">
      <span className="page-loader-mark" aria-hidden="true">
        N!KO
      </span>
      <span className="page-loader-bar" aria-hidden="true" />
      <span className="page-loader-label">{label}</span>
    </div>
  );
}
