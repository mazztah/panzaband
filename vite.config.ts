import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
  plugins:[react()],
  appType:'mpa',
  server:{proxy:{'/api':'http://localhost:5000'}},
  build:{rollupOptions:{input:{start:'index.html',studio:'studio/index.html',dj:'dj/index.html'}}}
});
