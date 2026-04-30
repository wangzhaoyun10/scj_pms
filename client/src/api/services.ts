/**
 * API服务层 - 统一的后端API调用接口
 * 所有数据操作都通过此文件对接后端API
 */

import { logger } from '@lark-apaas/client-toolkit/logger';
import { axiosForBackend } from '@lark-apaas/client-toolkit/utils/getAxiosForBackend';

// 通用响应类型
interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  total?: number;
}

// 分页参数
interface PaginationParams {
  page?: number;
  pageSize?: number;
  search?: string;
}

// ==================== 项目分类 API ====================

export interface ProjectCategory {
  id: string;
  code: string;
  name: string;
  parent_id: string | null;
  parent_name: string;
  sort_order: number;
  status: 'active' | 'inactive';
  description: string;
  created_at?: string;
  updated_at?: string;
}

export const projectCategoryApi = {
  // 获取所有项目分类
  async getAll(params?: PaginationParams): Promise<ProjectCategory[]> {
    try {
      const response = await axiosForBackend({
        url: '/api/project-categories',
        method: 'GET',
        params,
      });
      return response.data.data;
    } catch (error) {
      logger.error('获取项目分类列表失败', error);
      throw error;
    }
  },

  // 获取项目分类树状结构
  async getTree(): Promise<ProjectCategory[]> {
    try {
      const response = await axiosForBackend({
        url: '/api/project-categories/tree',
        method: 'GET',
      });
      return response.data.data;
    } catch (error) {
      logger.error('获取项目分类树失败', error);
      throw error;
    }
  },

  // 根据ID获取项目分类
  async getById(id: string): Promise<ProjectCategory> {
    try {
      const response = await axiosForBackend({
        url: `/api/project-categories/${id}`,
        method: 'GET',
      });
      return response.data.data;
    } catch (error) {
      logger.error('获取项目分类详情失败', error);
      throw error;
    }
  },

  // 创建项目分类
  async create(data: Omit<ProjectCategory, 'id' | 'parent_name' | 'created_at' | 'updated_at'>): Promise<ProjectCategory> {
    try {
      const response = await axiosForBackend({
        url: '/api/project-categories',
        method: 'POST',
        data,
      });
      return response.data.data;
    } catch (error) {
      logger.error('创建项目分类失败', error);
      throw error;
    }
  },

  // 更新项目分类
  async update(id: string, data: Partial<ProjectCategory>): Promise<ProjectCategory> {
    try {
      const response = await axiosForBackend({
        url: `/api/project-categories/${id}`,
        method: 'PUT',
        data,
      });
      return response.data.data;
    } catch (error) {
      logger.error('更新项目分类失败', error);
      throw error;
    }
  },

  // 删除项目分类
  async delete(id: string): Promise<void> {
    try {
      await axiosForBackend({
        url: `/api/project-categories/${id}`,
        method: 'DELETE',
      });
    } catch (error) {
      logger.error('删除项目分类失败', error);
      throw error;
    }
  },
};

// ==================== 工时成本 API ====================

export interface EmployeeLevel {
  id: string;
  code: string;
  name: string;
  description: string;
  status: 'active' | 'inactive';
  created_at?: string;
  updated_at?: string;
}

export const employeeLevelApi = {
  async getAll(params?: PaginationParams): Promise<EmployeeLevel[]> {
    try {
      const response = await axiosForBackend({
        url: '/api/employee-levels',
        method: 'GET',
        params,
      });
      return response.data.data;
    } catch (error) {
      logger.error('获取工时成本列表失败', error);
      throw error;
    }
  },

  async create(data: Omit<EmployeeLevel, 'id' | 'created_at' | 'updated_at'>): Promise<EmployeeLevel> {
    try {
      const response = await axiosForBackend({
        url: '/api/employee-levels',
        method: 'POST',
        data,
      });
      return response.data.data;
    } catch (error) {
      logger.error('创建工时成本失败', error);
      throw error;
    }
  },

  async update(id: string, data: Partial<EmployeeLevel>): Promise<EmployeeLevel> {
    try {
      const response = await axiosForBackend({
        url: `/api/employee-levels/${id}`,
        method: 'PUT',
        data,
      });
      return response.data.data;
    } catch (error) {
      logger.error('更新工时成本失败', error);
      throw error;
    }
  },

  async delete(id: string): Promise<void> {
    try {
      await axiosForBackend({
        url: `/api/employee-levels/${id}`,
        method: 'DELETE',
      });
    } catch (error) {
      logger.error('删除工时成本失败', error);
      throw error;
    }
  },
};

