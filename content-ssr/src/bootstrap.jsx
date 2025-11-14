import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';

let rootInstance = null;

function renderMicroApp(props = {}) {
  const container = props.container
    ? props.container.querySelector('#content-app')
    : document.getElementById('content-app');

  if (!container) {
    return;
  }

  const data = props.initialData || window.__CONTENT_DATA__ || {};
  const element = <App {...data} />;

  if (container.hasChildNodes()) {
    rootInstance = hydrateRoot(container, element);
  } else {
    rootInstance = createRoot(container);
    rootInstance.render(element);
  }
}

const microApp = {
  bootstrap: async () => {},
  mount: async (props) => {
    renderMicroApp(props);
  },
  unmount: async () => {
    if (rootInstance) {
      rootInstance.unmount();
      rootInstance = null;
    }
  }
};

if (typeof window !== 'undefined') {
  window.contentMicroApp = microApp;
  window['content-ssr'] = microApp;

  if (!window.__POWERED_BY_QIANKUN__) {
    microApp.mount({});
  }
}
