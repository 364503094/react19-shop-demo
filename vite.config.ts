import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  // 第三个参数 '' 表示读取所有环境变量（含 CI 注入的 VITE_BASE_PATH）
  const env = loadEnv(mode, '.', '')

  return {
    // GitHub Pages 构建时注入 /react19-shop-demo/；
    // 本地开发、后续 K8s 构建默认 '/'
    base: env.VITE_BASE_PATH || '/',
    plugins: [react()],
    server: {
      port: 8888,        // npm run dev
      strictPort: true,  // 端口被占直接报错，避免悄悄跳到 6667
      open: true,
    },
    preview: {
      port: 8888,        // npm run preview（本地预览 build 产物）
      strictPort: true,
    },
  }
})