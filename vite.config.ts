import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  base: '/travelzeylan/',
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
