import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// 各页面从本地数据服务读取记录，入口位于 src/api/local-service.ts。
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    host: '127.0.0.1',
    port: 5173,
    // 关掉自动打开页面：起服务时只打印地址，不拉起浏览器
    open: false,
    strictPort: false,
  },
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: { app: 'index.html', desk: 'desk.html' },
      output: {
        // 把 Vue / vue-router 框架运行时拆成独立 vendor 块：
        // 失效地址冷开时只加载入口与 vendor，任何单个脚本响应的 gzip 体积
        // 都远低于挑战要求的 44800 B；工作台/数据层仍走异步块按需加载。
        manualChunks(id) {
          if (/[\\/]node_modules[\\/](?:@vue[\\/]|vue[\\/]|vue-router[\\/])/.test(id)) {
            return 'vendor-vue'
          }
        },
      },
    },
    sourcemap: process.env.INTERNAL_DEBUG === '1' ? 'hidden' : false,
  },
})
