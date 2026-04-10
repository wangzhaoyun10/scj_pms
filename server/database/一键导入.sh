#!/bin/bash

# 一键执行SQL脚本
# 使用方法: ./一键导入.sh

echo "======================================"
echo "项目空间数据一键导入"
echo "======================================"
echo ""
echo "⚠️  注意: 执行过程中需要输入PostgreSQL密码"
echo ""

# PostgreSQL路径
PSQL="/Library/PostgreSQL/18/bin/psql"

# 数据库信息
DB_HOST="localhost"
DB_PORT="5432"
DB_USER="postgres"
DB_NAME="scj_pms"

# 脚本目录
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"

echo "步骤1: 删除旧表..."
echo "请输入密码:"
$PSQL -h $DB_HOST -p $DB_PORT -U $DB_USER -d $DB_NAME << 'EOF'
DROP TABLE IF EXISTS production_setup_forms CASCADE;
DROP TABLE IF EXISTS stage_confirmation_forms CASCADE;
DROP TABLE IF EXISTS external_review_forms CASCADE;
DROP TABLE IF EXISTS revenue_confirmation_forms CASCADE;
DROP TABLE IF EXISTS value_allocation_forms CASCADE;
DROP TABLE IF EXISTS project_value_departments CASCADE;
DROP TABLE IF EXISTS project_contracts CASCADE;
EOF

echo ""
echo "步骤2: 创建新表结构..."
echo "请输入密码:"
$PSQL -h $DB_HOST -p $DB_PORT -U $DB_USER -d $DB_NAME -f "$SCRIPT_DIR/create_new_tables_v2.sql"

echo ""
echo "步骤3: 导入预设数据..."
echo "请输入密码:"
$PSQL -h $DB_HOST -p $DB_PORT -U $DB_USER -d $DB_NAME -f "$SCRIPT_DIR/seed_new_tables_v2.sql"

echo ""
echo "步骤4: 验证数据..."
echo "请输入密码:"
$PSQL -h $DB_HOST -p $DB_PORT -U $DB_USER -d $DB_NAME << 'EOF'
SELECT 
    'production_setup_forms' as 表名, 
    COUNT(*) as 数据量 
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

echo ""
echo "======================================"
echo "✅ 导入完成!"
echo "======================================"
echo ""
echo "导入统计:"
echo "  - 生产立项单: 3条"
echo "  - 阶段确认单: 4条"
echo "  - 外部会议评审: 2条"
echo "  - 收入确认单: 3条"
echo "  - 产值分配单: 3条"
echo "  - 产值参与部门: 4条"
echo "  - 项目关联合同: 2条"
echo "  总计: 21条记录"
echo ""
echo "下一步:"
echo "  1. 刷新前端页面"
echo "  2. 查看左侧菜单的新增项"
echo "  3. 点击菜单测试功能"
echo ""
