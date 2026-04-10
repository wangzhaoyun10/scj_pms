/**
 * 工作台API接口封装
 * 基于技术设计文档（design.md）中的接口设计
 */

import axios from 'axios';
import type {
  UserRole,
  TodoListResponse,
  ProjectCardData,
  WorkHourData,
  PerformanceData,
  ApiResponse,
  PageParams,
  SwitchRoleRequest,
  SwitchRoleResponse,
} from '@/types/workbench';

// 创建axios实例
const apiClient = axios.create({
  baseURL: '/api/workbench',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 请求拦截器 - 添加JWT Token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 响应拦截器 - 统一错误处理
apiClient.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    // 统一错误处理
    if (error.response) {
      const { status, data } = error.response;
      switch (status) {
        case 401:
          // 未授权，跳转登录
          window.location.href = '/login';
          break;
        case 403:
          // 无权限
          console.error('无权限访问');
          break;
        case 404:
          console.error('资源不存在');
          break;
        case 500:
          console.error('服务器错误');
          break;
        default:
          console.error(`请求失败: ${data?.message || '未知错误'}`);
      }
    } else if (error.request) {
      console.error('网络错误，请检查网络连接');
    } else {
      console.error('请求配置错误');
    }
    return Promise.reject(error);
  }
);

/**
 * 获取待办列表
 * @param role 当前角色
 * @param params 分页参数
 */
export const getTodoList = async (
  role: UserRole,
  params?: PageParams
): Promise<ApiResponse<TodoListResponse>> => {
  return apiClient.get('/todos', {
    params: {
      role,
      page: params?.page || 1,
      pageSize: params?.pageSize || 10,
    },
  });
};

/**
 * 获取关注项目（决策领导）
 */
export const getFollowedProjects = async (): Promise<ApiResponse<ProjectCardData[]>> => {
  return apiClient.get('/followed-projects');
};

/**
 * 获取我的项目（项目经理/员工）
 * @param role 当前角色
 */
export const getMyProjects = async (role: UserRole): Promise<ApiResponse<ProjectCardData[]>> => {
  return apiClient.get('/my-projects', {
    params: { role },
  });
};

/**
 * 获取部门项目
 */
export const getDeptProjects = async (): Promise<ApiResponse<ProjectCardData[]>> => {
  return apiClient.get('/dept-projects');
};

/**
 * 获取协作项目
 */
export const getCollabProjects = async (): Promise<ApiResponse<ProjectCardData[]>> => {
  return apiClient.get('/collab-projects');
};

/**
 * 获取工时分析
 * @param type 类型（leader/dept/employee）
 * @param year 年份
 */
export const getWorkHourAnalysis = async (
  type: UserRole,
  year?: number
): Promise<ApiResponse<WorkHourData>> => {
  return apiClient.get('/work-hours', {
    params: {
      type,
      year: year || new Date().getFullYear(),
    },
  });
};

/**
 * 获取业绩概览
 * @param type 类型（leader/dept）
 */
export const getPerformanceOverview = async (
  type?: 'leader' | 'dept'
): Promise<ApiResponse<PerformanceData>> => {
  return apiClient.get('/performance', {
    params: { type: type || 'leader' },
  });
};

/**
 * 切换角色
 * @param targetRole 目标角色
 */
export const switchRole = async (
  targetRole: UserRole
): Promise<ApiResponse<SwitchRoleResponse>> => {
  const data: SwitchRoleRequest = { targetRole };
  return apiClient.post('/switch-role', data);
};

/**
 * 处理待办事项
 * @param todoId 待办ID
 * @param action 处理动作
 */
export const processTodo = async (
  todoId: string,
  action: 'approve' | 'reject' | 'view'
): Promise<ApiResponse<any>> => {
  return apiClient.post(`/todos/${todoId}/process`, { action });
};

/**
 * 关注项目
 * @param projectId 项目ID
 */
export const followProject = async (projectId: string): Promise<ApiResponse<any>> => {
  return apiClient.post(`/projects/${projectId}/follow`);
};

/**
 * 取消关注项目
 * @param projectId 项目ID
 */
export const unfollowProject = async (projectId: string): Promise<ApiResponse<any>> => {
  return apiClient.delete(`/projects/${projectId}/follow`);
};

export default {
  getTodoList,
  getFollowedProjects,
  getMyProjects,
  getDeptProjects,
  getCollabProjects,
  getWorkHourAnalysis,
  getPerformanceOverview,
  switchRole,
  processTodo,
  followProject,
  unfollowProject,
};
