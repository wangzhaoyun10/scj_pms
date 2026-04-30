#!/bin/bash

# PostgreSQL PATH 配置脚本
# 使用方法: source ./setup_psql_path.sh

echo "======================================"
echo "PostgreSQL PATH 配置"
echo "======================================"
echo ""

# PostgreSQL 18 的 bin 目录
PG_BIN="/Library/PostgreSQL/18/bin"

# 检查目录是否存在
if [ ! -d "$PG_BIN" ]; then
    echo "❌ PostgreSQL 18 bin 目录不存在: $PG_BIN"
    echo ""
    echo "请检查 PostgreSQL 是否正确安装"
    exit 1
fi

echo "✅ 找到 PostgreSQL 18 安装目录: $PG_BIN"
echo ""

# 添加到 PATH
export PATH="$PG_BIN:$PATH"

# 验证
echo "验证 psql 命令..."
if command -v psql &> /dev/null; then
    echo "✅ psql 命令已可用"
    echo ""
    psql --version
    echo ""
    echo "======================================"
    echo "✅ 配置成功!"
    echo "======================================"
    echo ""
    echo "当前会话已配置,可以使用以下命令:"
    echo "  - psql"
    echo "  - createdb"
    echo "  - pg_dump"
    echo "  - 等其他 PostgreSQL 工具"
    echo ""
    echo "⚠️  注意: 此配置仅在当前终端会话有效"
    echo "如需永久生效,请执行以下命令:"
    echo ""
    echo "  echo 'export PATH=\"/Library/PostgreSQL/18/bin:\$PATH\"' >> ~/.zshrc"
    echo "  source ~/.zshrc"
    echo ""
else
    echo "❌ 配置失败"
    exit 1
fi
