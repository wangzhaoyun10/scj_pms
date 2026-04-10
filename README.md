# 深城交项目运营管理平台

基于金蝶云苍穹平台的项目运营管理系统，采用单体微服务架构，专注于业务功能开发。

## 技术栈

### 前端
- React 18.x
- TypeScript 5.x
- Ant Design 5.x (保持原型图界面风格)
- Redux Toolkit / Zustand
- React Router 6.x
- Vite 5.x
- ECharts 5.x

### 后端
- NestJS 10.x
- TypeScript 5.x
- TypeORM
- PostgreSQL
- Redis
- Swagger/OpenAPI

## 项目结构

```
deep-transport-pms/
├── client/                 # 前端项目
│   ├── src/
│   │   ├── api/           # API接口
│   │   ├── components/    # 组件
│   │   ├── pages/         # 页面
│   │   ├── router/        # 路由
│   │   ├── store/         # 状态管理
│   │   ├── styles/        # 样式
│   │   └── types/         # 类型定义
│   └── package.json
├── server/                # 后端项目
│   ├── src/
│   │   ├── modules/       # 业务模块
│   │   │   ├── project/   # 项目管理
│   │   │   ├── sales/     # 销售管理
│   │   │   ├── timesheet/ # 工时管理
│   │   │   ├── quality/   # 质量管理
│   │   │   ├── finance/   # 财务管理
│   │   │   └── workflow/  # 工作流
│   │   ├── common/        # 公共模块
│   │   ├── config/        # 配置
│   │   └── main.ts
│   └── package.json
├── .env.example           # 环境配置示例
├── package.json           # 根package.json
└── README.md
```

## 快速开始

### 1. 环境要求

- Node.js >= 18.0.0
- npm >= 9.0.0
- PostgreSQL >= 14
- Redis >= 6

### 2. 安装依赖

```bash
# 安装所有依赖
npm run install:all

# 或者分别安装
npm run install:client
npm run install:server
```

### 3. 配置环境变量

```bash
# 复制环境配置文件
cp .env.example .env

# 根据实际情况修改 .env 文件中的配置
```

### 4. 数据库初始化

```bash
# 创建数据库
createdb scj_pms

# 运行数据库迁移（如果有的话）
cd server
npm run typeorm migration:run
```

### 5. 启动开发服务器

```bash
# 同时启动前后端服务
npm run dev

# 或者分别启动
npm run dev:server  # 启动后端服务 (http://localhost:3000)
npm run dev:client  # 启动前端服务 (http://localhost:5173)
```

### 6. 访问系统

- 前端地址: http://localhost:5173
- 后端地址: http://localhost:3000
- API文档: http://localhost:3000/api-docs

## 构建部署

### 构建生产版本

```bash
# 构建前后端
npm run build

# 或者分别构建
npm run build:client
npm run build:server
```

### 启动生产服务

```bash
# 启动后端服务（前端已构建为静态文件）
npm start
```

## 开发指南

### 前端开发

- 组件开发遵循React Hooks规范
- 使用TypeScript进行类型检查
- 保持原型图的极简黑白界面风格
- 使用Ant Design组件库

### 后端开发

- 模块化开发，每个业务模块独立
- 使用TypeORM进行数据库操作
- 遵循RESTful API设计规范
- 使用Swagger生成API文档

## 平台集成

本项目基于金蝶云苍穹平台，直接使用平台提供的基础能力：

- **用户权限体系**: 平台统一用户管理和权限控制
- **文件服务**: 平台文件上传、下载、预览能力
- **工作流引擎**: 平台工作流引擎进行流程管理
- **数据权限**: 平台数据权限过滤机制
- **消息通知**: 平台消息通知功能
- **日志审计**: 平台日志和审计能力

## 界面风格

系统保持原型图的极简黑白配色风格：

- **背景色**: `#000000` 或 `#121212` (深灰)
- **文字/边框色**: `#FFFFFF` (纯白)
- **布局**: 2行×4列网格化布局
- **组件**: 矩形容器，直角无圆角
- **字体**: 无衬线字体 (PingFang SC, Microsoft YaHei)

## 测试

```bash
# 运行所有测试
npm test

# 运行前端测试
npm run test:client

# 运行后端测试
npm run test:server
```

## 代码规范

```bash
# 代码检查
npm run lint

# 代码格式化
npm run format
```

## 常见问题

### 1. 数据库连接失败

检查 `.env` 文件中的数据库配置是否正确，确保数据库服务已启动。

### 2. Redis连接失败

检查 `.env` 文件中的Redis配置是否正确，确保Redis服务已启动。

### 3. 前端API请求失败

检查 `.env` 文件中的 `REACT_APP_API_BASE_URL` 配置是否正确。

## 许可证

MIT

## 联系方式

- 项目名称: 深城交项目运营管理平台
- 技术支持: Deep Transport Team