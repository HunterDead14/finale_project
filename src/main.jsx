import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './styles/tokens.css';
import './styles/layout.css';
import './styles/catalog.css';
import './styles/drawer.css';
import './styles/pages.css';
import './styles/home.css';
import './styles/intro.css';
import './styles/split.css';
import './styles/states.css';

async function enableApiMocking() {
  // Якщо задано VITE_API_URL — працюємо з реальним API, MSW не запускаємо.
  if (import.meta.env.VITE_API_URL) return;

  const { worker } = await import('./mocks/browser');

  await worker.start({
    onUnhandledRequest: 'bypass',
    serviceWorker: {
      url: `${import.meta.env.BASE_URL}mockServiceWorker.js`,
    },
  });
}

enableApiMocking()
  .catch((error) => {
    console.error('Не вдалося запустити MSW. Запити до /api можуть бути недоступні.', error);
  })
  .finally(() => {
    createRoot(document.getElementById('root')).render(
      <StrictMode>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </StrictMode>,
    );
  });
