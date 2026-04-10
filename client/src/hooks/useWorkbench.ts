/**
 * 工作台数据Hook
 * 用于获取工作台各模块数据
 */

import { useState, useEffect, useCallback } from 'react';
import type {
  UserRole,
  TodoItem,
  ProjectCardData,
  WorkHourData,
  PerformanceData,
  ApiResponse,
  TodoListResponse,
} from '@/types/workbench';
import {
  getTodoList,
  getFollowedProjects,
  getMyProjects,
  getDeptProjects,
  getCollabProjects,
  getWorkHourAnalysis,
  getPerformanceOverview,
} from '@/api/workbench';

/**
 * 通用数据Hook返回类型
 */
interface DataHookResult<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
}

/**
 * 获取待办列表Hook
 * @param role 当前角色
 * @param page 页码
 * @param pageSize 每页数量
 */
export const useTodoList = (
  role: UserRole,
  page: number = 1,
  pageSize: number = 10
): DataHookResult<TodoItem[]> => {
  const [data, setData] = useState<TodoItem[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response: ApiResponse<TodoListResponse> = await getTodoList(role, { page, pageSize });
      if (response.code === 200) {
        setData(response.data.list);
      } else {
        setError(response.message);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || '获取待办列表失败');
    } finally {
      setLoading(false);
    }
  }, [role, page, pageSize]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // 监听角色切换事件
  useEffect(() => {
    const handleRoleChange = () => {
      fetchData();
    };
    window.addEventListener('roleChanged', handleRoleChange);
    return () => {
      window.removeEventListener('roleChanged', handleRoleChange);
    };
  }, [fetchData]);

  return { data, loading, error, refresh: fetchData };
};

/**
 * 获取关注项目Hook（决策领导）
 */
export const useFollowedProjects = (): DataHookResult<ProjectCardData[]> => {
  const [data, setData] = useState<ProjectCardData[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response: ApiResponse<ProjectCardData[]> = await getFollowedProjects();
      if (response.code === 200) {
        setData(response.data);
      } else {
        setError(response.message);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || '获取关注项目失败');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // 监听角色切换事件
  useEffect(() => {
    const handleRoleChange = () => {
      fetchData();
    };
    window.addEventListener('roleChanged', handleRoleChange);
    return () => {
      window.removeEventListener('roleChanged', handleRoleChange);
    };
  }, [fetchData]);

  return { data, loading, error, refresh: fetchData };
};

/**
 * 获取我的项目Hook（项目经理/员工）
 * @param role 当前角色
 */
export const useMyProjects = (role: UserRole): DataHookResult<ProjectCardData[]> => {
  const [data, setData] = useState<ProjectCardData[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response: ApiResponse<ProjectCardData[]> = await getMyProjects(role);
      if (response.code === 200) {
        setData(response.data);
      } else {
        setError(response.message);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || '获取我的项目失败');
    } finally {
      setLoading(false);
    }
  }, [role]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // 监听角色切换事件
  useEffect(() => {
    const handleRoleChange = () => {
      fetchData();
    };
    window.addEventListener('roleChanged', handleRoleChange);
    return () => {
      window.removeEventListener('roleChanged', handleRoleChange);
    };
  }, [fetchData]);

  return { data, loading, error, refresh: fetchData };
};

/**
 * 获取部门项目Hook
 */
export const useDeptProjects = (): DataHookResult<ProjectCardData[]> => {
  const [data, setData] = useState<ProjectCardData[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response: ApiResponse<ProjectCardData[]> = await getDeptProjects();
      if (response.code === 200) {
        setData(response.data);
      } else {
        setError(response.message);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || '获取部门项目失败');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // 监听角色切换事件
  useEffect(() => {
    const handleRoleChange = () => {
      fetchData();
    };
    window.addEventListener('roleChanged', handleRoleChange);
    return () => {
      window.removeEventListener('roleChanged', handleRoleChange);
    };
  }, [fetchData]);

  return { data, loading, error, refresh: fetchData };
};

/**
 * 获取协作项目Hook
 */
export const useCollabProjects = (): DataHookResult<ProjectCardData[]> => {
  const [data, setData] = useState<ProjectCardData[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response: ApiResponse<ProjectCardData[]> = await getCollabProjects();
      if (response.code === 200) {
        setData(response.data);
      } else {
        setError(response.message);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || '获取协作项目失败');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // 监听角色切换事件
  useEffect(() => {
    const handleRoleChange = () => {
      fetchData();
    };
    window.addEventListener('roleChanged', handleRoleChange);
    return () => {
      window.removeEventListener('roleChanged', handleRoleChange);
    };
  }, [fetchData]);

  return { data, loading, error, refresh: fetchData };
};

/**
 * 获取工时分析Hook
 * @param type 类型（leader/dept/employee）
 * @param year 年份
 */
export const useWorkHourAnalysis = (
  type: UserRole,
  year?: number
): DataHookResult<WorkHourData> => {
  const [data, setData] = useState<WorkHourData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response: ApiResponse<WorkHourData> = await getWorkHourAnalysis(type, year);
      if (response.code === 200) {
        setData(response.data);
      } else {
        setError(response.message);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || '获取工时数据失败');
    } finally {
      setLoading(false);
    }
  }, [type, year]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // 监听角色切换事件
  useEffect(() => {
    const handleRoleChange = () => {
      fetchData();
    };
    window.addEventListener('roleChanged', handleRoleChange);
    return () => {
      window.removeEventListener('roleChanged', handleRoleChange);
    };
  }, [fetchData]);

  return { data, loading, error, refresh: fetchData };
};

/**
 * 获取业绩概览Hook
 * @param type 类型（leader/dept）
 */
export const usePerformanceOverview = (
  type?: 'leader' | 'dept'
): DataHookResult<PerformanceData> => {
  const [data, setData] = useState<PerformanceData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response: ApiResponse<PerformanceData> = await getPerformanceOverview(type);
      if (response.code === 200) {
        setData(response.data);
      } else {
        setError(response.message);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || '获取业绩数据失败');
    } finally {
      setLoading(false);
    }
  }, [type]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // 监听角色切换事件
  useEffect(() => {
    const handleRoleChange = () => {
      fetchData();
    };
    window.addEventListener('roleChanged', handleRoleChange);
    return () => {
      window.removeEventListener('roleChanged', handleRoleChange);
    };
  }, [fetchData]);

  return { data, loading, error, refresh: fetchData };
};
