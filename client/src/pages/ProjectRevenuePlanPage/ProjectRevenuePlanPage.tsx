/**
 * 项目收入计划页面 - 标准列表风格
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  RefreshCwIcon,
  DownloadIcon,
  SearchIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  FilterIcon,
  CheckCircleIcon,
} from 'lucide-react';
import Pagination from '../../components/common/Pagination/Pagination';
import { readCurrentProject } from '@/utils/storage';
import './ProjectRevenuePlanPage.css';

interface RevenuePlan {
  id: string;
  formCode: string;
  contractNode: string;
  milestoneName: string;
  planAmount: number;
  confirmedAmount: number;
  status: string;
  createdAt: string;
}

const ProjectRevenuePlanPage: React.FC = () => {
  const [plans, setPlans] = useState<RevenuePlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState('');
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const navigate = useNavigate();

  const currentProject = readCurrentProject();
  const projectId = currentProject.id || 'proj-001';

  useEffect(() => {
    fetchPlans();
  }, [projectId]);

  const fetchPlans = async () => {
    try {
      setLoading(true);
      const mockData: RevenuePlan[] = [
        { id: 'prp-001', formCode: 'RP-2024-001', contractNode: '合同首付款', milestoneName: '项目启动', planAmount: 1160000, confirmedAmount: 1160000, status: '已确认', createdAt: '2024-01-20' },
        { id: 'prp-002', formCode: 'RP-2024-002', contractNode: '需求调研完成', milestoneName: '需求调研', planAmount: 580000, confirmedAmount: 580000, status: '已确认', createdAt: '2024-02-10' },
        { id: 'prp-003', formCode: 'RP-2024-003', contractNode: '设计完成', milestoneName: '详细设计', planAmount: 580000, confirmedAmount: 0, status: '未确认', createdAt: '2024-03-20' },
        { id: 'prp-004', formCode: 'RP-2024-004', contractNode: '开发完成', milestoneName: '开发实施', planAmount: 1740000, confirmedAmount: 0, status: '未确认', createdAt: '2024-05-31' },
        { id: 'prp-005', formCode: 'RP-2024-005', contractNode: '初验完成', milestoneName: '初验', planAmount: 580000, confirmedAmount: 0, status: '未确认', createdAt: '2024-06-15' },
        { id: 'prp-006', formCode: 'RP-2024-006', contractNode: '终验完成', milestoneName: '终验', planAmount: 1160000, confirmedAmount: 0, status: '未确认', createdAt: '2024-06-30' },
      ];
      setPlans(mockData);
    } catch (error) {
      console.error('获取收入计划数据失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => fetchPlans();
  const handleExport = () => console.log('导出数据');
  const handleConfirmRevenue = () => console.log('确认收入');

  const handleRowClick = (plan: RevenuePlan) => {
    navigate(`/delivery/projects/${projectId}/production/revenue-plans/${plan.id}`);
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case '已确认': return 'status-completed';
      case '未确认': return 'status-pending';
      default: return '';
    }
  };

  const filteredPlans = plans.filter(plan =>
    plan.formCode.toLowerCase().includes(searchText.toLowerCase()) ||
    plan.contractNode.toLowerCase().includes(searchText.toLowerCase()) ||
    plan.milestoneName.toLowerCase().includes(searchText.toLowerCase())
  );

  // 分页计算
  const totalPages = Math.ceil(filteredPlans.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedData = filteredPlans.slice(startIndex, endIndex);

  // 勾选处理
  const handleSelectAll = () => {
    if (selectedIds.length === paginatedData.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(paginatedData.map(p => p.id));
    }
  };

  const handleSelect = (id: string) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const isAllSelected = paginatedData.length > 0 && selectedIds.length === paginatedData.length;
  const isPartialSelected = selectedIds.length > 0 && selectedIds.length < paginatedData.length;

  if (loading) return <div className="loading">加载中...</div>;

  return (
    <div className="project-revenue-plan-page">
      <div className="toolbar">
        <div className="toolbar-left">
          <button className="action-button" onClick={handleRefresh}>
            <RefreshCwIcon className="w-4 h-4" />
            <span>刷新</span>
          </button>
          <button className="action-button" onClick={handleExport}>
            <DownloadIcon className="w-4 h-4" />
            <span>导出</span>
          </button>
          <button className="action-button primary" onClick={handleConfirmRevenue}>
            <CheckCircleIcon className="w-4 h-4" />
            <span>确认收入</span>
          </button>
        </div>
        <div className="toolbar-right">
          <div className="search-box">
            <SearchIcon className="w-4 h-4" />
            <input
              type="text"
              placeholder="搜索单据编号、合同节点、里程碑..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="search-input"
            />
          </div>
          <button
            className="filter-toggle-btn"
            onClick={() => setShowFilterPanel(!showFilterPanel)}
          >
            <FilterIcon className="w-4 h-4" />
            <span>过滤</span>
            {showFilterPanel ? <ChevronUpIcon className="w-3 h-3" /> : <ChevronDownIcon className="w-3 h-3" />}
          </button>
        </div>
      </div>

      {showFilterPanel && (
        <div className="filter-panel">
          <div className="filter-row">
            <div className="filter-item">
              <label>单据编号</label>
              <input type="text" placeholder="请输入" className="filter-input" />
            </div>
            <div className="filter-item">
              <label>合同节点</label>
              <input type="text" placeholder="请输入" className="filter-input" />
            </div>
            <div className="filter-item">
              <label>状态</label>
              <select className="filter-select">
                <option value="">全部</option>
                <option value="未确认">未确认</option>
                <option value="已确认">已确认</option>
              </select>
            </div>
          </div>
          <div className="filter-actions">
            <button className="filter-btn-primary">查询</button>
            <button className="filter-btn-secondary">重置</button>
          </div>
        </div>
      )}

      <div className="data-section">
        <div className="table-container">
          <div className="table-header">
            <span className="data-count">
              {selectedIds.length > 0 ? (
                <>已选<span className="count-selected">{selectedIds.length}</span>条，共{filteredPlans.length}条</>
              ) : (
                <>共{filteredPlans.length}条</>
              )}
            </span>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th className="col-checkbox">
                  <input
                    type="checkbox"
                    checked={isAllSelected}
                    ref={input => { if (input) input.indeterminate = isPartialSelected; }}
                    onChange={handleSelectAll}
                    className="checkbox"
                  />
                </th>
                <th>单据编号</th>
                <th>合同节点</th>
                <th>里程碑</th>
                <th>计划金额(元)</th>
                <th>已确认金额(元)</th>
                <th>状态</th>
                <th>创建时间</th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.map((plan) => {
                const isSelected = selectedIds.includes(plan.id);
                return (
                  <tr key={plan.id} className={`clickable-row ${isSelected ? 'selected' : ''}`}>
                    <td className="col-checkbox" onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => handleSelect(plan.id)}
                        className="checkbox"
                      />
                    </td>
                    <td>
                      <span className="link-text" onClick={() => handleRowClick(plan)}>
                        {plan.formCode}
                      </span>
                    </td>
                    <td>{plan.contractNode}</td>
                    <td>{plan.milestoneName}</td>
                    <td className="amount-cell">{plan.planAmount.toLocaleString()}</td>
                    <td className="amount-cell">{plan.confirmedAmount.toLocaleString()}</td>
                    <td>
                      <span className={`status-badge ${getStatusClass(plan.status)}`}>
                        {plan.status}
                      </span>
                    </td>
                    <td>{plan.createdAt}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            pageSize={pageSize}
            totalItems={filteredPlans.length}
            onPageChange={setCurrentPage}
            onPageSizeChange={(size) => { setPageSize(size); setCurrentPage(1); setSelectedIds([]); }}
          />
        </div>
      </div>
    </div>
  );
};

export default ProjectRevenuePlanPage;
