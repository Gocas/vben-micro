# Vue Vben Admin 微前端项目交接文档

## 项目概述

**项目名称**: Vue Vben Admin 微前端系统  
**版本**: 5.5.3  
**架构**: 基于微前端架构的企业级后台管理系统  
**技术栈**: Vue 3 + TypeScript + Vite + Micro-app + Monorepo

## 目录结构

```
micro/
├── apps/                      # 应用模块
│   ├── backend-mock/         # 后端 Mock 服务 (Nitro)
│   ├── web-antd/            # Ant Design 子应用
│   ├── web-ele/             # Element Plus 子应用
│   ├── web-naive/           # Naive UI 子应用
│   └── antdx-demo/          # 演示应用
├── packages/                 # 共享包
│   ├── @core/               # 核心包
│   ├── effects/             # 功能效果包
│   ├── constants/           # 常量定义
│   ├── locales/             # 国际化
│   ├── stores/              # 状态管理
│   ├── types/               # 类型定义
│   └── utils/               # 工具函数
├── playground/              # 主应用/基座应用
├── docs/                    # 文档站点 (VitePress)
├── internal/                # 内部工具
│   ├── lint-configs/        # 代码规范配置
│   ├── vite-config/         # Vite 配置
│   └── node-utils/          # Node 工具
├── scripts/                 # 构建脚本
│   ├── deploy/              # 部署相关
│   ├── turbo-run/           # Turbo 运行工具
│   └── vsh/                 # 项目脚本工具
└── Handover/                # 交接文档 (本目录)
```

## 核心架构

### 微前端架构

- **基座应用**: playground - 主应用，负责路由管理和子应用加载
- **子应用**:
  - web-antd (Ant Design Vue)
  - web-ele (Element Plus)
  - web-naive (Naive UI)
- **微前端框架**: @micro-zoe/micro-app v1.0.0-rc.24

### Monorepo 管理

- **包管理器**: pnpm (v9.15.7)
- **构建工具**: Turbo (v2.4.4)
- **工作空间**: 通过 pnpm-workspace.yaml 管理多包依赖

## 技术栈详情

### 前端技术

- **Vue**: 3.5.13
- **TypeScript**: 5.7.3
- **构建工具**: Vite 6.2.1
- **UI 框架**:
  - Ant Design Vue 4.2.6
  - Element Plus 2.9.6
  - Naive UI 2.41.0
- **状态管理**: Pinia 2.3.1
- **路由**: Vue Router 4.5.0
- **国际化**: Vue I18n 11.1.2

### 开发工具

- **代码规范**: ESLint + Prettier + Stylelint
- **Git 钩子**: Husky + lint-staged
- **测试**: Vitest + Playwright
- **文档**: VitePress

### 后端 Mock

- **框架**: Nitro 2.11.6
- **JWT**: jsonwebtoken 9.0.2
- **数据模拟**: @faker-js/faker 9.6.0

## 核心功能模块

### 1. 权限管理

- **位置**: playground/src/views/sys/
- **功能**:
  - 账号管理 (sys/account/)
  - 角色管理 (sys/role/)
  - 部门管理 (sys/dept/)
  - 职务管理 (sys/duty/)
  - 菜单管理 (sys/menu/)

### 2. 微前端集成

- **配置文件**: playground/src/useMicro.ts
- **子应用配置**: apps/\*/src/useChildMicro.ts
- **通信机制**: 基于 micro-app 的数据通信

### 3. 系统设置

- **主题配置**: @vben/preferences
- **布局管理**: @vben/layouts
- **多语言**: @vben/locales

## 开发环境配置

### 环境要求

- Node.js >= 20.10.0
- pnpm >= 9.12.0

### 安装依赖

```bash
# 启用 corepack
corepack enable

# 安装依赖
pnpm install
```

### 开发命令

```bash
# 启动开发服务器
pnpm dev

# 启动指定应用
pnpm dev:play      # 主应用
pnpm dev:antd      # Ant Design 应用
pnpm dev:ele       # Element Plus 应用
pnpm dev:naive     # Naive UI 应用

# 构建项目
pnpm build

# 代码检查
pnpm lint
pnpm check:type

# 测试
pnpm test:unit
pnpm test:e2e
```

### 端口配置

- 主应用 (playground): 5555
- Ant Design 子应用: 5777
- Element Plus 子应用: 5778
- Naive UI 子应用: 5779
- Mock 服务: 5320

## 部署配置

### Docker 部署

- **Dockerfile**: scripts/deploy/Dockerfile
- **Nginx 配置**: scripts/deploy/nginx.conf
- **构建脚本**: scripts/deploy/build-local-docker-image.sh

### 环境变量

- `BASE_URL`: 后端 API 地址
- `NODE_ENV`: 环境模式
- `VITE_GLOB_*`: 全局配置变量

## 接口配置

### 代理配置 (vite.config.mts)

```typescript
proxy: {
  '/god': {
    target: 'http://192.168.7.110:32602/',
    changeOrigin: true
  },
  '/mock': {
    target: 'http://192.168.10.79:8081/',
    changeOrigin: true
  },
  '/api': {
    target: 'http://localhost:5320/',
    changeOrigin: true
  }
}
```

## 最近更新

根据 Git 提交记录，最近的重要更新包括：

1. **CI 优化**: 优化 Docker 镜像构建脚本并添加参数转发
2. **环境配置**: 优化环境变量配置，移除冗余接口地址定义
3. **功能增强**:
   - 新增角色管理模块及相关 API 接口
   - 新增账号管理模块及相关功能
   - 新增职务管理模块
4. **代码重构**: 重构部门管理模块代码结构

## 注意事项

### 开发规范

1. 使用 TypeScript 进行开发
2. 遵循 ESLint 和 Prettier 配置
3. 提交前运行 `pnpm lint` 和 `pnpm check:type`
4. 提交信息遵循 Conventional Commits 规范

### 微前端开发

1. 子应用需要配置独立的路由和状态管理
2. 通过 micro-app 进行应用间通信
3. 注意样式隔离和沙箱配置

### 性能优化

1. 使用 Vite 的代码分割和懒加载
2. 合理配置缓存策略
3. 优化包体积和加载速度

## 联系信息

- **项目维护者**: Vben Team
- **GitHub**: https://github.com/vbenjs/vue-vben-admin
- **文档站点**: https://doc.vben.pro/
- **演示地址**: https://vben.pro/

## 相关文档

1. [项目架构详解](./架构说明.md)
2. [开发指南](./开发指南.md)
3. [部署指南](./部署指南.md)
4. [API 接口文档](./API文档.md)
5. [常见问题](./FAQ.md)

---

_本文档生成时间: 2025-09-22_  
_项目版本: 5.5.3_  
_当前分支: vmicro_
