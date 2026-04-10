// WBS里程碑API服务

import { logger } from '@lark-apaas/client-toolkit/logger';
import { axiosForBackend } from '@lark-apaas/client-toolkit/utils/getAxiosForBackend';
import {
  WBSMilestone,
  WBSMilestoneFormData,
  WBSMilestoneBatchFormData,
  BusinessSubcategory,
  ApiResponse,
  BatchOperationResult,
} from '@/types/wbs-milestone.types';

// WBS里程碑API
export const wbsMilestoneApi = {
  // 获取WBS里程碑列表(按业务小类)
  getList: async (businessSubcategoryId: string): Promise<ApiResponse<WBSMilestone[]>> => {
    try {
      const response = await axiosForBackend({
        url: '/api/wbs-milestones',
        method: 'GET',
        params: { project_category_id: businessSubcategoryId },
      });
      return response.data;
    } catch (error) {
      logger.error('获取WBS里程碑列表失败', error);
      throw error;
    }
  },

  // 批量创建WBS里程碑
  batchCreate: async (data: WBSMilestoneBatchFormData): Promise<ApiResponse<BatchOperationResult>> => {
    try {
      const response = await axiosForBackend({
        url: '/api/wbs-milestones/batch',
        method: 'POST',
        data,
      });
      return response.data;
    } catch (error) {
      logger.error('批量创建WBS里程碑失败', error);
      throw error;
    }
  },

  // 更新WBS里程碑
  update: async (id: string, data: WBSMilestoneFormData): Promise<ApiResponse<WBSMilestone>> => {
    try {
      const response = await axiosForBackend({
        url: `/api/wbs-milestones/${id}`,
        method: 'PUT',
        data,
      });
      return response.data;
    } catch (error) {
      logger.error('更新WBS里程碑失败', error);
      throw error;
    }
  },

  // 删除WBS里程碑
  delete: async (id: string): Promise<ApiResponse<void>> => {
    try {
      const response = await axiosForBackend({
        url: `/api/wbs-milestones/${id}`,
        method: 'DELETE',
      });
      return response.data;
    } catch (error) {
      logger.error('删除WBS里程碑失败', error);
      throw error;
    }
  },

  // 切换启用状态
  toggleStatus: async (id: string): Promise<ApiResponse<WBSMilestone>> => {
    try {
      const response = await axiosForBackend({
        url: `/api/wbs-milestones/${id}/toggle-status`,
        method: 'PATCH',
      });
      return response.data;
    } catch (error) {
      logger.error('切换WBS里程碑状态失败', error);
      throw error;
    }
  },
};

// 业务小类API
export const businessSubcategoryApi = {
  // 获取业务小类列表
  getList: async (params?: { is_active?: boolean }): Promise<ApiResponse<BusinessSubcategory[]>> => {
    try {
      const response = await axiosForBackend({
        url: '/api/wbs-milestones/subcategories',
        method: 'GET',
        params,
      });
      return response.data;
    } catch (error) {
      logger.error('获取业务小类列表失败', error);
      throw error;
    }
  },
};
