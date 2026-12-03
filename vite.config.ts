import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    build: {
      modulePreload: {
        resolveDependencies(_filename, deps) {
          return deps.filter((dep) => !dep.includes('tools-'));
        },
      },
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (
              id.includes('node_modules/pdf-lib') ||
              id.includes('node_modules/@pdf-lib')
            ) {
              return 'vendor-pdf';
            }
            if (
              id.includes('node_modules/jszip') ||
              id.includes('node_modules/pako') ||
              id.includes('node_modules/setimmediate') ||
              id.includes('node_modules/lie') ||
              id.includes('node_modules/readable-stream')
            ) {
              return 'vendor-zip';
            }
            if (
              id.includes('node_modules/qrcode') ||
              id.includes('node_modules/dijkstrajs') ||
              id.includes('node_modules/pngjs')
            ) {
              return 'vendor-qrcode';
            }
            if (id.includes('node_modules/upng-js')) {
              return 'vendor-upng';
            }
            if (id.includes('node_modules/lucide-react')) {
              return 'vendor-icons';
            }
            if (
              id.includes('node_modules/react/') ||
              id.includes('node_modules/react-dom/') ||
              id.includes('node_modules/scheduler/')
            ) {
              return 'vendor-react';
            }
            if (id.includes('/src/data/')) {
              return 'app-data';
            }
            if (id.includes('/src/components/tools/image/')) {
              return 'tools-image';
            }
            if (id.includes('/src/components/tools/pdf/')) {
              return 'tools-pdf';
            }
            if (id.includes('/src/components/tools/student/')) {
              return 'tools-student';
            }
            if (id.includes('/src/components/tools/utility/')) {
              return 'tools-utility';
            }
          },
        },
      },
    },
    server: {
      host: '0.0.0.0',
      port: 3000,
      allowedHosts: true as const,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
