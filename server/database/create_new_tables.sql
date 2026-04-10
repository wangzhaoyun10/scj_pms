-- ============================================
-- 项目空间新增表结构创建脚本
-- ============================================

-- 1. 生产立项单表
CREATE TABLE IF NOT EXISTS production_setup_forms (
  id VARCHAR(50) PRIMARY KEY,
  project_id VARCHAR(50) NOT NULL,
  form_code VARCHAR(50) NOT NULL,
  form_data JSONB,
  status VARCHAR(20) DEFAULT '草稿',
  created_by VARCHAR(50),
  created_by_name VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. 阶段确认单表
CREATE TABLE IF NOT EXISTS stage_confirmation_forms (
  id VARCHAR(50) PRIMARY KEY,
  project_id VARCHAR(50) NOT NULL,
  milestone_id VARCHAR(50),
  milestone_name VARCHAR(100),
  form_code VARCHAR(50) NOT NULL,
  confirmation_date DATE,
  confirmation_content TEXT,
  attachments TEXT,
  status VARCHAR(20) DEFAULT '草稿',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. 外部会议评审表
CREATE TABLE IF NOT EXISTS external_review_forms (
  id VARCHAR(50) PRIMARY KEY,
  project_id VARCHAR(50) NOT NULL,
  milestone_id VARCHAR(50),
  milestone_name VARCHAR(100),
  form_code VARCHAR(50) NOT NULL,
  review_date DATE,
  review_location VARCHAR(200),
  review_participants TEXT,
  review_result VARCHAR(20),
  review_comments TEXT,
  attachments TEXT,
  status VARCHAR(20) DEFAULT '草稿',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. 收入确认单表
CREATE TABLE IF NOT EXISTS revenue_confirmation_forms (
  id VARCHAR(50) PRIMARY KEY,
  project_id VARCHAR(50) NOT NULL,
  revenue_plan_id VARCHAR(50),
  contract_node VARCHAR(200),
  form_code VARCHAR(50) NOT NULL,
  confirm_amount DECIMAL(18,2),
  confirm_date DATE,
  confirm_method VARCHAR(50),
  attachments TEXT,
  status VARCHAR(20) DEFAULT '草稿',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 5. 产值分配单表
CREATE TABLE IF NOT EXISTS value_allocation_forms (
  id VARCHAR(50) PRIMARY KEY,
  project_id VARCHAR(50) NOT NULL,
  revenue_plan_id VARCHAR(50),
  contract_node VARCHAR(200),
  form_code VARCHAR(50) NOT NULL,
  total_value DECIMAL(18,2),
  allocation_date DATE,
  allocation_details JSONB,
  status VARCHAR(20) DEFAULT '草稿',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 6. 产值参与部门表
CREATE TABLE IF NOT EXISTS project_value_departments (
  id VARCHAR(50) PRIMARY KEY,
  project_id VARCHAR(50) NOT NULL,
  department_id VARCHAR(50),
  department_name VARCHAR(100),
  allocation_rate DECIMAL(5,2),
  allocated_value DECIMAL(18,2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 7. 项目关联合同表
CREATE TABLE IF NOT EXISTS project_contracts (
  id VARCHAR(50) PRIMARY KEY,
  project_id VARCHAR(50) NOT NULL,
  contract_id VARCHAR(50),
  contract_code VARCHAR(50),
  contract_name VARCHAR(200),
  customer_id VARCHAR(50),
  customer_name VARCHAR(200),
  amount DECIMAL(18,2),
  sign_date DATE,
  status VARCHAR(20),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 创建索引
CREATE INDEX IF NOT EXISTS idx_production_setup_forms_project ON production_setup_forms(project_id);
CREATE INDEX IF NOT EXISTS idx_stage_confirmation_forms_project ON stage_confirmation_forms(project_id);
CREATE INDEX IF NOT EXISTS idx_external_review_forms_project ON external_review_forms(project_id);
CREATE INDEX IF NOT EXISTS idx_revenue_confirmation_forms_project ON revenue_confirmation_forms(project_id);
CREATE INDEX IF NOT EXISTS idx_value_allocation_forms_project ON value_allocation_forms(project_id);
CREATE INDEX IF NOT EXISTS idx_project_value_departments_project ON project_value_departments(project_id);
CREATE INDEX IF NOT EXISTS idx_project_contracts_project ON project_contracts(project_id);
