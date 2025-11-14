import { loadMicroApp } from 'qiankun';

function mountMicroFrontends() {
  const config = window.__MICRO_FRONTEND_CONFIG__ || {};
  const data = window.__MICRO_FRONTEND_DATA__ || {};

  if (config.nav?.entry) {
    loadMicroApp({
      name: 'nav-ssr',
      entry: config.nav.entry,
      container: '#nav-panel',
      props: {
        initialData: data.nav?.data || {},
        ssr: true
      }
    });
  }

  if (config.content?.entry) {
    loadMicroApp({
      name: 'content-ssr',
      entry: config.content.entry,
      container: '#content-panel',
      props: {
        initialData: data.content?.data || {},
        ssr: true
      }
    });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountMicroFrontends);
} else {
  mountMicroFrontends();
}
