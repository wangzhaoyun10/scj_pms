/**
 * 主布局组件
 * 包含顶部导航和侧边栏
 */

import React, { useState, useEffect } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  BellIcon,
  BriefcaseIcon,
  BookOpenIcon,
  SettingsIcon,
  UserCircleIcon,
  SearchIcon,
  ChevronDownIcon,
  Building2Icon,
  FolderKanbanIcon,
  ShieldCheckIcon,
  ClockIcon,
  HomeIcon,
} from 'lucide-react';
import { useRoleContext, getRoleName } from '@/contexts/RoleContext';
import './MainLayout.css';

const MainLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const { currentRole, availableRoles, switchRole, isLoading } = useRoleContext();

  // 根据当前路径自动打开侧边栏
  useEffect(() => {
    if (showSidebar()) {
      setSidebarOpen(true);
    } else {
      setSidebarOpen(false);
    }
  }, [location.pathname]);

  // 点击外部关闭角色下拉菜单
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest('.role-selector')) {
        setRoleDropdownOpen(false);
      }
    };

    if (roleDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [roleDropdownOpen]);

  // 主导航项
  const mainNavItems = [
    { path: '/', label: '我的工作台', icon: HomeIcon },
    { path: '/sales', label: '销售管理', icon: BriefcaseIcon },
    { path: '/planning', label: '策划管理', icon: BriefcaseIcon },
    { path: '/delivery', label: '交付管理', icon: FolderKanbanIcon },
    { path: '/quality', label: '质量管理', icon: ShieldCheckIcon },
    { path: '/timesheet', label: '工时管理', icon: ClockIcon },
    { path: '/standards', label: '项目规范标准', icon: BookOpenIcon },
    { path: '/settings', label: '基础设置', icon: SettingsIcon },
  ];

  // 销售管理二级菜单
  const salesSubNavItems = [
    { path: '/sales/opportunity', label: '商机管理' },
    { path: '/sales/customer', label: '客户管理' },
  ];

  // 项目规范标准二级菜单
  const standardsSubNavItems = [
    { path: '/standards/project-categories', label: '项目分类' },
    { path: '/standards/employee-levels', label: '员工级别' },
    { path: '/standards/milestone-templates', label: 'WBS里程碑' },
    { path: '/standards/cost-items', label: '成本项目' },
    { path: '/standards/profit-rates', label: '标准毛利率' },
  ];

  // 基础设置二级菜单
  const settingsSubNavItems = [
    { path: '/settings/departments', label: '部门管理' },
    { path: '/settings/employees', label: '员工管理' },
    { path: '/settings/materials', label: '物料管理' },
    { path: '/settings/customers', label: '客户管理' },
    { path: '/settings/contracts', label: '合同管理' },
    { path: '/settings/users', label: '用户管理' },
    { path: '/settings/roles', label: '角色权限' },
  ];

  // 工时管理二级菜单
  const timesheetSubNavItems = [
    { path: '/timesheet/entry', label: '工时填报' },
    { path: '/timesheet/approval', label: '工时审批' },
  ];

  // 获取指定路径的二级菜单
  const getSubNavItemsByPath = (path: string) => {
    if (path.startsWith('/sales')) return salesSubNavItems;
    if (path.startsWith('/standards')) return standardsSubNavItems;
    if (path.startsWith('/settings')) return settingsSubNavItems;
    if (path.startsWith('/timesheet')) return timesheetSubNavItems;
    // 以下模块不需要侧边栏
    return [];
  };

  // 主导航项点击处理
  const handleMainNavClick = (path: string) => {
    // 如果是工作台，直接导航
    if (path === '/') {
      navigate(path);
      return;
    }

    // 特殊处理：交付管理和策划管理直接导航到项目列表
    if (path === '/delivery') {
      navigate('/delivery/projects');
      return;
    }
    if (path === '/planning') {
      navigate('/planning/projects');
      return;
    }

    // 其他模块，检查是否需要侧边栏
    const subNavItems = getSubNavItemsByPath(path);
    if (subNavItems.length > 0) {
      // 需要侧边栏的模块：销售、标准、设置、工时
      setSidebarOpen(true);
      navigate(subNavItems[0].path);
    } else {
      // 不需要侧边栏的模块：质量
      setSidebarOpen(false);
      navigate(path);
    }
  };
  const roleOptions = [
    { value: 'leader', label: '决策领导' },
    { value: 'pm', label: '项目经理' },
    { value: 'dept', label: '部门负责人' },
    { value: 'employee', label: '普通员工' },
  ].filter(r => availableRoles.includes(r.value as any));

  // 判断当前路由是否显示侧边栏
  const showSidebar = () => {
    const path = location.pathname;
    return (
      path.startsWith('/sales') ||
      path.startsWith('/standards') ||
      path.startsWith('/settings') ||
      path.startsWith('/timesheet')
    );
  };

  // 获取当前二级菜单
  const getSubNavItems = () => {
    const path = location.pathname;
    if (path.startsWith('/sales')) return salesSubNavItems;
    if (path.startsWith('/standards')) return standardsSubNavItems;
    if (path.startsWith('/settings')) return settingsSubNavItems;
    if (path.startsWith('/timesheet')) return timesheetSubNavItems;
    return [];
  };

  const subNavItems = getSubNavItems();

  return (
    <div className="main-layout">
      {/* 顶部导航栏 - 60px固定高度 */}
      <header className="header">
        <div className="header-content">
          {/* 左侧：系统名称 */}
          <div className="header-left">
            <div className="logo">
              <span className="logo-text">深城交项目运营管理平台</span>
            </div>
          </div>

          {/* 中间：主导航 */}
          <nav className="main-nav">
            {mainNavItems.map((item) => (
              <button
                key={item.path}
                className={`nav-item ${location.pathname.startsWith(item.path) ? 'active' : ''}`}
                onClick={() => handleMainNavClick(item.path)}
              >
                <span className="nav-label">{item.label}</span>
              </button>
            ))}
          </nav>

          {/* 右侧：搜索、消息、角色切换 */}
          <div className="header-right">
            {/* 搜索框 */}
            <div className="search-box">
              <SearchIcon className="w-4 h-4 search-icon" />
              <input 
                type="text" 
                placeholder="搜索..." 
                className="search-input"
              />
            </div>

            {/* 消息通知 */}
            <button className="icon-button notification">
              <BellIcon className="w-5 h-5" />
              <span className="notification-dot"></span>
            </button>

            {/* 角色切换 */}
            <div className="role-selector">
              <button 
                className="role-button" 
                disabled={isLoading}
                onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
              >
                <UserCircleIcon className="w-5 h-5" />
                <span className="role-label">{getRoleName(currentRole)}</span>
                <ChevronDownIcon className={`w-4 h-4 transition-transform ${roleDropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              {roleDropdownOpen && (
                <div className="role-dropdown show">
                  {roleOptions.map((role) => (
                    <button
                      key={role.value}
                      className={`role-option ${currentRole === role.value ? 'active' : ''}`}
                      onClick={() => {
                        switchRole(role.value as any);
                        setRoleDropdownOpen(false);
                      }}
                      disabled={isLoading}
                    >
                      {role.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 用户名 */}
            <div className="user-info">
              <span className="user-name">徐</span>
            </div>
          </div>
        </div>
      </header>

      {/* 主内容区 */}
      <div className="main-content">
        {/* 侧边导航 - 240px宽度 */}
        {showSidebar() && (
          <aside className="sidebar">
            <div className="sidebar-content">
              {/* 二级菜单 */}
              <nav className="sub-nav">
                {subNavItems.map((item) => (
                  <button
                    key={item.path}
                    className={`sub-nav-item ${location.pathname === item.path ? 'active' : ''}`}
                    onClick={() => navigate(item.path)}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
            </div>
          </aside>
        )}

        {/* 页面内容区域 */}
        <main className={`page-content ${showSidebar() ? 'with-sidebar' : ''}`}>
          <div className="page-container">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default MainLayout;