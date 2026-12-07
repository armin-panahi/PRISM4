import '@fontsource-variable/geist';
import '@fontsource-variable/vazirmatn';
import { StrictMode, startTransition } from 'react';
import { createRoot } from 'react-dom/client';
import App from './app/App';
import './shared/styles/index.css';

const PRELOAD_RELOAD_KEY = 'prism4:preload-reload';

window.addEventListener('vite:preloadError', (event) => {
  event.preventDefault();
  try {
    if (!window.sessionStorage.getItem(PRELOAD_RELOAD_KEY)) {
      window.sessionStorage.setItem(PRELOAD_RELOAD_KEY, '1');
      window.location.reload();
    }
  } catch {
    window.location.reload();
  }
});

startTransition(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
});
