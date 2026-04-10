-- 项目空间基础资料表和功能表创建脚本

-- ============================================
-- 一、基础资料表
-- ============================================

-- 1. 项目分类表
CREATE TABLE IF NOT EXISTS project_categories (
  id VARCHAR(50) PRIMARY KEY,
  code VARCHAR(50) NOT NULL UNIQUE,
  name VARCHAR(100) NOT NULL,
  parent_id VARCHAR(50),
  level INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (parent_id) REFERENCES project_categories(id)
);

-- 2. 客户表
CREATE TABLE IF NOT EXISTS customers (
  id VARCHAR(50) PRIMARY KEY,
  code VARCHAR(50) NOT NULL UNIQUE,
  name VARCHAR(200) NOT NULL,
  contact_person VARCHAR(100),
  contact_phone VARCHAR(50),
  address TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. 合同表
CREATE TABLE IF NOT EXISTS contracts (
  id VARCHAR(50) PRIMARY KEY,
  code VARCHAR(50) NOT NULL UNIQUE,
  name VARCHAR(200) NOT NULL,
  customer_id VARCHAR(50),
  customer_name VARCHAR(200),
  amount DECIMAL(18,2),
  sign_date DATE,
  status VARCHAR(20) DEFAULT '草稿',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (customer_id) REFERENCES customers(id)
);

-- 4. 部门表
CREATE TABLE IF NOT EXISTS departments (
  id VARCHAR(50) PRIMARY KEY,
  code VARCHAR(50) NOT NULL UNIQUE,
  name VARCHAR(100) NOT NULL,
  parent_id VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (parent_id) REFERENCES departments(id)
);

-- 5. 员工级别表
CREATE TABLE IF NOT EXISTS employee_levels (
  id VARCHAR(50) PRIMARY KEY,
  code VARCHAR(50) NOT NULL UNIQUE,
  name VARCHAR(50) NOT NULL,
  daily_rate DECIMAL(18,2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 6. 员工表
CREATE TABLE IF NOT EXISTS employees (
  id VARCHAR(50) PRIMARY KEY,
  code VARCHAR(50) NOT NULL UNIQUE,
  name VARCHAR(100) NOT NULL,
  department_id VARCHAR(50),
  department_name VARCHAR(100),
  level_id VARCHAR(50),
  level_name VARCHAR(50),
  position VARCHAR(100),
  phone VARCHAR(50),
  email VARCHAR(100),
  source VARCHAR(20) DEFAULT '内部',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (department_id) REFERENCES departments(id),
  FOREIGN KEY (level_id) REFERENCES employee_levels(id)
);

-- 7. 里程碑基础资料表
CREATE TABLE IF NOT EXISTS milestone_templates (
  id VARCHAR(50) PRIMARY KEY,
  code VARCHAR(50) NOT NULL UNIQUE,
  name VARCHAR(100) NOT NULL,
  deliverables TEXT,
  sequence INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 8. 物料表
CREATE TABLE IF NOT EXISTS materials (
  id VARCHAR(50) PRIMARY KEY,
  code VARCHAR(50) NOT NULL UNIQUE,
  name VARCHAR(200) NOT NULL,
  type VARCHAR(50),
  unit VARCHAR(20),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 9. 成本项目表
CREATE TABLE IF NOT EXISTS cost_items (
  id VARCHAR(50) PRIMARY KEY,
  code VARCHAR(50) NOT NULL UNIQUE,
  name VARCHAR(100) NOT NULL,
  type VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- 二、项目空间功能表
-- ============================================

-- 1. 项目基本信息表
CREATE TABLE IF NOT EXISTS project_basic_info (
  id VARCHAR(50) PRIMARY KEY,
  project_id VARCHAR(50) NOT NULL,
  project_code VARCHAR(50),
  project_name VARCHAR(200),
  category_major_id VARCHAR(50),
  category_major_name VARCHAR(100),
  category_minor_id VARCHAR(50),
  category_minor_name VARCHAR(100),
  customer_id VARCHAR(50),
  customer_name VARCHAR(200),
  contract_ids TEXT,
  planning_project_id VARCHAR(50),
  planning_project_name VARCHAR(200),
  project_manager_id VARCHAR(50),
  project_manager_name VARCHAR(100),
  project_leader_id VARCHAR(50),
  project_leader_name VARCHAR(100),
  total_budget DECIMAL(18,2),
  expected_profit_rate DECIMAL(5,2),
  min_profit_rate DECIMAL(5,2),
  work_objective TEXT,
  work_content TEXT,
  production_basis TEXT,
  attachments TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (project_id) REFERENCES projects(id),
  FOREIGN KEY (category_major_id) REFERENCES project_categories(id),
  FOREIGN KEY (category_minor_id) REFERENCES project_categories(id),
  FOREIGN KEY (customer_id) REFERENCES customers(id),
  FOREIGN KEY (project_manager_id) REFERENCES employees(id),
  FOREIGN KEY (project_leader_id) REFERENCES employees(id)
);

-- 2. 里程碑计划表
CREATE TABLE IF NOT EXISTS project_milestones (
  id VARCHAR(50) PRIMARY KEY,
  project_id VARCHAR(50) NOT NULL,
  wbs_code VARCHAR(50),
  milestone_id VARCHAR(50),
  milestone_name VARCHAR(100),
  deliverables TEXT,
  plan_start_date DATE,
  plan_end_date DATE,
  plan_duration INT,
  plan_budget DECIMAL(18,2),
  responsible_id VARCHAR(50),
  responsible_name VARCHAR(100),
  need_confirmation BOOLEAN DEFAULT FALSE,
  need_external_review BOOLEAN DEFAULT FALSE,
  status VARCHAR(20) DEFAULT '未开始',
  actual_end_date DATE,
  actual_man_days DECIMAL(10,2),
  actual_cost DECIMAL(18,2),
  actual_deliverables TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (project_id) REFERENCES projects(id),
  FOREIGN KEY (milestone_id) REFERENCES milestone_templates(id),
  FOREIGN KEY (responsible_id) REFERENCES employees(id)
);

-- 3. 人工预算表
CREATE TABLE IF NOT EXISTS project_labor_budgets (
  id VARCHAR(50) PRIMARY KEY,
  project_id VARCHAR(50) NOT NULL,
  level_id VARCHAR(50),
  level_name VARCHAR(50),
  source VARCHAR(20),
  plan_man_days DECIMAL(10,2),
  plan_amount DECIMAL(18,2),
  actual_man_days DECIMAL(10,2),
  actual_amount DECIMAL(18,2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (project_id) REFERENCES projects(id),
  FOREIGN KEY (level_id) REFERENCES employee_levels(id)
);

-- 4. 采购预算表
CREATE TABLE IF NOT EXISTS project_procurement_budgets (
  id VARCHAR(50) PRIMARY KEY,
  project_id VARCHAR(50) NOT NULL,
  material_id VARCHAR(50),
  material_name VARCHAR(200),
  material_type VARCHAR(50),
  unit VARCHAR(20),
  plan_quantity DECIMAL(10,2),
  tax_rate DECIMAL(5,2),
  plan_amount_with_tax DECIMAL(18,2),
  plan_amount_without_tax DECIMAL(18,2),
  submitted_quantity DECIMAL(10,2),
  approved_quantity DECIMAL(10,2),
  approved_amount DECIMAL(18,2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (project_id) REFERENCES projects(id),
  FOREIGN KEY (material_id) REFERENCES materials(id)
);

-- 5. 费用预算表
CREATE TABLE IF NOT EXISTS project_expense_budgets (
  id VARCHAR(50) PRIMARY KEY,
  project_id VARCHAR(50) NOT NULL,
  cost_item_id VARCHAR(50),
  cost_item_name VARCHAR(100),
  cost_type VARCHAR(50),
  plan_amount DECIMAL(18,2),
  actual_amount DECIMAL(18,2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (project_id) REFERENCES projects(id),
  FOREIGN KEY (cost_item_id) REFERENCES cost_items(id)
);

-- 6. 项目成员表
CREATE TABLE IF NOT EXISTS project_members (
  id VARCHAR(50) PRIMARY KEY,
  project_id VARCHAR(50) NOT NULL,
  employee_id VARCHAR(50),
  employee_name VARCHAR(100),
  role VARCHAR(50),
  department_id VARCHAR(50),
  department_name VARCHAR(100),
  level_id VARCHAR(50),
  level_name VARCHAR(50),
  source VARCHAR(20),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (project_id) REFERENCES projects(id),
  FOREIGN KEY (employee_id) REFERENCES employees(id)
);

-- 7. 项目风险表
CREATE TABLE IF NOT EXISTS project_risks (
  id VARCHAR(50) PRIMARY KEY,
  project_id VARCHAR(50) NOT NULL,
  description TEXT,
  impact_level VARCHAR(20),
  probability VARCHAR(20),
  mitigation_plan TEXT,
  responsible_id VARCHAR(50),
  responsible_name VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (project_id) REFERENCES projects(id),
  FOREIGN KEY (responsible_id) REFERENCES employees(id)
);

-- 8. 收入计划表
CREATE TABLE IF NOT EXISTS project_revenue_plans (
  id VARCHAR(50) PRIMARY KEY,
  project_id VARCHAR(50) NOT NULL,
  contract_node VARCHAR(200),
  milestone_id VARCHAR(50),
  milestone_name VARCHAR(100),
  plan_amount DECIMAL(18,2),
  confirmed_amount DECIMAL(18,2),
  status VARCHAR(20) DEFAULT '未确认',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (project_id) REFERENCES projects(id),
  FOREIGN KEY (milestone_id) REFERENCES project_milestones(id)
);

-- 9. 产值参与部门表
CREATE TABLE IF NOT EXISTS project_value_departments (
  id VARCHAR(50) PRIMARY KEY,
  project_id VARCHAR(50) NOT NULL,
  department_id VARCHAR(50),
  department_name VARCHAR(100),
  allocation_rate DECIMAL(5,2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (project_id) REFERENCES projects(id),
  FOREIGN KEY (department_id) REFERENCES departments(id)
);

-- 10. 生产立项单表
CREATE TABLE IF NOT EXISTS production_setup_forms (
  id VARCHAR(50) PRIMARY KEY,
  project_id VARCHAR(50) NOT NULL,
  form_code VARCHAR(50),
  form_data JSONB,
  status VARCHAR(20) DEFAULT '草稿',
  created_by VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (project_id) REFERENCES projects(id)
);

-- 11. 阶段确认单表
CREATE TABLE IF NOT EXISTS stage_confirmation_forms (
  id VARCHAR(50) PRIMARY KEY,
  project_id VARCHAR(50) NOT NULL,
  milestone_id VARCHAR(50),
  form_code VARCHAR(50),
  confirmation_date DATE,
  status VARCHAR(20) DEFAULT '草稿',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (project_id) REFERENCES projects(id),
  FOREIGN KEY (milestone_id) REFERENCES project_milestones(id)
);

-- 12. 外部会议评审表
CREATE TABLE IF NOT EXISTS external_review_forms (
  id VARCHAR(50) PRIMARY KEY,
  project_id VARCHAR(50) NOT NULL,
  milestone_id VARCHAR(50),
  form_code VARCHAR(50),
  review_date DATE,
  review_result VARCHAR(20),
  status VARCHAR(20) DEFAULT '草稿',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (project_id) REFERENCES projects(id),
  FOREIGN KEY (milestone_id) REFERENCES project_milestones(id)
);

-- 13. 收入确认单表
CREATE TABLE IF NOT EXISTS revenue_confirmation_forms (
  id VARCHAR(50) PRIMARY KEY,
  project_id VARCHAR(50) NOT NULL,
  revenue_plan_id VARCHAR(50),
  form_code VARCHAR(50),
  confirm_amount DECIMAL(18,2),
  confirm_date DATE,
  status VARCHAR(20) DEFAULT '草稿',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (project_id) REFERENCES projects(id),
  FOREIGN KEY (revenue_plan_id) REFERENCES project_revenue_plans(id)
);

-- 14. 产值分配单表
CREATE TABLE IF NOT EXISTS value_allocation_forms (
  id VARCHAR(50) PRIMARY KEY,
  project_id VARCHAR(50) NOT NULL,
  revenue_plan_id VARCHAR(50),
  form_code VARCHAR(50),
  total_value DECIMAL(18,2),
  allocation_date DATE,
  status VARCHAR(20) DEFAULT '草稿',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (project_id) REFERENCES projects(id),
  FOREIGN KEY (revenue_plan_id) REFERENCES project_revenue_plans(id)
);

-- 创建索引
CREATE INDEX idx_project_basic_info_project ON project_basic_info(project_id);
CREATE INDEX idx_project_milestones_project ON project_milestones(project_id);
CREATE INDEX idx_project_labor_budgets_project ON project_labor_budgets(project_id);
CREATE INDEX idx_project_procurement_budgets_project ON project_procurement_budgets(project_id);
CREATE INDEX idx_project_expense_budgets_project ON project_expense_budgets(project_id);
CREATE INDEX idx_project_members_project ON project_members(project_id);
CREATE INDEX idx_project_risks_project ON project_risks(project_id);
CREATE INDEX idx_project_revenue_plans_project ON project_revenue_plans(project_id);
CREATE INDEX idx_project_value_departments_project ON project_value_departments(project_id);
