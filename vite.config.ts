import { wayfinder } from '@laravel/vite-plugin-wayfinder';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import laravel from 'laravel-vite-plugin';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';

/**
 * Vite configuration.
 *
 * @see https://vitejs.dev/config/
 * @see https://laravel.com/docs/10.x/vite
 */
export default defineConfig(({ command, mode }) => {
  //console.log('Command:', command); // "serve" o "build"
  //console.log('Mode:', mode); // "development" o "production"
  return {
    server: {
      watch: {
        usePolling: true,
      },
    },
    plugins: [
      laravel({
        input: ['resources/css/app.css', 'resources/js/app.tsx'],
        ssr: 'resources/js/ssr.tsx',
        refresh: true,
      }),
      react({
        babel: {
          plugins: ['babel-plugin-react-compiler'],
        },
      }),
      tailwindcss(),
      wayfinder({
        formVariants: true,
        command: command === 'build' ? 'php artisan wayfinder:generate' : 'ddev php artisan wayfinder:generate',
      }),
    ],
    esbuild: {
      jsx: 'automatic',
    },
    resolve: {
      alias: {
        '@microfin': resolve(__dirname, './resources/js'),
      },
    },
  };
});
