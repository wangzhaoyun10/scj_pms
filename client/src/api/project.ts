/**
 * 项目管理API接口
 * 支持模拟数据模式
 */

import axios from 'axios';
import type {
  Project,
  ProjectListParams,
  ProjectListResponse,
  ProjectDetailResponse,
  CreateProjectParams,
  UpdateProjectParams,
  ProjectStatistics,
} from '@/types/project';
import { mockProjects, mockStatistics } from '@/utils/mockData';

// 检查是否使用模拟数据模式
const USE_MOCK_DATA = process.env.REACT_APP_MOCK_DATA === 'true';

// 创建axios实例
const request = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL || '/api',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 请求拦截器
request.interceptors.request.use(
  (config) => {
    // 可以在这里添加token等认证信息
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

// 响应拦截器
request.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    // 如果使用模拟数据模式，返回模拟数据
    if (USE_MOCK_DATA && error.code === 'ERR_NETWORK') {
      console.warn('网络请求失败，使用模拟数据');
      return Promise.resolve({ data: mockProjects });
    }

    // 统一错误处理
    if (error.response) {
      switch (error.response.status) {
        case 401:
          console.error('未授权，请登录');
          break;
        case 403:
          console.error('无权限访问');
          break;
        case 404:
          console.error('资源不存在');
          break;
        case 500:
          console.error('服务器错误');
          break;
        default:
          console.error('请求错误:', error.response.data?.message || error.message);
      }
    } else if (error.request) {
      console.error('网络错误，请检查网络连接');
    } else {
      console.error('请求配置错误:', error.message);
    }
    return Promise.reject(error);
  }
);

/**
 * 项目管理API
 */
export const projectApi = {
  /**
   * 获取项目列表
   */
  getProjectList: async (params: ProjectListParams): Promise<ProjectListResponse> => {
    if (USE_MOCK_DATA) {
      const { page = 1, pageSize = 10, keyword, projectType, projectStatus } = params;

      let filteredProjects = [...mockProjects];

      // 关键词搜索
      if (keyword) {
        filteredProjects = filteredProjects.filter(
          (p) =>
            p.projectName.includes(keyword) || p.projectCode.includes(keyword)
        );
      }

      // 项目类型筛选
      if (projectType) {
        filteredProjects = filteredProjects.filter((p) => p.projectType === projectType);
      }

      // 项目状态筛选
      if (projectStatus) {
        filteredProjects = filteredProjects.filter((p) => p.projectStatus === projectStatus);
      }

      // 分页
      const start = (page - 1) * pageSize;
      const end = start + pageSize;
      const list = filteredProjects.slice(start, end);

      return {
        list,
        total: filteredProjects.length,
        page,
        pageSize,
        totalPages: Math.ceil(filteredProjects.length / pageSize),
      };
    }

    return request.get('/projects', { params });
  },

  /**
   * 获取项目详情
   */
  getProjectDetail: async (id: string): Promise<ProjectDetailResponse> => {
    if (USE_MOCK_DATA) {
      const project = mockProjects.find((p) => p.id === id);
      if (!project) {
        throw new Error('项目不存在');
      }
      return {
        ...project,
        members: [],
        milestones: [],
        budgets: [],
        statistics: mockStatistics,
        activities: [],
      };
    }

    return request.get(`/projects/${id}`);
  },

  /**
   * 创建项目
   */
  createProject: async (data: CreateProjectParams): Promise<Project> => {
    if (USE_MOCK_DATA) {
      const newProject: Project = {
        id: Date.now().toString(),
        ...data,
        actualProgress: 0,
        plannedProgress: 0,
        createdAt: new Date(),
        updatedAt: new Date(),
        createdBy: 'admin',
        updatedBy: 'admin',
      } as any;
      mockProjects.push(newProject);
      return newProject;
    }

    return request.post('/projects', data);
  },

  /**
   * 更新项目
   */
  updateProject: async (id: string, data: UpdateProjectParams): Promise<Project> => {
    if (USE_MOCK_DATA) {
      const index = mockProjects.findIndex((p) => p.id === id);
      if (index === -1) {
        throw new Error('项目不存在');
      }
      mockProjects[index] = { ...mockProjects[index], ...data, updatedAt: new Date() };
      return mockProjects[index];
    }

    return request.put(`/projects/${id}`, data);
  },

  /**
   * 删除项目
   */
  deleteProject: async (id: string): Promise<void> => {
    if (USE_MOCK_DATA) {
      const index = mockProjects.findIndex((p) => p.id === id);
      if (index === -1) {
        throw new Error('项目不存在');
      }
      mockProjects.splice(index, 1);
      return;
    }

    return request.delete(`/projects/${id}`);
  },

  /**
   * 获取项目统计信息
   */
  getProjectStatistics: async (id: string): Promise<ProjectStatistics> => {
    if (USE_MOCK_DATA) {
      return mockStatistics;
    }

    return request.get(`/projects/${id}/statistics`);
  },

  /**
   * 更新项目状态
   */
  updateProjectStatus: async (id: string, status: string): Promise<Project> => {
    if (USE_MOCK_DATA) {
      const project = mockProjects.find((p) => p.id === id);
      if (!project) {
        throw new Error('项目不存在');
      }
      project.projectStatus = status as any;
      project.updatedAt = new Date();
      return project;
    }

    return request.patch(`/projects/${id}/status`, { status });
  },

  /**
   * 获取项目成员列表
   */
  getProjectMembers: async (id: string): Promise<any[]> => {
    if (USE_MOCK_DATA) {
      return [];
    }

    return request.get(`/projects/${id}/members`);
  },

  /**
   * 添加项目成员
   */
  addProjectMember: async (id: string, userId: string, role: string): Promise<void> => {
    if (USE_MOCK_DATA) {
      return;
    }

    return request.post(`/projects/${id}/members`, { userId, role });
  },

  /**
   * 移除项目成员
   */
  removeProjectMember: async (id: string, userId: string): Promise<void> => {
    if (USE_MOCK_DATA) {
      return;
    }

    return request.delete(`/projects/${id}/members/${userId}`);
  },

  /**
   * 搜索项目
   */
  searchProjects: async (keyword: string): Promise<Project[]> => {
    if (USE_MOCK_DATA) {
      return mockProjects.filter(
        (p) =>
          p.projectName.includes(keyword) || p.projectCode.includes(keyword)
      );
    }

    return request.get('/projects/search', { params: { keyword } });
  },
};

export default projectApi;