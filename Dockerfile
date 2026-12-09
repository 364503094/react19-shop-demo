# ---------- 阶段 1：构建静态文件 ----------
FROM node:22-alpine AS builder
WORKDIR /app

# 先只拷依赖清单，充分利用 Docker 层缓存
COPY package.json package-lock.json ./
RUN npm ci

# 拷源码并构建
COPY . .

# K8s 生产默认部署在根路径，base 为 /。
# 若未来要挂在 /react19-shop-demo/ 子路径，把下面改成该前缀并同步改 nginx.conf / Ingress。
ENV VITE_BASE_PATH=/
RUN npm run build

# ---------- 阶段 2：Nginx 托管 dist ----------
FROM nginx:1.27-alpine AS runner

# 自定义 server 配置：监听 8888 + SPA 路由回退
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 8888
CMD ["nginx", "-g", "daemon off;"]
