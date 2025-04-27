# 使用 Node.js 20 slim 版本作为构建阶段的基础镜像
FROM node:20-slim AS builder
RUN echo "🎉 Node 🎉 准 🎉 备 🎉"

# 设置 PNPM 相关环境变量
# --max-old-space-size
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
# 设置 Node.js 内存限制为 8GB
ENV NODE_OPTIONS=--max-old-space-size=8192
# 设置时区为上海
ENV TZ=Asia/Shanghai

# 启用 corepack 以支持 pnpm
RUN corepack enable

# 设置工作目录
WORKDIR /app

# 将所有源代码复制到容器中
COPY . /app

# 使用缓存安装依赖，提高构建速度
RUN --mount=type=cache,id=pnpm,target=/pnpm/store pnpm install --frozen-lockfile 
# RUN pnpm install --registry=https://registry.npmmirror.com
# 执行构建命令，排除 docs 目录
RUN pnpm run build --filter=\!./docs

# 输出构建成功提示
RUN echo "Builder Success 🎉"

# 使用 nginx alpine 版本作为生产环境的基础镜像
FROM nginx:stable-alpine AS production
RUN echo "🎉 Nginx 🎉 准 🎉 备 🎉"


# 配置 nginx 支持 .mjs 文件的 MIME 类型
RUN echo "types { application/javascript js mjs; }" > /etc/nginx/conf.d/mjs.conf
# 从构建阶段复制构建产物到 nginx 静态文件目录
COPY --from=builder /app/playground/dist /usr/share/nginx/html
RUN echo "🎉 dist 🎉 资 🎉 源 🎉 包 🎉 准 🎉 备 🎉 完 🎉 成 🎉 "

# 从构建阶段复制 nginx 配置文件
COPY --from=builder /app/scripts/deploy/nginx.conf /etc/nginx/nginx.conf

# 新增：创建日志文件夹并设置Nginx日志输出路径
RUN mkdir -p /usr/share/nginx/logs

# 暴露 Nginx 监听的端口 80
EXPOSE 80

# 在 CMD 中根据环境变量 BASE_URL 替换占位符设置Nginx代理 并启动 Nginx
CMD sed -i "s|__base_url|$BASE_URL|g" /etc/nginx/nginx.conf && nginx -g 'daemon off;'
RUN echo "🎉 架 🎉 设 🎉 成 🎉 功 🎉"
# CMD ["nginx", "-g", "daemon off;"]
