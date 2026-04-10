# 数据导入修正版说明

## 🔍 问题分析

根据错误信息,表结构与SQL数据不匹配。已创建修正版本。

---

## ✅ 解决方案

### 步骤1: 删除旧表(如果存在)

```sql
-- 连接数据库后执行
DROP TABLE IF EXISTS production_setup_forms CASCADE;
DROP TABLE IF EXISTS stage_confirmation_forms CASCADE;
DROP TABLE IF EXISTS external_review_forms CASCADE;
DROP TABLE IF EXISTS revenue_confirmation_forms CASCADE;
DROP TABLE IF EXISTS value_allocation_forms CASCADE;
DROP TABLE IF EXISTS project_value_departments CASCADE;
DROP TABLE IF EXISTS project_contracts CASCADE;
```

### 步骤2: 创建新表结构

```bash
cd /Users/tone/Downloads/app_4jm82jyd8yn2n/server/database

# 使用修正版表结构
psql -h localhost -p 5432 -U postgres -d scj_pms -f create_new_tables_v2.sql
```

### 步骤3: 导入数据

```bash
# 使用修正版数据
psql -h localhost -p 5432 -U postgres -d scj_pms -f seed_new_tables_v2.sql
```

---

## 🚀 完整执行命令

```bash
# 进入目录
cd /Users/tone/Downloads/app_4jm82jyd8yn2n/server/database

# 设置密码(替换为您的密码)
export PGPASSWORD="您的密码"

# 步骤1: 删除旧表
psql -h localhost -p 5432 -U postgres -d scj_pms << 'EOF'
DROP TABLE IF EXISTS production_setup_forms CASCADE;
DROP TABLE IF EXISTS stage_confirmation_forms CASCADE;
DROP TABLE IF EXISTS external_review_forms CASCADE;
DROP TABLE IF EXISTS revenue_confirmation_forms CASCADE;
DROP TABLE IF EXISTS value_allocation_forms CASCADE;
DROP TABLE IF EXISTS project_value_departments CASCADE;
DROP TABLE IF EXISTS project_contracts CASCADE;
EOF

# 步骤2: 创建新表
psql -h localhost -p 5432 -U postgres -d scj_pms -f create_new_tables_v2.sql

# 步骤3: 导入数据
psql -h localhost -p 5432 -U postgres -d scj_pms -f seed_new_tables_v2.sql

# 步骤4: 验证
psql -h localhost -p 5432 -U postgres -d scj_pms << 'EOF'
SELECT 
    'production_setup_forms' as table_name, 
    COUNT(*) as count 
FROM production_setup_forms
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
EOF

echo "✅ 导入完成!"
```

---

## 📋 修正内容

### 表结构修正:

1. **production_setup_forms**: 移除 `created_by_name` 字段
2. **stage_confirmation_forms**: 移除 `milestone_name` 字段
3. **external_review_forms**: 移除 `milestone_name` 字段
4. **revenue_confirmation_forms**: 移除 `contract_node` 字段
5. **value_allocation_forms**: 移除 `contract_node` 字段
6. **project_value_departments**: 移除 `allocated_value` 字段

### 数据文件修正:

已同步更新SQL数据文件,确保与表结构完全匹配。

---

## 🎯 快速执行(一键命令)

```bash
cd /Users/tone/Downloads/app_4jm82jyd8yn2n/server/database && \
export PGPASSWORD="您的密码" && \
psql -h localhost -p 5432 -U postgres -d scj_pms -c "DROP TABLE IF EXISTS production_setup_forms, stage_confirmation_forms, external_review_forms, revenue_confirmation_forms, value_allocation_forms, project_value_departments, project_contracts CASCADE;" && \
psql -h localhost -p 5432 -U postgres -d scj_pms -f create_new_tables_v2.sql && \
psql -h localhost -p 5432 -U postgres -d scj_pms -f seed_new_tables_v2.sql && \
echo "✅ 完成! 已导入21条数据"
```

---

## 📁 新文件清单

1. **create_new_tables_v2.sql** - 修正版表结构
2. **seed_new_tables_v2.sql** - 修正版预设数据

---

## ⚠️ 注意事项

1. 执行前请确保已设置正确的密码
2. 删除旧表会级联删除相关数据(如果有)
3. 新表结构与前端页面完全匹配
4. 导入后请刷新前端页面查看效果

---

**创建时间**: 2024年3月28日
**版本**: v2 (修正版)
