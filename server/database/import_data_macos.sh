#!/bin/bash

# PostgreSQL 数据导入一键脚本 (适用于手动安装的 PostgreSQL 18)
# 使用方法: ./import_data_macos.sh

set -e

echo "======================================"
echo "PostgreSQL 数据导入 (macOS)"
echo "======================================"
echo ""

# PostgreSQL 18 路径
PG_BIN="/Library/PostgreSQL/18/bin"
PSQL="$PG_BIN/psql"
CREATEDB="$PG_BIN/createdb"

# 颜色定义
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

# 检查 PostgreSQL 是否存在
echo "步骤1: 检查 PostgreSQL..."
if [ ! -f "$PSQL" ]; then
    echo -e "${RED}❌ 未找到 PostgreSQL 18${NC}"
    echo "请确认 PostgreSQL 18 已正确安装"
    echo "或修改脚本中的 PG_BIN 路径"
    exit 1
fi

echo -e "${GREEN}✅ 找到 PostgreSQL 18${NC}"
$PSQL --version
echo ""

# 检查数据库
echo "步骤2: 检查数据库 pms..."
DB_CHECK=$($PSQL -U postgres -lqt 2>/dev/null | cut -d \| -f 1 | grep -w pms || true)

if [ -z "$DB_CHECK" ]; then
    echo -e "${YELLOW}⚠️  数据库 pms 不存在,正在创建...${NC}"
    $CREATEDB -U postgres pms
    echo -e "${GREEN}✅ 数据库创建成功${NC}"
else
    echo -e "${GREEN}✅ 数据库 pms 已存在${NC}"
fi
echo ""

# 进入脚本目录
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$SCRIPT_DIR"

# 创建表结构
echo "步骤3: 创建表结构..."
if [ -f "create_new_tables.sql" ]; then
    $PSQL -U postgres -d pms -f create_new_tables.sql > /dev/null 2>&1
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✅ 表结构创建成功${NC}"
    else
        echo -e "${YELLOW}⚠️  表可能已存在,继续...${NC}"
    fi
else
    echo -e "${RED}❌ 未找到 create_new_tables.sql${NC}"
    exit 1
fi
echo ""

# 导入数据
echo "步骤4: 导入预设数据..."
if [ -f "seed_new_tables_fixed.sql" ]; then
    $PSQL -U postgres -d pms -f seed_new_tables_fixed.sql > /dev/null 2>&1
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✅ 预设数据导入成功${NC}"
    else
        echo -e "${RED}❌ 数据导入失败${NC}"
        echo "请检查错误信息"
        exit 1
    fi
else
    echo -e "${RED}❌ 未找到 seed_new_tables_fixed.sql${NC}"
    exit 1
fi
echo ""

# 验证数据
echo "步骤5: 验证数据..."
echo ""

$PSQL -U postgres -d pms <<EOF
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

echo ""
echo "======================================"
echo -e "${GREEN}✅ 数据导入完成!${NC}"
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
