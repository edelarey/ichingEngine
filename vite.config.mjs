import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { fileURLToPath, URL } from 'node:url';

// Migrated from Vue CLI 5 (vue.config.js). "npm run serve" stays on port 8080 as before.
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        // Was css.loaderOptions.sass.additionalData in vue.config.js
        additionalData: '@import "@/assets/scss/app.scss";',
      },
    },
  },
  define: {
    __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: 'false',
    __VUE_PROD_DEVTOOLS__: 'false',
  },
  server: {
    port: 8080,
  },
  build: {
    outDir: 'dist',
  },
});
