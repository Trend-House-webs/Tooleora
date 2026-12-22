import { createRoot, hydrateRoot } from 'react-dom/client';
import App, { ToolPageComponentType } from './App.tsx';
import './index.css';

async function bootstrap() {
  const rootEl = document.getElementById('root')!;
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  let ToolPageComponent: ToolPageComponentType | undefined;

  if (path.startsWith('/tools/')) {
    const slug = path.replace('/tools/', '');
    const [wrapperMod, loaderMod] = await Promise.all([
      import('./pages/ToolPageWrapper'),
      import('./components/tools/lazyToolWorkspaces'),
    ]);
    await loaderMod.preloadToolWorkspace(slug);
    ToolPageComponent = wrapperMod.ToolPageWrapper;
  }

  const appElement = <App initialPath={path} ToolPageComponent={ToolPageComponent} />;
  if (rootEl.hasChildNodes()) {
    hydrateRoot(rootEl, appElement);
  } else {
    createRoot(rootEl).render(appElement);
  }
}

bootstrap();