// ==================== 部门管理 API ====================

export interface Department {
  id: string;
  name: string;
  code: string;
  parent_id: string | null;
  parent_name?: string;
  manager_id?: string;
  manager_name?: string;
  description: string;
  status: 'active' | 'inactive';
  created_at?: string;
  updated_at?: string;
}

export const departmentApi = {
  async getAll(params?: PaginationParams): Promise<Department[]> {
    try {
      const response = await axiosForBackend({
        url: '/api/departments',
        method: 'GET',
        params,
      });
      return response.data.data;
    } catch (error) {
      logger.error('获取部门列表失败', error);
      throw error;
    }
  },

  async getTree(): Promise<Department[]> {
    try {
      const response = await axiosForBackend({
        url: '/api/departments/tree',
        method: 'GET',
      });
      return response.data.data;
    } catch (error) {
      logger.error('获取部门树失败', error);
      throw error;
    }
  },

  async create(data: Omit<Department, 'id' | 'parent_name' | 'manager_name' | 'created_at' | 'updated_at'>): Promise<Department> {
    try {
      const response = await axiosForBackend({
        url: '/api/departments',
        method: 'POST',
        data,
      });
      return response.data.data;
    } catch (error) {
      logger.error('创建部门失败', error);
      throw error;
    }
  },

  async update(id: string, data: Partial<Department>): Promise<Department> {
    try {
      const response = await axiosForBackend({
        url: `/api/departments/${id}`,
        method: 'PUT',
        data,
      });
      return response.data.data;
    } catch (error) {
      logger.error('更新部门失败', error);
      throw error;
    }
  },

  async delete(id: string): Promise<void> {
    try {
      await axiosForBackend({
        url: `/api/departments/${id}`,
        method: 'DELETE',
      });
    } catch (error) {
      logger.error('删除部门失败', error);
      throw error;
    }
  },
};

// ==================== 员工管理 API ====================

export interface Employee {
  id: string;
  employee_no: string;
  name: string;
  department_id: string;
  department_name: string;
  level_id?: string;
  level_name?: string;
  position: string;
  email: string;
  phone: string;
  status: 'active' | 'inactive';
  entry_date?: string;
  created_at?: string;
  updated_at?: string;
}

export const employeeApi = {
  async getAll(params?: PaginationParams): Promise<Employee[]> {
    try {
      const response = await axiosForBackend({
        url: '/api/employees',
        method: 'GET',
        params,
      });
      return response.data.data;
    } catch (error) {
      logger.error('获取员工列表失败', error);
      throw error;
    }
  },

  async create(data: Omit<Employee, 'id' | 'department_name' | 'level_name' | 'created_at' | 'updated_at'>): Promise<Employee> {
    try {
      const response = await axiosForBackend({
        url: '/api/employees',
        method: 'POST',
        data,
      });
      return response.data.data;
    } catch (error) {
      logger.error('创建员工失败', error);
      throw error;
    }
  },

  async update(id: string, data: Partial<Employee>): Promise<Employee> {
    try {
      const response = await axiosForBackend({
        url: `/api/employees/${id}`,
        method: 'PUT',
        data,
      });
      return response.data.data;
    } catch (error) {
      logger.error('更新员工失败', error);
      throw error;
    }
  },

  async delete(id: string): Promise<void> {
    try {
      await axiosForBackend({
        url: `/api/employees/${id}`,
        method: 'DELETE',
      });
    } catch (error) {
      logger.error('删除员工失败', error);
      throw error;
    }
  },
};

// ==================== 物料管理 API ====================

export interface Material {
  id: string;
  code: string;
  name: string;
  category_id: string;
  category_name: string;
  unit: string;
  price: number;
  description: string;
  status: 'active' | 'inactive';
  created_at?: string;
  updated_at?: string;
}

