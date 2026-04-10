import { axiosForBackend } from '@lark-apaas/client-toolkit/utils/getAxiosForBackend';

export interface EmployeeLevel {
  id: string;
  name: string;
  code: string;
  daily_rate: number;
  description: string;
  sort_order: number;
  is_active: boolean;
  created_at?: Date;
  updated_at?: Date;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export const employeeLevelApi = {
  getAll: async (search?: string): Promise<EmployeeLevel[]> => {
    const params = search ? { search } : {};
    const response = await axiosForBackend({
      url: '/api/employee-levels',
      method: 'GET',
      params,
    });
    return response.data;
  },

  getById: async (id: string): Promise<EmployeeLevel> => {
    const response = await axiosForBackend({
      url: `/api/employee-levels/${id}`,
      method: 'GET',
    });
    return response.data;
  },

  create: async (data: Partial<EmployeeLevel>): Promise<ApiResponse<EmployeeLevel>> => {
    try {
      const response = await axiosForBackend({
        url: '/api/employee-levels',
        method: 'POST',
        data,
      });
      return { success: true, data: response.data };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  },

  update: async (id: string, data: Partial<EmployeeLevel>): Promise<ApiResponse<EmployeeLevel>> => {
    try {
      const response = await axiosForBackend({
        url: `/api/employee-levels/${id}`,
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
        url: `/api/employee-levels/${id}`,
        method: 'DELETE',
      });
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  },
};
