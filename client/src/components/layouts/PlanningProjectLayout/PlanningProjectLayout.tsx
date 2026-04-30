import React, { useMemo, useState } from 'react';
import { Outlet, useLocation, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowRightLeftIcon,
  BookOpenIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ClipboardCheckIcon,
  ClipboardListIcon,
  FileClockIcon,
  FileTextIcon,
  FlagIcon,
  LayoutDashboardIcon,
  ReceiptIcon,
  SearchIcon,
  WalletCardsIcon,
} from 'lucide-react';
import './PlanningProjectLayout.css';

const planningProjects = [
  { id: '1', name: '深圳市智慧城市大脑升级策划项目', code: 'PP202604001' },
  { id: '2', name: '深圳市智慧交通平台二期策划项目', code: 'PP202604002' },
  { id: '3', name: '智慧社区综合治理平台策划项目', code: 'PP202603015' },
];

interface PlanningMenuItem {
  id: string;
  label: string;
  icon: React.ElementType;
  path: string;
}

const planningMenus: PlanningMenuItem[] = [
  { id: 'overview', label: '项目概况', icon: LayoutDashboardIcon, path: 'overview' },
  { id: 'info', label: '基本信息', icon: FileTextIcon, path: 'detail?tab=basic-info' },
  { id: 'tasks', label: '策划任务', icon: ClipboardListIcon, path: 'tasks' },
  { id: 'milestone', label: '里程碑计划', icon: FlagIcon, path: 'milestone-plan' },
  { id: 'tracking', label: '策划跟进', icon: FileTextIcon, path: 'progress-tracking' },
  { id: 'documents', label: '方案与文档', icon: BookOpenIcon, path: 'documents' },
  { id: 'budget', label: '策划预算', icon: WalletCardsIcon, path: 'budget' },
  { id: 'bidding', label: '投标管理', icon: ClipboardCheckIcon, path: 'bidding' },
  { id: 'contracts', label: '合同管理', icon: ReceiptIcon, path: 'contracts' },
  { id: 'transfer', label: '转交付', icon: ArrowRightLeftIcon, path: 'transfer' },
  { id: 'logs', label: '操作日志', icon: FileClockIcon, path: 'logs' },
];

const PlanningProjectLayout: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { id = '1' } = useParams();
  const [selectorOpen, setSelectorOpen] = useState(false);
  const [searchText, setSearchText] = useState('');

  const currentProject = planningProjects.find((item) => item.id === id) || planningProjects[0];
  const filteredProjects = useMemo(
    () =>
      planningProjects.filter((item) =>
        [item.name, item.code].some((text) => text.toLowerCase().includes(searchText.trim().toLowerCase())),
      ),
    [searchText],
  );

  const goProjectPath = (path: string) => {
    navigate(`/planning/projects/${id}/${path}`);
  };

  return (
    <div className="planning-project-layout">
      <aside className="planning-project-sidebar">
        <button className="planning-back-button" onClick={() => navigate('/planning/projects')}>
          <ChevronLeftIcon className="w-4 h-4" />
          返回策划项目列表
        </button>

        <div className="planning-project-selector">
          <button className="planning-project-current" onClick={() => setSelectorOpen((prev) => !prev)}>
            <span>
              <strong>{currentProject.name}</strong>
              <em>{currentProject.code}</em>
            </span>
            <ChevronRightIcon className={`w-4 h-4 ${selectorOpen ? 'rotated' : ''}`} />
          </button>

          {selectorOpen && (
            <div className="planning-project-dropdown">
              <div className="planning-project-search">
                <SearchIcon className="w-4 h-4" />
                <input
                  value={searchText}
                  onChange={(event) => setSearchText(event.target.value)}
                  placeholder="搜索策划项目"
                />
              </div>
              <div className="planning-project-options">
                {filteredProjects.map((project) => (
                  <button
                    key={project.id}
                    className={project.id === id ? 'active' : ''}
                    onClick={() => {
                      setSelectorOpen(false);
                      navigate(`/planning/projects/${project.id}/overview`);
                    }}
                  >
                    <strong>{project.name}</strong>
                    <span>{project.code}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <nav className="planning-project-menu">
          {planningMenus.map((menu) => {
            const Icon = menu.icon;
            const menuPath = menu.path.split('?')[0];
            const active =
              location.pathname.includes(`/planning/projects/${id}/${menuPath}`) ||
              (menu.id === 'overview' && location.pathname === `/planning/projects/${id}`);

            return (
              <div key={menu.id} className="planning-project-menu-group">
                <button className={active ? 'active' : ''} onClick={() => goProjectPath(menu.path)}>
                  <Icon className="w-4 h-4" />
                  <span>{menu.label}</span>
                </button>
              </div>
            );
          })}
        </nav>
      </aside>

      <main className="planning-project-main">
        <Outlet />
      </main>
    </div>
  );
};

export default PlanningProjectLayout;