export const materialApi = {
  async getAll(params?: PaginationParams): Promise<Material[]> {
    try {
      const response = await axiosForBackend({
        url: '/api/materials',
        method: 'GET',
        params,
      });
      return response.data.data;
    } catch (error) {
      logger.error('获取物料列表失败', error);
      throw error;
    }
  },

  async create(data: Omit<Material, 'id' | 'category_name' | 'created_at' | 'updated_at'>): Promise<Material> {
    try {
      const response = await axiosForBackend({
        url: '/api/materials',
        method: 'POST',
        data,
      });
      return response.data.data;
    } catch (error) {
      logger.error('创建物料失败', error);
      throw error;
    }
  },

  async update(id: string, data: Partial<Material>): Promise<Material> {
    try {
      const response = await axiosForBackend({
        url: `/api/materials/${id}`,
        method: 'PUT',
        data,
      });
      return response.data.data;
    } catch (error) {
      logger.error('更新物料失败', error);
      throw error;
    }
  },

  async delete(id: string): Promise<void> {
    try {
      await axiosForBackend({
        url: `/api/materials/${id}`,
        method: 'DELETE',
      });
    } catch (error) {
      logger.error('删除物料失败', error);
      throw error;
    }
  },
};

// ==================== 客户管理 API ====================

export interface Customer {
  id: string;
  code: string;
  name: string;
  type: 'enterprise' | 'government' | 'individual';
  industry?: string;
  contact_person: string;
  contact_phone: string;
  contact_email?: string;
  address?: string;
  description?: string;
  status: 'active' | 'inactive';
  created_at?: string;
  updated_at?: string;
}

export const customerApi = {
  async getAll(params?: PaginationParams): Promise<Customer[]> {
    try {
      const response = await axiosForBackend({
        url: '/api/customers',
        method: 'GET',
        params,
      });
      return response.data.data;
    } catch (error) {
      logger.error('获取客户列表失败', error);
      throw error;
    }
  },

  async create(data: Omit<Customer, 'id' | 'created_at' | 'updated_at'>): Promise<Customer> {
    try {
      const response = await axiosForBackend({
        url: '/api/customers',
        method: 'POST',
        data,
      });
      return response.data.data;
    } catch (error) {
      logger.error('创建客户失败', error);
      throw error;
    }
  },

  async update(id: string, data: Partial<Customer>): Promise<Customer> {
    try {
      const response = await axiosForBackend({
        url: `/api/customers/${id}`,
        method: 'PUT',
        data,
      });
      return response.data.data;
    } catch (error) {
      logger.error('更新客户失败', error);
      throw error;
    }
  },

  async delete(id: string): Promise<void> {
    try {
      await axiosForBackend({
        url: `/api/customers/${id}`,
        method: 'DELETE',
      });
    } catch (error) {
      logger.error('删除客户失败', error);
      throw error;
    }
  },
};

// ==================== 合同管理 API ====================

export interface Contract {
  id: string;
  code: string;
  name: string;
  customer_id: string;
  customer_name: string;
  type: 'fixed_price' | 'time_material' | 'framework';
  amount: number;
  sign_date: string;
  start_date: string;
  end_date: string;
  status: 'draft' | 'active' | 'completed' | 'terminated';
  description?: string;
  created_at?: string;
  updated_at?: string;
}

export const contractApi = {
  async getAll(params?: PaginationParams): Promise<Contract[]> {
    try {
      const response = await axiosForBackend({
        url: '/api/contracts',
        method: 'GET',
        params,
      });
      return response.data.data;
    } catch (error) {
      logger.error('获取合同列表失败', error);
      throw error;
    }
  },

  async create(data: Omit<Contract, 'id' | 'customer_name' | 'created_at' | 'updated_at'>): Promise<Contract> {
    try {
      const response = await axiosForBackend({
        url: '/api/contracts',
        method: 'POST',
        data,
      });
      return response.data.data;
    } catch (error) {
      logger.error('创建合同失败', error);
      throw error;
    }
  },

  async update(id: string, data: Partial<Contract>): Promise<Contract> {
    try {
      const response = await axiosForBackend({
        url: `/api/contracts/${id}`,
        method: 'PUT',
        data,
      });
      return response.data.data;
    } catch (error) {
      logger.error('更新合同失败', error);
      throw error;
    }
  },

  async delete(id: string): Promise<void> {
    try {
      await axiosForBackend({
        url: `/api/contracts/${id}`,
        method: 'DELETE',
      });
    } catch (error) {
      logger.error('删除合同失败', error);
      throw error;
    }
  },
};

