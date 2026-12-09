# 在已有 K8s 集群上部署 react19-shop-demo

> 前置条件：已按《k8s集群搭建.md》完成 3 节点集群，`kubectl get nodes` 三个节点均为 `Ready`。
> 节点：Master `192.168.158.10`、Worker1 `192.168.158.11`、Worker2 `192.168.158.12`；三台 SSH 用户统一 `ubuntu`，密码 `ubuntu`。
> 本文件只讲**项目打包与部署**，不含集群搭建。

---

## 一、部署架构与端口

```text
Windows 开发机（PowerShell）
  docker build -t react19-shop-demo:v1 .
  docker save → react19-shop-demo-v1.tar → scp 到 Worker1/Worker2
                          │  sudo ctr -n k8s.io images import
                          ▼
Master（kubectl apply）：namespace + Deployment(2 副本) + NodePort Service
                          │
        Pod(nginx:8888) 调度到 Worker1 / Worker2
                          ▲
浏览器  http://192.168.158.11:30088
```

| 端口 | 含义 |
| --- | --- |
| 8888 | 容器内 Nginx 监听端口（`nginx.conf` / `Dockerfile EXPOSE` / `containerPort`） |
| 30088 | NodePort 对外端口（`service-nodeport.yaml`，范围 30000–32767） |

> 镜像分发采用「Windows 构建 → save → scp → Worker 上 ctr import」，**不需要镜像仓库**，适合本地学习集群。

---

## 二、项目需要新增的目录与文件

当前项目 `src/` 源码已完整，根目录缺少部署文件。需要新增：

```text
react19-shop-demo/
├── Dockerfile                         # 多阶段构建镜像
├── nginx.conf                         # 容器内 Nginx（监听 8888 + SPA 回退）
├── .dockerignore                      # 构建上下文排除项
└── k8s/
    └── local/
        ├── namespace.yaml
        ├── deployment-local.yaml
        ├── service-nodeport.yaml
        └── ingress-local.yaml         # 可选（装了 ingress-nginx 才用）
```

> 这些文件也可从配套交付的 `react19-shop-demo-K8s部署文件-已有集群.zip` 解压到项目根；下面给出完整内容，可手动创建。

### 2.1 `Dockerfile`（项目根目录）

```dockerfile
# ---------- 阶段 1：构建静态文件 ----------
FROM node:22-alpine AS builder
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# K8s 根路径部署，base 为 /
ENV VITE_BASE_PATH=/
RUN npm run build

# ---------- 阶段 2：Nginx 托管 dist ----------
FROM nginx:1.27-alpine AS runner

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 8888
CMD ["nginx", "-g", "daemon off;"]
```

### 2.2 `nginx.conf`（项目根目录）

```nginx
server {
    listen 8888;
    server_name _;

    root /usr/share/nginx/html;
    index index.html;

    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_proxied any;
    gzip_types text/plain text/css text/xml application/json application/javascript application/xml+rss application/atom+xml image/svg+xml;

    location /assets/ {
        expires 30d;
        add_header Cache-Control "public, immutable";
        try_files $uri =404;
    }

    # SPA 路由回退：刷新 /cart、/product/p001 不 404
    location / {
        try_files $uri $uri/ /index.html;
    }

    add_header X-Content-Type-Options nosniff;
    add_header X-Frame-Options SAMEORIGIN;
    add_header Referrer-Policy strict-origin-when-cross-origin;
}
```

### 2.3 `.dockerignore`（项目根目录）

```text
node_modules
dist
.git
.github
k8s
*.log
npm-debug.log*
.DS_Store
.vscode
.idea
```

> 不要把 `nginx.conf`、`Dockerfile`、`package-lock.json` 加入忽略列表，否则构建失败。

### 2.4 `k8s/local/namespace.yaml`

```yaml
apiVersion: v1
kind: Namespace
metadata:
  name: shop-demo
  labels:
    app.kubernetes.io/name: react19-shop-demo
```

### 2.5 `k8s/local/deployment-local.yaml`

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: react19-shop-demo
  namespace: shop-demo
  labels:
    app: react19-shop-demo
