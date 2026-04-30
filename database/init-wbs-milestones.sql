-- WBS里程碑管理系统数据库初始化脚本
-- 数据库：PostgreSQL
-- 说明：创建WBS里程碑和业务小类表结构

-- 创建业务小类表
CREATE TABLE IF NOT EXISTS business_subcategories (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    code VARCHAR(50) NOT NULL UNIQUE,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 创建WBS里程碑表
CREATE TABLE IF NOT EXISTS wbs_milestones (
    id VARCHAR(50) PRIMARY KEY,
    business_subcategory_id VARCHAR(50) NOT NULL,
    sort_order INTEGER NOT NULL,
    wbs_code VARCHAR(50),
    name VARCHAR(100) NOT NULL,
    deliverable TEXT, -- 交付物
    has_stage_confirmation BOOLEAN NOT NULL DEFAULT false,
    has_external_review BOOLEAN NOT NULL DEFAULT false,
    is_active BOOLEAN NOT NULL DEFAULT true,
    duration_days INTEGER, -- 历史数据保留,新界面不使用
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (business_subcategory_id) REFERENCES business_subcategories(id)
);

-- 创建索引
CREATE INDEX IF NOT EXISTS idx_wbs_milestones_subcategory ON wbs_milestones(business_subcategory_id);
CREATE INDEX IF NOT EXISTS idx_wbs_milestones_sort ON wbs_milestones(sort_order);
CREATE INDEX IF NOT EXISTS idx_business_subcategories_code ON business_subcategories(code);
CREATE INDEX IF NOT EXISTS idx_business_subcategories_active ON business_subcategories(is_active);

-- 创建或替换更新时间触发器函数
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 创建触发器
DROP TRIGGER IF EXISTS update_wbs_milestones_updated_at ON wbs_milestones;
CREATE TRIGGER update_wbs_milestones_updated_at
    BEFORE UPDATE ON wbs_milestones
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_business_subcategories_updated_at ON business_subcategories;
CREATE TRIGGER update_business_subcategories_updated_at
    BEFORE UPDATE ON business_subcategories
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- 插入示例业务小类数据
INSERT INTO business_subcategories (id, name, code, is_active) VALUES
('BS001', '规划类', 'PLAN', true),
('BS002', '工程设计', 'DESIGN', true),
('BS003', '全过程咨询类', 'FULL-CONSULT', true),
('BS004', '软件开发类', 'SOFTWARE', true),
('BS005', '工程类', 'ENGINEERING', true)
ON CONFLICT (id) DO NOTHING;

-- 插入示例WBS里程碑数据
INSERT INTO wbs_milestones (id, business_subcategory_id, sort_order, wbs_code, name, has_stage_confirmation, has_external_review, is_active) VALUES
-- 规划类里程碑
('WM001', 'BS001', 1, 'WBS-001', '项目启动', false, false, true),
('WM002', 'BS001', 2, 'WBS-002', '需求调研', false, false, true),
('WM003', 'BS001', 3, 'WBS-003', '方案设计', false, true, true),
('WM004', 'BS001', 4, 'WBS-004', '方案评审', false, true, true),
('WM005', 'BS001', 5, 'WBS-005', '成果提交', true, false, true),
-- 工程设计里程碑
('WM006', 'BS002', 1, 'WBS-101', '设计启动', false, false, true),
('WM007', 'BS002', 2, 'WBS-102', '初步设计', false, false, true),
('WM008', 'BS002', 3, 'WBS-103', '施工图设计', false, true, true),
('WM009', 'BS002', 4, 'WBS-104', '设计审查', false, true, true),
('WM010', 'BS002', 5, 'WBS-105', '设计交付', true, false, true)
ON CONFLICT (id) DO NOTHING;

-- 验证插入结果
SELECT '业务小类总数' as description, COUNT(*) as count FROM business_subcategories
UNION ALL
SELECT 'WBS里程碑总数' as description, COUNT(*) as count FROM wbs_milestones;

-- 查询业务小类及其里程碑数量
SELECT
    bs.id,
    bs.name,
    bs.code,
    COUNT(wm.id) as milestone_count
FROM business_subcategories bs
LEFT JOIN wbs_milestones wm ON bs.id = wm.business_subcategory_id
GROUP BY bs.id, bs.name, bs.code
ORDER BY bs.code;
