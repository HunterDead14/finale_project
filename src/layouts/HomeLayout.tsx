import { useScrollToTop } from '../hooks/useScrollToTop';
import { PageOutlet } from './PageOutlet';

export function HomeLayout() {
  useScrollToTop();

  return (
    <div className="app">
      <main id="main-content" className="app-main" tabIndex={-1}>
        <PageOutlet fallbackLabel="Готуємо сцену…" />
      </main>
    </div>
  );
}