spec:
  replicas: 2
  selector:
    matchLabels:
      app: react19-shop-demo
  template:
    metadata:
      labels:
        app: react19-shop-demo
    spec:
      containers:
        - name: web
          image: react19-shop-demo:v1
          imagePullPolicy: IfNotPresent
          ports:
            - name: http
              containerPort: 8888
              protocol: TCP
          resources:
            requests:
              cpu: "100m"
              memory: "128Mi"
            limits:
              cpu: "500m"
              memory: "384Mi"
          readinessProbe:
            httpGet:
              path: /
              port: 8888
            initialDelaySeconds: 5
            periodSeconds: 10
            failureThreshold: 3
          livenessProbe:
            httpGet:
              path: /
              port: 8888
            initialDelaySeconds: 10
            periodSeconds: 20
            failureThreshold: 3
```

### 2.6 `k8s/local/service-nodeport.yaml`（主用）

```yaml
apiVersion: v1
kind: Service
metadata:
  name: react19-shop-demo
  namespace: shop-demo
  labels:
    app: react19-shop-demo
spec:
  type: NodePort
  selector:
    app: react19-shop-demo
  ports:
    - name: http
      port: 8888
      targetPort: 8888
      nodePort: 30088
      protocol: TCP
```

### 2.7 `k8s/local/ingress-local.yaml`（可选，安装 ingress-nginx 后使用）

```yaml
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: react19-shop-demo
  namespace: shop-demo
  annotations:
    nginx.ingress.kubernetes.io/proxy-body-size: "10m"
spec:
  ingressClassName: nginx
  rules:
    - host: shop.local
      http:
        paths:
          - path: /
            pathType: Prefix
            backend:
              service:
                name: react19-shop-demo
                port:
                  number: 8888
```

---

## 三、Windows 开发机：构建镜像（PowerShell）

> 先启动 Docker Desktop（Linux 容器模式）。在项目根目录执行。

```powershell
cd I:\StudyNotes\React19\code\react19-shop-demo

# 确认部署文件存在
dir Dockerfile, nginx.conf, .dockerignore
dir k8s\local

# 构建 linux/amd64 镜像（VM 为 x86_64；ARM 芯片 VM 才加 --platform linux/arm64）
docker build -t react19-shop-demo:v1 .

# 查看镜像
docker images react19-shop-demo
```

> 构建在容器内执行 `npm ci` + `npm run build`（`tsc -b && vite build`）。若报 TS 错误，先在本地 `npm run build` 修复。拉取基础镜像慢时，在 Docker Desktop 配置国内镜像加速器。

---

## 四、导出镜像并上传到两个 Worker（PowerShell）

```powershell
# 1) 导出 tar
docker save -o react19-shop-demo-v1.tar react19-shop-demo:v1

# 2) 上传到 Worker1、Worker2（密码均为 ubuntu）
scp react19-shop-demo-v1.tar ubuntu@192.168.158.11:~/
scp react19-shop-demo-v1.tar ubuntu@192.168.158.12:~/

