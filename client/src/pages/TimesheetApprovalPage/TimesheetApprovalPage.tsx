/**
 * 工时审批页面 - 标准列表风格
 */

import React, { useState, useEffect } from 'react';
import {
  RefreshCwIcon,
  DownloadIcon,
  SearchIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  FilterIcon,
  CheckCircleIcon,
  XCircleIcon,
} from 'lucide-react';
import Pagination from '../../components/common/Pagination/Pagination';
import './TimesheetApprovalPage.css';

interface TimesheetApproval {
  id: string;
  date: string;
  reporter: string;
  projectName: string;
  taskName: string;
  workType: string;
  hours: number;
  description: string;
  status: 'pending' | 'approved' | 'rejected';
  submitTime: string;
}

const mockApprovalData: TimesheetApproval[] = [
  { id: '1', date: '2024-03-25', reporter: '张三', projectName: '智慧园区综合集成项目', taskName: '需求分析', workType: '研发', hours: 8, description: '完成需求分析文档编写', status: 'pending', submitTime: '2024-03-25 18:00' },
  { id: '2', date: '2024-03-25', reporter: '李四', projectName: '城市交通管理系统', taskName: '系统设计', workType: '研发', hours: 6, description: '系统架构设计', status: 'pending', submitTime: '2024-03-25 17:30' },
  { id: '3', date: '2024-03-26', reporter: '王五', projectName: '智慧园区综合集成项目', taskName: '开发实施', workType: '研发', hours: 8, description: '前端页面开发', status: 'pending', submitTime: '2024-03-26 18:15' },
  { id: '4', date: '2024-03-26', reporter: '张三', projectName: '城市交通管理系统', taskName: '需求调研', workType: '会议', hours: 4, description: '项目需求讨论会', status: 'approved', submitTime: '2024-03-26 12:00' },
  { id: '5', date: '2024-03-27', reporter: '李四', projectName: '智慧园区综合集成项目', taskName: '文档编写', workType: '文档', hours: 8, description: '编写技术文档', status: 'rejected', submitTime: '2024-03-27 18:00' },
  { id: '6', date: '2024-03-27', reporter: '王五', projectName: '城市交通管理系统', taskName: '测试', workType: '测试', hours: 4, description: '单元测试', status: 'pending', submitTime: '2024-03-27 17:00' },
  { id: '7', date: '2024-03-28', reporter: '张三', projectName: '智慧园区综合集成项目', taskName: '代码审查', workType: '研发', hours: 2, description: '代码审查', status: 'approved', submitTime: '2024-03-28 10:00' },
];

