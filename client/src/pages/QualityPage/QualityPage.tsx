import React, { useState } from 'react';
import { Plus, Search, FileText, CheckCircle, AlertCircle } from 'lucide-react';
import { DataTable } from '@/components/ui/DataTable';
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
  const [isModalOpen, setIsModalOpen] = useState(false);

  const columns = [
    {
      key: 'name',
      title: '质量文档名称',
      width: '250px',
    },
    {
      key: 'type',
      title: '类型',
      width: '100px',
      render: (value: string) => (
        <span className={`badge badge-${value === '文档' ? 'blue' : value === '报告' ? 'green' : 'orange'}`}>
          {value}
        </span>
      ),
    },
    {
      key: 'submitter',
      title: '提交人',
      width: '100px',
    },
    {
      key: 'submitDate',
      title: '提交日期',
      width: '120px',
    },
    {
      key: 'status',
      title: '状态',
      width: '100px',
      render: (value: string) => (
        <span className={`status-badge status-${value}`}>
          {value === 'approved' ? '已通过' : value === 'rejected' ? '已驳回' : '待审批'}
        </span>
      ),
    },
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <div className="page-title">
          <CheckCircle className="w-6 h-6" />
          <h1>质量管理</h1>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          新增质量文档
        </Button>
      </div>

      <div className="page-content">
        <div className="filter-bar">
          <div className="search-box">
            <Search className="w-4 h-4" />
            <Input
              placeholder="搜索文档名称或提交人..."
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
            />
          </div>
        </div>

        <DataTable
          data={mockQualityData}
          columns={columns}
          loading={false}
        />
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
