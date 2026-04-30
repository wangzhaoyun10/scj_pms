import React, { useEffect, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  BellIcon,
  BriefcaseIcon,
  BookOpenIcon,
  Building2Icon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ClockIcon,
  FolderKanbanIcon,
  HomeIcon,
  PaletteIcon,
  SearchIcon,
  SettingsIcon,
  ShieldCheckIcon,
  UserCircleIcon,
} from 'lucide-react';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { ActiveLink } from '@lark-apaas/client-toolkit/components/ActiveLink';

// 角色类型
type UserRole = 'leader' | 'pm' | 'dept' | 'member';

type Theme = 'apple' | 'tech-blue' | 'summer-passion';

const roleLabels: Record<UserRole, string> = {
  leader: '决策领导',
  pm: '项目经理',
  dept: '部门负责人',
  member: '普通员工',
};

const themeLabels: Record<Theme, { name: string; icon: string }> = {
  apple: { name: '简约政务', icon: '🏛️' },
  'tech-blue': { name: '科技蓝', icon: '🔷' },
  'summer-passion': { name: '活力橙', icon: '🍊' },
};

// 主导航项
const mainNavItems = [
  { path: '/', label: '我的工作台', icon: HomeIcon },
  { path: '/planning/opportunity', label: '策划管理', icon: BriefcaseIcon },
  { path: '/delivery/projects', label: '交付管理', icon: FolderKanbanIcon },
  { path: '/quality', label: '质量管理', icon: ShieldCheckIcon },
  { path: '/timesheet', label: '工时管理', icon: ClockIcon },
  { path: '/standards/wbs', label: '项目规范标准', icon: BookOpenIcon },
  { path: '/settings/users', label: '基础设置', icon: SettingsIcon },
];

// 项目规范标准二级菜单
const standardsSubNavItems: SubNavItem[] = [
  { path: '/standards/types', label: '项目类型定义' },
  { path: '/standards/wbs', label: 'WBS里程碑设置' },
  { path: '/standards/employee-levels', label: '工时成本' },
];

// 策划项目列表（用于快速切换）
const planningProjects = [
  { id: '1', name: '深圳市智慧城市大脑升级项目' },
  { id: '2', name: '前海综合交通枢纽规划咨询' },
  { id: '3', name: '东莞智能交通系统建设项目' },
  { id: '4', name: '珠海智慧园区综合管理平台' },
  { id: '5', name: '惠州智慧停车系统规划' },
];

// 交付项目列表（含项目集层级）
const deliveryProjects = [
  {
    id: 'set-1',
    name: '智慧城市项目集',
    children: [
      { id: '1', name: '深圳市智慧城市大脑升级项目' },
      { id: '2', name: '前海综合交通枢纽规划咨询' },
    ]
  },
  {
    id: 'set-2',
    name: '智慧交通项目集',
    children: [
      { id: '3', name: '东莞智能交通系统建设项目' },
      { id: '4', name: '珠海智慧园区综合管理平台' },
    ]
  },
  { id: '5', name: '惠州智慧停车系统规划' },
];

// 策划管理二级菜单基础项
const planningBaseSubNavItems: SubNavItem[] = [
  { path: '/planning/opportunity', label: '商机管理' },
  {
    path: '/planning/contracts/ledger',
    label: '合同管理',
    isGroup: true,
    children: [
      { path: '/planning/contracts/ledger', label: '合同台账' },
      { path: '/planning/contracts/signing', label: '合同签订' },
      { path: '/planning/contracts/change', label: '合同变更' },
      { path: '/planning/contracts/billing', label: '合同开票' },
      { path: '/planning/contracts/payment', label: '合同收款' },
      { path: '/planning/contracts/revenue', label: '合同收入' },
      { path: '/planning/contracts/close', label: '合同关闭' },
    ],
  },
  { path: '/planning/projects', label: '策划项目列表' },
];

