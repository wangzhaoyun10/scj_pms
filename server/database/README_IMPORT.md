# 数据库表预设数据导入说明

## 📋 文件清单

已创建以下文件:

1. **create_new_tables.sql** - 新增表结构创建脚本
2. **seed_new_tables_fixed.sql** - 修复后的预设数据SQL文件
3. **import_new_data.sh** - 自动化导入脚本(Linux/Mac)

## 🔧 修复的问题

原SQL文件存在以下问题,已全部修复:

### 1. 数据引用问题
- ❌ 原问题: 引用了不存在的员工姓名"张建国"
- ✅ 已修复: 改为使用已存在的员工"徐明"

### 2. 部门名称问题
- ❌ 原问题: 引用了不存在的部门"智慧城市事业部"、"软件开发部"、"系统集成部"
- ✅ 已修复: 改为使用已存在的部门"研发部"、"产品部"、"测试部"、"项目管理部"

### 3. 合同编号问题
- ❌ 原问题: 合同编号使用"CONTRACT-2024-001"
- ✅ 已修复: 改为使用已存在的合同编号"HT-2024-001"

### 4. 客户名称问题
- ❌ 原问题: 客户名称使用"深圳市智慧城市管理局"
- ✅ 已修复: 改为使用已存在的客户"深圳市城市交通规划设计研究中心"

## 🚀 执行方法

### 方法一: 使用自动化脚本(Linux/Mac)

```bash
cd /Users/tone/Downloads/app_4jm82jyd8yn2n/server/database

# 修改数据库连接信息(如果需要)
vi import_new_data.sh

# 执行导入
./import_new_data.sh
```

### 方法二: 手动执行SQL(推荐)

#### 步骤1: 创建表结构

```bash
psql -h localhost -p 5432 -U postgres -d pms -f create_new_tables.sql
```

或者在PostgreSQL客户端中执行:

```sql
\i create_new_tables.sql
```

#### 步骤2: 导入预设数据

```bash
psql -h localhost -p 5432 -U postgres -d pms -f seed_new_tables_fixed.sql
```

或者在PostgreSQL客户端中执行:

```sql
\i seed_new_tables_fixed.sql
```

### 方法三: 使用pgAdmin或其他GUI工具

1. 打开pgAdmin
2. 连接到数据库
3. 打开Query Tool
4. 打开并执行 `create_new_tables.sql`
5. 打开并执行 `seed_new_tables_fixed.sql`

## 📊 导入数据统计

成功导入后,将包含以下数据:

| 表名 | 中文名 | 数据量 |
|------|--------|--------|
| production_setup_forms | 生产立项单 | 3条 |
| stage_confirmation_forms | 阶段确认单 | 4条 |
| external_review_forms | 外部会议评审 | 2条 |
| revenue_confirmation_forms | 收入确认单 | 3条 |
| value_allocation_forms | 产值分配单 | 3条 |
| project_value_departments | 产值参与部门 | 4条 |
| project_contracts | 项目关联合同 | 2条 |

**总计**: 21条记录

## ⚠️ 注意事项

### 1. 前置条件

执行前请确保:
- ✅ 已执行 `seed_project_space.sql` (基础数据已存在)
- ✅ 数据库中存在以下基础数据:
  - 项目: proj-001
  - 员工: emp-001, emp-002, emp-003
  - 部门: dept-001, dept-002, dept-003, dept-004
  - 客户: cust-001, cust-002
  - 合同: cont-001, cont-002
  - 里程碑: pm-001, pm-002, pm-003, pm-004, pm-006
  - 收入计划: rp-001, rp-002, rp-003

### 2. 数据依赖关系

```
projects (proj-001)
    ├── production_setup_forms (生产立项单)
    ├── stage_confirmation_forms (阶段确认单) → project_milestones
    ├── external_review_forms (外部会议评审) → project_milestones
    ├── revenue_confirmation_forms (收入确认单) → project_revenue_plans
    ├── value_allocation_forms (产值分配单) → project_revenue_plans
    ├── project_value_departments (产值参与部门) → departments
    └── project_contracts (项目关联合同) → contracts
```

### 3. 如果遇到错误

#### 错误1: 表已存在
```
ERROR: relation "production_setup_forms" already exists
```
**解决**: 表已创建,可以跳过创建步骤,直接导入数据

#### 错误2: 外键约束失败
```
ERROR: insert or update on table "xxx" violates foreign key constraint
```
**解决**: 检查基础数据是否存在,先执行 `seed_project_space.sql`

#### 错误3: 数据库连接失败
```
ERROR: could not connect to server
```
**解决**: 
- 检查PostgreSQL服务是否启动
- 检查数据库连接信息是否正确
- 检查防火墙设置

## 🔍 验证数据

导入完成后,可以执行以下SQL验证:

```sql
-- 查看各表数据量
SELECT 'production_setup_forms' as table_name, COUNT(*) as count FROM production_setup_forms
UNION ALL
SELECT 'stage_confirmation_forms', COUNT(*) FROM stage_confirmation_forms
UNION ALL
SELECT 'external_review_forms', COUNT(*) FROM external_review_forms
UNION ALL
SELECT 'revenue_confirmation_forms', COUNT(*) FROM revenue_confirmation_forms
UNION ALL
SELECT 'value_allocation_forms', COUNT(*) FROM value_allocation_forms
UNION ALL
SELECT 'project_value_departments', COUNT(*) FROM project_value_departments
UNION ALL
SELECT 'project_contracts', COUNT(*) FROM project_contracts;
```

预期结果:
```
table_name                   | count
------------------------------+------
production_setup_forms        |     3
stage_confirmation_forms      |     4
external_review_forms         |     2
revenue_confirmation_forms    |     3
value_allocation_forms        |     3
project_value_departments     |     4
project_contracts             |     2
```

## 📝 数据示例

### 生产立项单示例
```json
{
  "projectName": "智慧园区综合集成项目",
  "projectManager": "徐明",
  "totalBudget": 5800000,
  "milestones": [
    {"name": "项目启动", "budget": 50000},
    {"name": "需求调研", "budget": 150000}
  ]
}
```

### 产值分配明细示例
```json
[
  {"department": "研发部", "rate": 40, "amount": 464000},
  {"department": "产品部", "rate": 30, "amount": 348000},
  {"department": "测试部", "rate": 20, "amount": 232000},
  {"department": "项目管理部", "rate": 10, "amount": 116000}
]
```

## 🎯 下一步

数据导入成功后:

1. ✅ 刷新前端页面,查看左侧菜单
2. ✅ 点击新增菜单项,查看页面显示
3. ✅ 验证数据是否正确显示
4. ✅ 测试各项功能操作

---

**创建时间**: 2024年3月28日
**文件位置**: `/server/database/`
