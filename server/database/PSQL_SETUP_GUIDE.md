# PostgreSQL 命令配置指南

## 🔍 问题诊断

您已安装 PostgreSQL 18,但 `psql` 命令无法使用。这是因为 PostgreSQL 的 bin 目录没有添加到系统 PATH 中。

**PostgreSQL 安装位置**: `/Library/PostgreSQL/18/`

---

## ✅ 解决方案

### 方案一: 临时配置(快速使用)

在当前终端会话中临时添加 PATH:

```bash
# 方法1: 使用配置脚本
cd /Users/tone/Downloads/app_4jm82jyd8yn2n/server/database
source setup_psql_path.sh

# 方法2: 直接执行
export PATH="/Library/PostgreSQL/18/bin:$PATH"

# 验证
psql --version
```

**优点**: 立即生效
**缺点**: 关闭终端后失效

---

### 方案二: 永久配置(推荐)

将 PostgreSQL 永久添加到系统 PATH:

```bash
# 添加到 zsh 配置文件
echo 'export PATH="/Library/PostgreSQL/18/bin:$PATH"' >> ~/.zshrc

# 重新加载配置
source ~/.zshrc

# 验证
psql --version
```

**优点**: 永久生效,每次打开终端都可用
**缺点**: 需要修改配置文件

---

### 方案三: 使用完整路径

直接使用完整路径执行命令:

```bash
# 使用完整路径
/Library/PostgreSQL/18/bin/psql --version

# 创建数据库
/Library/PostgreSQL/18/bin/createdb pms

# 执行 SQL 文件
/Library/PostgreSQL/18/bin/psql -d pms -f create_new_tables.sql
```

**优点**: 不需要修改任何配置
**缺点**: 命令较长

---

### 方案四: 创建别名

为常用命令创建别名:

```bash
# 添加别名到 zsh 配置
echo 'alias psql="/Library/PostgreSQL/18/bin/psql"' >> ~/.zshrc
echo 'alias createdb="/Library/PostgreSQL/18/bin/createdb"' >> ~/.zshrc
echo 'alias pg_dump="/Library/PostgreSQL/18/bin/pg_dump"' >> ~/.zshrc

# 重新加载
source ~/.zshrc

# 验证
psql --version
```

---

## 🚀 快速执行数据导入

### 步骤1: 配置 PATH

```bash
# 选择方案二(永久配置)
echo 'export PATH="/Library/PostgreSQL/18/bin:$PATH"' >> ~/.zshrc
source ~/.zshrc
```

### 步骤2: 验证 psql

```bash
psql --version
# 应该输出: psql (PostgreSQL) 18.x
```

### 步骤3: 执行数据导入

```bash
cd /Users/tone/Downloads/app_4jm82jyd8yn2n/server/database

# 创建表结构
psql -U postgres -d pms -f create_new_tables.sql

# 导入预设数据
psql -U postgres -d pms -f seed_new_tables_fixed.sql
```

---

## 📋 PostgreSQL 18 可用命令

配置后可使用以下命令:

| 命令 | 说明 |
|------|------|
| psql | PostgreSQL 命令行客户端 |
| createdb | 创建数据库 |
| dropdb | 删除数据库 |
| createuser | 创建用户 |
| dropuser | 删除用户 |
| pg_dump | 备份数据库 |
| pg_restore | 恢复数据库 |
| pg_config | PostgreSQL 配置信息 |
| pg_ctl | PostgreSQL 服务控制 |
| initdb | 初始化数据库集群 |

---

## 🔧 常见问题

### 问题1: 权限被拒绝

```bash
# 错误信息
psql: could not connect to server: Permission denied

# 解决方案
# 使用 sudo 或检查 PostgreSQL 服务是否运行
sudo -u postgres psql
```

### 问题2: 连接失败

```bash
# 错误信息
psql: could not connect to server: Connection refused

# 解决方案
# 启动 PostgreSQL 服务
# 方法1: 使用 macOS 系统偏好设置
# 打开 "系统偏好设置" -> "PostgreSQL 18" -> 启动服务

# 方法2: 使用命令行
sudo /Library/PostgreSQL/18/bin/pg_ctl -D /Library/PostgreSQL/18/data start
```

### 问题3: 密码问题

```bash
# 如果提示输入密码
psql -U postgres -d pms

# 默认密码通常是 "postgres" 或安装时设置的密码
```

---

## 🎯 推荐操作流程

```bash
# 1. 配置 PATH (永久)
echo 'export PATH="/Library/PostgreSQL/18/bin:$PATH"' >> ~/.zshrc
source ~/.zshrc

# 2. 验证
psql --version

# 3. 测试连接
psql -U postgres -l

# 4. 执行数据导入
cd /Users/tone/Downloads/app_4jm82jyd8yn2n/server/database
psql -U postgres -d pms -f create_new_tables.sql
psql -U postgres -d pms -f seed_new_tables_fixed.sql

# 5. 验证数据
psql -U postgres -d pms -c "SELECT COUNT(*) FROM production_setup_forms;"
```

---

## 📞 需要帮助?

如果遇到问题,请提供:
1. 错误信息
2. PostgreSQL 版本: `psql --version`
3. 服务状态: `psql -U postgres -l`

---

**创建时间**: 2024年3月28日
**PostgreSQL 版本**: 18
**安装位置**: `/Library/PostgreSQL/18/`
