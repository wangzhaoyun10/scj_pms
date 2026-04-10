# 数据库初始化指南

## 🎯 快速开始

由于你的PostgreSQL是通过应用程序安装的，请使用以下方式初始化数据库：

---

## 方式1：使用 SQL Shell (psql) 【推荐】

### 步骤1：打开SQL Shell
1. 打开 Finder（访达）
2. 进入"应用程序"文件夹
3. 找到"PostgreSQL 18"文件夹
4. 双击打开"SQL Shell (psql).app"

### 步骤2：连接数据库
在打开的终端窗口中，按照提示输入：
```
Server [localhost]: 直接按回车
Database [postgres]: 直接按回车
Port [5432]: 直接按回车
Username [postgres]: 直接按回车
Password: 输入 888888
```

### 步骤3：创建数据库
连接成功后，你会看到 `postgres=#` 提示符，输入以下命令：

```sql
-- 创建数据库
CREATE DATABASE scj_pms;

-- 连接到数据库
\c scj_pms

-- 初始化表结构
\i /Users/tone/Downloads/app_4jm82jyd8yn2n/server/database/init.sql

-- 导入预设数据
\i /Users/tone/Downloads/app_4jm82jyd8yn2n/server/database/seed.sql

-- 验证数据
SELECT * FROM users;
SELECT * FROM projects;

-- 退出
\q
```

---

## 方式2：使用 pgAdmin 4 【图形化界面】

### 步骤1：打开pgAdmin 4
1. 打开 Finder（访达）
2. 进入"应用程序"文件夹
3. 找到"PostgreSQL 18"文件夹
4. 双击打开"pgAdmin 4.app"

### 步骤2：连接服务器
1. 在左侧树形菜单中，展开"Servers"
2. 右键点击"PostgreSQL 18" -> "Connect"
3. 输入密码：888888

### 步骤3：创建数据库
1. 右键点击"Databases" -> "Create" -> "Database"
2. 在"General"标签页中：
   - Database: scj_pms
   - Owner: postgres
3. 点击"Save"

### 步骤4：执行SQL脚本
1. 在左侧选择"scj_pms"数据库
2. 点击工具栏的"Query Tool"按钮
3. 打开文件 `/Users/tone/Downloads/app_4jm82jyd8yn2n/server/database/init.sql`
4. 点击"Execute"按钮（或按F5）
5. 打开文件 `/Users/tone/Downloads/app_4jm82jyd8yn2n/server/database/seed.sql`
6. 点击"Execute"按钮

---

## 方式3：使用命令行（如果psql在PATH中）

```bash
# 设置密码环境变量
export PGPASSWORD=888888

# 创建数据库
psql -U postgres -c "CREATE DATABASE scj_pms;"

# 初始化表结构
psql -U postgres -d scj_pms -f /Users/tone/Downloads/app_4jm82jyd8yn2n/server/database/init.sql

# 导入预设数据
psql -U postgres -d scj_pms -f /Users/tone/Downloads/app_4jm82jyd8yn2n/server/database/seed.sql
```

---

## ✅ 验证数据库

使用SQL Shell或pgAdmin执行以下查询：

```sql
-- 查看用户数据
SELECT id, username, real_name, department FROM users;

-- 查看项目数据
SELECT id, project_name, contract_amount/10000 as contract_wan FROM projects;

-- 查看待办事项
SELECT id, type, project_name, urgency FROM todo_items;

-- 查看业绩数据
SELECT metric_name, metric_value, metric_unit FROM performance_metrics;
```

---

## 🚀 启动服务

数据库初始化完成后：

### 1. 启动后端服务
```bash
cd /Users/tone/Downloads/app_4jm82jyd8yn2n/server
npm run start:dev
```

### 2. 启动前端服务
```bash
cd /Users/tone/Downloads/app_4jm82jyd8yn2n/client
npm run dev
```

### 3. 访问工作台
打开浏览器访问：http://localhost:5173/

---

## 📊 预设数据说明

### 用户数据（5个）
- 徐明华（总经理）- 拥有所有角色
- 张三（前端工程师）
- 李四（后端工程师）
- 王五（项目经理）
- 赵六（数据分析师）

### 项目数据（6个）
- 深圳地铁12号线智慧站点项目（1200万）
- 前海自贸区交通规划咨询（280万）
- 智慧城市大脑项目（850万）
- 深南大道智慧交通系统（600万）
- 龙岗大道改造工程设计（450万）
- 深圳湾口岸智慧通关系统（320万）

### 待办事项（5条）
- 工时审批、合同审批、投标审批
- 会议通知、里程碑审批

### 业绩数据（8个指标）
- 收款：2856.8万
- 成本：1923.5万
- 毛利额：933.3万
- 毛利率：32.7%

---

## ❓ 常见问题

### Q: 连接数据库时提示密码错误？
A: 确保使用正确的密码：888888

### Q: 创建数据库时提示已存在？
A: 数据库已创建，可以跳过此步骤，直接执行后续SQL脚本

### Q: 执行SQL脚本时提示文件找不到？
A: 确保路径正确，可以使用绝对路径：
```
\i /Users/tone/Downloads/app_4jm82jyd8yn2n/server/database/init.sql
```

### Q: 后端启动失败？
A: 检查.env文件中的数据库配置是否正确：
```
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=888888
DB_DATABASE=scj_pms
```