// ==================== 用户管理 API ====================

export interface User {
  id: string;
  account: string;
  name: string;
  department: string;
  role: string;
  status: 'enabled' | 'disabled';
  email: string;
  phone: string;
  lastLoginTime: string;
  created_at?: string;
  updated_at?: string;
}

export const userApi = {
  async getAll(params?: PaginationParams): Promise<User[]> {
    try {
      const response = await axiosForBackend({
        url: '/api/users',
        method: 'GET',
        params,
      });
      return response.data.data;
    } catch (error) {
      logger.error('获取用户列表失败', error);
      throw error;
    }
  },

  async create(data: Omit<User, 'id' | 'lastLoginTime' | 'created_at' | 'updated_at'>): Promise<User> {
    try {
      const response = await axiosForBackend({
        url: '/api/users',
        method: 'POST',
        data,
      });
      return response.data.data;
    } catch (error) {
      logger.error('创建用户失败', error);
      throw error;
    }
  },

  async update(id: string, data: Partial<User>): Promise<User> {
    try {
      const response = await axiosForBackend({
        url: `/api/users/${id}`,
        method: 'PUT',
        data,
      });
      return response.data.data;
    } catch (error) {
      logger.error('更新用户失败', error);
      throw error;
    }
  },

  async delete(id: string): Promise<void> {
    try {
      await axiosForBackend({
        url: `/api/users/${id}`,
        method: 'DELETE',
      });
    } catch (error) {
      logger.error('删除用户失败', error);
      throw error;
    }
  },

  async resetPassword(id: string): Promise<void> {
    try {
      await axiosForBackend({
        url: `/api/users/${id}/reset-password`,
        method: 'POST',
      });
    } catch (error) {
      logger.error('重置密码失败', error);
      throw error;
    }
  },

  async toggleStatus(id: string): Promise<User> {
    try {
      const response = await axiosForBackend({
        url: `/api/users/${id}/toggle-status`,
        method: 'POST',
      });
      return response.data.data;
    } catch (error) {
      logger.error('切换用户状态失败', error);
      throw error;
    }
  },
};

// ==================== 角色权限 API ====================

export interface Role {
  id: string;
  code: string;
  name: string;
  description: string;
  userCount: number;
  status: 'enabled' | 'disabled';
  createTime: string;
  created_at?: string;
  updated_at?: string;
}

export const roleApi = {
  async getAll(params?: PaginationParams): Promise<Role[]> {
    try {
      const response = await axiosForBackend({
        url: '/api/roles',
        method: 'GET',
        params,
      });
      return response.data.data;
    } catch (error) {
      logger.error('获取角色列表失败', error);
      throw error;
    }
  },

  async create(data: Omit<Role, 'id' | 'userCount' | 'createTime' | 'created_at' | 'updated_at'>): Promise<Role> {
    try {
      const response = await axiosForBackend({
        url: '/api/roles',
        method: 'POST',
        data,
      });
      return response.data.data;
    } catch (error) {
      logger.error('创建角色失败', error);
      throw error;
    }
  },

  async update(id: string, data: Partial<Role>): Promise<Role> {
    try {
      const response = await axiosForBackend({
        url: `/api/roles/${id}`,
        method: 'PUT',
        data,
      });
      return response.data.data;
    } catch (error) {
      logger.error('更新角色失败', error);
      throw error;
    }
  },

  async delete(id: string): Promise<void> {
    try {
      await axiosForBackend({
        url: `/api/roles/${id}`,
        method: 'DELETE',
      });
    } catch (error) {
      logger.error('删除角色失败', error);
      throw error;
    }
  },
};

// ==================== 里程碑模板 API ====================

export interface MilestoneTemplate {
  id: string;
  name: string;
  category_id: string;
  category_name: string;
  description: string;
  milestones: any[];
  status: 'active' | 'inactive';
  created_at?: string;
  updated_at?: string;
}

