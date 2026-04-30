#!/bin/bash

# 深城交项目运营管理平台 - 数据库初始化脚本
# 使用PostgreSQL命令行工具

echo "========================================="
echo "深城交项目运营管理平台 - 数据库初始化"
echo "========================================="
echo ""

# 设置数据库连接信息
DB_HOST="localhost"
DB_PORT="5432"
DB_USER="postgres"
DB_PASS="888888"
DB_NAME="deep_transport_pms"

# 检查psql是否可用
if command -v psql &> /dev/null; then
    PSQL_CMD="psql"
else
    # 尝试使用PostgreSQL 18的路径
    PSQL_CMD="/Library/PostgreSQL/18/bin/psql"
    if [ ! -f "$PSQL_CMD" ]; then
        echo "❌ 错误: 找不到psql命令"
        echo ""
        echo "请使用以下方式之一初始化数据库："
        echo ""
        echo "方式1: 使用SQL Shell (psql).app"
        echo "  1. 打开应用程序 -> PostgreSQL 18 -> SQL Shell (psql)"
        echo "  2. 输入服务器信息（主机: localhost, 端口: 5432, 用户: postgres, 密码: 888888）"
        echo "  3. 执行以下SQL命令："
        echo "     CREATE DATABASE deep_transport_pms;"
        echo "     \\c deep_transport_pms"
        echo "     \\i /Users/tone/Downloads/app_4jm82jyd8yn2n/server/database/init.sql"
        echo "     \\i /Users/tone/Downloads/app_4jm82jyd8yn2n/server/database/seed.sql"
        echo ""
        echo "方式2: 使用pgAdmin 4"
        echo "  1. 打开应用程序 -> PostgreSQL 18 -> pgAdmin 4"
        echo "  2. 连接到本地PostgreSQL服务器"
        echo "  3. 创建数据库 deep_transport_pms"
        echo "  4. 打开Query Tool，执行init.sql和seed.sql"
        exit 1
    fi
fi

echo "✅ 找到psql: $PSQL_CMD"
echo ""

# 创建数据库
echo "步骤1: 创建数据库..."
PGPASSWORD=$DB_PASS $PSQL_CMD -h $DB_HOST -p $DB_PORT -U $DB_USER -c "CREATE DATABASE $DB_NAME;" 2>/dev/null

if [ $? -eq 0 ]; then
    echo "✅ 数据库创建成功"
else
    echo "⚠️  数据库可能已存在，继续执行..."
fi

echo ""

# 初始化表结构
echo "步骤2: 初始化表结构..."
PGPASSWORD=$DB_PASS $PSQL_CMD -h $DB_HOST -p $DB_PORT -U $DB_USER -d $DB_NAME -f "$(dirname "$0")/init.sql"

if [ $? -eq 0 ]; then
    echo "✅ 表结构初始化成功"
else
    echo "❌ 表结构初始化失败"
    exit 1
fi

echo ""

# 导入预设数据
echo "步骤3: 导入预设数据..."
PGPASSWORD=$DB_PASS $PSQL_CMD -h $DB_HOST -p $DB_PORT -U $DB_USER -d $DB_NAME -f "$(dirname "$0")/seed.sql"

if [ $? -eq 0 ]; then
    echo "✅ 预设数据导入成功"
else
    echo "❌ 预设数据导入失败"
    exit 1
fi

echo ""
echo "========================================="
echo "🎉 数据库初始化完成！"
echo "========================================="
echo ""
echo "数据库信息："
echo "  数据库名: $DB_NAME"
echo "  主机: $DB_HOST"
echo "  端口: $DB_PORT"
echo "  用户: $DB_USER"
echo ""
echo "下一步："
echo "  1. 启动后端服务: cd server && npm run start:dev"
echo "  2. 启动前端服务: cd client && npm run dev"
echo "  3. 访问工作台: http://localhost:5173/"
