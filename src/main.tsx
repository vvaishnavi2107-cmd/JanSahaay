import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(<App />);

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    if (import.meta.env.DEV) {
      const wasControlled = Boolean(navigator.serviceWorker.controller);
      Promise.all([
        navigator.serviceWorker
          .getRegistrations()
          .then((regs) => Promise.all(regs.map((reg) => reg.unregister()))),
        'caches' in window
          ? caches
              .keys()
              .then((keys) =>
                Promise.all(
                  keys
                    .filter((key) => key.startsWith('my-benefits-offline-'))
                    .map((key) => caches.delete(key))
                )
              )
          : Promise.resolve(),
      ])
        .then(() => {
          // If this load came from a stale offline worker, reload once cleanly from Vite.
          if (wasControlled && !sessionStorage.getItem('mb_sw_dev_reset')) {
            sessionStorage.setItem('mb_sw_dev_reset', '1');
            window.location.reload();
          }
        })
        .catch(() => {});
      return;
    }

    navigator.serviceWorker
      .register('/sw.js', {updateViaCache: 'none'})
      .then((reg) => reg.update().catch(() => {}))
      .catch(() => {});
  });
}
