import { axiosForBackend } from '@lark-apaas/client-toolkit/utils/getAxiosForBackend';

interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface ExpenseItem {
  id: string;
  name: string;
  category: string;
  code: string | null;
  unit: string | null;
  description: string | null;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface ExpenseItemFormData {
  name: string;
  category: string;
  code?: string;
  unit?: string;
  description?: string;
  sort_order?: number;
  is_active?: boolean;
}

export const expenseItemApi = {
  getList: async (): Promise<ApiResponse<ExpenseItem[]>> => {
    const response = await axiosForBackend({
      url: '/api/expense-items',
      method: 'GET',
    });
    return response.data;
  },

  create: async (data: ExpenseItemFormData): Promise<ApiResponse<ExpenseItem>> => {
    const response = await axiosForBackend({
      url: '/api/expense-items',
      method: 'POST',
      data,
    });
    return response.data;
  },

  update: async (id: string, data: ExpenseItemFormData): Promise<ApiResponse<ExpenseItem>> => {
    const response = await axiosForBackend({
      url: `/api/expense-items/${id}`,
      method: 'PUT',
      data,
    });
    return response.data;
  },

  delete: async (id: string): Promise<ApiResponse<void>> => {
    const response = await axiosForBackend({
      url: `/api/expense-items/${id}`,
      method: 'DELETE',
    });
    return response.data;
  },

  toggleStatus: async (id: string): Promise<ApiResponse<ExpenseItem>> => {
    const response = await axiosForBackend({
      url: `/api/expense-items/${id}/toggle-status`,
      method: 'PATCH',
    });
    return response.data;
  },
};
