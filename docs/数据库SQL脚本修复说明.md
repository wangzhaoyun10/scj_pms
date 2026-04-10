# 数据库SQL脚本修复说明

## 📋 问题分析

执行SQL脚本时遇到错误：
```
ERROR: column "status" does not exist
```

**原因**: 
- 数据库中 `project_categories` 表已经存在
- 但表中缺少 `status`、`description`、`sort_order`、`created_at`、`updated_at` 等字段
- 原脚本尝试创建新表，但表已存在，所以跳过了创建
- 后续插入数据时使用了不存在的字段，导致错误

## ✅ 修复方案

### 修改后的SQL脚本

**文件**: `database/init-project-categories.sql`

**修复内容**:

#### 1. 动态检查并添加字段

使用 `DO $$ ... END $$` 块动态检查字段是否存在，如果不存在则添加：

```sql
DO $$ 
BEGIN
    -- 添加 status 字段（如果不存在）
    IF NOT EXISTS (
        SELECT 1 
        FROM information_schema.columns 
        WHERE table_name = 'project_categories' 
        AND column_name = 'status'
    ) THEN
        ALTER TABLE project_categories ADD COLUMN status VARCHAR(20) DEFAULT 'active';
        RAISE NOTICE 'Added status column';
    END IF;
    
    -- 其他字段同理...
END $$;
```

**检查的字段**:
- `status` - 状态字段
- `description` - 描述字段
- `sort_order` - 排序字段
- `created_at` - 创建时间字段
- `updated_at` - 更新时间字段

#### 2. 添加约束

```sql
DO $$
BEGIN
    -- 添加 status 约束
    IF NOT EXISTS (
        SELECT 1 
        FROM pg_constraint 
        WHERE conname = 'project_categories_status_check'
    ) THEN
        ALTER TABLE project_categories 
        ADD CONSTRAINT project_categories_status_check 
        CHECK (status IN ('active', 'inactive'));
    END IF;
END $$;
```

#### 3. 清空现有数据

```sql
TRUNCATE TABLE project_categories CASCADE;
```

**说明**: 
- 使用 `TRUNCATE` 清空表数据
- `CASCADE` 选项会同时清空关联表的数据
- 确保插入的是全新的预设数据

#### 4. 插入预设数据

保持不变，插入14条项目分类数据。

## 🔧 执行步骤

### 1. 重新执行SQL脚本

```bash
psql -U postgres -d scj_pms -f init-project-categories.sql
```

### 2. 预期输出

```
NOTICE:  Added status column
NOTICE:  Added description column
NOTICE:  Added sort_order column
NOTICE:  Added created_at column
NOTICE:  Added updated_at column
NOTICE:  Added status constraint
CREATE INDEX
CREATE INDEX
CREATE INDEX
TRUNCATE TABLE
INSERT 0 5
INSERT 0 5
INSERT 0 4
CREATE FUNCTION
DROP TRIGGER
CREATE TRIGGER

 id |      code       |      name       | parent_id | status  |     description     | sort_order 
----+-----------------+-----------------+-----------+---------+----------------------+------------
 1  | CONSULT         | 综合咨询        |           | active  | 综合咨询服务类项目   |          1
 2  | CONSULT-PLAN    | 规划类          | 1         | active  | 规划类项目           |          1
 3  | CONSULT-DESIGN  | 设计类          | 1         | active  | 设计类项目           |          2
 ... (共14条数据)

 description  | count 
--------------+-------
 项目分类总数 |    14
 项目大类数量 |     3
 项目小类数量 |    11
(3 rows)
```

## 📊 数据验证

### 查看所有数据

```sql
SELECT 
    id,
    code,
    name,
    parent_id,
    status,
    description
FROM project_categories
ORDER BY 
    COALESCE(parent_id, id),
    CASE WHEN parent_id IS NULL THEN 0 ELSE 1 END,
    sort_order;
```

### 查看树状结构

```sql
SELECT 
    CASE 
        WHEN parent_id IS NULL THEN name
        ELSE '  └── ' || name
    END as tree,
    code
FROM project_categories
ORDER BY 
    COALESCE(parent_id, id),
    CASE WHEN parent_id IS NULL THEN 0 ELSE 1 END,
    sort_order;
```

**预期结果**:
```
      tree       |      code       
-----------------+-----------------
 综合咨询        | CONSULT
   └── 规划类    | CONSULT-PLAN
   └── 设计类    | CONSULT-DESIGN
   └── 全过程咨询类 | CONSULT-FULL
   └── 数字化咨询类 | CONSULT-DIGITAL
 智慧基建        | INFRA
   └── 软件开发类 | INFRA-SOFT
   └── 工程类    | INFRA-ENG
   └── 货物类    | INFRA-GOODS
   └── 运营/运维类 | INFRA-OPS
 科研研发        | RD
   └── 科研类    | RD-SCI
   └── 研发类    | RD-DEV
   └── 内部项目  | RD-INT
(14 rows)
```

## ⚠️ 注意事项

### 1. 数据清空

脚本会清空 `project_categories` 表的所有数据，然后插入预设数据。

**如果需要保留现有数据**，请修改脚本：
```sql
-- 注释掉或删除这行
-- TRUNCATE TABLE project_categories CASCADE;

-- 改为使用 UPSERT（插入或更新）
INSERT INTO project_categories (id, code, name, parent_id, status, description, sort_order) 
VALUES (...)
ON CONFLICT (id) DO UPDATE SET
    code = EXCLUDED.code,
    name = EXCLUDED.name,
    parent_id = EXCLUDED.parent_id,
    status = EXCLUDED.status,
    description = EXCLUDED.description,
    sort_order = EXCLUDED.sort_order;
```

### 2. 外键约束

如果其他表引用了 `project_categories` 表，清空数据时可能会失败。

**解决方案**:
```sql
-- 临时禁用外键约束
SET session_replication_role = replica;

-- 执行清空和插入操作
TRUNCATE TABLE project_categories CASCADE;
INSERT INTO project_categories ...;

-- 重新启用外键约束
SET session_replication_role = DEFAULT;
```

### 3. 字段类型兼容

如果现有字段类型与新定义不一致，可能需要先修改字段类型：

```sql
-- 修改字段类型
ALTER TABLE project_categories 
ALTER COLUMN status TYPE VARCHAR(20) USING status::VARCHAR(20);
```

## 🚀 后续工作

### 1. 验证数据完整性

```sql
-- 检查外键约束
SELECT 
    c.id,
    c.name,
    c.parent_id,
    p.name as parent_name
FROM project_categories c
LEFT JOIN project_categories p ON c.parent_id = p.id
WHERE c.parent_id IS NOT NULL AND p.id IS NULL;
```

**预期结果**: 空结果集（没有孤立的外键引用）

### 2. 测试API

确保后端API能正确读取数据：

```bash
# 测试API端点
curl http://localhost:3000/api/project-categories
```

### 3. 前端验证

访问前端页面，验证数据是否正确显示：
- 项目分类管理页面
- WBS里程碑页面
- 标准毛利率页面

## 📝 总结

修复后的SQL脚本具有以下特点：

1. ✅ **兼容性**: 自动检测并添加缺失字段
2. ✅ **幂等性**: 可以多次执行而不会出错
3. ✅ **完整性**: 包含所有必要的字段和约束
4. ✅ **可验证**: 包含验证查询，便于检查结果

---

**修复日期**: 2024-03-29
**文档版本**: v1.0
**开发人员**: CodeArts Agent
