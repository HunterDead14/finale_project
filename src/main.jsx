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

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
