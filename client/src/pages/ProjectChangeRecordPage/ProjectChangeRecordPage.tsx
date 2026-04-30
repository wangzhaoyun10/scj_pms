/**
 * 项目变更记录页面 - 标准列表风格
 */

import React, { useState, useEffect } from 'react';
import {
  SearchIcon,
  RefreshCwIcon,
  DownloadIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  FilterIcon,
} from 'lucide-react';
import Pagination from '../../components/common/Pagination/Pagination';
import { readCurrentProject } from '@/utils/storage';
import './ProjectChangeRecordPage.css';

interface ChangeRecord {
  id: string;
  changeType: string;
  changeContent: string;
  reason: string;
  applicant: string;
  applyTime: string;
  status: string;
  approver?: string;
  approveTime?: string;
}

const ProjectChangeRecordPage: React.FC = () => {
  const [records, setRecords] = useState<ChangeRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const currentProject = readCurrentProject();
  const projectId = currentProject.id || 'proj-001';

  useEffect(() => {
    fetchRecords();
  }, [projectId]);

  const fetchRecords = async () => {
    try {
      setLoading(true);
      const mockData: ChangeRecord[] = [
        { id: 'cr-001', changeType: '里程碑计划', changeContent: '将"集成联调"里程碑完成时间从2024-06-30调整为2024-07-15', reason: '开发进度延迟', applicant: '李华', applyTime: '2024-06-25 10:30', status: '已批准', approver: '张建国', approveTime: '2024-06-25 14:20' },
        { id: 'cr-002', changeType: '人工预算', changeContent: 'G6级别人工预算从800人天调整为950人天', reason: '需求变更导致工作量增加', applicant: '李华', applyTime: '2024-05-20 09:15', status: '已批准', approver: '张建国', approveTime: '2024-05-20 16:30' },
        { id: 'cr-003', changeType: '项目成员', changeContent: '新增成员：王芳（G5级别，前端开发工程师）', reason: '前端开发任务增加', applicant: '李明华', applyTime: '2024-04-15 11:00', status: '已批准', approver: '张建国', approveTime: '2024-04-15 15:45' },
        { id: 'cr-004', changeType: '采购预算', changeContent: '服务器采购预算从50万调整为65万', reason: '服务器配置升级', applicant: '徐明', applyTime: '2024-03-28 14:20', status: '待审批' },
        { id: 'cr-005', changeType: '费用预算', changeContent: '差旅费用预算从10万调整为15万', reason: '项目现场支持需求增加', applicant: '李明华', applyTime: '2024-03-10 16:00', status: '已拒绝', approver: '张建国', approveTime: '2024-03-11 09:30' },
      ];
      setRecords(mockData);
    } catch (error) {
      console.error('获取变更记录失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => fetchRecords();
  const handleExport = () => console.log('导出');

  const getStatusClass = (status: string) => {
    switch (status) {
      case '已批准': return 'status-approved';
      case '待审批': return 'status-pending';
      case '已拒绝': return 'status-rejected';
      default: return '';
    }
  };

  const filteredRecords = records.filter(record => {
    if (!searchKeyword) return true;
    const keyword = searchKeyword.toLowerCase();
    return (
      record.id.toLowerCase().includes(keyword) ||
      record.changeType.toLowerCase().includes(keyword) ||
      record.changeContent.toLowerCase().includes(keyword) ||
      record.applicant.toLowerCase().includes(keyword)
    );
  });

  // 分页计算
  const totalPages = Math.ceil(filteredRecords.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedData = filteredRecords.slice(startIndex, endIndex);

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
    <div className="project-change-record-page">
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
              placeholder="搜索单据编号、变更类型、申请人..."
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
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
              <label>变更类型</label>
              <select className="filter-select">
                <option value="">全部</option>
                <option value="里程碑计划">里程碑计划</option>
                <option value="人工预算">人工预算</option>
                <option value="采购预算">采购预算</option>
                <option value="费用预算">费用预算</option>
                <option value="项目成员">项目成员</option>
              </select>
            </div>
            <div className="filter-item">
              <label>状态</label>
              <select className="filter-select">
                <option value="">全部</option>
                <option value="待审批">待审批</option>
                <option value="已批准">已批准</option>
                <option value="已拒绝">已拒绝</option>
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
                <>已选<span className="count-selected">{selectedIds.length}</span>条，共{filteredRecords.length}条</>
              ) : (
                <>共{filteredRecords.length}条</>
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
                <th>变更类型</th>
                <th>变更内容</th>
                <th>变更原因</th>
                <th>申请人</th>
                <th>申请时间</th>
                <th>状态</th>
                <th>审批人</th>
                <th>审批时间</th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.map((record) => {
                const isSelected = selectedIds.includes(record.id);
                return (
                  <tr key={record.id} className={isSelected ? 'selected' : ''}>
                    <td className="col-checkbox" onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => handleSelect(record.id)}
                        className="checkbox"
                      />
                    </td>
                    <td><span className="link-text">{record.id}</span></td>
                    <td><span className="change-type-badge">{record.changeType}</span></td>
                    <td className="change-content">{record.changeContent}</td>
                    <td className="change-reason">{record.reason}</td>
                    <td>{record.applicant}</td>
                    <td>{record.applyTime}</td>
                    <td><span className={`status-badge ${getStatusClass(record.status)}`}>{record.status}</span></td>
                    <td>{record.approver || '-'}</td>
                    <td>{record.approveTime || '-'}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            pageSize={pageSize}
            totalItems={filteredRecords.length}
            onPageChange={setCurrentPage}
            onPageSizeChange={(size) => { setPageSize(size); setCurrentPage(1); setSelectedIds([]); }}
          />
        </div>
      </div>
    </div>
  );
};

export default ProjectChangeRecordPage;
