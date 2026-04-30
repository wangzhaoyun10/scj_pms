/**
 * 收款计划页面 - 标准列表风格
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
  LayersIcon,
} from 'lucide-react';
import Pagination from '../../components/common/Pagination/Pagination';
import { readCurrentProject } from '@/utils/storage';
import './CollectionPlanPage.css';

interface CollectionPlan {
  id: string;
  formCode: string;
  contractNode: string;
  planAmount: number;
  planDate: string;
  collectedAmount: number;
  invoicedAmount: number;
  status: string;
}

const CollectionPlanPage: React.FC = () => {
  const [plans, setPlans] = useState<CollectionPlan[]>([]);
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
      const mockData: CollectionPlan[] = [
        { id: 'cp-001', formCode: 'CP-2024-001', contractNode: '合同签订', planAmount: 585000, planDate: '2024-01-31', collectedAmount: 585000, invoicedAmount: 585000, status: '已完成' },
        { id: 'cp-002', formCode: 'CP-2024-002', contractNode: '需求调研完成', planAmount: 292500, planDate: '2024-02-28', collectedAmount: 292500, invoicedAmount: 292500, status: '已完成' },
        { id: 'cp-003', formCode: 'CP-2024-003', contractNode: '设计完成', planAmount: 390000, planDate: '2024-03-31', collectedAmount: 200000, invoicedAmount: 390000, status: '部分收款' },
        { id: 'cp-004', formCode: 'CP-2024-004', contractNode: '开发完成', planAmount: 487500, planDate: '2024-05-31', collectedAmount: 0, invoicedAmount: 0, status: '待收款' },
        { id: 'cp-005', formCode: 'CP-2024-005', contractNode: '项目验收', planAmount: 195000, planDate: '2024-06-30', collectedAmount: 0, invoicedAmount: 0, status: '待收款' },
      ];
      setPlans(mockData);
    } catch (error) {
      console.error('获取收款计划列表失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => fetchPlans();
  const handleExport = () => console.log('导出');
  const handleValueAllocation = () => console.log('产值分配');

  const handleRowClick = (plan: CollectionPlan) => {
    navigate(`/delivery/projects/${projectId}/production/collection-plans/${plan.id}`);
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case '已完成': return 'status-completed';
      case '部分收款': return 'status-partial';
      case '待收款': return 'status-pending';
      default: return '';
    }
  };

  const filteredPlans = plans.filter(plan =>
    plan.formCode.toLowerCase().includes(searchText.toLowerCase()) ||
    plan.contractNode.toLowerCase().includes(searchText.toLowerCase())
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
    <div className="collection-plan-page">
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
          <button className="action-button primary" onClick={handleValueAllocation}>
            <LayersIcon className="w-4 h-4" />
            <span>产值分配</span>
          </button>
        </div>
        <div className="toolbar-right">
          <div className="search-box">
            <SearchIcon className="w-4 h-4" />
            <input
              type="text"
              placeholder="搜索单据编号、合同节点..."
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
                <option value="待收款">待收款</option>
                <option value="部分收款">部分收款</option>
                <option value="已完成">已完成</option>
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
                <th>计划收款金额(元)</th>
                <th>计划收款日期</th>
                <th>已收款金额(元)</th>
                <th>已开票金额(元)</th>
                <th>状态</th>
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
                    <td className="amount-cell">{plan.planAmount.toLocaleString()}</td>
                    <td>{plan.planDate}</td>
                    <td className="amount-cell">{plan.collectedAmount.toLocaleString()}</td>
                    <td className="amount-cell">{plan.invoicedAmount.toLocaleString()}</td>
                    <td>
                      <span className={`status-badge ${getStatusClass(plan.status)}`}>
                        {plan.status}
                      </span>
                    </td>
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

export default CollectionPlanPage;
