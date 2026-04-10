/**
 * 角色管理Context
 * 用于管理用户角色状态和切换逻辑
 */

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { UserRole, UserRoleInfo } from '@/types/workbench';
import { switchRole as switchRoleApi } from '@/api/workbench';

/**
 * RoleContext值接口
 */
interface RoleContextValue {
  currentRole: UserRole;                    // 当前角色
  availableRoles: UserRole[];               // 可用角色列表
  userInfo: UserRoleInfo | null;            // 用户信息
  switchRole: (role: UserRole) => Promise<void>;  // 切换角色
  isLoading: boolean;                       // 加载状态
  error: string | null;                     // 错误信息
}

// 创建Context
const RoleContext = createContext<RoleContextValue | null>(null);

/**
 * 角色名称映射
 */
const ROLE_NAMES: Record<UserRole, string> = {
  leader: '决策领导',
  pm: '项目经理',
  dept: '部门负责人',
  employee: '普通员工',
};

/**
 * 获取角色显示名称
 */
export const getRoleName = (role: UserRole): string => {
  return ROLE_NAMES[role];
};

/**
 * RoleProvider组件Props
 */
interface RoleProviderProps {
  children: React.ReactNode;
  initialRole?: UserRole;
  initialUserInfo?: UserRoleInfo;
}

/**
 * RoleProvider组件
 */
export const RoleProvider: React.FC<RoleProviderProps> = ({
  children,
  initialRole = 'leader',
  initialUserInfo,
}) => {
  const [currentRole, setCurrentRole] = useState<UserRole>(initialRole);
  const [availableRoles, setAvailableRoles] = useState<UserRole[]>(['leader', 'pm', 'dept', 'employee']);
  const [userInfo, setUserInfo] = useState<UserRoleInfo | null>(initialUserInfo || null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * 初始化用户信息
   */
  useEffect(() => {
    // 从localStorage或API获取用户信息
    const storedUserInfo = localStorage.getItem('userInfo');
    if (storedUserInfo) {
      try {
        const parsedUserInfo: UserRoleInfo = JSON.parse(storedUserInfo);
        setUserInfo(parsedUserInfo);
        setCurrentRole(parsedUserInfo.currentRole);
        setAvailableRoles(parsedUserInfo.availableRoles);
      } catch (e) {
        console.error('解析用户信息失败', e);
      }
    }
  }, []);

  /**
   * 切换角色
   */
  const switchRole = useCallback(async (targetRole: UserRole) => {
    // 验证权限
    if (!availableRoles.includes(targetRole)) {
      setError(`您无该角色权限，无法切换为${ROLE_NAMES[targetRole]}`);
      return;
    }

    // 如果是当前角色，不执行切换
    if (targetRole === currentRole) {
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      // 暂时在前端本地切换角色，不调用后端API
      // TODO: 后端API开发完成后，取消注释以下代码
      // const response = await switchRoleApi(targetRole);
      // if (response.data.success) {

      // 清除旧角色数据缓存
      clearRoleDataCache(currentRole);

      // 更新当前角色
      setCurrentRole(targetRole);

      // 更新用户信息
      if (userInfo) {
        const newUserInfo = { ...userInfo, currentRole: targetRole };
        setUserInfo(newUserInfo);
        localStorage.setItem('userInfo', JSON.stringify(newUserInfo));
      }

      // 触发角色切换事件，通知其他组件刷新数据
      window.dispatchEvent(new CustomEvent('roleChanged', {
        detail: { newRole: targetRole, oldRole: currentRole }
      }));

      // }
    } catch (err: any) {
      console.error('角色切换失败', err);
      setError(err.response?.data?.message || '角色切换失败，请稍后重试');
    } finally {
      setIsLoading(false);
    }
  }, [currentRole, availableRoles, userInfo]);

  /**
   * 清除角色数据缓存
   */
  const clearRoleDataCache = (role: UserRole) => {
    // 清除React Query缓存
    // 清除localStorage中的角色相关数据
    const cacheKeys = [
      `todoList_${role}`,
      `projects_${role}`,
      `workHours_${role}`,
      `performance_${role}`,
    ];
    cacheKeys.forEach(key => localStorage.removeItem(key));
  };

  const contextValue: RoleContextValue = {
    currentRole,
    availableRoles,
    userInfo,
    switchRole,
    isLoading,
    error,
  };

  return (
    <RoleContext.Provider value={contextValue}>
      {children}
    </RoleContext.Provider>
  );
};

/**
 * useRoleContext Hook
 */
export const useRoleContext = (): RoleContextValue => {
  const context = useContext(RoleContext);
  if (!context) {
    throw new Error('useRoleContext must be used within a RoleProvider');
  }
  return context;
};

export default RoleContext;