# 3) 上传 k8s 清单到 Master（若已上传可跳过）
scp -r k8s ubuntu@192.168.158.10:~/react19-shop-demo-k8s
```

> 两个 Worker 都要传：Deployment 有 2 个副本，可能分别调度到 worker1/worker2。

---

## 五、在两个 Worker 上导入镜像（Worker1、Worker2 分别执行）

```bash
# Worker1（192.168.158.11）
ssh ubuntu@192.168.158.11
sudo ctr -n k8s.io images import ~/react19-shop-demo-v1.tar
sudo ctr -n k8s.io images ls | grep react19
```

```bash
# Worker2（192.168.158.12）
ssh ubuntu@192.168.158.12
sudo ctr -n k8s.io images import ~/react19-shop-demo-v1.tar
sudo ctr -n k8s.io images ls | grep react19
```

两台都应能看到 `react19-shop-demo:v1`。

> K8s 运行 Pod 用的是 **containerd**，必须用 `ctr -n k8s.io images import`；`docker load` 导入到 Docker daemon 的镜像 K8s 看不到。

---

## 六、在 Master 上部署（192.168.158.10）

### 6.1 配置 ubuntu 用户的 kubectl（若 `kubectl get nodes` 已正常可跳过）

```bash
ssh ubuntu@192.168.158.10
mkdir -p $HOME/.kube
sudo cp -i /etc/kubernetes/admin.conf $HOME/.kube/config
sudo chown $(id -u):$(id -g) $HOME/.kube/config
kubectl get nodes
```

应列出 3 个节点且均为 `Ready`。若 `/etc/kubernetes/admin.conf` 不存在，先 `sudo find /etc/kubernetes -name admin.conf`。

### 6.2 确认清单目录并进入

```bash
ls -R ~/react19-shop-demo-k8s
```

- 若为 `~/react19-shop-demo-k8s/local/*.yaml`：`cd ~/react19-shop-demo-k8s/local`
- 若为 `~/react19-shop-demo-k8s/k8s/local/*.yaml`：`cd ~/react19-shop-demo-k8s/k8s/local`

`ls` 应列出 4 个 yaml。

### 6.3 按顺序 apply

```bash
kubectl apply -f namespace.yaml
kubectl apply -f deployment-local.yaml
kubectl apply -f service-nodeport.yaml
```

### 6.4 验证

```bash
kubectl get pods -n shop-demo -o wide
kubectl get svc -n shop-demo
```

预期：

- 2 个 Pod 为 `Running`，分别在 `k8s-worker1`、`k8s-worker2`；
- Service 显示 `8888:30088/TCP`。

若 Pod 为 `ImagePullBackOff`：回到第五节确认镜像已导入对应 Worker；若为 `Pending`，执行 `kubectl describe pod -n shop-demo <Pod名>` 查看原因。

---

## 七、浏览器访问与路由验证

Windows 浏览器打开（任一 Worker IP 均可）：

```text
http://192.168.158.11:30088
```

验证前端路由刷新不 404（Nginx 已配置 SPA 回退）：

```text
http://192.168.158.11:30088/category/women
http://192.168.158.11:30088/search?q=shoes
http://192.168.158.11:30088/product/p001
http://192.168.158.11:30088/cart
```

若打不开，在 Worker 上检查防火墙：

```bash
sudo ufw status
# 若 ufw 为 active：
sudo ufw allow 30088/tcp
# 学习环境也可直接关闭：sudo ufw disable
```

---

## 八、更新版本与回滚

### 8.1 发布新版本（例如 v2）

```powershell
# Windows：构建、导出、上传
docker build -t react19-shop-demo:v2 .
docker save -o react19-shop-demo-v2.tar react19-shop-demo:v2
scp react19-shop-demo-v2.tar ubuntu@192.168.158.11:~/
scp react19-shop-demo-v2.tar ubuntu@192.168.158.12:~/
```

```bash
# 两台 Worker 分别导入
sudo ctr -n k8s.io images import ~/react19-shop-demo-v2.tar
```

```bash
# Master：更新镜像并观察滚动发布
kubectl set image deployment/react19-shop-demo web=react19-shop-demo:v2 -n shop-demo
kubectl rollout status deployment/react19-shop-demo -n shop-demo
```

### 8.2 回滚

```bash
kubectl rollout history deployment/react19-shop-demo -n shop-demo
kubectl rollout undo deployment/react19-shop-demo -n shop-demo
```

> 每次发版使用新标签（v2/v3）。若重复使用 `v1` 标签覆盖镜像，因 `imagePullPolicy: IfNotPresent` 不会重新拉取，需 `kubectl rollout restart deployment/react19-shop-demo -n shop-demo`。

---

## 九、卸载清理

```bash
# Master：删除项目资源
kubectl delete -f k8s/local/ingress-local.yaml   # 若应用过
kubectl delete -f k8s/local/service-nodeport.yaml
kubectl delete -f k8s/local/deployment-local.yaml
kubectl delete -f k8s/local/namespace.yaml

# 两台 Worker：删除本地镜像（可选）
sudo ctr -n k8s.io images rm react19-shop-demo:v1
```

---

## 十、可选：ingress-nginx 用 80 端口 + 域名访问

NodePort 30088 已满足学习。若要用标准 80 端口和 `shop.local` 域名：

```bash
# Master：安装 ingress-nginx 裸金属版（NodePort 30080/30443）
kubectl apply -f https://raw.githubusercontent.com/kubernetes/ingress-nginx/controller-v1.15.1/deploy/static/provider/baremetal/deploy.yaml
kubectl get pods -n ingress-nginx -w

# 固定 NodePort（可选）
kubectl patch svc ingress-nginx-controller -n ingress-nginx --type=json -p='[
  {"op":"replace","path":"/spec/ports/0/nodePort","value":30080},
  {"op":"replace","path":"/spec/ports/1/nodePort","value":30443}
]'

# 应用 Ingress
kubectl apply -f k8s/local/ingress-local.yaml
kubectl get ingress -n shop-demo
```

Windows 管理员编辑 `C:\Windows\System32\drivers\etc\hosts`，追加：

```text
192.168.158.11 shop.local
```

浏览器访问（ingress-nginx NodePort 为 30080）：

```text
http://shop.local:30080/
```

---

## 十一、常见问题

### 11.1 Pod 一直 ImagePullBackOff / ErrImagePull

- 镜像未导入到 Pod 所在 Worker：`sudo ctr -n k8s.io images ls | grep react19`。
- 标签不一致：Deployment 的 `image: react19-shop-demo:v1` 必须与 `docker build -t`、`ctr import` 标签完全一致。
- 确认 `imagePullPolicy: IfNotPresent`。

### 11.2 浏览器打不开 30088

1. `kubectl get pods,svc -n shop-demo`：Pod 是否 Running、Service 是否有 30088。
2. Worker 本机 `curl -I http://127.0.0.1:30088/` 应返回 200。
3. 防火墙放行 30088（见第七节）。
4. Windows 能 ping 通 `192.168.158.11`，虚拟机网络互通。
5. NodePort 在任意节点 IP 都可访问，优先用 worker1/worker2。

### 11.3 刷新子路由 404

确认镜像内 `nginx.conf` 含 `try_files $uri $uri/ /index.html;`（本项目已含）。改过 nginx.conf 后需重新构建、导入、滚动更新。

### 11.4 Master 上 kubectl 提示没有 kubeconfig

```bash
mkdir -p $HOME/.kube
sudo cp -i /etc/kubernetes/admin.conf $HOME/.kube/config
sudo chown $(id -u):$(id -g) $HOME/.kube/config
```

### 11.5 单节点/单副本简化方案

若只在 worker1 导入镜像、只跑 1 个副本：只传 worker1，把 `deployment-local.yaml` 的 `replicas` 改为 `1`，并可加 `nodeSelector: kubernetes.io/hostname: k8s-worker1` 固定调度。

---

## 十二、命令速查表

| 位置 | 命令 | 作用 |
| --- | --- | --- |
| Windows | `docker build -t react19-shop-demo:v1 .` | 构建镜像 |
| Windows | `docker save -o react19-shop-demo-v1.tar react19-shop-demo:v1` | 导出 tar |
| Windows | `scp react19-shop-demo-v1.tar ubuntu@192.168.158.11:~/` | 上传 Worker |
| Worker | `sudo ctr -n k8s.io images import ~/react19-shop-demo-v1.tar` | 导入 containerd |
| Master | `kubectl apply -f namespace.yaml` | 建命名空间 |
| Master | `kubectl apply -f deployment-local.yaml` | 部署应用 |
| Master | `kubectl apply -f service-nodeport.yaml` | 暴露 NodePort |
| Master | `kubectl get pods -n shop-demo -o wide` | 查看 Pod |
| Master | `kubectl get svc -n shop-demo` | 查看 Service |
| Master | `kubectl logs -n shop-demo -l app=react19-shop-demo` | 查看日志 |
| Master | `kubectl rollout status deployment/react19-shop-demo -n shop-demo` | 发布状态 |
| Master | `kubectl rollout undo deployment/react19-shop-demo -n shop-demo` | 回滚 |

---

## 十三、官方文档

- Dockerfile reference：<https://docs.docker.com/reference/dockerfile/>
- Kubernetes Deployment：<https://kubernetes.io/docs/concepts/workloads/controllers/deployment/>
- Kubernetes Service（NodePort）：<https://kubernetes.io/docs/concepts/services-networking/service/#nodeport>
- Kubernetes Ingress：<https://kubernetes.io/docs/concepts/services-networking/ingress/>
- ingress-nginx 裸金属安装：<https://kubernetes.github.io/ingress-nginx/deploy/>
- containerd `ctr images import`：<https://github.com/containerd/containerd/blob/main/docs/command-line.md>

> （注：部分内容由豆包 AI 生成）