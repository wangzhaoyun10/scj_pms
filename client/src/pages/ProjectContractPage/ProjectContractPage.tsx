/**
 * 关联合同页面 - 标准列表风格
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
} from 'lucide-react';
import Pagination from '../../components/common/Pagination/Pagination';
import { readCurrentProject } from '@/utils/storage';
import './ProjectContractPage.css';

interface Contract {
  id: string;
  contractCode: string;
  contractName: string;
  contractAmount: number;
  signDate: string;
  status: string;
  createdAt: string;
}

const ProjectContractPage: React.FC = () => {
  const [contracts, setContracts] = useState<Contract[]>([]);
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
    fetchContracts();
  }, [projectId]);

  const fetchContracts = async () => {
    try {
      setLoading(true);
      const mockData: Contract[] = [
        { id: 'ct-001', contractCode: 'CT-2024-001', contractName: '智慧园区综合集成项目主合同', contractAmount: 5800000, signDate: '2024-01-10', status: '已签订', createdAt: '2024-01-10' },
        { id: 'ct-002', contractCode: 'CT-2024-002', contractName: '软件开发补充协议', contractAmount: 500000, signDate: '2024-03-15', status: '已签订', createdAt: '2024-03-15' },
        { id: 'ct-003', contractCode: 'CT-2024-003', contractName: '硬件采购合同', contractAmount: 1500000, signDate: '2024-02-20', status: '已签订', createdAt: '2024-02-20' },
        { id: 'ct-004', contractCode: 'CT-2024-004', contractName: '运维服务合同', contractAmount: 300000, signDate: '', status: '待签订', createdAt: '2024-06-01' },
      ];
      setContracts(mockData);
    } catch (error) {
      console.error('获取关联合同失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => fetchContracts();
  const handleExport = () => console.log('导出');

  const handleRowClick = (contract: Contract) => {
    navigate(`/delivery/projects/${projectId}/production/contracts/${contract.id}`);
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case '已签订': return 'status-completed';
      case '待签订': return 'status-pending';
      default: return '';
    }
  };

  const filteredContracts = contracts.filter(contract =>
    contract.contractCode.toLowerCase().includes(searchText.toLowerCase()) ||
    contract.contractName.toLowerCase().includes(searchText.toLowerCase())
  );

  // 分页计算
  const totalPages = Math.ceil(filteredContracts.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedData = filteredContracts.slice(startIndex, endIndex);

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
    <div className="project-contract-page">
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
        </div>
        <div className="toolbar-right">
          <div className="search-box">
            <SearchIcon className="w-4 h-4" />
            <input
              type="text"
              placeholder="搜索合同编号、合同名称..."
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
              <label>合同编号</label>
              <input type="text" placeholder="请输入" className="filter-input" />
            </div>
            <div className="filter-item">
              <label>合同名称</label>
              <input type="text" placeholder="请输入" className="filter-input" />
            </div>
            <div className="filter-item">
              <label>状态</label>
              <select className="filter-select">
                <option value="">全部</option>
                <option value="待签订">待签订</option>
                <option value="已签订">已签订</option>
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
                <>已选<span className="count-selected">{selectedIds.length}</span>条，共{filteredContracts.length}条</>
              ) : (
                <>共{filteredContracts.length}条</>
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
                <th>合同编号</th>
                <th>合同名称</th>
                <th>合同金额(元)</th>
                <th>签订日期</th>
                <th>状态</th>
                <th>创建时间</th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.map((contract) => {
                const isSelected = selectedIds.includes(contract.id);
                return (
                  <tr key={contract.id} className={`clickable-row ${isSelected ? 'selected' : ''}`}>
                    <td className="col-checkbox" onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => handleSelect(contract.id)}
                        className="checkbox"
                      />
                    </td>
                    <td>
                      <span className="link-text" onClick={() => handleRowClick(contract)}>
                        {contract.contractCode}
                      </span>
                    </td>
                    <td>{contract.contractName}</td>
                    <td className="amount-cell">{contract.contractAmount.toLocaleString()}</td>
                    <td>{contract.signDate || '-'}</td>
                    <td>
                      <span className={`status-badge ${getStatusClass(contract.status)}`}>
                        {contract.status}
                      </span>
                    </td>
                    <td>{contract.createdAt}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            pageSize={pageSize}
            totalItems={filteredContracts.length}
            onPageChange={setCurrentPage}
            onPageSizeChange={(size) => { setPageSize(size); setCurrentPage(1); setSelectedIds([]); }}
          />
        </div>
      </div>
    </div>
  );
};

export default ProjectContractPage;