// 基础设置二级菜单
const settingsSubNavItems: SubNavItem[] = [
  { path: '/settings/users', label: '用户管理' },
  { path: '/settings/roles', label: '角色权限' },
  { path: '/settings/workflow', label: '流程配置' },
  { path: '/settings/dictionary', label: '数据字典' },
];

// 单项目管理二级菜单
interface SubNavItem {
  path: string;
  label: string;
  isGroup?: boolean;
  children?: { path: string; label: string }[];
}

// 交付项目空间二级菜单 - 重构后结构
const deliveryProjectSubNavItems: SubNavItem[] = [
  { path: 'overview', label: '项目概览' },
  {
    path: 'production',
    label: '生产管理',
    isGroup: true,
    children: [
      { path: 'production/basic-info', label: '项目基本信息' },
      { path: 'production/milestone-plan', label: '里程碑计划' },
      { path: 'production/labor-budget', label: '人工预算' },
      { path: 'production/procurement-budget', label: '采购预算' },
      { path: 'production/expense-budget', label: '费用预算' },
      { path: 'production/profit-loss', label: '项目损益' },
    ]
  },
  {
    path: 'quality',
    label: '质量管理',
    isGroup: true,
    children: [
      { path: 'quality/documents', label: '项目文档' },
    ]
  },
  {
    path: 'timesheet',
    label: '工时管理',
    isGroup: true,
    children: [
      { path: 'timesheet/entry', label: '工时填报' },
      { path: 'timesheet/approval', label: '工时审批' },
    ]
  },
  {
    path: 'reports',
    label: '工作报告',
    isGroup: true,
    children: [
      { path: 'reports/write', label: '填写报告' },
      { path: 'reports/view', label: '查看报告' },
    ]
  },
];

// 策划项目空间二级菜单 - 重构后结构
const planningProjectSubNavItems: SubNavItem[] = [
  { path: 'overview', label: '项目概况' },
  { path: 'detail', label: '项目信息' },
  { path: 'detail?tab=basic-info', label: '策划立项' },
  { path: 'planning', label: '方案策划' },
  { path: 'detail?tab=solution-budget', label: '方案预算' },
  { path: 'value-allocation', label: '产值分配' },
  { path: 'detail?tab=planning-tracking', label: '策划跟踪' },
  {
    path: 'bid',
    label: '投标管理',
    isGroup: true,
    children: [
      { path: 'bid', label: '投标项目' },
      { path: 'bid?section=planning', label: '投标策划' },
      { path: 'bid?section=approval', label: '投标呈批' },
      { path: 'bid?section=file-approval', label: '投标文件审批' },
      { path: 'bid?section=result', label: '投标结果登记' },
    ],
  },
  { path: 'detail?tab=attachments', label: '附件资料' },
  { path: 'detail?tab=approval-records', label: '审批记录' },
  { path: 'detail?tab=operation-logs', label: '操作日志' },
  {
    path: 'quality',
    label: '质量管理',
    isGroup: true,
    children: [
      { path: 'quality/documents', label: '项目文档' },
    ]
  },
  {
    path: 'timesheet',
    label: '工时管理',
    isGroup: true,
    children: [
      { path: 'timesheet/entry', label: '工时填报' },
      { path: 'timesheet/approval', label: '工时审批' },
    ]
  },
  {
    path: 'reports',
    label: '工作报告',
    isGroup: true,
    children: [
      { path: 'reports/write', label: '填写报告' },
      { path: 'reports/view', label: '查看报告' },
    ]
  },
];

// 工时管理二级菜单
const timesheetSubNavItems: SubNavItem[] = [
  { path: '/timesheet/entry', label: '工时填报' },
  { path: '/timesheet/approval', label: '工时审批' },
];

