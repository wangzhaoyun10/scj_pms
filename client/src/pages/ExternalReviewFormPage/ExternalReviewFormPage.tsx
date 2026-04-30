/**
 * 外部会议页面 - 标准列表风格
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
import './ExternalReviewFormPage.css';

interface ExternalReviewForm {
  id: string;
  formCode: string;
  title: string;
  projectName: string;
  meetingDate: string;
  meetingLevel: string;
  status: string;
  createdAt: string;
}

const ExternalReviewFormPage: React.FC = () => {
  const [forms, setForms] = useState<ExternalReviewForm[]>([]);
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
    fetchForms();
  }, [projectId]);

  const fetchForms = async () => {
    try {
      setLoading(true);
      const mockData: ExternalReviewForm[] = [
        { id: 'erf-001', formCode: 'EM-2024-001', title: '总体设计外部评审会议', projectName: '智慧园区综合集成项目', meetingDate: '2024-02-28', meetingLevel: '重要', status: '已发起', createdAt: '2024-02-28' },
        { id: 'erf-002', formCode: 'EM-2024-002', title: '集成联调外部会议', projectName: '智慧园区综合集成项目', meetingDate: '2024-06-15', meetingLevel: '一般', status: '待发起', createdAt: '2024-03-20' },
        { id: 'erf-003', formCode: 'EM-2024-003', title: '项目验收外部会议', projectName: '智慧园区综合集成项目', meetingDate: '2024-06-20', meetingLevel: '重要', status: '草稿', createdAt: '2024-04-01' },
      ];
      setForms(mockData);
    } catch (error) {
      console.error('获取外部会议列表失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => fetchForms();
  const handleExport = () => console.log('导出');
  
  const handleRowClick = (form: ExternalReviewForm) => {
    navigate(`/delivery/projects/${projectId}/production/external-reviews/${form.id}`);
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case '已发起': return 'status-completed';
      case '待发起': return 'status-pending';
      case '草稿': return 'status-draft';
      default: return '';
    }
  };

  const filteredForms = forms.filter(form => 
    form.formCode.toLowerCase().includes(searchText.toLowerCase()) ||
    form.title.toLowerCase().includes(searchText.toLowerCase()) ||
    form.projectName.toLowerCase().includes(searchText.toLowerCase())
  );

  // 分页计算
  const totalPages = Math.ceil(filteredForms.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedData = filteredForms.slice(startIndex, endIndex);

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
    <div className="external-review-form-page">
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
              placeholder="搜索单据编号、标题、项目名称..."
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
              <label>会议标题</label>
              <input type="text" placeholder="请输入" className="filter-input" />
            </div>
            <div className="filter-item">
              <label>状态</label>
              <select className="filter-select">
                <option value="">全部</option>
                <option value="草稿">草稿</option>
                <option value="待发起">待发起</option>
                <option value="已发起">已发起</option>
              </select>
            </div>
            <div className="filter-item">
              <label>会议级别</label>
              <select className="filter-select">
                <option value="">全部</option>
                <option value="重要">重要</option>
                <option value="一般">一般</option>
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
                <>已选<span className="count-selected">{selectedIds.length}</span>条，共{filteredForms.length}条</>
              ) : (
                <>共{filteredForms.length}条</>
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
                <th>会议标题</th>
                <th>所属项目</th>
                <th>会议时间</th>
                <th>会议级别</th>
                <th>状态</th>
                <th>创建时间</th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.map((form) => {
                const isSelected = selectedIds.includes(form.id);
                return (
                  <tr key={form.id} className={`clickable-row ${isSelected ? 'selected' : ''}`}>
                    <td className="col-checkbox" onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => handleSelect(form.id)}
                        className="checkbox"
                      />
                    </td>
                    <td>
                      <span className="link-text" onClick={() => handleRowClick(form)}>
                        {form.formCode}
                      </span>
                    </td>
                    <td>{form.title}</td>
                    <td>{form.projectName}</td>
                    <td>{form.meetingDate}</td>
                    <td>{form.meetingLevel}</td>
                    <td>
                      <span className={`status-badge ${getStatusClass(form.status)}`}>
                        {form.status}
                      </span>
                    </td>
                    <td>{form.createdAt}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            pageSize={pageSize}
            totalItems={filteredForms.length}
            onPageChange={setCurrentPage}
            onPageSizeChange={(size) => { setPageSize(size); setCurrentPage(1); setSelectedIds([]); }}
          />
        </div>
      </div>
    </div>
  );
};

export default ExternalReviewFormPage;
