/**
 * 流程配置页面
 * 标准列表界面：快捷搜索、过滤方案、分页
 */

import React, { useState, useMemo } from 'react';
import {
  PlusIcon,
  SearchIcon,
  EditIcon,
  Trash2Icon,
  GitBranchIcon,
  PlayCircleIcon,
  PauseCircleIcon,
  HistoryIcon,
  FilterIcon,
  ChevronDownIcon,
  ClockIcon,
} from 'lucide-react';
import Pagination from '@/components/common/Pagination/Pagination';
import './SettingsWorkflowPage.css';

// 流程数据类型
interface IWorkflow {
  id: string;
  name: string;
  module: string;
  status: 'active' | 'inactive';
  updatedAt: string;
  version: string;
  nodes: number;
}

// Mock 流程数据
const mockWorkflows: IWorkflow[] = [
  { id: '1', name: '合同审批流程', module: '销售管理', status: 'active', updatedAt: '2024-03-15 14:30', version: 'v2.1', nodes: 5 },
  { id: '2', name: '项目立项审批', module: '交付管理', status: 'active', updatedAt: '2024-03-14 09:15', version: 'v1.5', nodes: 4 },
  { id: '3', name: '工时审批流程', module: '工时管理', status: 'active', updatedAt: '2024-03-13 16:45', version: 'v1.2', nodes: 3 },
  { id: '4', name: '开票申请审批', module: '财务管理', status: 'inactive', updatedAt: '2024-03-10 11:20', version: 'v1.0', nodes: 4 },
  { id: '5', name: '报销审批流程', module: '财务管理', status: 'active', updatedAt: '2024-03-12 13:50', version: 'v3.0', nodes: 6 },
  { id: '6', name: '采购申请审批', module: '项目管理', status: 'inactive', updatedAt: '2024-03-08 10:00', version: 'v1.1', nodes: 5 },
];

// 模块选项
const moduleOptions = [
  { value: 'all', label: '全部模块' },
  { value: '销售管理', label: '销售管理' },
  { value: '交付管理', label: '交付管理' },
  { value: '工时管理', label: '工时管理' },
  { value: '财务管理', label: '财务管理' },
  { value: '项目管理', label: '项目管理' },
];