const TimesheetApprovalPage: React.FC = () => {
  const [entries, setEntries] = useState<TimesheetApproval[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState('');
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectReason, setRejectReason] = useState('');

  useEffect(() => {
    fetchEntries();
  }, []);

  const fetchEntries = async () => {
    try {
      setLoading(true);
      setEntries(mockApprovalData);
    } catch (error) {
      console.error('获取工时审批列表失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => fetchEntries();
  const handleExport = () => console.log('导出');

  const getStatusClass = (status: string) => {
    switch (status) {
      case 'approved': return 'status-approved';
      case 'rejected': return 'status-rejected';
      default: return 'status-pending';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'approved': return '已通过';
      case 'rejected': return '已驳回';
      default: return '待审批';
    }
  };

  const filteredEntries = entries.filter(entry =>
    entry.reporter.toLowerCase().includes(searchText.toLowerCase()) ||
    entry.projectName.toLowerCase().includes(searchText.toLowerCase()) ||
    entry.taskName.toLowerCase().includes(searchText.toLowerCase())
  );

  // 分页计算
  const totalPages = Math.ceil(filteredEntries.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedData = filteredEntries.slice(startIndex, endIndex);

  // 勾选处理
  const handleSelectAll = () => {
    const selectableIds = paginatedData.filter(e => e.status === 'pending').map(e => e.id);
    if (selectedIds.length === selectableIds.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(selectableIds);
    }
  };

  const handleSelect = (id: string) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  // 批量审批
  const handleBatchApprove = () => {
    console.log('批量审批通过', selectedIds);
    setEntries(prev => prev.map(e =>
      selectedIds.includes(e.id) ? { ...e, status: 'approved' as const } : e
    ));
    setSelectedIds([]);
  };

  const handleBatchReject = () => {
    setShowRejectModal(true);
  };

  const confirmReject = () => {
    console.log('批量驳回', selectedIds, '原因:', rejectReason);
    setEntries(prev => prev.map(e =>
      selectedIds.includes(e.id) ? { ...e, status: 'rejected' as const } : e
    ));
    setSelectedIds([]);
    setShowRejectModal(false);
    setRejectReason('');
  };

  // 单条审批
  const handleApprove = (id: string) => {
    console.log('审批通过', id);
    setEntries(prev => prev.map(e =>
      e.id === id ? { ...e, status: 'approved' as const } : e
    ));
  };

  const handleReject = (id: string) => {
    console.log('驳回', id);
    setEntries(prev => prev.map(e =>
      e.id === id ? { ...e, status: 'rejected' as const } : e
    ));
  };

  const selectableIds = paginatedData.filter(e => e.status === 'pending').map(e => e.id);
  const isAllSelected = selectableIds.length > 0 && selectedIds.length === selectableIds.length;
  const isPartialSelected = selectedIds.length > 0 && selectedIds.length < selectableIds.length;

  if (loading) return <div className="loading">加载中...</div>;

  return (
    <div className="timesheet-approval-page">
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
          {selectedIds.length > 0 && (
            <>
              <button className="action-button primary" onClick={handleBatchApprove}>
                <CheckCircleIcon className="w-4 h-4" />
                <span>批量通过</span>
              </button>
              <button className="action-button danger" onClick={handleBatchReject}>
                <XCircleIcon className="w-4 h-4" />
                <span>批量驳回</span>
              </button>
            </>
          )}
        </div>
        <div className="toolbar-right">
          <div className="search-box">
            <SearchIcon className="w-4 h-4" />
            <input
              type="text"
              placeholder="搜索提交人、项目名称、任务名称..."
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
              <label>提交人</label>
              <input type="text" placeholder="请输入" className="filter-input" />
            </div>
            <div className="filter-item">
              <label>项目名称</label>
              <input type="text" placeholder="请输入" className="filter-input" />
            </div>
            <div className="filter-item">
              <label>状态</label>
              <select className="filter-select">
                <option value="">全部</option>
                <option value="pending">待审批</option>
                <option value="approved">已通过</option>
                <option value="rejected">已驳回</option>
              </select>
            </div>
            <div className="filter-item">
              <label>日期范围</label>
              <input type="date" className="filter-input" />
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
                <>已选<span className="count-selected">{selectedIds.length}</span>条，共{filteredEntries.length}条</>
              ) : (
                <>共{filteredEntries.length}条</>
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
                <th>日期</th>
                <th>提交人</th>
                <th>项目名称</th>
                <th>任务名称</th>
                <th>工作类型</th>
                <th>工时</th>
                <th>工作内容</th>
                <th>提交时间</th>
                <th>状态</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.map((entry) => {
                const isSelected = selectedIds.includes(entry.id);
                return (
                  <tr key={entry.id} className={isSelected ? 'selected' : ''}>
                    <td className="col-checkbox">
                      {entry.status === 'pending' && (
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => handleSelect(entry.id)}
                          className="checkbox"
                        />
                      )}
                    </td>
                    <td>{entry.date}</td>
                    <td>{entry.reporter}</td>
                    <td>{entry.projectName}</td>
                    <td>{entry.taskName}</td>
                    <td>
                      <span className={`type-badge type-${entry.workType}`}>{entry.workType}</span>
                    </td>
                    <td>{entry.hours}小时</td>
                    <td className="description-cell">{entry.description}</td>
                    <td>{entry.submitTime}</td>
                    <td>
                      <span className={`status-badge ${getStatusClass(entry.status)}`}>
                        {getStatusText(entry.status)}
                      </span>
                    </td>
                    <td>
                      {entry.status === 'pending' ? (
                        <div className="row-actions">
                          <button className="row-btn primary" onClick={() => handleApprove(entry.id)}>
                            通过
                          </button>
                          <button className="row-btn danger" onClick={() => handleReject(entry.id)}>
                            驳回
                          </button>
                        </div>
                      ) : (
                        <span className="no-action">-</span>
                      )}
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
            totalItems={filteredEntries.length}
            onPageChange={setCurrentPage}
            onPageSizeChange={(size) => { setPageSize(size); setCurrentPage(1); setSelectedIds([]); }}
          />
        </div>
      </div>

      {/* 驳回原因弹窗 */}
      {showRejectModal && (
        <div className="modal-overlay" onClick={() => setShowRejectModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>驳回原因</h2>
              <button className="close-btn" onClick={() => setShowRejectModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-item">
                <label>请输入驳回原因</label>
                <textarea
                  value={rejectReason}
                  onChange={e => setRejectReason(e.target.value)}
                  placeholder="请输入驳回原因..."
                  rows={4}
                />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn secondary" onClick={() => setShowRejectModal(false)}>取消</button>
              <button className="btn danger" onClick={confirmReject}>确认驳回</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TimesheetApprovalPage;
