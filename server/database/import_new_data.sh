#!/bin/bash

# 项目空间新增表数据导入脚本
# 使用方法: ./import_new_data.sh

echo "======================================"
echo "项目空间新增表数据导入"
echo "======================================"

# 数据库连接信息(请根据实际情况修改)
DB_HOST="localhost"
DB_PORT="5432"
DB_NAME="pms"
DB_USER="postgres"
DB_PASSWORD="postgres"

# 设置环境变量
export PGPASSWORD=$DB_PASSWORD

echo ""
echo "步骤1: 创建新表结构..."
psql -h $DB_HOST -p $DB_PORT -U $DB_USER -d $DB_NAME -f create_new_tables.sql

if [ $? -eq 0 ]; then
    echo "✅ 表结构创建成功"
else
    echo "❌ 表结构创建失败"
    exit 1
fi

echo ""
echo "步骤2: 导入预设数据..."
psql -h $DB_HOST -p $DB_PORT -U $DB_USER -d $DB_NAME -f seed_new_tables_fixed.sql

if [ $? -eq 0 ]; then
    echo "✅ 预设数据导入成功"
else
    echo "❌ 预设数据导入失败"
    exit 1
fi

echo ""
echo "======================================"
echo "✅ 数据导入完成!"
echo "======================================"
echo ""
echo "导入的数据包括:"
echo "  - 生产立项单: 3条"
echo "  - 阶段确认单: 4条"
echo "  - 外部会议评审: 2条"
echo "  - 收入确认单: 3条"
echo "  - 产值分配单: 3条"
echo "  - 产值参与部门: 4条"
echo "  - 项目关联合同: 2条"
echo ""
