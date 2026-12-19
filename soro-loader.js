/* Load Soro's complete, current official widget. Do not paste a cached feed here. */
(() => {
  'use strict';
  const container = document.getElementById('soro-blog');
  if (!container) return;
  // This identifier belongs to the public, unauthenticated blog embed, not an account API key.
  const endpoint = 'https://app.trysoro.com/api/embed/00337a51-e8f2-400c-8c20-f0c425671cde';
  const source = new URL(endpoint);
  const requested = new URLSearchParams(window.location.search);
  if (requested.get('post')) source.searchParams.set('post', requested.get('post'));
  const page = Number(requested.get('page'));
  if (Number.isSafeInteger(page) && page > 1) source.searchParams.set('page', String(page));
  const script = document.createElement('script');
  script.src = source.href;
  script.async = true;
  script.addEventListener('load', () => { container.dataset.soroState = 'loaded'; });
  script.addEventListener('error', () => {
    container.dataset.soroState = 'error';
    const message = document.createElement('p');
    message.setAttribute('role', 'status');
    message.className = 'blog-unavailable';
    message.textContent = 'Articles are temporarily unavailable. Please try again later.';
    container.replaceChildren(message);
  });
  container.insertAdjacentElement('afterend', script);
})();
