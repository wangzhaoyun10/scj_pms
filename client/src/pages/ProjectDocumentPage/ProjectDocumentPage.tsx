/**
 * 项目文档页面 - 标准列表风格
 */

import React, { useState, useEffect } from 'react';
import {
  RefreshCwIcon,
  DownloadIcon,
  SearchIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  FilterIcon,
  FileTextIcon,
} from 'lucide-react';
import Pagination from '../../components/common/Pagination/Pagination';
import { readCurrentProject } from '@/utils/storage';
import './ProjectDocumentPage.css';

interface Document {
  id: string;
  docCode: string;
  docName: string;
  docType: string;
  fileSize: string;
  uploadTime: string;
  uploadBy: string;
  status: string;
}

const ProjectDocumentPage: React.FC = () => {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState('');
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const currentProject = readCurrentProject();
  const projectId = currentProject.id || 'proj-001';

  useEffect(() => {
    fetchDocuments();
  }, [projectId]);

  const fetchDocuments = async () => {
    try {
      setLoading(true);
      const mockData: Document[] = [
        { id: 'doc-001', docCode: 'DOC-2024-001', docName: '项目立项报告.pdf', docType: '立项文档', fileSize: '2.5MB', uploadTime: '2024-01-15', uploadBy: '张建国', status: '已发布' },
        { id: 'doc-002', docCode: 'DOC-2024-002', docName: '可行性研究报告.docx', docType: '立项文档', fileSize: '1.8MB', uploadTime: '2024-01-16', uploadBy: '张建国', status: '已发布' },
        { id: 'doc-003', docCode: 'DOC-2024-003', docName: '需求规格说明书.pdf', docType: '需求文档', fileSize: '3.2MB', uploadTime: '2024-02-10', uploadBy: '李华', status: '已发布' },
        { id: 'doc-004', docCode: 'DOC-2024-004', docName: '总体设计说明书.pdf', docType: '设计文档', fileSize: '4.5MB', uploadTime: '2024-02-28', uploadBy: '李华', status: '已发布' },
        { id: 'doc-005', docCode: 'DOC-2024-005', docName: '详细设计说明书.pdf', docType: '设计文档', fileSize: '5.8MB', uploadTime: '2024-03-20', uploadBy: '李华', status: '已发布' },
        { id: 'doc-006', docCode: 'DOC-2024-006', docName: '测试计划.pdf', docType: '测试文档', fileSize: '1.2MB', uploadTime: '2024-05-15', uploadBy: '王强', status: '草稿' },
        { id: 'doc-007', docCode: 'DOC-2024-007', docName: '验收报告.pdf', docType: '验收文档', fileSize: '3.6MB', uploadTime: '2024-06-10', uploadBy: '徐明', status: '待审核' },
      ];
      setDocuments(mockData);
    } catch (error) {
      console.error('获取文档列表失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => fetchDocuments();
  const handleExport = () => console.log('导出');

  const getStatusClass = (status: string) => {
    switch (status) {
      case '已发布': return 'status-completed';
      case '待审核': return 'status-pending';
      case '草稿': return 'status-draft';
      default: return '';
    }
  };

  const filteredDocuments = documents.filter(doc =>
    doc.docCode.toLowerCase().includes(searchText.toLowerCase()) ||
    doc.docName.toLowerCase().includes(searchText.toLowerCase()) ||
    doc.docType.toLowerCase().includes(searchText.toLowerCase())
  );

  // 分页计算
  const totalPages = Math.ceil(filteredDocuments.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedData = filteredDocuments.slice(startIndex, endIndex);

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
    <div className="project-document-page">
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
              placeholder="搜索单据编号、文档名称、文档类型..."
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
              <label>文档类型</label>
              <select className="filter-select">
                <option value="">全部</option>
                <option value="立项文档">立项文档</option>
                <option value="需求文档">需求文档</option>
                <option value="设计文档">设计文档</option>
                <option value="测试文档">测试文档</option>
                <option value="验收文档">验收文档</option>
              </select>
            </div>
            <div className="filter-item">
              <label>状态</label>
              <select className="filter-select">
                <option value="">全部</option>
                <option value="草稿">草稿</option>
                <option value="待审核">待审核</option>
                <option value="已发布">已发布</option>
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
                <>已选<span className="count-selected">{selectedIds.length}</span>条，共{filteredDocuments.length}条</>
              ) : (
                <>共{filteredDocuments.length}条</>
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
                <th>文档名称</th>
                <th>文档类型</th>
                <th>文件大小</th>
                <th>上传时间</th>
                <th>上传人</th>
                <th>状态</th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.map((doc) => {
                const isSelected = selectedIds.includes(doc.id);
                return (
                  <tr key={doc.id} className={`clickable-row ${isSelected ? 'selected' : ''}`}>
                    <td className="col-checkbox" onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => handleSelect(doc.id)}
                        className="checkbox"
                      />
                    </td>
                    <td><span className="link-text">{doc.docCode}</span></td>
                    <td>
                      <div className="doc-name-cell">
                        <FileTextIcon className="w-4 h-4 text-blue-500" />
                        <span>{doc.docName}</span>
                      </div>
                    </td>
                    <td>{doc.docType}</td>
                    <td>{doc.fileSize}</td>
                    <td>{doc.uploadTime}</td>
                    <td>{doc.uploadBy}</td>
                    <td><span className={`status-badge ${getStatusClass(doc.status)}`}>{doc.status}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            pageSize={pageSize}
            totalItems={filteredDocuments.length}
            onPageChange={setCurrentPage}
            onPageSizeChange={(size) => { setPageSize(size); setCurrentPage(1); setSelectedIds([]); }}
          />
        </div>
      </div>
    </div>
  );
};

export default ProjectDocumentPage;
