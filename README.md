# react19-shop-demo

基于 **React 19 + TypeScript + Vite + React Router v7** 的购物网站前端练习项目。当前通过 GitHub Actions 自动部署到 GitHub Pages，后续可平滑迁移到 AWS K8s 容器部署。

## 在线访问

- GitHub Pages：<https://364503094.github.io/react19-shop-demo/>

## 技术栈

- React 19 + TypeScript
- Vite 7（构建工具）
- React Router v7（`createBrowserRouter` 数据路由）
- Zustand（全局状态管理，规划中）
- GitHub Actions（自动构建与部署）

## 环境要求

- Node.js 20.19+ 或 22.12+（Vite 7 要求）
- npm 10+

## 本地开发

```bash
npm install
npm run dev
```

启动后浏览器访问终端提示的地址（默认 <http://localhost:5173/>）。

## 构建与预览

```bash
npm run build      # 类型检查 + 构建，产物输出到 dist/
npm run preview    # 本地预览构建产物
```

> 本地模拟 GitHub Pages 子路径构建（PowerShell）：
>
> ```powershell
> $env:VITE_BASE_PATH="/react19-shop-demo/"; npm run build
> npm run preview
> # 访问 http://localhost:4173/react19-shop-demo/
> ```

## 目录结构

```text
react19-shop-demo/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Pages 自动部署流水线
├── public/                     # 不参与编译的静态资源
├── src/
│   ├── layouts/
│   │   └── MainLayout.tsx      # 布局：TopBar + Header + <Outlet/> + Footer
│   ├── pages/
│   │   ├── HomePage.tsx        # 首页
│   │   ├── SearchPage.tsx      # 搜索结果页
│   │   ├── ProductDetailPage.tsx
│   │   ├── CartPage.tsx        # 购物车
│   │   └── NotFoundPage.tsx    # 404 页面（占位，后续完善）
│   ├── components/             # 可复用组件
│   ├── router.tsx              # 路由表 + basename
│   ├── App.tsx
│   └── main.tsx                # 应用入口
├── index.html
├── vite.config.ts
└── package.json
```

## 路由说明

| 路径 | 页面 | 说明 |
| --- | --- | --- |
| `/` | HomePage | 首页 |
| `/search` | SearchPage | 搜索结果页，支持 `?q=keyword` |
| `/product/:productId` | ProductDetailPage | 商品详情页 |
| `/cart` | CartPage | 购物车 |
| `/404` | NotFoundPage | 应用内 404 页面 |
| `*` | 重定向到 `/404` | 未知路由统一跳转 |

路由 `basename` 由 `import.meta.env.BASE_URL` 自动推导，无需在代码中硬编码子路径。

## 环境变量 VITE_BASE_PATH

| 场景 | 取值 | 说明 |
| --- | --- | --- |
| 本地开发 `npm run dev` | 不设置，默认 `/` | 根路径访问 |
| GitHub Pages 构建 | `/react19-shop-demo/` | 由 Actions 的 `env` 注入 |
| 后续 K8s 构建 | 不设置，默认 `/` | 部署在域名根路径 |

`vite.config.ts` 中通过 `loadEnv` 读取该变量：

```ts
base: env.VITE_BASE_PATH || '/'
```

## GitHub Pages 部署

### 首次部署

1. 在 GitHub 新建 **Public** 空仓库 `react19-shop-demo`。
2. 推送代码到 `main` 分支：

   ```bash
   git init
   git add .
   git commit -m "init react19 shop demo"
   git branch -M main
   git remote add origin https://github.com/364503094/react19-shop-demo.git
   git push -u origin main
   ```

3. 仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。
4. 推送 `.github/workflows/deploy.yml`，Actions 自动执行构建与部署。

### 后续提交自动部署

每次向 `main` 分支 `git push`，流水线会自动触发：

```bash
git add .
git commit -m "feat: 描述本次改动"
git push
```

查看运行状态：仓库 **Actions** 标签页 → 点击对应 run → 查看 `build` / `deploy` 两个 job 的日志。部署成功后约 1～2 分钟可访问线上地址，浏览器按 `Ctrl+Shift+R` 强刷清缓存。

也可以在 Actions 页面手动 **Run workflow** 重新部署。

### 流水线做了什么

1. 检出代码、安装 Node 22、`npm ci` 安装依赖。
2. 注入 `VITE_BASE_PATH=/react19-shop-demo/` 并执行 `npm run build`。
3. 复制 `dist/index.html` 为 `dist/404.html`，解决 BrowserRouter 刷新子路径时 GitHub Pages 404 的问题。
4. 上传 `dist` 为 Pages 产物并部署。

## 404 机制（两层）

1. **GitHub Pages 静态 404.html**：直接访问或刷新 `/react19-shop-demo/cart` 等子路径时，服务器返回 `404.html`（内容是 SPA 首页），前端路由接管渲染。
2. **React 应用内 404 路由**：在应用内访问未知路径（如 `/abc`）时，`<Route path="*">` 通过 `<Navigate to="/404" replace />` 重定向到 `NotFoundPage`。

## 迁移到 AWS K8s（预留）

源码无需改动，K8s 构建时不注入 `VITE_BASE_PATH`，产物自动使用根路径 `/`。

Nginx 需要配置 SPA 回退：

```nginx
server {
  listen 80;
  root /usr/share/nginx/html;
  location / {
    try_files $uri $uri/ /index.html;
  }
}
```

多阶段 Dockerfile 示例：

```dockerfile
FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
```

K8s 侧使用 Deployment + Service + Ingress 暴露服务即可。

## 常见问题

| 现象 | 解决 |
| --- | --- |
| 部署后页面空白、JS/CSS 404 | 检查 `vite.config.ts`、workflow 中 `VITE_BASE_PATH`、仓库名三者一致 |
| 刷新子路由出现 GitHub 404 | 确认 workflow 中有 `cp dist/index.html dist/404.html` |
| Actions 中 `npm ci` 失败 | 缺少 `package-lock.json`，改为 `npm install` |
| PowerShell 设置环境变量报错 | 使用 `$env:VITE_BASE_PATH="/react19-shop-demo/"; npm run build` |
| 点击链接出现双前缀 | 确认 `main.tsx` 没有重复包裹 `BrowserRouter`，`<Link to>` 不手写子路径前缀 |

> （注：部分内容由豆包 AI 生成）