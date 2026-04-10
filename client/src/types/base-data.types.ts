// 基础数据管理模块 - TypeScript类型定义

// ========== 里程碑模板 ==========

export interface MilestoneTemplate {
  id: string;
  name: string;
  wbs_code: string | null;
  deliverable: string;
  duration_days: number;
  has_stage_confirmation: boolean;
  has_external_review: boolean;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface MilestoneTemplateFormData {
  name: string;
  wbs_code: string;
  deliverable: string;
  duration_days: number;
  has_stage_confirmation: boolean;
  has_external_review: boolean;
  sort_order: number;
  is_active: boolean;
}

// ========== 成本项目 ==========

export type CostItemCategory = '人工' | '费用' | '采购';

export interface CostItem {
  id: string;
  name: string;
  category: CostItemCategory;
  code: string | null;
  unit: string;
  description: string | null;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface CostItemFormData {
  name: string;
  category: CostItemCategory;
  code: string;
  unit: string;
  description: string;
  sort_order: number;
  is_active: boolean;
}

// ========== 标准毛利率 ==========

export interface StandardProfitRate {
  id: string;
  project_type_id: string;
  project_type_name?: string;
  min_rate: number;
  standard_rate: number;
  description: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface StandardProfitRateFormData {
  project_type_id: string;
  min_rate: number;
  standard_rate: number;
  description: string;
  is_active: boolean;
}

// ========== 部门 ==========

export interface Department {
  id: string;
  name: string;
  parent_id: string | null;
  parent_name?: string;
  code: string | null;
  manager_id: string | null;
  manager_name?: string;
  description: string | null;
  sort_order: number;
  is_active: boolean;
  children?: Department[];
  created_at: string;
  updated_at: string;
}

export interface DepartmentFormData {
  name: string;
  parent_id: string;
  code: string;
  manager_id: string;
  description: string;
  sort_order: number;
  is_active: boolean;
}

// ========== 员工 ==========

export interface Employee {
  id: string;
  name: string;
  code: string;
  department_id: string;
  department_name?: string;
  level_id: string;
  level_name?: string;
  position: string;
  email: string | null;
  phone: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface EmployeeFormData {
  name: string;
  code: string;
  department_id: string;
  level_id: string;
  position: string;
  email: string;
  phone: string;
  is_active: boolean;
}

// ========== 物料 ==========

export interface Material {
  id: string;
  name: string;
  code: string;
  category: string | null;
  spec: string | null;
  unit: string;
  unit_price: number;
  description: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface MaterialFormData {
  name: string;
  code: string;
  category: string;
  spec: string;
  unit: string;
  unit_price: number;
  description: string;
  is_active: boolean;
}

// ========== 客户 ==========

export interface Customer {
  id: string;
  name: string;
  code: string;
  type: string | null;
  contact_person: string | null;
  contact_phone: string | null;
  address: string | null;
  description: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface CustomerFormData {
  name: string;
  code: string;
  type: string;
  contact_person: string;
  contact_phone: string;
  address: string;
  description: string;
  is_active: boolean;
}

// ========== 合同 ==========

export type ContractStatus = '草稿' | '已签订' | '执行中' | '已完成' | '已终止';

export interface Contract {
  id: string;
  code: string;
  name: string;
  customer_id: string;
  customer_name?: string;
  amount: number;
  sign_date: string;
  start_date: string;
  end_date: string;
  status: ContractStatus;
  description: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface ContractFormData {
  code: string;
  name: string;
  customer_id: string;
  amount: number;
  sign_date: string;
  start_date: string;
  end_date: string;
  status: ContractStatus;
  description: string;
  is_active: boolean;
}

// ========== API响应格式 ==========

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

// ========== 关联数据类型（用于下拉选择）==========

export interface ProjectCategory {
  id: string;
  name: string;
}

export interface EmployeeLevel {
  id: string;
  name: string;
}
