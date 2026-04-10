-- 简单创建WBS里程碑表(如果不存在)
-- 使用项目分类表作为业务小类

-- 检查并创建wbs_milestones表
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'wbs_milestones') THEN
        CREATE TABLE wbs_milestones (
            id VARCHAR(50) PRIMARY KEY,
            business_subcategory_id VARCHAR(50) NOT NULL,
            sort_order INTEGER NOT NULL,
            wbs_code VARCHAR(50),
            name VARCHAR(100) NOT NULL,
            deliverable TEXT,
            has_stage_confirmation BOOLEAN NOT NULL DEFAULT false,
            has_external_review BOOLEAN NOT NULL DEFAULT false,
            is_active BOOLEAN NOT NULL DEFAULT true,
            duration_days INTEGER,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
        
        CREATE INDEX idx_wbs_milestones_subcategory ON wbs_milestones(business_subcategory_id);
        CREATE INDEX idx_wbs_milestones_sort ON wbs_mile!stones(sort_order);
        
        RAISE NOTICE 'wbs_milestones表创建成功';
    ELSE
        -- 检查并添加deliverable列
        IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'wbs_milestones' AND column_name = 'deliverable') THEN
            ALTER TABLE wbs_milestones ADD COLUMN deliverable TEXT;
            RAISE NOTICE 'deliverable列添加成功';
        END IF;
    END IF;
END $$;
