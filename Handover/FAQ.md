# 常见问题 (FAQ)

## 项目相关问题

### Q1: 项目启动失败，提示依赖安装错误

**A**: 这通常是由于 Node.js 版本或包管理器版本不兼容导致的。

**解决方案**:

```bash
# 1. 检查 Node.js 版本 (需要 >= 20.10.0)
node --version

# 2. 启用 corepack 并安装正确版本的 pnpm
corepack enable
corepack prepare pnpm@9.15.7 --activate

# 3. 清除缓存重新安装
pnpm store prune
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Q2: 启动后浏览器显示白屏

**A**: 通常是因为环境变量配置错误或构建失败。

**解决方案**:

```bash
# 1. 检查控制台错误信息
# 打开浏览器开发者工具查看 Console 和 Network 标签页

# 2. 检查环境变量配置
cat .env.development

# 3. 重新构建项目
pnpm clean
pnpm dev
```

### Q3: 热更新不生效

**A**: 热更新问题通常与文件系统监听或代理配置有关。

**解决方案**:

```bash
# 1. 增加文件监听数量 (Linux/Mac)
echo fs.inotify.max_user_watches=524288 | sudo tee -a /etc/sysctl.conf
sudo sysctl -p

# 2. 检查 Vite 配置
# vite.config.ts
export default defineConfig({
  server: {
    hmr: {
      port: 24678, // 指定 HMR 端口
    },
    watch: {
      usePolling: true, // 启用轮询监听
    },
  },
});
```

## 微前端相关问题

### Q4: 子应用加载失败，显示 404 错误

**A**: 子应用路径配置错误或子应用服务未启动。

**解决方案**:

```typescript
// 1. 检查主应用中的子应用配置
// playground/src/useMicro.ts
const microApps = {
  'web-antd': process.env.NODE_ENV === 'development'
    ? 'http://localhost:5777'
    : 'https://antd.yourdomain.com',
};

// 2. 确保子应用服务正常启动
pnpm dev:antd

// 3. 检查子应用的 base 配置
// apps/web-antd/vite.config.mts
export default defineConfig({
  base: '/vben-antd/',
});
```

### Q5: 子应用样式冲突或样式丢失

**A**: 样式隔离配置问题。

**解决方案**:

```typescript
// 1. 检查微前端样式隔离配置
microApp.start({
  'disable-scopecss': false, // 启用样式隔离
  'disable-sandbox': false,  // 启用沙箱
});

// 2. 使用 CSS 模块或 scoped 样式
// 组件中使用 scoped
<style scoped>
.component {
  /* 样式 */
}
</style>

// 3. 添加样式前缀
.vben-antd .component {
  /* 样式 */
}
```

### Q6: 子应用间通信失败

**A**: 数据通信配置错误或事件监听未正确设置。

**解决方案**:

```typescript
// 1. 主应用发送数据
microApp.setData('web-antd', {
  type: 'navigate',
  data: { path: '/dashboard' },
});

// 2. 子应用监听数据
window.microApp.addDataListener((data) => {
  console.log('接收到数据:', data);
});

// 3. 子应用发送数据到主应用
window.microApp.dispatch({
  type: 'message',
  data: '子应用消息',
});
```

## 构建部署问题

### Q7: 生产环境构建失败，内存溢出

**A**: Node.js 内存限制不足。

**解决方案**:

```bash
# 1. 增加 Node.js 内存限制
export NODE_OPTIONS="--max-old-space-size=8192"

# 2. 或者在 package.json 中配置
{
  "scripts": {
    "build": "cross-env NODE_OPTIONS=--max-old-space-size=8192 turbo build"
  }
}

# 3. 分应用构建
pnpm build:antd
pnpm build:ele
pnpm build:naive
```

### Q8: Docker 构建过程中依赖安装失败

**A**: 网络问题或镜像源配置问题。

**解决方案**:

```dockerfile
# 1. 使用国内镜像源
FROM node:20-slim AS builder
RUN npm config set registry https://registry.npmmirror.com

# 2. 或者在构建时指定
RUN pnpm install --registry=https://registry.npmmirror.com

# 3. 使用缓存优化构建
RUN --mount=type=cache,id=pnpm,target=/pnpm/store pnpm install --frozen-lockfile
```

### Q9: Nginx 部署后刷新页面 404

**A**: 前端路由配置问题。

**解决方案**:

```nginx
# nginx.conf
server {
    location / {
        root /usr/share/nginx/html;
        index index.html;
        # 支持 History 路由
        try_files $uri $uri/ /index.html;
    }
}
```

## 开发环境问题

### Q10: ESLint 报错过多，影响开发效率

**A**: 代码规范配置过于严格。

**解决方案**:

```json
// .eslintrc.js 或 eslint.config.mjs
export default defineConfig({
  rules: {
    // 临时关闭某些规则
    '@typescript-eslint/no-explicit-any': 'warn',
    'vue/multi-word-component-names': 'off',
  }
});

// 或者在代码中临时禁用
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const data: any = {};
```

### Q11: TypeScript 类型检查过于严格

**A**: TypeScript 配置问题。

**解决方案**:

```json
// tsconfig.json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": false, // 允许隐式 any
    "strictNullChecks": false, // 关闭严格空值检查
    "skipLibCheck": true // 跳过库文件检查
  }
}
```

### Q12: Vite 代理配置不生效

**A**: 代理配置错误或目标服务器问题。

**解决方案**:

```typescript
// vite.config.ts
export default defineConfig({
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
        configure: (proxy, options) => {
          proxy.on('error', (err, req, res) => {
            console.log('proxy error', err);
          });
        },
      },
    },
  },
});
```

## 权限相关问题

### Q13: 登录后页面显示无权限访问

**A**: 权限配置或路由守卫问题。

**解决方案**:

```typescript
// 1. 检查用户权限数据
const accessStore = useAccessStore();
console.log('用户权限:', accessStore.accessCodes);

