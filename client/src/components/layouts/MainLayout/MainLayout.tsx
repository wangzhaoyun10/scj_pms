import React, { useEffect, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  BellIcon,
  BookOpenIcon,
  BriefcaseIcon,
  ChevronDownIcon,
  ClockIcon,
  FolderKanbanIcon,
  HomeIcon,
  SearchIcon,
  SettingsIcon,
  ShieldCheckIcon,
  UserCircleIcon,
} from 'lucide-react';
import { getRoleName, useRoleContext } from '@/contexts/RoleContext';
import './MainLayout.css';

interface SubNavItem {
  path: string;
  label: string;
  children?: SubNavItem[];
}

const mainNavItems = [
  { path: '/', label: '我的工作台', icon: HomeIcon },
  { path: '/planning-stage', label: '策划管理', icon: BriefcaseIcon },
  { path: '/delivery', label: '交付管理', icon: FolderKanbanIcon },
  { path: '/quality', label: '质量管理', icon: ShieldCheckIcon },
  { path: '/timesheet', label: '工时管理', icon: ClockIcon },
  { path: '/standards', label: '项目规范标准', icon: BookOpenIcon },
  { path: '/settings', label: '基础设置', icon: SettingsIcon },
];

const planningSubNavItems: SubNavItem[] = [
  {
    path: '/planning-stage/opportunities',
    label: '商机管理',
    children: [{ path: '/planning-stage/opportunities', label: '线索/商机列表' }],
  },
  {
    path: '/planning-stage/projects',
    label: '策划空间',
    children: [{ path: '/planning-stage/projects', label: '策划空间列表' }],
  },
  {
    path: '/planning-stage/contracts',
    label: '合同管理',
    children: [{ path: '/planning-stage/contracts', label: '合同台账' }],
  },
];

const standardsSubNavItems: SubNavItem[] = [
  { path: '/standards/project-categories', label: '项目分类' },
  { path: '/standards/milestone-templates', label: 'WBS里程碑' },
  { path: '/standards/employee-levels', label: '工时成本' },
  { path: '/standards/cost-items', label: '成本项目' },
  { path: '/standards/profit-rates', label: '标准毛利率' },
];

const settingsSubNavItems: SubNavItem[] = [
  { path: '/settings/departments', label: '部门管理' },
  { path: '/settings/employees', label: '员工管理' },
  { path: '/settings/materials', label: '物料管理' },
  { path: '/settings/customers', label: '客户管理' },
  { path: '/settings/users', label: '用户管理' },
  { path: '/settings/roles', label: '角色权限' },
];

const timesheetSubNavItems: SubNavItem[] = [
  { path: '/timesheet/entry', label: '工时填报' },
  { path: '/timesheet/approval', label: '工时审批' },
];

const roleOptions = [
  { value: 'leader', label: '决策领导' },
  { value: 'pm', label: '项目经理' },
  { value: 'dept', label: '部门负责人' },
  { value: 'employee', label: '普通员工' },
];

