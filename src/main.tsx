import { createRoot, hydrateRoot } from 'react-dom/client';
import App, { ToolPageComponentType } from './App.tsx';
import { loadToolWorkspace, WorkspaceComponentType } from './utils/toolWorkspaceLoader';
import './index.css';

async function bootstrap() {
  const rootEl = document.getElementById('root')!;
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  let ToolPageComponent: ToolPageComponentType | undefined;
  let initialToolSlug: string | undefined;
  let InitialToolWorkspace: WorkspaceComponentType | undefined;
  let InitialCompressorPage: React.ComponentType<any> | undefined;

  if (path.startsWith('/tools/')) {
    const slug = path.replace('/tools/', '');
    initialToolSlug = slug;
    const [wrapperMod, workspaceComp, compressorMod] = await Promise.all([
      import('./pages/ToolPageWrapper'),
      loadToolWorkspace(slug),
      slug === 'image-compressor' ? import('./pages/ImageCompressorPage') : Promise.resolve(null),
    ]);
    ToolPageComponent = wrapperMod.ToolPageWrapper;
    if (workspaceComp) {
      InitialToolWorkspace = workspaceComp;
    }
    if (compressorMod) {
      InitialCompressorPage = compressorMod.ImageCompressorPage;
    }
  }

  const appElement = (
    <App
      initialPath={path}
      ToolPageComponent={ToolPageComponent}
      initialToolSlug={initialToolSlug}
      InitialToolWorkspace={InitialToolWorkspace}
      InitialCompressorPage={InitialCompressorPage}
    />
  );
  if (rootEl.hasChildNodes()) {
    hydrateRoot(rootEl, appElement);
  } else {
    createRoot(rootEl).render(appElement);
  }
}

bootstrap();
