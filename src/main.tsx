import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { createQueryClient } from './query/queryClient';
import './styles/tokens.css';
import './styles/layout.css';
import './styles/catalog.css';
import './styles/drawer.css';
import './styles/pages.css';
import './styles/home.css';
import './styles/split.css';
import './styles/states.css';

const container = document.getElementById('root');

if (!container) {
  throw new Error('Не знайдено кореневий елемент #root');
}

const queryClient = createQueryClient();

createRoot(container).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>,
);
