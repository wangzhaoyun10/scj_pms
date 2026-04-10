-- 基础数据表创建脚本
-- 执行时间: 2024-03-28

-- ============================================
-- 项目规范标准相关表
-- ============================================

-- 1. 项目分类表
CREATE TABLE IF NOT EXISTS project_categories (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  parent_id VARCHAR(50),
  code VARCHAR(50),
  description TEXT,
  sort_order INT DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE project_categories IS '项目分类表';
COMMENT ON COLUMN project_categories.id IS '主键ID';
COMMENT ON COLUMN project_categories.name IS '分类名称';
COMMENT ON COLUMN project_categories.parent_id IS '父分类ID(支持多级)';
COMMENT ON COLUMN project_categories.code IS '分类编码';
COMMENT ON COLUMN project_categories.description IS '描述';
COMMENT ON COLUMN project_categories.sort_order IS '排序';
COMMENT ON COLUMN project_categories.is_active IS '是否启用';

-- 2. 员工级别表
CREATE TABLE IF NOT EXISTS employee_levels (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  code VARCHAR(50),
  daily_rate DECIMAL(10,2),
  description TEXT,
  sort_order INT DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE employee_levels IS '员工级别表';
COMMENT ON COLUMN employee_levels.daily_rate IS '日费率(元)';

-- 3. 里程碑模板表
CREATE TABLE IF NOT EXISTS milestone_templates (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  wbs_code VARCHAR(50),
  deliverable TEXT,
  duration_days INT,
  has_stage_confirmation BOOLEAN DEFAULT false,
  has_external_review BOOLEAN DEFAULT false,
  sort_order INT DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE milestone_templates IS '里程碑模板表';
COMMENT ON COLUMN milestone_templates.wbs_code IS 'WBS编号';
COMMENT ON COLUMN milestone_templates.deliverable IS '标的物要求';
COMMENT ON COLUMN milestone_templates.duration_days IS '工期(天)';
COMMENT ON COLUMN milestone_templates.has_stage_confirmation IS '是否需要阶段确认单';
COMMENT ON COLUMN milestone_templates.has_external_review IS '是否需要外部会议评审';

-- 4. 成本项目表
CREATE TABLE IF NOT EXISTS cost_items (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  category VARCHAR(50),
  code VARCHAR(50),
  unit VARCHAR(20),
  description TEXT,
  sort_order INT DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE cost_items IS '成本项目表';
COMMENT ON COLUMN cost_items.category IS '成本类别(人工/费用/采购)';
COMMENT ON COLUMN cost_items.unit IS '计量单位';

-- 5. 标准毛利率表
CREATE TABLE IF NOT EXISTS standard_profit_rates (
  id VARCHAR(50) PRIMARY KEY,
  project_type_id VARCHAR(50),
  min_rate DECIMAL(5,2),
  standard_rate DECIMAL(5,2),
  description TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE standard_profit_rates IS '标准毛利率表';
COMMENT ON COLUMN standard_profit_rates.project_type_id IS '项目类型ID';
COMMENT ON COLUMN standard_profit_rates.min_rate IS '最低毛利率(%)';
COMMENT ON COLUMN standard_profit_rates.standard_rate IS '标准毛利率(%)';

-- ============================================
-- 基础设置相关表
-- ============================================

-- 6. 员工表
CREATE TABLE IF NOT EXISTS employees (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  code VARCHAR(50),
  department_id VARCHAR(50),
  level_id VARCHAR(50),
  position VARCHAR(100),
  email VARCHAR(100),
  phone VARCHAR(20),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE employees IS '员工表';
COMMENT ON COLUMN employees.department_id IS '部门ID';
COMMENT ON COLUMN employees.level_id IS '员工级别ID';
COMMENT ON COLUMN employees.position IS '职位';

-- 7. 部门表
CREATE TABLE IF NOT EXISTS departments (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  parent_id VARCHAR(50),
  code VARCHAR(50),
  manager_id VARCHAR(50),
  description TEXT,
  sort_order INT DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE departments IS '部门表';
COMMENT ON COLUMN departments.parent_id IS '父部门ID(支持多层级)';
COMMENT ON COLUMN departments.manager_id IS '部门负责人ID';

-- 8. 物料表
CREATE TABLE IF NOT EXISTS materials (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  code VARCHAR(50),
  category VARCHAR(50),
  spec VARCHAR(200),
  unit VARCHAR(20),
  unit_price DECIMAL(10,2),
  description TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE materials IS '物料表';
COMMENT ON COLUMN materials.spec IS '规格型号';
COMMENT ON COLUMN materials.unit_price IS '单价(元)';

-- 9. 客户表
CREATE TABLE IF NOT EXISTS customers (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  code VARCHAR(50),
  type VARCHAR(50),
  contact_person VARCHAR(100),
  contact_phone VARCHAR(20),
  address TEXT,
  description TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE customers IS '客户表';
COMMENT ON COLUMN customers.type IS '客户类型';
COMMENT ON COLUMN customers.contact_person IS '联系人';
COMMENT ON COLUMN customers.contact_phone IS '联系电话';

-- 10. 合同表
CREATE TABLE IF NOT EXISTS contracts (
  id VARCHAR(50) PRIMARY KEY,
  code VARCHAR(50) NOT NULL,
  name VARCHAR(100) NOT NULL,
  customer_id VARCHAR(50),
  amount DECIMAL(12,2),
  sign_date DATE,
  start_date DATE,
  end_date DATE,
  status VARCHAR(20),
  description TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE contracts IS '合同表';
COMMENT ON COLUMN contracts.customer_id IS '客户ID';
COMMENT ON COLUMN contracts.amount IS '合同金额(元)';
COMMENT ON COLUMN contracts.sign_date IS '签订日期';
COMMENT ON COLUMN contracts.start_date IS '开始日期';
COMMENT ON COLUMN contracts.end_date IS '结束日期';
COMMENT ON COLUMN contracts.status IS '状态';

-- ============================================
-- 创建索引
-- ============================================

CREATE INDEX IF NOT EXISTS idx_project_categories_parent ON project_categories(parent_id);
CREATE INDEX IF NOT EXISTS idx_employees_department ON employees(department_id);
CREATE INDEX IF NOT EXISTS idx_employees_level ON employees(level_id);
CREATE INDEX IF NOT EXISTS idx_departments_parent ON departments(parent_id);
CREATE INDEX IF NOT EXISTS idx_contracts_customer ON contracts(customer_id);
CREATE INDEX IF NOT EXISTS idx_standard_profit_rates_type ON standard_profit_rates(project_type_id);
