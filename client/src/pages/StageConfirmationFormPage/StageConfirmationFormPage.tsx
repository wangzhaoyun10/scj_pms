/**
 * 项目评审页面 - 标准列表风格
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
import './StageConfirmationFormPage.css';

interface StageConfirmationForm {
  id: string;
  formCode: string;
  title: string;
  projectName: string;
  meetingDate: string;
  meetingType: string;
  status: string;
  createdAt: string;
}

const StageConfirmationFormPage: React.FC = () => {
  const [forms, setForms] = useState<StageConfirmationForm[]>([]);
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
      const mockData: StageConfirmationForm[] = [
        { id: 'scf-001', formCode: 'PR-2024-001', title: '项目启动评审', projectName: '智慧园区综合集成项目', meetingDate: '2024-01-20', meetingType: '现场会议', status: '已审批', createdAt: '2024-01-20' },
        { id: 'scf-002', formCode: 'PR-2024-002', title: '需求调研评审', projectName: '智慧园区综合集成项目', meetingDate: '2024-02-08', meetingType: '视频会议', status: '已审批', createdAt: '2024-02-08' },
        { id: 'scf-003', formCode: 'PR-2024-003', title: '总体设计评审', projectName: '智慧园区综合集成项目', meetingDate: '2024-02-28', meetingType: '现场会议', status: '待审批', createdAt: '2024-02-28' },
        { id: 'scf-004', formCode: 'PR-2024-004', title: '详细设计评审', projectName: '智慧园区综合集成项目', meetingDate: '2024-03-18', meetingType: '现场会议', status: '草稿', createdAt: '2024-03-18' },
      ];
      setForms(mockData);
    } catch (error) {
      console.error('获取项目评审列表失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => fetchForms();
  const handleExport = () => console.log('导出');
  
  const handleRowClick = (form: StageConfirmationForm) => {
    navigate(`/delivery/projects/${projectId}/production/stage-confirmations/${form.id}`);
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case '已审批': return 'status-completed';
      case '待审批': return 'status-pending';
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
    <div className="stage-confirmation-form-page">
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
              <label>标题</label>
              <input type="text" placeholder="请输入" className="filter-input" />
            </div>
            <div className="filter-item">
              <label>状态</label>
              <select className="filter-select">
                <option value="">全部</option>
                <option value="草稿">草稿</option>
                <option value="待审批">待审批</option>
                <option value="已审批">已审批</option>
              </select>
            </div>
            <div className="filter-item">
              <label>会议形式</label>
              <select className="filter-select">
                <option value="">全部</option>
                <option value="现场会议">现场会议</option>
                <option value="视频会议">视频会议</option>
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
                <th>标题</th>
                <th>所属项目</th>
                <th>会议时间</th>
                <th>会议形式</th>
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
                    <td>{form.meetingType}</td>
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

export default StageConfirmationFormPage;