const Layout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [currentRole, setCurrentRole] = useState<UserRole>('leader');
  const [currentTheme, setCurrentTheme] = useState<Theme>('apple');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [currentProject, setCurrentProject] = useState<{ id: string; name: string } | null>(null);

  // 初始化角色、主题和项目信息
  useEffect(() => {
    const savedRole = localStorage.getItem('__global_pms_currentRole') as UserRole;
    if (savedRole && roleLabels[savedRole]) {
      setCurrentRole(savedRole);
    }
    const savedTheme = localStorage.getItem('__global_pms_theme') as Theme;
    if (savedTheme && themeLabels[savedTheme]) {
      setCurrentTheme(savedTheme);
      document.documentElement.setAttribute('data-theme', savedTheme === 'apple' ? '' : savedTheme);
    }
    const savedProject = localStorage.getItem('__global_pms_currentProject');
    if (savedProject) {
      setCurrentProject(JSON.parse(savedProject));
    }
  }, []);

  // 监听项目变化
  useEffect(() => {
    const handleStorageChange = () => {
      const savedProject = localStorage.getItem('__global_pms_currentProject');
      if (savedProject) {
        setCurrentProject(JSON.parse(savedProject));
      } else {
        setCurrentProject(null);
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // 切换角色
  const handleRoleChange = (role: UserRole) => {
    setCurrentRole(role);
    localStorage.setItem('__global_pms_currentRole', role);
    // 刷新当前页面以应用新角色视图
    window.location.reload();
  };

  // 切换主题
  const handleThemeChange = (theme: Theme) => {
    setCurrentTheme(theme);
    localStorage.setItem('__global_pms_theme', theme);
    if (theme === 'apple') {
      document.documentElement.removeAttribute('data-theme');
    } else {
      document.documentElement.setAttribute('data-theme', theme);
    }
  };

  // 处理策划管理项目相关菜单点击
  const handlePlanningProjectMenuClick = (type: 'planning' | 'bid' | 'finance') => {
    if (currentProject) {
      navigate(`/planning/project/${currentProject.id}/${type}`);
    } else {
      // 先跳转到项目列表，并标记后续要跳转的功能
      localStorage.setItem('__global_pms_planningTarget', type);
      navigate('/delivery/projects');
    }
  };

  // 判断当前路由
  const isPlanningRoute = location.pathname.startsWith('/planning');
  const isSettingsRoute = location.pathname.startsWith('/settings');
  const isStandardsRoute = location.pathname.startsWith('/standards');
  const isDeliveryProjectRoute = location.pathname.startsWith('/delivery/projects/');
  const isPlanningProjectRoute = location.pathname.startsWith('/planning/projects/');
  const projectId = isDeliveryProjectRoute ? location.pathname.split('/')[3] : (isPlanningProjectRoute ? location.pathname.split('/')[3] : null);

  // 获取二级菜单项
  const getSubNavItems = () => {
    if (isPlanningRoute && !isPlanningProjectRoute) return planningBaseSubNavItems;
    if (isStandardsRoute) return standardsSubNavItems;
    if (isSettingsRoute) return settingsSubNavItems;
    // 工时管理左侧菜单
    if (location.pathname.startsWith('/timesheet')) return timesheetSubNavItems;
    if (isDeliveryProjectRoute && projectId) {
      return deliveryProjectSubNavItems.map((item) => ({
        ...item,
        path: `/delivery/projects/${projectId}/${item.path}`,
      }));
    }
    if (isPlanningProjectRoute && projectId) {
      return planningProjectSubNavItems.map((item) => ({
        ...item,
        path: `/planning/projects/${projectId}/${item.path}`,
      }));
    }
    return [];
  };

  const subNavItems = getSubNavItems();
  // 交付和策划项目空间使用自己的布局组件，不显示标准侧边栏
  const showSidebar = (isPlanningRoute && !isPlanningProjectRoute) || isStandardsRoute || isSettingsRoute || location.pathname.startsWith('/timesheet');

  return (
    <div className="min-h-screen bg-background">
      {/* 顶部导航栏 - 44px固定高度 */}
      <header className="fixed top-0 left-0 right-0 z-50 h-11 bg-header text-header-foreground">
        <div className="flex items-center justify-between h-full px-4 bg-[#32395800]">
          {/* 左侧：系统名称 */}
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-white">深城交项目运营管理平台</span>
          </div>

          {/* 中间：主导航 */}
          <nav className="hidden md:flex items-center gap-1">
            {mainNavItems.map((item) => (
              <ActiveLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `px-3 py-1.5 text-sm font-medium rounded transition-colors ${
                    isActive
                      ? 'bg-header-active text-white'
                      : 'text-white/80 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                {item.label}
              </ActiveLink>
            ))}
          </nav>

          {/* 右侧：搜索、消息、主题切换、用户头像、角色切换 */}
          <div className="flex items-center gap-3">
            {/* 搜索框 */}
            <div className="hidden lg:flex items-center bg-white/10 rounded px-2 py-1">
              <SearchIcon className="w-4 h-4 text-white/60" />
              <Input
                type="text"
                placeholder="搜索..."
                className="w-32 h-6 border-0 bg-transparent text-white placeholder:text-white/50 focus-visible:ring-0 text-sm px-2"
              />
            </div>

            {/* 消息通知 */}
            <Button
              variant="ghost"
              size="icon"
              className="relative text-white hover:bg-white/10"
            >
              <BellIcon className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
            </Button>

            {/* 主题切换器 */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-white hover:bg-white/10"
                  title="切换主题"
                >
                  <PaletteIcon className="w-5 h-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-36">
                {(Object.keys(themeLabels) as Theme[]).map((theme) => (
                  <DropdownMenuItem
                    key={theme}
                    onClick={() => handleThemeChange(theme)}
                    className={currentTheme === theme ? 'bg-accent' : ''}
                  >
                    <span className="mr-2">{themeLabels[theme].icon}</span>
                    {themeLabels[theme].name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* 角色切换器 */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="flex items-center gap-2 text-white hover:bg-white/10 h-8 px-2"
                >
                  <UserCircleIcon className="w-5 h-5" />
                  <span className="text-sm">{roleLabels[currentRole]}</span>
                  <ChevronDownIcon className="w-4 h-4 transition-transform" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-40" sideOffset={5}>
                {(Object.keys(roleLabels) as UserRole[]).map((role) => (
                  <DropdownMenuItem
                    key={role}
                    onClick={() => handleRoleChange(role)}
                    className={`cursor-pointer ${currentRole === role ? 'bg-accent' : ''}`}
                  >
                    {roleLabels[role]}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* 用户头像 */}
            <Avatar className="w-8 h-8 cursor-pointer">
              <AvatarImage src="" />
              <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                徐
              </AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      {/* 主内容区 */}
      <div className="pt-11 flex min-h-screen">
        {/* 二级侧边导航 - 240px宽度 */}
        {showSidebar && !sidebarCollapsed && (
          <aside className="fixed left-0 top-11 bottom-0 w-60 bg-sidebar border-r border-sidebar-border z-40 overflow-y-auto">
            <div className="h-full flex flex-col">
              {/* 项目切换器 - 策划项目空间 */}
              {isPlanningProjectRoute && (
                <div className="p-4 border-b border-sidebar-border">
                  <button
                    onClick={() => navigate('/planning/projects')}
                    className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground mb-2"
                  >
                    <ChevronLeftIcon className="w-3 h-3" />
                    返回项目集
                  </button>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button className="w-full flex items-center justify-between p-2 bg-sidebar-accent rounded text-sm font-medium hover:bg-sidebar-accent/80">
                        <span className="truncate">{currentProject?.name || '选择项目'}</span>
                        <ChevronDownIcon className="w-4 h-4 shrink-0" />
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start" className="w-56">
                      {planningProjects.map((project) => (
                        <DropdownMenuItem
                          key={project.id}
                          onClick={() => {
                            localStorage.setItem('__global_pms_currentProject', JSON.stringify(project));
                            navigate(`/planning/projects/${project.id}/overview`);
                          }}
                          className={currentProject?.id === project.id ? 'bg-accent' : ''}
                        >
                          {project.name}
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              )}

              {/* 项目切换器 - 交付项目空间（树形结构） */}
              {isDeliveryProjectRoute && (
                <div className="p-4 border-b border-sidebar-border">
                  <button
                    onClick={() => navigate('/delivery/projects')}
                    className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground mb-2"
                  >
                    <ChevronLeftIcon className="w-3 h-3" />
                    返回项目集
                  </button>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button className="w-full flex items-center justify-between p-2 bg-sidebar-accent rounded text-sm font-medium hover:bg-sidebar-accent/80">
                        <span className="truncate">{currentProject?.name || '选择项目'}</span>
                        <ChevronDownIcon className="w-4 h-4 shrink-0" />
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start" className="w-64 max-h-80 overflow-auto">
                      {deliveryProjects.map((item) => (
                        item.children ? (
                          <div key={item.id}>
                            <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground">
                              {item.name}
                            </div>
                            {item.children.map((child) => (
                              <DropdownMenuItem
                                key={child.id}
                                onClick={() => {
                                  localStorage.setItem('__global_pms_currentProject', JSON.stringify(child));
                                  navigate(`/delivery/projects/${child.id}/overview`);
                                }}
                                className={`pl-6 ${currentProject?.id === child.id ? 'bg-accent' : ''}`}
                              >
                                {child.name}
                              </DropdownMenuItem>
                            ))}
                          </div>
                        ) : (
                          <DropdownMenuItem
                            key={item.id}
                            onClick={() => {
                              localStorage.setItem('__global_pms_currentProject', JSON.stringify(item));
                              navigate(`/delivery/projects/${item.id}/overview`);
                            }}
                            className={currentProject?.id === item.id ? 'bg-accent' : ''}
                          >
                            {item.name}
                          </DropdownMenuItem>
                        )
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              )}

              {/* 二级菜单 */}
              <nav className="flex-1 py-2">
                {subNavItems.map((item) => (
                  item.isGroup ? (
                    // 分组菜单（如生产管理）
                    <div key={item.path}>
                      <div className="px-4 py-2.5 text-sm font-medium text-sidebar-foreground">
                        {item.label}
                      </div>
                      {/* 子菜单 */}
                      <div className="ml-2 border-l border-sidebar-border">
                        {item.children?.map((child) => (
                          <ActiveLink
                            key={child.path}
                            to={child.path}
                            className={({ isActive }) =>
                              `flex items-center px-4 py-2 text-sm transition-colors ${
                                isActive
                                  ? 'bg-sidebar-primary text-sidebar-primary-foreground font-medium'
                                  : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                              }`
                            }
                          >
                            {child.label}
                          </ActiveLink>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <ActiveLink
                      key={item.path}
                      to={item.path}
                      className={({ isActive }) =>
                        `flex items-center px-4 py-2.5 text-sm transition-colors ${
                          isActive
                            ? 'bg-sidebar-primary text-sidebar-primary-foreground font-medium'
                            : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                        }`
                      }
                    >
                      {item.label}
                    </ActiveLink>
                  )
                ))}

              </nav>
            </div>
          </aside>
        )}

        {/* 侧边栏收缩按钮 */}
        {showSidebar && (
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className={`fixed top-14 z-50 w-5 h-8 bg-sidebar border border-sidebar-border rounded-r flex items-center justify-center hover:bg-sidebar-accent transition-all ${
              sidebarCollapsed ? 'left-0' : 'left-60'
            }`}
          >
            {sidebarCollapsed ? (
              <ChevronRightIcon className="w-3 h-3" />
            ) : (
              <ChevronLeftIcon className="w-3 h-3" />
            )}
          </button>
        )}

        {/* 页面内容区域 */}
        <main
          className={`flex-1 min-h-[calc(100vh-44px)] transition-all overflow-x-hidden ${
            showSidebar && !sidebarCollapsed ? 'ml-60' : 'ml-0'
          }`}
        >
          <div className="w-full px-4 md:px-6 lg:px-8 py-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
