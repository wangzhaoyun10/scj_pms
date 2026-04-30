-- 项目分类预设数据SQL脚本
-- 数据库：PostgreSQL
-- 说明：初始化项目分类数据，包含3个大类和11个小类

-- 检查并添加缺失的字段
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
    
    -- 添加 description 字段（如果不存在）
    IF NOT EXISTS (
        SELECT 1 
        FROM information_schema.columns 
        WHERE table_name = 'project_categories' 
        AND column_name = 'description'
    ) THEN
        ALTER TABLE project_categories ADD COLUMN description TEXT;
        RAISE NOTICE 'Added description column';
    END IF;
    
    -- 添加 sort_order 字段（如果不存在）
    IF NOT EXISTS (
        SELECT 1 
        FROM information_schema.columns 
        WHERE table_name = 'project_categories' 
        AND column_name = 'sort_order'
    ) THEN
        ALTER TABLE project_categories ADD COLUMN sort_order INTEGER DEFAULT 0;
        RAISE NOTICE 'Added sort_order column';
    END IF;
    
    -- 添加 created_at 字段（如果不存在）
    IF NOT EXISTS (
        SELECT 1 
        FROM information_schema.columns 
        WHERE table_name = 'project_categories' 
        AND column_name = 'created_at'
    ) THEN
        ALTER TABLE project_categories ADD COLUMN created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP;
        RAISE NOTICE 'Added created_at column';
    END IF;
    
    -- 添加 updated_at 字段（如果不存在）
    IF NOT EXISTS (
        SELECT 1 
        FROM information_schema.columns 
        WHERE table_name = 'project_categories' 
        AND column_name = 'updated_at'
    ) THEN
        ALTER TABLE project_categories ADD COLUMN updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP;
        RAISE NOTICE 'Added updated_at column';
    END IF;
END $$;

-- 检查 level 字段是否存在，如果存在则修改为可为空或设置默认值
DO $$ 
BEGIN
    IF EXISTS (
        SELECT 1 
        FROM information_schema.columns 
        WHERE table_name = 'project_categories' 
        AND column_name = 'level'
    ) THEN
        -- 修改 level 字段为可为空或有默认值
        BEGIN
            ALTER TABLE project_categories ALTER COLUMN level DROP NOT NULL;
            RAISE NOTICE 'Modified level column to allow NULL';
        EXCEPTION WHEN OTHERS THEN
            RAISE NOTICE 'Could not modify level column: %', SQLERRM;
        END;
    END IF;
END $$;

-- 添加约束（如果不存在）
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
        RAISE NOTICE 'Added status constraint';
    END IF;
END $$;

-- 创建索引（如果不存在）
CREATE INDEX IF NOT EXISTS idx_project_categories_parent_id ON project_categories(parent_id);
CREATE INDEX IF NOT EXISTS idx_project_categories_code ON project_categories(code);
CREATE INDEX IF NOT EXISTS idx_project_categories_status ON project_categories(status);

-- 清空现有数据
TRUNCATE TABLE project_categories CASCADE;

-- 插入项目分类预设数据
-- 综合咨询大类及其子类（工程设计已提升为独立大类）
INSERT INTO project_categories (id, code, name, parent_id, status, description, sort_order) VALUES
('1', 'CONSULT', '综合咨询', NULL, 'active', '综合咨询服务类项目', 1),
('2', 'CONSULT-PLAN', '规划类', '1', 'active', '规划类项目', 1),
('4', 'CONSULT-FULL', '全过程咨询类', '1', 'active', '全过程咨询类项目', 2),
('5', 'CONSULT-DIGITAL', '数字化咨询类', '1', 'active', '数字化咨询类项目', 3);

-- 工程设计大类（从综合咨询子类提升为独立大类，排第二）
INSERT INTO project_categories (id, code, name, parent_id, status, description, sort_order) VALUES
('3', 'DESIGN', '工程设计', NULL, 'active', '工程设计类项目', 2);

-- 智慧基建大类及其子类
INSERT INTO project_categories (id, code, name, parent_id, status, description, sort_order) VALUES
('6', 'INFRA', '智慧基建', NULL, 'active', '智慧基建类项目', 3),
('7', 'INFRA-SOFT', '软件开发类', '6', 'active', '软件开发类项目', 1),
('8', 'INFRA-ENG', '工程类', '6', 'active', '工程类项目', 2),
('9', 'INFRA-GOODS', '货物类', '6', 'active', '货物类项目', 3),
('10', 'INFRA-OPS', '运营/运维类', '6', 'active', '运营运维类项目', 4);

-- 科研研发大类及其子类
INSERT INTO project_categories (id, code, name, parent_id, status, description, sort_order) VALUES
('11', 'RD', '科研研发', NULL, 'active', '科研研发类项目', 4),
('12', 'RD-SCI', '科研类', '11', 'active', '科研类项目', 1),
('13', 'RD-DEV', '研发类', '11', 'active', '研发类项目', 2),
('14', 'RD-INT', '内部项目', '11', 'active', '内部项目', 3);

-- 创建或替换更新时间触发器函数
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 创建触发器（如果不存在）
DROP TRIGGER IF EXISTS update_project_categories_updated_at ON project_categories;
CREATE TRIGGER update_project_categories_updated_at
    BEFORE UPDATE ON project_categories
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- 验证插入结果
SELECT 
    id,
    code,
    name,
    parent_id,
    status,
    description,
    sort_order
FROM project_categories
ORDER BY 
    COALESCE(parent_id, id),
    CASE WHEN parent_id IS NULL THEN 0 ELSE 1 END,
    sort_order;

-- 统计信息
SELECT 
    '项目分类总数' as description,
    COUNT(*) as count
FROM project_categories
UNION ALL
SELECT 
    '项目大类数量' as description,
    COUNT(*) as count
FROM project_categories
WHERE parent_id IS NULL
UNION ALL
SELECT 
    '项目小类数量' as description,
    COUNT(*) as count
FROM project_categories
WHERE parent_id IS NOT NULL;
