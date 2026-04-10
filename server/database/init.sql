-- 深城交项目运营管理平台 - 数据库初始化脚本
-- 创建数据库
CREATE DATABASE IF NOT EXISTS scj_pms;

-- 连接到数据库
\c scj_pms;

-- 1. 用户表
CREATE TABLE IF NOT EXISTS users (
  id VARCHAR(36) PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  real_name VARCHAR(100) NOT NULL,
  email VARCHAR(100),
  phone VARCHAR(20),
  department VARCHAR(100),
  position VARCHAR(100),
  avatar VARCHAR(255),
  status VARCHAR(20) DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. 用户角色关联表
CREATE TABLE IF NOT EXISTS user_roles (
  id VARCHAR(36) PRIMARY KEY,
  user_id VARCHAR(36) NOT NULL,
  role VARCHAR(20) NOT NULL,
  is_current BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  UNIQUE(user_id, role)
);

-- 3. 项目表
CREATE TABLE IF NOT EXISTS projects (
  id VARCHAR(36) PRIMARY KEY,
  project_name VARCHAR(200) NOT NULL,
  project_code VARCHAR(50),
  project_manager_id VARCHAR(36),
  customer_id VARCHAR(36),
  contract_amount DECIMAL(15, 2),
  budget_amount DECIMAL(15, 2),
  actual_cost DECIMAL(15, 2),
  received_amount DECIMAL(15, 2),
  actual_progress DECIMAL(5, 2) DEFAULT 0,
  planned_progress DECIMAL(5, 2) DEFAULT 0,
  current_stage VARCHAR(100),
  status VARCHAR(20) DEFAULT 'active',
  start_date DATE,
  end_date DATE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (project_manager_id) REFERENCES users(id)
);

-- 4. 待办事项表
CREATE TABLE IF NOT EXISTS todo_items (
  id VARCHAR(36) PRIMARY KEY,
  initiator_id VARCHAR(36) NOT NULL,
  initiator_name VARCHAR(100) NOT NULL,
  type VARCHAR(50) NOT NULL,
  project_id VARCHAR(36),
  project_name VARCHAR(200),
  description TEXT NOT NULL,
  urgency VARCHAR(20) NOT NULL DEFAULT 'medium',
  amount DECIMAL(15, 2),
  status VARCHAR(20) NOT NULL DEFAULT 'pending',
  assignee_id VARCHAR(36) NOT NULL,
  assignee_role VARCHAR(20) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  processed_at TIMESTAMP,
  FOREIGN KEY (initiator_id) REFERENCES users(id),
  FOREIGN KEY (assignee_id) REFERENCES users(id),
  FOREIGN KEY (project_id) REFERENCES projects(id)
);

-- 5. 工时记录表
CREATE TABLE IF NOT EXISTS work_hours (
  id VARCHAR(36) PRIMARY KEY,
  user_id VARCHAR(36) NOT NULL,
  project_id VARCHAR(36),
  work_date DATE NOT NULL,
  project_hours DECIMAL(5, 1) DEFAULT 0,
  manage_hours DECIMAL(5, 1) DEFAULT 0,
  dept_id VARCHAR(36),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (project_id) REFERENCES projects(id)
);

-- 6. 业绩指标表
CREATE TABLE IF NOT EXISTS performance_metrics (
  id VARCHAR(36) PRIMARY KEY,
  metric_name VARCHAR(100) NOT NULL,
  metric_value DECIMAL(15, 2) NOT NULL,
  metric_unit VARCHAR(20) NOT NULL,
  trend VARCHAR(10) NOT NULL,
  change_rate DECIMAL(5, 2) NOT NULL,
  is_abnormal BOOLEAN DEFAULT FALSE,
  note TEXT,
  scope VARCHAR(20) NOT NULL,
  dept_id VARCHAR(36),
  period DATE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 7. 项目关注表
CREATE TABLE IF NOT EXISTS project_follows (
  id VARCHAR(36) PRIMARY KEY,
  user_id VARCHAR(36) NOT NULL,
  project_id VARCHAR(36) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (project_id) REFERENCES projects(id),
  UNIQUE(user_id, project_id)
);

-- 创建索引
CREATE INDEX IF NOT EXISTS idx_user_roles_user ON user_roles(user_id);
CREATE INDEX IF NOT EXISTS idx_todo_assignee ON todo_items(assignee_id, status);
CREATE INDEX IF NOT EXISTS idx_work_hours_user ON work_hours(user_id, work_date);
CREATE INDEX IF NOT EXISTS idx_performance_scope ON performance_metrics(scope, period);
