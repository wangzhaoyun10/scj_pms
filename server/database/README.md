# 数据库初始化说明

## 1. 创建数据库

```bash
# 使用psql连接PostgreSQL
psql -U postgres -p 5432

# 创建数据库
CREATE DATABASE scj_pms;

# 退出psql
\q
```

## 2. 初始化表结构

```bash
# 执行初始化SQL脚本
psql -U postgres -d scj_pms -f database/init.sql
```

## 3. 导入预设数据

```bash
# 执行预设数据SQL脚本
psql -U postgres -d scj_pms -f database/seed.sql
```

## 4. 验证数据

```bash
# 连接数据库
psql -U postgres -d scj_pms

# 查询用户数据
SELECT * FROM users;

# 查询项目数据
SELECT * FROM projects;

# 查询待办事项
SELECT * FROM todo_items;

# 退出
\q
```

## 5. 启动后端服务

```bash
cd server
npm run start:dev
```

## 6. 测试API

```bash
# 测试待办列表API
curl "http://localhost:3000/api/workbench/todos?role=leader"

# 测试项目API
curl "http://localhost:3000/api/workbench/followed-projects"

# 测试工时API
curl "http://localhost:3000/api/workbench/work-hours?type=leader&year=2024"

# 测试业绩API
curl "http://localhost:3000/api/workbench/performance?type=leader"
```

## 数据说明

### 用户数据
- 徐明华（总经理）- 拥有所有角色
- 张三（前端工程师）
- 李四（后端工程师）
- 王五（项目经理）
- 赵六（数据分析师）

### 项目数据
- 深圳地铁12号线智慧站点项目（1200万）
- 前海自贸区交通规划咨询（280万）
- 智慧城市大脑项目（850万）
- 深南大道智慧交通系统（600万）
- 龙岗大道改造工程设计（450万）
- 深圳湾口岸智慧通关系统（320万）

### 待办事项
- 工时审批、合同审批、投标审批
- 会议通知、里程碑审批

### 业绩数据
- 收款：2856.8万
- 成本：1923.5万
- 毛利额：933.3万
- 毛利率：32.7%
