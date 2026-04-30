import React, { useState } from 'react';
import { ChevronDown, Download, Filter, Plus, RefreshCw, Search } from 'lucide-react';
import './QualityDocumentsPage.css';

interface IQualityDocument {
  id: string;
  name: string;
  type: string;
  version: string;
  uploadDate: string;
  uploader: string;
}

const mockDocumentsData: IQualityDocument[] = [
  { id: '1', name: '项目质量计划v1.0', type: 'PDF', version: 'v1.0', uploadDate: '2024-03-20', uploader: '张三' },
  { id: '2', name: '测试报告v2.0', type: 'PDF', version: 'v2.0', uploadDate: '2024-03-20', uploader: '李四' },
  { id: '3', name: '质量检查表v1.0', type: 'Excel', version: 'v1.0', uploadDate: '2024-03-19', uploader: '王五' },
];

const QualityDocumentsPage: React.FC = () => {
  const [searchKeyword, setSearchKeyword] = useState('');
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const filteredData = mockDocumentsData.filter((item) =>
    [item.name, item.type, item.uploader].some((text) => text.includes(searchKeyword.trim())),
  );

  return (
    <div className="quality-documents-page standard-list-page">
      <div className="standard-list-toolbar">
        <div className="standard-list-toolbar-left">
          <button className="standard-list-btn"><RefreshCw className="w-4 h-4" />刷新</button>
          <button className="standard-list-btn"><Download className="w-4 h-4" />导出</button>
          <button className="standard-list-primary-btn"><Plus className="w-4 h-4" />上传文档</button>
        </div>
        <div className="standard-list-toolbar-right">
          <div className="standard-list-search">
            <Search className="w-4 h-4" />
            <input placeholder="搜索文档名称或上传人..." value={searchKeyword} onChange={(e) => setSearchKeyword(e.target.value)} />
          </div>
          <button className={`standard-list-btn standard-list-filter-btn ${showFilterPanel ? 'active' : ''}`} onClick={() => setShowFilterPanel(!showFilterPanel)}>
            <Filter className="w-4 h-4" />过滤<ChevronDown className="w-4 h-4" />
          </button>
        </div>
      </div>

      {showFilterPanel && (
        <div className="standard-list-filter-panel">
          <div className="standard-list-filter-grid">
            <div className="standard-list-filter-item"><label>文件类型</label><select><option>全部</option><option>PDF</option><option>Excel</option></select></div>
            <div className="standard-list-filter-item"><label>版本</label><input placeholder="请输入版本" /></div>
            <div className="standard-list-filter-item"><label>上传人</label><input placeholder="请输入上传人" /></div>
            <div className="standard-list-filter-item"><label>上传日期</label><input type="date" /></div>
          </div>
          <div className="standard-list-filter-actions">
            <button className="standard-list-primary-btn">查询</button>
            <button className="standard-list-btn" onClick={() => setSearchKeyword('')}>重置</button>
          </div>
        </div>
      )}

      <div className="standard-list-card">
        <div className="standard-list-card-header"><span className="standard-list-count">共 {filteredData.length} 条质量文档</span></div>
        <div className="standard-list-table-wrap">
          <table className="standard-list-table">
            <thead><tr><th className="standard-list-checkbox-col"><input type="checkbox" /></th><th>文档名称</th><th>类型</th><th>版本</th><th>上传日期</th><th>上传人</th><th>操作</th></tr></thead>
            <tbody>
              {filteredData.map((item) => (
                <tr key={item.id}>
                  <td className="standard-list-checkbox-col"><input type="checkbox" /></td>
                  <td>{item.name}</td>
                  <td><span className={`badge badge-${item.type === 'PDF' ? 'blue' : 'green'}`}>{item.type}</span></td>
                  <td>{item.version}</td>
                  <td>{item.uploadDate}</td>
                  <td>{item.uploader}</td>
                  <td><div className="standard-list-actions"><button className="standard-list-link-btn">查看</button><button className="standard-list-link-btn">下载</button></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="standard-list-pagination">
          <span className="pagination-text">共{filteredData.length}条</span>
          <div className="pagination"><span className="pagination-text">共1页</span><span className="pagination-text">第</span><input className="pagination-input" value="1" readOnly /><span className="pagination-text">页</span><button className="pagination-btn" disabled>|&lt;</button><button className="pagination-btn" disabled>&lt;</button><button className="pagination-btn" disabled>&gt;</button><button className="pagination-btn" disabled>&gt;|</button><select className="pagination-select" defaultValue={20}><option value={20}>20条/页</option></select></div>
        </div>
      </div>
    </div>
  );
};

export default QualityDocumentsPage;
