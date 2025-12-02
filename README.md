# 后端服务

基于 Nitro 框架实现的飞书多维表格数据同步插件后端服务。

## 功能

- ✅ meta.json 接口：返回插件元信息
- ✅ 表结构接口（/api/table_meta）：返回数据源的表结构
- ✅ 表记录接口（/api/records）：返回数据源的记录数据
- ✅ 请求签名验证：验证请求来源

## 接口说明

### 1. meta.json

**路径**: `GET /meta.json`

返回插件的元信息，包括前端配置界面地址、接口路径等。

### 2. 表结构接口

**路径**: `POST /api/table_meta`

返回数据源的表结构信息，包括字段列表、字段类型等。

**请求头**:
- `X-Base-Request-Timestamp`: 请求时间戳
- `X-Base-Request-Nonce`: 随机数
- `X-Base-Signature`: 签名
- `Content-Type`: `application/json; charset=utf-8`

### 3. 表记录接口

**路径**: `POST /api/records`

返回数据源的记录数据，支持分页。

**请求头**: 同表结构接口

## 环境变量

创建 `.env` 文件（参考 `.env.example`）：

```env
SECRET_KEY=testBase
FRONTEND_URL=https://your-frontend-url.com
```

## 开发

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 构建
pnpm build

# 预览构建结果
pnpm preview
```

## 注意事项

1. **签名验证**: 所有接口（除了 meta.json）都需要进行签名验证
2. **HTTPS**: 部署时确保使用 HTTPS，否则浏览器会拦截
3. **超时限制**: 
   - meta.json 和 table_meta 接口超时时间为 10 秒
   - records 接口超时时间为 20 秒
4. **字段类型**: 参考文档中的字段类型枚举值
5. **分页**: records 接口需要实现分页逻辑，返回 `nextPageToken` 和 `hasMore`

