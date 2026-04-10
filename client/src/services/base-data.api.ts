// 基础数据管理 - API服务层

import { axiosForBackend } from '@lark-apaas/client-toolkit/utils/getAxiosForBackend';
import type {
  MilestoneTemplate,
  MilestoneTemplateFormData,
  CostItem,
  CostItemFormData,
  StandardProfitRate,
  StandardProfitRateFormData,
  Department,
  DepartmentFormData,
  Employee,
  EmployeeFormData,
  Material,
  MaterialFormData,
  Customer,
  CustomerFormData,
  Contract,
  ContractFormData,
  ApiResponse,
  ProjectCategory,
  EmployeeLevel,
} from '@/types/base-data.types';

// ========== API响应格式化 ==========

const createSuccessResponse = <T>(data: T): ApiResponse<T> => ({
  success: true,
  data,
});

const createErrorResponse = <T>(error: string): ApiResponse<T> => ({
  success: false,
  error,
});

// ========== 模拟数据存储 ==========

// 模拟延迟
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// ========== 里程碑模板API ==========

export const milestoneTemplateApi = {
  // 获取里程碑模板列表
  getList: async (): Promise<ApiResponse<MilestoneTemplate[]>> => {
    await delay(300);
    const mockData: MilestoneTemplate[] = [
      {
        id: '1',
        name: '项目启动',
        wbs_code: '1.0',
        deliverable: '项目启动会议纪要',
        duration_days: 2,
        has_stage_confirmation: true,
        has_external_review: false,
        sort_order: 1,
        is_active: true,
        created_at: '2024-01-01T00:00:00Z',
        updated_at: '2024-01-01T00:00:00Z',
      },
      {
        id: '2',
        name: '需求分析',
        wbs_code: '1.1',
        deliverable: '需求规格说明书',
        duration_days: 5,
        has_stage_confirmation: true,
        has_external_review: true,
        sort_order: 2,
        is_active: true,
        created_at: '2024-01-01T00:00:00Z',
        updated_at: '2024-01-01T00:00:00Z',
      },
      {
        id: '3',
        name: '系统设计',
        wbs_code: '1.2',
        deliverable: '系统设计文档',
        duration_days: 7,
        has_stage_confirmation: true,
        has_external_review: true,
        sort_order: 3,
        is_active: true,
        created_at: '2024-01-01T00:00:00Z',
        updated_at: '2024-01-01T00:00:00Z',
      },
      {
        id: '4',
        name: '开发实施',
        wbs_code: '2.0',
        deliverable: '系统代码',
        duration_days: 20,
        has_stage_confirmation: false,
        has_external_review: false,
        sort_order: 4,
        is_active: true,
        created_at: '2024-01-01T00:00:00Z',
        updated_at: '2024-01-01T00:00:00Z',
      },
      {
        id: '5',
        name: '测试验收',
        wbs_code: '3.0',
        deliverable: '测试报告',
        duration_days: 10,
        has_stage_confirmation: true,
        has_external_review: true,
        sort_order: 5,
        is_active: true,
        created_at: '2024-01-01T00:00:00Z',
        updated_at: '2024-01-01T00:00:00Z',
      },
      {
        id: '6',
        name: '项目交付',
        wbs_code: '4.0',
        deliverable: '用户手册、系统上线',
        duration_days: 3,
        has_stage_confirmation: true,
        has_external_review: false,
        sort_order: 6,
        is_active: true,
        created_at: '2024-01-01T00:00:00Z',
        updated_at: '2024-01-01T00:00:00Z',
      },
    ];
    return createSuccessResponse(mockData);
  },

  create: async (data: MilestoneTemplateFormData): Promise<ApiResponse<MilestoneTemplate>> => {
    await delay(300);
    const newItem: MilestoneTemplate = {
      id: Math.random().toString(36).substr(2, 9),
      ...data,
      wbs_code: data.wbs_code || null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    return createSuccessResponse(newItem);
  },

  update: async (id: string, data: MilestoneTemplateFormData): Promise<ApiResponse<MilestoneTemplate>> => {
    await delay(300);
    const updatedItem: MilestoneTemplate = {
      id,
      ...data,
      wbs_code: data.wbs_code || null,
      created_at: '2024-01-01T00:00:00Z',
      updated_at: new Date().toISOString(),
    };
    return createSuccessResponse(updatedItem);
  },

  delete: async (id: string): Promise<ApiResponse<void>> => {
    await delay(300);
    return createSuccessResponse(undefined);
  },
};

// ========== 成本项目API ==========

export const costItemApi = {
  getList: async (): Promise<ApiResponse<CostItem[]>> => {
    await delay(300);
    const mockData: CostItem[] = [
      { id: '1', name: '项目经理', category: '人工', code: 'P001', unit: '人天', description: '项目经理人工成本', sort_order: 1, is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
      { id: '2', name: '系统分析师', category: '人工', code: 'P002', unit: '人天', description: '系统分析师人工成本', sort_order: 2, is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
      { id: '3', name: '开发工程师', category: '人工', code: 'P003', unit: '人天', description: '开发工程师人工成本', sort_order: 3, is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
      { id: '4', name: '差旅费', category: '费用', code: 'E001', unit: '次', description: '项目差旅费用', sort_order: 4, is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
      { id: '5', name: '会议费', category: '费用', code: 'E002', unit: '次', description: '项目会议费用', sort_order: 5, is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
      { id: '6', name: '培训费', category: '费用', code: 'E003', unit: '次', description: '项目培训费用', sort_order: 6, is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
      { id: '7', name: '服务器', category: '采购', code: 'M001', unit: '台', description: '服务器采购', sort_order: 7, is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
      { id: '8', name: '存储设备', category: '采购', code: 'M002', unit: '台', description: '存储设备采购', sort_order: 8, is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
      { id: '9', name: '网络设备', category: '采购', code: 'M003', unit: '台', description: '网络设备采购', sort_order: 9, is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
    ];
    return createSuccessResponse(mockData);
  },

  create: async (data: CostItemFormData): Promise<ApiResponse<CostItem>> => {
    await delay(300);
    const newItem: CostItem = {
      id: Math.random().toString(36).substr(2, 9),
      ...data,
      code: data.code || null,
      description: data.description || null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    return createSuccessResponse(newItem);
  },

  update: async (id: string, data: CostItemFormData): Promise<ApiResponse<CostItem>> => {
    await delay(300);
    const updatedItem: CostItem = {
      id,
      ...data,
      code: data.code || null,
      description: data.description || null,
      created_at: '2024-01-01T00:00:00Z',
      updated_at: new Date().toISOString(),
    };
    return createSuccessResponse(updatedItem);
  },

  delete: async (id: string): Promise<ApiResponse<void>> => {
    await delay(300);
    return createSuccessResponse(undefined);
  },
};

// ========== 标准毛利率API ==========

export const profitRateApi = {
  getList: async (projectTypeId?: string): Promise<ApiResponse<StandardProfitRate[]>> => {
    try {
      const params = projectTypeId ? { projectTypeId } : {};
      const response = await axiosForBackend({
        url: '/api/profit-rates',
        method: 'GET',
        params,
      });
      return { success: true, data: response.data };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  },

  create: async (data: StandardProfitRateFormData): Promise<ApiResponse<StandardProfitRate>> => {
    try {
      const response = await axiosForBackend({
        url: '/api/profit-rates',
        method: 'POST',
        data,
      });
      return { success: true, data: response.data };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  },

  update: async (id: string, data: StandardProfitRateFormData): Promise<ApiResponse<StandardProfitRate>> => {
    try {
      const response = await axiosForBackend({
        url: `/api/profit-rates/${id}`,
        method: 'PUT',
        data,
      });
      return { success: true, data: response.data };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  },

  delete: async (id: string): Promise<ApiResponse<void>> => {
    try {
      await axiosForBackend({
        url: `/api/profit-rates/${id}`,
        method: 'DELETE',
      });
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  },
};

// ========== 部门API ==========

export const departmentApi = {
  getTree: async (): Promise<ApiResponse<Department[]>> => {
    await delay(300);
    const mockData: Department[] = [
      {
        id: '1',
        name: '公司总部',
        parent_id: null,
        code: 'HQ',
        manager_id: null,
        manager_name: '张总',
        description: '公司总部',
        sort_order: 1,
        is_active: true,
        children: [
          {
            id: '2',
            name: '技术研发部',
            parent_id: '1',
            code: 'RD',
            manager_id: null,
            manager_name: '李经理',
            description: '技术研发部门',
            sort_order: 1,
            is_active: true,
            children: [
              {
                id: '5',
                name: '前端开发组',
                parent_id: '2',
                code: 'FE',
                manager_id: null,
                manager_name: '王组长',
                description: '前端开发小组',
                sort_order: 1,
                is_active: true,
                children: [],
                created_at: '2024-01-01T00:00:00Z',
                updated_at: '2024-01-01T00:00:00Z',
              },
              {
                id: '6',
                name: '后端开发组',
                parent_id: '2',
                code: 'BE',
                manager_id: null,
                manager_name: '赵组长',
                description: '后端开发小组',
                sort_order: 2,
                is_active: true,
                children: [],
                created_at: '2024-01-01T00:00:00Z',
                updated_at: '2024-01-01T00:00:00Z',
              },
            ],
            created_at: '2024-01-01T00:00:00Z',
            updated_at: '2024-01-01T00:00:00Z',
          },
          {
            id: '3',
            name: '市场营销部',
            parent_id: '1',
            code: 'MK',
            manager_id: null,
            manager_name: '刘经理',
            description: '市场营销部门',
            sort_order: 2,
            is_active: true,
            children: [],
            created_at: '2024-01-01T00:00:00Z',
            updated_at: '2024-01-01T00:00:00Z',
          },
          {
            id: '4',
            name: '人力资源部',
            parent_id: '1',
            code: 'HR',
            manager_id: null,
            manager_name: '陈经理',
            description: '人力资源部门',
            sort_order: 3,
            is_active: true,
            children: [],
            created_at: '2024-01-01T00:00:00Z',
            updated_at: '2024-01-01T00:00:00Z',
          },
        ],
        created_at: '2024-01-01T00:00:00Z',
        updated_at: '2024-01-01T00:00:00Z',
      },
    ];
    return createSuccessResponse(mockData);
  },

  getList: async (): Promise<ApiResponse<Department[]>> => {
    const treeResponse = await departmentApi.getTree();
    const flatten = (deps: Department[]): Department[] => {
      let result: Department[] = [];
      deps.forEach(dep => {
        result.push(dep);
        if (dep.children && dep.children.length > 0) {
          result = result.concat(flatten(dep.children));
        }
      });
      return result;
    };
    return createSuccessResponse(flatten(treeResponse.data || []));
  },

  create: async (data: DepartmentFormData): Promise<ApiResponse<Department>> => {
    await delay(300);
    const newItem: Department = {
      id: Math.random().toString(36).substr(2, 9),
      ...data,
      parent_id: data.parent_id || null,
      code: data.code || null,
      manager_id: data.manager_id || null,
      description: data.description || null,
      children: [],
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    return createSuccessResponse(newItem);
  },

  update: async (id: string, data: DepartmentFormData): Promise<ApiResponse<Department>> => {
    await delay(300);
    const updatedItem: Department = {
      id,
      ...data,
      parent_id: data.parent_id || null,
      code: data.code || null,
      manager_id: data.manager_id || null,
      description: data.description || null,
      children: [],
      created_at: '2024-01-01T00:00:00Z',
      updated_at: new Date().toISOString(),
    };
    return createSuccessResponse(updatedItem);
  },

  delete: async (id: string): Promise<ApiResponse<void>> => {
    await delay(300);
    return createSuccessResponse(undefined);
  },
};

// ========== 员工API ==========

export const employeeApi = {
  getList: async (params?: { department_id?: string; level_id?: string }): Promise<ApiResponse<Employee[]>> => {
    await delay(300);
    const mockData: Employee[] = [
      { id: '1', name: '张三', code: 'E001', department_id: '2', department_name: '技术研发部', level_id: '1', level_name: '高级', position: '高级工程师', email: 'zhangsan@example.com', phone: '13800138001', is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
      { id: '2', name: '李四', code: 'E002', department_id: '2', department_name: '技术研发部', level_id: '2', level_name: '中级', position: '中级工程师', email: 'lisi@example.com', phone: '13800138002', is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
      { id: '3', name: '王五', code: 'E003', department_id: '5', department_name: '前端开发组', level_id: '2', level_name: '中级', position: '前端工程师', email: 'wangwu@example.com', phone: '13800138003', is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
      { id: '4', name: '赵六', code: 'E004', department_id: '6', department_name: '后端开发组', level_id: '2', level_name: '中级', position: '后端工程师', email: 'zhaoliu@example.com', phone: '13800138004', is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
      { id: '5', name: '钱七', code: 'E005', department_id: '3', department_name: '市场营销部', level_id: '1', level_name: '高级', position: '市场经理', email: 'qianqi@example.com', phone: '13800138005', is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
      { id: '6', name: '孙八', code: 'E006', department_id: '3', department_name: '市场营销部', level_id: '3', level_name: '初级', position: '市场专员', email: 'sunba@example.com', phone: '13800138006', is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
      { id: '7', name: '周九', code: 'E007', department_id: '4', department_name: '人力资源部', level_id: '1', level_name: '高级', position: 'HR经理', email: 'zhoujiu@example.com', phone: '13800138007', is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
      { id: '8', name: '吴十', code: 'E008', department_id: '4', department_name: '人力资源部', level_id: '3', level_name: '初级', position: 'HR专员', email: 'wushi@example.com', phone: '13800138008', is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
    ];
    return createSuccessResponse(mockData);
  },

  create: async (data: EmployeeFormData): Promise<ApiResponse<Employee>> => {
    await delay(300);
    const newItem: Employee = {
      id: Math.random().toString(36).substr(2, 9),
      ...data,
      email: data.email || null,
      phone: data.phone || null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    return createSuccessResponse(newItem);
  },

  update: async (id: string, data: EmployeeFormData): Promise<ApiResponse<Employee>> => {
    await delay(300);
    const updatedItem: Employee = {
      id,
      ...data,
      email: data.email || null,
      phone: data.phone || null,
      created_at: '2024-01-01T00:00:00Z',
      updated_at: new Date().toISOString(),
    };
    return createSuccessResponse(updatedItem);
  },

  delete: async (id: string): Promise<ApiResponse<void>> => {
    await delay(300);
    return createSuccessResponse(undefined);
  },
};

// ========== 物料API ==========

export const materialApi = {
  getList: async (): Promise<ApiResponse<Material[]>> => {
    await delay(300);
    const mockData: Material[] = [
      { id: '1', name: 'Dell服务器', code: 'M001', category: '服务器', spec: 'PowerEdge R740', unit: '台', unit_price: 45000, description: 'Dell企业级服务器', is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
      { id: '2', name: '华为交换机', code: 'M002', category: '网络设备', spec: 'S5735-L48T4S-A', unit: '台', unit_price: 12000, description: '华为企业级交换机', is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
      { id: '3', name: '存储阵列', code: 'M003', category: '存储设备', spec: 'NetApp AFF A220', unit: '台', unit_price: 68000, description: 'NetApp存储阵列', is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
      { id: '4', name: '安全防火墙', code: 'M004', category: '网络安全', spec: 'Fortinet FortiGate 100F', unit: '台', unit_price: 25000, description: 'Fortinet下一代防火墙', is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
    ];
    return createSuccessResponse(mockData);
  },

  create: async (data: MaterialFormData): Promise<ApiResponse<Material>> => {
    await delay(300);
    const newItem: Material = {
      id: Math.random().toString(36).substr(2, 9),
      ...data,
      category: data.category || null,
      spec: data.spec || null,
      description: data.description || null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    return createSuccessResponse(newItem);
  },

  update: async (id: string, data: MaterialFormData): Promise<ApiResponse<Material>> => {
    await delay(300);
    const updatedItem: Material = {
      id,
      ...data,
      category: data.category || null,
      spec: data.spec || null,
      description: data.description || null,
      created_at: '2024-01-01T00:00:00Z',
      updated_at: new Date().toISOString(),
    };
    return createSuccessResponse(updatedItem);
  },

  delete: async (id: string): Promise<ApiResponse<void>> => {
    await delay(300);
    return createSuccessResponse(undefined);
  },
};

// ========== 客户API ==========

export const customerApi = {
  getList: async (): Promise<ApiResponse<Customer[]>> => {
    await delay(300);
    const mockData: Customer[] = [
      { id: '1', name: '北京市政府', code: 'C001', type: '政府', contact_person: '王处长', contact_phone: '010-12345678', address: '北京市东城区', description: '北京市政府部门', is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
      { id: '2', name: '中国银行', code: 'C002', type: '国企', contact_person: '李经理', contact_phone: '021-87654321', address: '上海市浦东新区', description: '中国银行上海分行', is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
      { id: '3', name: '腾讯科技', code: 'C003', type: '私企', contact_person: '张总监', contact_phone: '0755-11112222', address: '深圳市南山区', description: '腾讯科技有限公司', is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
    ];
    return createSuccessResponse(mockData);
  },

  create: async (data: CustomerFormData): Promise<ApiResponse<Customer>> => {
    await delay(300);
    const newItem: Customer = {
      id: Math.random().toString(36).substr(2, 9),
      ...data,
      type: data.type || null,
      contact_person: data.contact_person || null,
      contact_phone: data.contact_phone || null,
      address: data.address || null,
      description: data.description || null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    return createSuccessResponse(newItem);
  },

  update: async (id: string, data: CustomerFormData): Promise<ApiResponse<Customer>> => {
    await delay(300);
    const updatedItem: Customer = {
      id,
      ...data,
      type: data.type || null,
      contact_person: data.contact_person || null,
      contact_phone: data.contact_phone || null,
      address: data.address || null,
      description: data.description || null,
      created_at: '2024-01-01T00:00:00Z',
      updated_at: new Date().toISOString(),
    };
    return createSuccessResponse(updatedItem);
  },

  delete: async (id: string): Promise<ApiResponse<void>> => {
    await delay(300);
    return createSuccessResponse(undefined);
  },
};

// ========== 合同API ==========

export const contractApi = {
  getList: async (params?: { customer_id?: string; status?: string }): Promise<ApiResponse<Contract[]>> => {
    await delay(300);
    const mockData: Contract[] = [
      { id: '1', code: 'CT2024001', name: '北京市政府信息化项目合同', customer_id: '1', customer_name: '北京市政府', amount: 1250000, sign_date: '2024-01-15', start_date: '2024-02-01', end_date: '2024-12-31', status: '执行中', description: '北京市政府信息化建设项目', is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
      { id: '2', code: 'CT2024002', name: '中国银行系统升级合同', customer_id: '2', customer_name: '中国银行', amount: 880000, sign_date: '2024-02-20', start_date: '2024-03-01', end_date: '2024-09-30', status: '执行中', description: '中国银行系统升级项目', is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
      { id: '3', code: 'CT2024003', name: '腾讯云服务合同', customer_id: '3', customer_name: '腾讯科技', amount: 650000, sign_date: '2024-03-10', start_date: '2024-04-01', end_date: '2025-03-31', status: '已签订', description: '腾讯云服务项目', is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
    ];
    return createSuccessResponse(mockData);
  },

  create: async (data: ContractFormData): Promise<ApiResponse<Contract>> => {
    await delay(300);
    const newItem: Contract = {
      id: Math.random().toString(36).substr(2, 9),
      ...data,
      description: data.description || null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    return createSuccessResponse(newItem);
  },

  update: async (id: string, data: ContractFormData): Promise<ApiResponse<Contract>> => {
    await delay(300);
    const updatedItem: Contract = {
      id,
      ...data,
      description: data.description || null,
      created_at: '2024-01-01T00:00:00Z',
      updated_at: new Date().toISOString(),
    };
    return createSuccessResponse(updatedItem);
  },

  delete: async (id: string): Promise<ApiResponse<void>> => {
    await delay(300);
    return createSuccessResponse(undefined);
  },
};

// ========== 关联数据API ==========

export const referenceDataApi = {
  getProjectCategories: async (): Promise<ApiResponse<ProjectCategory[]>> => {
    await delay(200);
    const mockData: ProjectCategory[] = [
      { id: '1', name: '软件开发项目' },
      { id: '2', name: '系统集成项目' },
      { id: '3', name: '咨询服务项目' },
      { id: '4', name: '运维服务项目' },
      { id: '5', name: '培训项目' },
    ];
    return createSuccessResponse(mockData);
  },

  getDepartments: async (): Promise<ApiResponse<Department[]>> => {
    return departmentApi.getList();
  },

  getEmployeeLevels: async (): Promise<ApiResponse<EmployeeLevel[]>> => {
    await delay(200);
    const mockData: EmployeeLevel[] = [
      { id: '1', name: '高级' },
      { id: '2', name: '中级' },
      { id: '3', name: '初级' },
    ];
    return createSuccessResponse(mockData);
  },

  getCustomers: async (): Promise<ApiResponse<Customer[]>> => {
    return customerApi.getList();
  },
};
