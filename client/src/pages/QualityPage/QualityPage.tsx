import React, { useState } from 'react';
import { ChevronDown, Download, Filter, Plus, RefreshCw, Search } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import './QualityPage.css';

interface IQualityItem {
  id: string;
  name: string;
  type: string;
  status: 'pending' | 'approved' | 'rejected';
  submitter: string;
  submitDate: string;
}

const mockQualityData: IQualityItem[] = [
  { id: '1', name: '项目质量计划', type: '文档', status: 'approved', submitter: '张三', submitDate: '2024-03-20' },
  { id: '2', name: '测试报告', type: '报告', status: 'pending', submitter: '李四', submitDate: '2024-03-20' },
  { id: '3', name: '质量检查表', type: '表格', status: 'approved', submitter: '王五', submitDate: '2024-03-19' },
];

const QualityPage: React.FC = () => {
  const [searchKeyword, setSearchKeyword] = useState('');
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const filteredData = mockQualityData.filter((item) =>
    [item.name, item.type, item.submitter].some((text) => text.includes(searchKeyword.trim())),
  );

  return (
    <div className="quality-page standard-list-page">
      <div className="standard-list-toolbar">
        <div className="standard-list-toolbar-left">
          <button className="standard-list-btn"><RefreshCw className="w-4 h-4" />刷新</button>
          <button className="standard-list-btn"><Download className="w-4 h-4" />导出</button>
          <button className="standard-list-primary-btn" onClick={() => setIsModalOpen(true)}>
            <Plus className="w-4 h-4" />
            新增质量文档
          </button>
        </div>
        <div className="standard-list-toolbar-right">
          <div className="standard-list-search">
            <Search className="w-4 h-4" />
            <input placeholder="搜索文档名称或提交人..." value={searchKeyword} onChange={(e) => setSearchKeyword(e.target.value)} />
          </div>
          <button className={`standard-list-btn standard-list-filter-btn ${showFilterPanel ? 'active' : ''}`} onClick={() => setShowFilterPanel(!showFilterPanel)}>
            <Filter className="w-4 h-4" />过滤<ChevronDown className="w-4 h-4" />
          </button>
        </div>
      </div>

      {showFilterPanel && (
        <div className="standard-list-filter-panel">
          <div className="standard-list-filter-grid">
            <div className="standard-list-filter-item"><label>文档类型</label><select><option>全部</option><option>文档</option><option>报告</option><option>表格</option></select></div>
            <div className="standard-list-filter-item"><label>状态</label><select><option>全部</option><option>待审批</option><option>已通过</option><option>已驳回</option></select></div>
            <div className="standard-list-filter-item"><label>提交人</label><input placeholder="请输入提交人" /></div>
            <div className="standard-list-filter-item"><label>提交日期</label><input type="date" /></div>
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
            <thead><tr><th className="standard-list-checkbox-col"><input type="checkbox" /></th><th>质量文档名称</th><th>类型</th><th>提交人</th><th>提交日期</th><th>状态</th><th>操作</th></tr></thead>
            <tbody>
              {filteredData.map((item) => (
                <tr key={item.id}>
                  <td className="standard-list-checkbox-col"><input type="checkbox" /></td>
                  <td>{item.name}</td>
                  <td><span className={`badge badge-${item.type === '文档' ? 'blue' : item.type === '报告' ? 'green' : 'orange'}`}>{item.type}</span></td>
                  <td>{item.submitter}</td>
                  <td>{item.submitDate}</td>
                  <td><span className={`status-badge status-${item.status}`}>{item.status === 'approved' ? '已通过' : item.status === 'rejected' ? '已驳回' : '待审批'}</span></td>
                  <td><div className="standard-list-actions"><button className="standard-list-link-btn">查看</button><button className="standard-list-link-btn">编辑</button></div></td>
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

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="新增质量文档">
        <div className="form-grid">
          <Input label="文档名称" placeholder="请输入文档名称" required />
          <Input label="文档类型" placeholder="请选择文档类型" required />
          <Input label="提交人" placeholder="请输入提交人" required />
        </div>
        <div className="modal-footer-actions">
          <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
            取消
          </Button>
          <Button onClick={() => setIsModalOpen(false)}>
            保存
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default QualityPage;
