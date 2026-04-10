import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Outlet } from 'react-router-dom';
import { ChevronLeftIcon, ChevronDownIcon } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { NavLink } from 'react-router-dom';

// 交付项目列表（用于快速切换）
const deliveryProjects = [
  {
    id: '1',
    name: '福田区智慧交通管理系统',
    children: [
      { id: '1-1', name: '交通信号优化子项目' },
      { id: '1-2', name: '智能监控子项目' },
    ]
  },
  { id: '2', name: '南山区城市大脑平台' },
  { id: '3', name: '宝安区智慧停车系统' },
];

interface SubNavItem {
  path: string;
  label: string;
  isGroup?: boolean;
  children?: { path: string; label: string }[];
}

// 交付项目空间二级菜单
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

const DeliveryProjectLayout: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [currentProject, setCurrentProject] = useState<{ id: string; name: string } | null>(null);

  useEffect(() => {
    const savedProject = localStorage.getItem('__global_pms_currentProject');
    if (savedProject) {
      setCurrentProject(JSON.parse(savedProject));
    }
  }, []);

  const handleSwitchProject = (project: { id: string; name: string }) => {
    localStorage.setItem('__global_pms_currentProject', JSON.stringify(project));
    setCurrentProject(project);
    navigate(`/delivery/projects/${project.id}/overview`);
  };

  return (
    <div className="flex min-h-[calc(100vh-44px)]">
      {/* 左侧边栏 */}
      <aside className="w-60 bg-sidebar border-r border-sidebar-border flex-shrink-0">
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
                        onClick={() => handleSwitchProject(child)}
                        className={currentProject?.id === child.id ? 'bg-accent' : ''}
                      >
                        {child.name}
                      </DropdownMenuItem>
                    ))}
                  </div>
                ) : (
                  <DropdownMenuItem
                    key={item.id}
                    onClick={() => handleSwitchProject(item)}
                    className={currentProject?.id === item.id ? 'bg-accent' : ''}
                  >
                    {item.name}
                  </DropdownMenuItem>
                )
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* 二级菜单 */}
        <nav className="py-2">
          {deliveryProjectSubNavItems.map((item) => (
            item.isGroup ? (
              <div key={item.path}>
                <div className="px-4 py-2.5 text-sm font-medium text-sidebar-foreground">
                  {item.label}
                </div>
                <div className="ml-2 border-l border-sidebar-border">
                  {item.children?.map((child) => (
                    <NavLink
                      key={child.path}
                      to={`/delivery/projects/${id}/${child.path}`}
                      className={({ isActive }) =>
                        `flex items-center px-4 py-2 text-sm transition-colors ${
                          isActive
                            ? 'bg-sidebar-primary text-sidebar-primary-foreground font-medium'
                            : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                        }`
                      }
                    >
                      {child.label}
                    </NavLink>
                  ))}
                </div>
              </div>
            ) : (
              <NavLink
                key={item.path}
                to={`/delivery/projects/${id}/${item.path}`}
                className={({ isActive }) =>
                  `flex items-center px-4 py-2.5 text-sm transition-colors ${
                    isActive
                      ? 'bg-sidebar-primary text-sidebar-primary-foreground font-medium'
                      : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                  }`
                }
              >
                {item.label}
              </NavLink>
            )
          ))}
        </nav>
      </aside>

      {/* 右侧内容区 */}
      <main className="flex-1 min-h-[calc(100vh-44px)] bg-background">
        <div className="max-w-[1400px] mx-auto px-4 md:px-6 lg:px-8 py-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default DeliveryProjectLayout;
