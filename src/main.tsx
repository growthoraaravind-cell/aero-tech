import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './app/App';
import './styles/tokens.css';
import './styles/globals.css';
import './styles/ui.css';
import './styles/layout.css';
import './styles/sections.css';
import './styles/widgets.css';
import './styles/three.css';
import './styles/content.css';
import './styles/services-industries.css';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const container = document.getElementById('root');
if (!container) throw new Error('Root element #root not found');

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
