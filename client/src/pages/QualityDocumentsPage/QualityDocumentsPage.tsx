import React, { useState } from 'react';
import { Plus, Search, FileText, Download } from 'lucide-react';
import { DataTable } from '@/components/ui/DataTable';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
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

  const columns = [
    {
      key: 'name',
      title: '文档名称',
      width: '250px',
    },
    {
      key: 'type',
      title: '类型',
      width: '80px',
      render: (value: string) => (
        <span className={`badge badge-${value === 'PDF' ? 'blue' : 'green'}`}>
          {value}
        </span>
      ),
    },
    {
      key: 'version',
      title: '版本',
      width: '80px',
    },
    {
      key: 'uploadDate',
      title: '上传日期',
      width: '120px',
    },
    {
      key: 'uploader',
      title: '上传人',
      width: '100px',
    },
    {
      key: 'actions',
      title: '操作',
      width: '100px',
      render: () => (
        <Button variant="ghost" size="sm">
          <Download className="w-4 h-4" />
        </Button>
      ),
    },
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <div className="page-title">
          <FileText className="w-6 h-6" />
          <h1>质量文档</h1>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          上传文档
        </Button>
      </div>

      <div className="page-content">
        <div className="filter-bar">
          <div className="search-box">
            <Search className="w-4 h-4" />
            <Input
              placeholder="搜索文档名称或上传人..."
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
            />
          </div>
        </div>

        <DataTable
          data={mockDocumentsData}
          columns={columns}
          loading={false}
        />
      </div>
    </div>
  );
};

export default QualityDocumentsPage;
