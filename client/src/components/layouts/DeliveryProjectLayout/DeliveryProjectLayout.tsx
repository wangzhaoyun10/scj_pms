/**
 * 交付项目空间布局组件
 */

import React, { useState, useRef, useEffect } from 'react';
import { Outlet, useNavigate, useLocation, useParams } from 'react-router-dom';
import {
  ChevronLeftIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  FolderIcon,
  FileTextIcon,
  UsersIcon,
  ClockIcon,
  DollarSignIcon,
  LayoutDashboardIcon,
  SearchIcon,
  HistoryIcon,
} from 'lucide-react';
import { readCurrentProject, writeCurrentProject } from '@/utils/storage';
import './DeliveryProjectLayout.css';

const DeliveryProjectLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { id: routeProjectId } = useParams();
  const [expandedMenus, setExpandedMenus] = useState<string[]>(['delivery', 'operation']);
  const [showProjectSelector, setShowProjectSelector] = useState(false);
  const [searchText, setSearchText] = useState('');
  const selectorRef = useRef<HTMLDivElement>(null);

  // 获取当前项目信息
  const storedProject = readCurrentProject();
  const currentProject = {
    id: routeProjectId || storedProject.id,
    name: storedProject.name,
  };

  // 模拟项目列表数据（实际应从API获取）
  const projectList = [
    {
      id: '1',
      name: '智慧园区综合集成项目',
      type: 'project',
      children: [
        { id: '1-1', name: '园区管理平台软件开发', type: 'subproject' },
        { id: '1-2', name: '安防监控硬件部署', type: 'subproject' },
        { id: '1-3', name: '园区基础设施建设', type: 'subproject' },
      ]
    },
    {
      id: '2',
      name: '城市交通管理系统',
      type: 'project',
      children: []
    },
    {
      id: '3',
      name: '智慧医疗平台',
      type: 'project',
      children: [
        { id: '3-1', name: '医疗信息系统开发', type: 'subproject' },
      ]
    },
  ];

  // 过滤项目列表
  const filteredProjects = projectList.filter(project =>
    project.name.toLowerCase().includes(searchText.toLowerCase()) ||
    project.children.some(child => child.name.toLowerCase().includes(searchText.toLowerCase()))
  );

  // 点击外部关闭选择器
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (selectorRef.current && !selectorRef.current.contains(event.target as Node)) {
        setShowProjectSelector(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // 允许深层路由直接刷新：当 URL 已经带了 `:id` 时，确保本地缓存不是坏值/空值。
  useEffect(() => {
    if (!routeProjectId) return;

    const fromMock =
      projectList.find((p) => p.id === routeProjectId) ||
      projectList.flatMap((p) => p.children).find((c) => c.id === routeProjectId);

    writeCurrentProject({
      id: routeProjectId,
      name: fromMock?.name || storedProject.name,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [routeProjectId]);

  // 菜单配置
  const menus = [
    {
      id: 'project-overview',
      label: '项目概览',
      icon: LayoutDashboardIcon,
      path: 'overview/dashboard',
    },
    {
      id: 'delivery',
      label: '交付管理',
      icon: FolderIcon,
      children: [
        { id: 'project-info', label: '项目信息', path: 'production/project-info' },
        { id: 'change-records', label: '变更记录', path: 'production/change-records' },
      ],
    },
    {
      id: 'operation',
      label: '经营管理',
      icon: DollarSignIcon,
      children: [
        { id: 'collection-plans', label: '收款计划', path: 'production/collection-plans' },
        { id: 'revenue-plans', label: '收入计划', path: 'production/revenue-plans' },
        { id: 'revenue-confirmations', label: '收入确认单', path: 'production/revenue-confirmations' },
        { id: 'value-allocations', label: '产值分配单', path: 'production/value-allocations' },
        { id: 'contracts', label: '关联合同', path: 'production/contracts' },
      ],
    },
    {
      id: 'quality',
      label: '质量管理',
      icon: FileTextIcon,
      children: [
        { id: 'stage-confirmations-quality', label: '项目评审', path: 'production/stage-confirmations' },
        { id: 'external-reviews-quality', label: '外部会议', path: 'production/external-reviews' },
        { id: 'documents', label: '项目文档', path: 'quality/documents' },
      ],
    },
    {
      id: 'timesheet',
      label: '工时管理',
      icon: ClockIcon,
      children: [
        { id: 'timesheet-entry', label: '工时填报', path: 'timesheet/entry' },
        { id: 'timesheet-approval', label: '工时审批', path: 'timesheet/approval' },
      ],
    },
    {
      id: 'work-report',
      label: '工作报告',
      icon: FileTextIcon,
      children: [
        { id: 'report-write', label: '填写报告', path: 'reports/write' },
        { id: 'report-view', label: '查看报告', path: 'reports/view' },
      ],
    },
  ];

  // 切换菜单展开状态
  const toggleMenu = (menuId: string) => {
    setExpandedMenus(prev =>
      prev.includes(menuId)
        ? prev.filter(id => id !== menuId)
        : [...prev, menuId]
    );
  };

  // 检查当前路径是否激活
  const isActive = (path: string) => {
    return location.pathname.includes(path);
  };

  // 返回项目列表
  const handleBack = () => {
    navigate('/delivery/projects');
  };

  // 切换项目
  const handleProjectSwitch = (projectId: string) => {
    // 更新当前项目信息
    const project = projectList.find(p => p.id === projectId) ||
      projectList.flatMap(p => p.children).find(c => c.id === projectId);

    if (project) {
      writeCurrentProject({ id: project.id, name: project.name });
      // 跳转到新项目的概览页
      navigate(`/delivery/projects/${project.id}/overview/dashboard`);
    }
    setShowProjectSelector(false);
    setSearchText('');
  };

  return (
    <div className="delivery-project-layout">
      {/* 左侧导航栏 */}
      <aside className="sidebar">
        {/* 返回按钮 */}
        <button className="back-button" onClick={handleBack}>
          <ChevronLeftIcon className="w-4 h-4" />
          <span>返回项目列表</span>
        </button>

        {/* 项目选择器 */}
        <div className="project-selector" ref={selectorRef}>
          <div
            className="project-name-wrapper"
            onClick={() => setShowProjectSelector(!showProjectSelector)}
          >
            <div className="project-name">{currentProject.name || '选择项目'}</div>
            <ChevronRightIcon className={`w-4 h-4 selector-arrow ${showProjectSelector ? 'rotated' : ''}`} />
          </div>

          {/* 项目选择下拉面板 */}
          {showProjectSelector && (
            <div className="project-selector-dropdown">
              <div className="search-box">
                <SearchIcon className="w-4 h-4" />
                <input
                  type="text"
                  placeholder="搜索项目..."
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  className="search-input"
                />
              </div>
              <div className="project-tree">
                {filteredProjects.map(project => (
                  <div key={project.id} className="project-group">
                    <div
                      className="project-item"
                      onClick={() => handleProjectSwitch(project.id)}
                    >
                      <FolderIcon className="w-4 h-4" />
                      <span>{project.name}</span>
                    </div>
                    {project.children.length > 0 && (
                      <div className="subproject-list">
                        {project.children.map(child => (
                          <div
                            key={child.id}
                            className="subproject-item"
                            onClick={() => handleProjectSwitch(child.id)}
                          >
                            <span>{child.name}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 导航菜单 */}
        <nav className="nav-menu">
          {menus.map(menu => (
            <div key={menu.id} className="menu-group">
              {menu.path ? (
                // 直接点击的菜单项
                <button
                  className={`menu-header ${isActive(menu.path) ? 'active' : ''}`}
                  onClick={() => navigate(`/delivery/projects/${currentProject.id}/${menu.path}`)}
                >
                  <menu.icon className="w-4 h-4" />
                  <span>{menu.label}</span>
                </button>
              ) : (
                // 带子菜单的菜单项
                <>
                  <button
                    className={`menu-header ${expandedMenus.includes(menu.id) ? 'expanded' : ''}`}
                    onClick={() => toggleMenu(menu.id)}
                  >
                    <menu.icon className="w-4 h-4" />
                    <span>{menu.label}</span>
                    <ChevronRightIcon className={`w-4 h-4 arrow ${expandedMenus.includes(menu.id) ? 'rotated' : ''}`} />
                  </button>
                  {expandedMenus.includes(menu.id) && (
                    <div className="menu-children">
                      {menu.children.map(child => (
                        <button
                          key={child.id}
                          className={`menu-item ${isActive(child.path) ? 'active' : ''}`}
                          onClick={() => navigate(`/delivery/projects/${currentProject.id}/${child.path}`)}
                        >
                          <span>{child.label}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          ))}
        </nav>
      </aside>

      {/* 右侧内容区 */}
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
};

export default DeliveryProjectLayout;