const SettingsWorkflowPage: React.FC = () => {
  const [workflows, setWorkflows] = useState<IWorkflow[]>(mockWorkflows);

  // 搜索和过滤状态
  const [searchText, setSearchText] = useState('');
  const [moduleFilter, setModuleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showFilterPanel, setShowFilterPanel] = useState(false);

  // 分页状态
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // 过滤数据
  const filteredWorkflows = useMemo(() => {
    return workflows.filter(w => {
      const matchSearch = !searchText || w.name.toLowerCase().includes(searchText.toLowerCase());
      const matchModule = moduleFilter === 'all' || w.module === moduleFilter;
      const matchStatus = statusFilter === 'all' || w.status === statusFilter;
      return matchSearch && matchModule && matchStatus;
    });
  }, [workflows, searchText, moduleFilter, statusFilter]);

  // 分页数据
  const totalPages = Math.ceil(filteredWorkflows.length / pageSize);
  const paginatedWorkflows = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredWorkflows.slice(start, start + pageSize);
  }, [filteredWorkflows, currentPage, pageSize]);

  const handleSearchChange = (value: string) => {
    setSearchText(value);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => setCurrentPage(page);
  const handlePageSizeChange = (size: number) => {
    setPageSize(size);
    setCurrentPage(1);
  };

  const handleToggleStatus = (workflow: IWorkflow) => {
    const newStatus = workflow.status === 'active' ? 'inactive' : 'active';
    setWorkflows(prev => prev.map(w => w.id === workflow.id ? { ...w, status: newStatus } : w));
  };

  return (
    <div className="workflow-page">
      {/* 页面头部 */}
      <div className="page-header">
        <div className="header-left">
          <h1 className="page-title">流程配置</h1>
          <p className="page-desc">配置系统审批流程，支持可视化流程设计</p>
        </div>
        <button className="btn-primary">
          <PlusIcon className="w-4 h-4" />
          新建流程
        </button>
      </div>

      {/* 搜索和过滤栏 */}
      <div className="toolbar">
        <div className="toolbar-left">
          <div className="search-box">
            <SearchIcon className="w-4 h-4" />
            <input
              type="text"
              placeholder="搜索流程名称..."
              value={searchText}
              onChange={(e) => handleSearchChange(e.target.value)}
            />
          </div>
          <button
            className={`filter-btn ${showFilterPanel ? 'active' : ''}`}
            onClick={() => setShowFilterPanel(!showFilterPanel)}
          >
            <FilterIcon className="w-4 h-4" />
            <span>过滤方案</span>
            <ChevronDownIcon className="w-3 h-3" />
          </button>
        </div>
        <div className="toolbar-right">
          <span className="data-count">共 {filteredWorkflows.length} 条数据</span>
        </div>
      </div>

      {/* 过滤面板 */}
      {showFilterPanel && (
        <div className="filter-panel">
          <div className="filter-item">
            <label>适用模块</label>
            <select
              value={moduleFilter}
              onChange={(e) => { setModuleFilter(e.target.value); setCurrentPage(1); }}
            >
              {moduleOptions.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
          <div className="filter-item">
            <label>状态</label>
            <select
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
            >
              <option value="all">全部状态</option>
              <option value="active">已启用</option>
              <option value="inactive">已禁用</option>
            </select>
          </div>
          <button
            className="reset-btn"
            onClick={() => {
              setModuleFilter('all');
              setStatusFilter('all');
              setSearchText('');
              setCurrentPage(1);
            }}
          >
            重置
          </button>
        </div>
      )}

      {/* 数据表格 */}
      <div className="data-section">
        <table className="data-table">
          <thead>
            <tr>
              <th>流程名称</th>
              <th>适用模块</th>
              <th>状态</th>
              <th>节点数</th>
              <th>版本</th>
              <th>最后更新</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            {paginatedWorkflows.length === 0 ? (
              <tr><td colSpan={7} className="empty-cell">暂无数据</td></tr>
            ) : (
              paginatedWorkflows.map(workflow => (
                <tr key={workflow.id}>
                  <td>
                    <div className="name-cell">
                      <GitBranchIcon className="w-4 h-4" />
                      <span>{workflow.name}</span>
                    </div>
                  </td>
                  <td>{workflow.module}</td>
                  <td>
                    <span className={`status-badge ${workflow.status}`}>
                      {workflow.status === 'active' ? <PlayCircleIcon className="w-3 h-3" /> : <PauseCircleIcon className="w-3 h-3" />}
                      {workflow.status === 'active' ? '已启用' : '已禁用'}
                    </span>
                  </td>
                  <td>{workflow.nodes}</td>
                  <td>
                    <span className="version-badge">{workflow.version}</span>
                  </td>
                  <td>
                    <div className="time-cell">
                      <ClockIcon className="w-3 h-3" />
                      <span>{workflow.updatedAt}</span>
                    </div>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn-icon" title="编辑">
                        <EditIcon className="w-4 h-4" />
                      </button>
                      <button
                        className={`btn-icon ${workflow.status === 'active' ? 'warning' : 'success'}`}
                        onClick={() => handleToggleStatus(workflow)}
                        title={workflow.status === 'active' ? '禁用' : '启用'}
                      >
                        {workflow.status === 'active' ? <PauseCircleIcon className="w-4 h-4" /> : <PlayCircleIcon className="w-4 h-4" />}
                      </button>
                      <button className="btn-icon" title="版本管理">
                        <HistoryIcon className="w-4 h-4" />
                      </button>
                      <button className="btn-icon btn-danger" title="删除">
                        <Trash2Icon className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* 分页 */}
      {filteredWorkflows.length > 0 && (
        <div className="pagination-wrapper">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            pageSize={pageSize}
            totalItems={filteredWorkflows.length}
            onPageChange={handlePageChange}
            onPageSizeChange={handlePageSizeChange}
          />
        </div>
      )}
    </div>
  );
};

export default SettingsWorkflowPage;