// 2. 检查路由权限配置
{
  path: '/dashboard',
  meta: {
    requiresAuth: true,
    roles: ['admin', 'user'], // 检查角色配置
  }
}

// 3. 检查路由守卫逻辑
router.beforeEach((to, from, next) => {
  const accessStore = useAccessStore();
  if (to.meta.requiresAuth && !accessStore.isLogin) {
    next('/login');
  } else {
    next();
  }
});
```

### Q14: 动态路由不显示

**A**: 动态路由生成或注册问题。

**解决方案**:

```typescript
// 1. 检查菜单数据结构
const menuData = [
  {
    path: '/system',
    component: 'Layout',
    children: [
      {
        path: 'user',
        component: 'system/user/index',
        meta: { title: '用户管理' },
      },
    ],
  },
];

// 2. 检查动态路由注册
const generateRoutes = (menus) => {
  return menus.map((menu) => ({
    ...menu,
    component: loadComponent(menu.component),
  }));
};

// 3. 添加到路由器
const dynamicRoutes = generateRoutes(menuData);
dynamicRoutes.forEach((route) => {
  router.addRoute(route);
});
```

## 性能相关问题

### Q15: 页面加载缓慢

**A**: 资源体积过大或网络请求过多。

**解决方案**:

```typescript
// 1. 启用路由懒加载
const routes = [
  {
    path: '/dashboard',
    component: () => import('@/views/dashboard/index.vue')
  }
];

// 2. 代码分割优化
// vite.config.ts
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['vue', 'vue-router'],
          ui: ['ant-design-vue'],
        }
      }
    }
  }
});

// 3. 启用压缩和缓存
// nginx.conf
gzip on;
gzip_types text/plain application/javascript text/css;
```

### Q16: 内存泄漏问题

**A**: 组件销毁时未清理事件监听或定时器。

**解决方案**:

```typescript
// Vue 3 Composition API
import { onBeforeUnmount } from 'vue';

export default {
  setup() {
    const timer = setInterval(() => {
      // 定时任务
    }, 1000);

    // 组件销毁时清理
    onBeforeUnmount(() => {
      clearInterval(timer);
    });

    // 事件监听器清理
    const handleResize = () => {};
    window.addEventListener('resize', handleResize);

    onBeforeUnmount(() => {
      window.removeEventListener('resize', handleResize);
    });
  },
};
```

## 数据请求问题

### Q17: 接口请求失败或超时

**A**: 网络配置或接口服务问题。

**解决方案**:

```typescript
// 1. 配置请求超时和重试
import { request } from '@vben/request';

const api = request.create({
  timeout: 10000, // 10秒超时
  retries: 3, // 重试3次
});

// 2. 添加请求拦截器
api.interceptors.request.use((config) => {
  console.log('请求配置:', config);
  return config;
});

// 3. 添加响应拦截器
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('请求错误:', error);
    return Promise.reject(error);
  },
);
```

### Q18: 跨域请求问题

**A**: CORS 配置或代理设置问题。

**解决方案**:

```typescript
// 1. 开发环境配置代理
// vite.config.ts
export default defineConfig({
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        secure: false
      }
    }
  }
});

// 2. 生产环境 Nginx 配置
// nginx.conf
location /api/ {
    proxy_pass http://backend/;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;

    # CORS 配置
    add_header Access-Control-Allow-Origin *;
    add_header Access-Control-Allow-Methods "GET,POST,PUT,DELETE,OPTIONS";
    add_header Access-Control-Allow-Headers "Content-Type,Authorization";
}
```

## 其他问题

### Q19: 如何调试微前端应用

**A**: 使用浏览器开发者工具和日志。

**解决方案**:

```typescript
// 1. 开启微前端调试模式
if (process.env.NODE_ENV === 'development') {
  window.microAppDebug = true;
}

// 2. 添加调试日志
microApp.start({
  lifeCycles: {
    created(e, appName) {
      console.log(`子应用 ${appName} 创建`);
    },
    mounted(e, appName) {
      console.log(`子应用 ${appName} 挂载完成`);
    },
  },
});

// 3. 查看应用状态
console.log('所有子应用:', microApp.getAllApps());
console.log('应用数据:', microApp.getData('web-antd'));
```

### Q20: 如何自定义主题

**A**: 修改 CSS 变量和组件样式。

**解决方案**:

```css
/* 1. 修改 CSS 变量 */
:root {
  --primary-color: #1890ff;
  --success-color: #52c41a;
  --warning-color: #faad14;
  --error-color: #f5222d;
}

/* 2. 覆盖组件样式 */
.ant-btn-primary {
  background-color: var(--primary-color);
  border-color: var(--primary-color);
}

/* 3. 使用 TailwindCSS 自定义 */
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#1890ff',
        secondary: '#52c41a',
      }
    }
  }
};
```

---

**如果遇到其他问题，请参考以下资源**:

- [项目 GitHub Issues](https://github.com/vbenjs/vue-vben-admin/issues)
- [官方文档](https://doc.vben.pro/)
- [Vue 3 官方文档](https://vuejs.org/)
- [Vite 官方文档](https://vitejs.dev/)
- [micro-app 官方文档](https://micro-zoe.github.io/micro-app/)

_持续更新中...如果您遇到新的问题，欢迎提交 Issue 或贡献解决方案。_
