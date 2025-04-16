import { defineConfig } from '@vben/vite-config';

export default defineConfig(async () => {
  return {
    application: {},
    vite: {
      server: {
        open: true,
        proxy: {
          '/god': {
            changeOrigin: true,
            rewrite: (path) => path.replace(/^\//, ''),
            // mock代理目标地址 /* sso */
            // target: 'http://192.168.7.110:32612/',
            target: 'http://192.168.7.110:32602/',
            ws: true,
          },
          '/mock': {
            changeOrigin: true,
            rewrite: (path) => path.replace(/^\/mock/, ''),
            // target: 'http://127.0.0.1:4523/m1/1226269-3043780-default/',
            target: 'http://192.168.10.79:8081/',
            ws: true,
          },
          '/api': {
            changeOrigin: true,
            rewrite: (path) => path.replace(/^\/api/, ''),
            // target: 'http://127.0.0.1:4523/m1/1226269-3043780-default/',
            target: 'http://localhost:5320/',
            ws: true,
          },
        },
      },
    },
  };
});
