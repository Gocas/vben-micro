# API 接口文档

## 接口概述

本文档描述了 Vue Vben Admin 微前端系统的 API 接口规范，包括认证接口、用户管理、权限管理、系统管理等模块的接口定义。

## 接口基础信息

### 基础地址

- **开发环境**: `http://localhost:5320`
- **生产环境**: `https://api.yourdomain.com`

### 请求格式

- **Content-Type**: `application/json`
- **字符编码**: `UTF-8`
- **请求方法**: GET, POST, PUT, DELETE

### 响应格式

```typescript
interface ApiResponse<T = any> {
  code: number;          // 状态码
  message: string;       // 消息
  data: T;              // 数据
  timestamp: number;    // 时间戳
}

// 成功响应
{
  "code": 0,
  "message": "success",
  "data": { ... },
  "timestamp": 1640995200000
}

// 错误响应
{
  "code": 1001,
  "message": "参数错误",
  "data": null,
  "timestamp": 1640995200000
}
```

### 状态码规范

| 状态码 | 说明           |
| ------ | -------------- |
| 0      | 成功           |
| 1001   | 参数错误       |
| 1002   | 数据不存在     |
| 2001   | 未授权         |
| 2002   | 权限不足       |
| 2003   | Token 过期     |
| 5000   | 服务器内部错误 |

## 认证接口

### 1. 用户登录

```http
POST /auth/login
```

**请求参数**:

```typescript
interface LoginParams {
  username: string; // 用户名
  password: string; // 密码
  captcha?: string; // 验证码
}
```

**响应数据**:

```typescript
interface LoginResponse {
  accessToken: string; // 访问令牌
  refreshToken: string; // 刷新令牌
  expires: number; // 过期时间(秒)
}
```

**示例**:

```bash
curl -X POST http://localhost:5320/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "password": "123456"
  }'
```

### 2. 刷新令牌

```http
POST /auth/refresh
```

**请求参数**:

```typescript
interface RefreshParams {
  refreshToken: string; // 刷新令牌
}
```

**响应数据**:

```typescript
interface RefreshResponse {
  accessToken: string; // 新的访问令牌
  expires: number; // 过期时间(秒)
}
```

### 3. 用户登出

```http
POST /auth/logout
```

**请求头**:

```
Authorization: Bearer {accessToken}
```

**响应**: 无数据

### 4. 获取验证码

```http
GET /auth/codes
```

**响应数据**:

```typescript
interface CaptchaResponse {
  captcha: string; // 验证码图片(base64)
  key: string; // 验证码key
}
```

## 用户管理接口

### 1. 获取用户信息

```http
GET /user/info
```

**请求头**:

```
Authorization: Bearer {accessToken}
```

**响应数据**:

```typescript
interface UserInfo {
  id: string; // 用户ID
  username: string; // 用户名
  nickname: string; // 昵称
  email?: string; // 邮箱
  phone?: string; // 手机号
  avatar?: string; // 头像
  roles: string[]; // 角色列表
  permissions: string[]; // 权限列表
  deptId?: string; // 部门ID
  deptName?: string; // 部门名称
  createTime: string; // 创建时间
  updateTime: string; // 更新时间
}
```

### 2. 更新用户信息

```http
PUT /user/info
```

**请求参数**:

```typescript
interface UpdateUserParams {
  nickname?: string; // 昵称
  email?: string; // 邮箱
  phone?: string; // 手机号
  avatar?: string; // 头像
}
```

### 3. 修改密码

```http
PUT /user/password
```

**请求参数**:

```typescript
interface ChangePasswordParams {
  oldPassword: string; // 原密码
  newPassword: string; // 新密码
}
```

## 菜单接口

### 1. 获取菜单列表

```http
GET /menu/all
```

**请求头**:

```
Authorization: Bearer {accessToken}
```

**响应数据**:

```typescript
interface MenuItem {
  id: string; // 菜单ID
  parentId?: string; // 父菜单ID
  name: string; // 菜单名称
  path: string; // 路由路径
  component?: string; // 组件路径
  icon?: string; // 图标
  sort: number; // 排序
  type: 'menu' | 'button'; // 类型
  permission?: string; // 权限标识
  visible: boolean; // 是否可见
  children?: MenuItem[]; // 子菜单
}
```

## 系统管理接口

### 1. 部门管理

#### 获取部门列表

```http
GET /system/dept/list
```

**响应数据**:

```typescript
interface DeptInfo {
  id: string; // 部门ID
  parentId?: string; // 父部门ID
  name: string; // 部门名称
  code: string; // 部门编码
  leader?: string; // 负责人
  phone?: string; // 联系电话
  email?: string; // 邮箱
  sort: number; // 排序
  status: 'active' | 'inactive'; // 状态
  children?: DeptInfo[]; // 子部门
}
```

#### 创建部门

```http
POST /system/dept
```

#### 更新部门

```http
PUT /system/dept/{id}
```

#### 删除部门

```http
DELETE /system/dept/{id}
```

### 2. 角色管理

#### 获取角色列表

```http
GET /system/role/list
```

**查询参数**:

```typescript
interface RoleQuery {
  page?: number; // 页码
  pageSize?: number; // 页大小
  name?: string; // 角色名称
  status?: 'active' | 'inactive'; // 状态
}
```

**响应数据**:

```typescript
interface RoleInfo {
  id: string; // 角色ID
  name: string; // 角色名称
  code: string; // 角色编码
  description?: string; // 描述
  permissions: string[]; // 权限列表
  status: 'active' | 'inactive'; // 状态
  createTime: string; // 创建时间
  updateTime: string; // 更新时间
}

interface RoleListResponse {
  list: RoleInfo[]; // 角色列表
  total: number; // 总数
  page: number; // 当前页
  pageSize: number; // 页大小
}
```

#### 创建角色

```http
POST /system/role
```

#### 更新角色

```http
PUT /system/role/{id}
```

#### 删除角色

```http
DELETE /system/role/{id}
```

### 3. 用户管理

#### 获取用户列表

```http
GET /system/user/list
```

**查询参数**:

```typescript
interface UserQuery {
  page?: number; // 页码
  pageSize?: number; // 页大小
  username?: string; // 用户名
  nickname?: string; // 昵称
  deptId?: string; // 部门ID
  status?: 'active' | 'inactive'; // 状态
}
```

#### 创建用户

```http
POST /system/user
```

**请求参数**:

```typescript
interface CreateUserParams {
  username: string; // 用户名
  nickname: string; // 昵称
  password: string; // 密码
  email?: string; // 邮箱
  phone?: string; // 手机号
  deptId?: string; // 部门ID
  roleIds: string[]; // 角色ID列表
}
```

#### 更新用户

```http
PUT /system/user/{id}
```

#### 删除用户

```http
DELETE /system/user/{id}
```

## 文件上传接口

### 1. 上传文件

```http
POST /upload/file
```

**请求格式**: `multipart/form-data`

**请求参数**:

- `file`: 文件对象
- `type`: 文件类型 (image, document, video)

**响应数据**:

```typescript
interface UploadResponse {
  url: string; // 文件访问地址
  filename: string; // 文件名
  size: number; // 文件大小
  type: string; // 文件类型
}
```

### 2. 上传图片

```http
POST /upload/image
```

**响应数据**:

```typescript
interface ImageUploadResponse {
  url: string; // 图片访问地址
  thumbnail?: string; // 缩略图地址
  width: number; // 图片宽度
  height: number; // 图片高度
}
```

## 数据字典接口

### 1. 获取字典数据

```http
GET /dict/{type}
```

**路径参数**:

- `type`: 字典类型

**响应数据**:

```typescript
interface DictItem {
  label: string; // 显示标签
  value: string | number; // 字典值
  color?: string; // 颜色
  disabled?: boolean; // 是否禁用
}
```

## 统计接口

### 1. 获取仪表盘数据

```http
GET /dashboard/stats
```

**响应数据**:

```typescript
interface DashboardStats {
  userCount: number; // 用户总数
  roleCount: number; // 角色总数
  deptCount: number; // 部门总数
  onlineCount: number; // 在线用户数
  todayLoginCount: number; // 今日登录数
  totalLoginCount: number; // 总登录数
}
```

### 2. 获取访问统计

```http
GET /dashboard/visits
```

**查询参数**:

```typescript
interface VisitQuery {
  startDate: string; // 开始日期
  endDate: string; // 结束日期
  type: 'day' | 'week' | 'month'; // 统计类型
}
```

**响应数据**:

```typescript
interface VisitStats {
  date: string; // 日期
  pv: number; // 页面访问量
  uv: number; // 独立访客数
  ip: number; // 独立IP数
}
```

## 错误处理

### 错误码说明

```typescript
const ERROR_CODES = {
  SUCCESS: 0, // 成功
  PARAM_ERROR: 1001, // 参数错误
  DATA_NOT_FOUND: 1002, // 数据不存在
  DATA_EXISTS: 1003, // 数据已存在
  UNAUTHORIZED: 2001, // 未授权
  FORBIDDEN: 2002, // 权限不足
  TOKEN_EXPIRED: 2003, // Token过期
  TOKEN_INVALID: 2004, // Token无效
  SERVER_ERROR: 5000, // 服务器错误
  DATABASE_ERROR: 5001, // 数据库错误
  NETWORK_ERROR: 5002, // 网络错误
} as const;
```

### 错误响应示例

```json
{
  "code": 2001,
  "message": "未授权访问",
  "data": null,
  "timestamp": 1640995200000
}
```

## 接口测试

### 使用 Postman

1. 导入环境变量:

   ```json
   {
     "name": "Vben Admin API",
     "values": [
       {
         "key": "baseUrl",
         "value": "http://localhost:5320"
       },
       {
         "key": "token",
         "value": ""
       }
     ]
   }
   ```

2. 设置请求头:
   ```
   Authorization: Bearer {{token}}
   Content-Type: application/json
   ```

### 使用 curl

```bash
# 登录获取 token
TOKEN=$(curl -s -X POST http://localhost:5320/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"123456"}' \
  | jq -r '.data.accessToken')

# 使用 token 请求接口
curl -X GET http://localhost:5320/user/info \
  -H "Authorization: Bearer $TOKEN"
```

## 接口版本管理

### 版本规范

- **当前版本**: v1
- **版本前缀**: `/api/v1`
- **兼容性**: 向后兼容

### 版本升级

当需要升级 API 版本时，遵循以下规则：

1. 新增字段：向后兼容
2. 修改字段：新版本接口
3. 删除字段：废弃警告 → 新版本

---

_本 API 文档描述了系统的主要接口规范，实际开发中请参考最新的接口定义。_