export const milestoneTemplateApi = {
  async getAll(params?: PaginationParams): Promise<MilestoneTemplate[]> {
    try {
      const response = await axiosForBackend({
        url: '/api/milestone-templates',
        method: 'GET',
        params,
      });
      return response.data.data;
    } catch (error) {
      logger.error('获取里程碑模板列表失败', error);
      throw error;
    }
  },

  async create(data: Omit<MilestoneTemplate, 'id' | 'category_name' | 'created_at' | 'updated_at'>): Promise<MilestoneTemplate> {
    try {
      const response = await axiosForBackend({
        url: '/api/milestone-templates',
        method: 'POST',
        data,
      });
      return response.data.data;
    } catch (error) {
      logger.error('创建里程碑模板失败', error);
      throw error;
    }
  },

  async update(id: string, data: Partial<MilestoneTemplate>): Promise<MilestoneTemplate> {
    try {
      const response = await axiosForBackend({
        url: `/api/milestone-templates/${id}`,
        method: 'PUT',
        data,
      });
      return response.data.data;
    } catch (error) {
      logger.error('更新里程碑模板失败', error);
      throw error;
    }
  },

  async delete(id: string): Promise<void> {
    try {
      await axiosForBackend({
        url: `/api/milestone-templates/${id}`,
        method: 'DELETE',
      });
    } catch (error) {
      logger.error('删除里程碑模板失败', error);
      throw error;
    }
  },
};

// ==================== 成本项目 API ====================

export interface CostItem {
  id: string;
  code: string;
  name: string;
  category_id: string;
  category_name: string;
  type: 'labor' | 'material' | 'expense';
  description: string;
  status: 'active' | 'inactive';
  created_at?: string;
  updated_at?: string;
}

export const costItemApi = {
  async getAll(params?: PaginationParams): Promise<CostItem[]> {
    try {
      const response = await axiosForBackend({
        url: '/api/cost-items',
        method: 'GET',
        params,
      });
      return response.data.data;
    } catch (error) {
      logger.error('获取成本项目列表失败', error);
      throw error;
    }
  },

  async create(data: Omit<CostItem, 'id' | 'category_name' | 'created_at' | 'updated_at'>): Promise<CostItem> {
    try {
      const response = await axiosForBackend({
        url: '/api/cost-items',
        method: 'POST',
        data,
      });
      return response.data.data;
    } catch (error) {
      logger.error('创建成本项目失败', error);
      throw error;
    }
  },

  async update(id: string, data: Partial<CostItem>): Promise<CostItem> {
    try {
      const response = await axiosForBackend({
        url: `/api/cost-items/${id}`,
        method: 'PUT',
        data,
      });
      return response.data.data;
    } catch (error) {
      logger.error('更新成本项目失败', error);
      throw error;
    }
  },

  async delete(id: string): Promise<void> {
    try {
      await axiosForBackend({
        url: `/api/cost-items/${id}`,
        method: 'DELETE',
      });
    } catch (error) {
      logger.error('删除成本项目失败', error);
      throw error;
    }
  },
};

// ==================== 标准毛利率 API ====================

export interface ProfitRate {
  id: string;
  category_id: string;
  category_name: string;
  min_rate: number;
  standard_rate: number;
  description: string;
  status: 'active' | 'inactive';
  created_at?: string;
  updated_at?: string;
}

export const profitRateApi = {
  async getAll(params?: PaginationParams): Promise<ProfitRate[]> {
    try {
      const response = await axiosForBackend({
        url: '/api/profit-rates',
        method: 'GET',
        params,
      });
      return response.data.data;
    } catch (error) {
      logger.error('获取标准毛利率列表失败', error);
      throw error;
    }
  },

  async create(data: Omit<ProfitRate, 'id' | 'category_name' | 'created_at' | 'updated_at'>): Promise<ProfitRate> {
    try {
      const response = await axiosForBackend({
        url: '/api/profit-rates',
        method: 'POST',
        data,
      });
      return response.data.data;
    } catch (error) {
      logger.error('创建标准毛利率失败', error);
      throw error;
    }
  },

  async update(id: string, data: Partial<ProfitRate>): Promise<ProfitRate> {
    try {
      const response = await axiosForBackend({
        url: `/api/profit-rates/${id}`,
        method: 'PUT',
        data,
      });
      return response.data.data;
    } catch (error) {
      logger.error('更新标准毛利率失败', error);
      throw error;
    }
  },

  async delete(id: string): Promise<void> {
    try {
      await axiosForBackend({
        url: `/api/profit-rates/${id}`,
        method: 'DELETE',
      });
    } catch (error) {
      logger.error('删除标准毛利率失败', error);
      throw error;
    }
  },
};