const MainLayout: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const { currentRole, availableRoles, switchRole, isLoading } = useRoleContext();

  const showSidebar = () => {
    const path = location.pathname;
    if (/^\/planning-stage\/projects\/[^/]+/.test(path)) return false;
    if (/^\/planning\/projects\/[^/]+/.test(path)) return false;
    return (
      path.startsWith('/planning-stage') ||
      path.startsWith('/planning') ||
      path.startsWith('/contracts') ||
      path.startsWith('/bidding') ||
      path.startsWith('/standards') ||
      path.startsWith('/settings') ||
      path.startsWith('/timesheet')
    );
  };

  useEffect(() => {
    setSidebarOpen(showSidebar());
  }, [location.pathname]);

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

    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [roleDropdownOpen]);

  const getSubNavItemsByPath = (path: string): SubNavItem[] => {
    if (path.startsWith('/planning-stage')) return planningSubNavItems;
    if (path.startsWith('/planning') || path.startsWith('/contracts') || path.startsWith('/bidding')) return planningSubNavItems;
    if (path.startsWith('/standards')) return standardsSubNavItems;
    if (path.startsWith('/settings')) return settingsSubNavItems;
    if (path.startsWith('/timesheet')) return timesheetSubNavItems;
    return [];
  };

  const handleMainNavClick = (path: string) => {
    if (path === '/') {
      navigate('/');
      return;
    }
    if (path === '/delivery') {
      navigate('/delivery/projects');
      return;
    }
    if (path === '/planning-stage') {
      navigate('/planning-stage/opportunities');
      return;
    }

    const subNavItems = getSubNavItemsByPath(path);
    if (subNavItems.length > 0) {
      setSidebarOpen(true);
      navigate(subNavItems[0].path);
      return;
    }

    setSidebarOpen(false);
    navigate(path);
  };

  const getActiveTopPath = () => {
    const path = location.pathname;
    if (path === '/') return '/';
    if (path.startsWith('/planning-stage')) return '/planning-stage';
    if (path.startsWith('/planning') || path.startsWith('/contracts') || path.startsWith('/bidding')) return '/planning-stage';
    if (path.startsWith('/delivery')) return '/delivery';
    if (path.startsWith('/quality')) return '/quality';
    if (path.startsWith('/timesheet')) return '/timesheet';
    if (path.startsWith('/standards')) return '/standards';
    if (path.startsWith('/settings')) return '/settings';
    return '';
  };

  const getSubNavItems = () => getSubNavItemsByPath(location.pathname);

  const isSubNavActive = (item: SubNavItem) => {
    if (location.pathname === item.path) return true;
    if (item.children?.some((child) => location.pathname === child.path || location.pathname.startsWith(`${child.path}/`))) return true;
    if (!item.children && location.pathname.startsWith(`${item.path}/`)) return true;
    return false;
  };

  const renderSubNavItem = (item: SubNavItem, isChild = false) => {
    const active = isSubNavActive(item);
    const className = isChild ? 'sub-nav-child' : `sub-nav-item ${item.children ? 'has-children' : ''}`;

    return (
      <div key={item.path} className={isChild ? 'sub-nav-child-group' : 'sub-nav-group'}>
        <button className={`${className} ${active ? 'active' : ''}`} onClick={() => navigate(item.path)}>
          <span>{item.label}</span>
          {!isChild && item.children && <ChevronDownIcon className="sub-nav-chevron" />}
        </button>
        {item.children && (
          <div className={`sub-nav-children ${active ? 'expanded' : ''}`}>
            {item.children.map((child) => renderSubNavItem(child, true))}
          </div>
        )}
      </div>
    );
  };

  const subNavItems = getSubNavItems();
  const activeTopPath = getActiveTopPath();
  const filteredRoleOptions = roleOptions.filter((role) => availableRoles.includes(role.value as any));

  return (
    <div className="main-layout">
      <header className="header">
        <div className="header-content">
          <div className="header-left">
            <div className="logo">
              <span className="logo-text">深城交项目运营管理平台</span>
            </div>
          </div>

          <nav className="main-nav">
            {mainNavItems.map((item) => (
              <button
                key={item.path}
                className={`nav-item ${activeTopPath === item.path ? 'active' : ''}`}
                onClick={() => handleMainNavClick(item.path)}
              >
                <span className="nav-label">{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="header-right">
            <div className="search-box">
              <SearchIcon className="w-4 h-4 search-icon" />
              <input type="text" placeholder="搜索..." className="search-input" />
            </div>

            <button className="icon-button notification">
              <BellIcon className="w-5 h-5" />
              <span className="notification-dot" />
            </button>

            <div className="role-selector">
              <button className="role-button" disabled={isLoading} onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}>
                <UserCircleIcon className="w-5 h-5" />
                <span className="role-label">{getRoleName(currentRole)}</span>
                <ChevronDownIcon className={`w-4 h-4 transition-transform ${roleDropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              {roleDropdownOpen && (
                <div className="role-dropdown show">
                  {filteredRoleOptions.map((role) => (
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

            <div className="user-info">
              <span className="user-name">管理员</span>
            </div>
          </div>
        </div>
      </header>

      <div className="main-content">
        {showSidebar() && sidebarOpen && (
          <aside className="sidebar">
            <div className="sidebar-content">
              <nav className="sub-nav">{subNavItems.map((item) => renderSubNavItem(item))}</nav>
            </div>
          </aside>
        )}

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
