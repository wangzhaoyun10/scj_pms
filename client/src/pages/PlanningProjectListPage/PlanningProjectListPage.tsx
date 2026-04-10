import React, { useState } from 'react';
import { Plus, Search, FolderKanban } from 'lucide-react';
import { DataTable } from '@/components/ui/DataTable';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import './PlanningProjectListPage.css';

interface IProject {
  id: string;
  name: string;
  code: string;
  client: string;
  status: string;
  startDate: string;
  endDate: string;
}

const mockProjectData: IProject[] = [
  { id: '1', name: '深圳市智慧城市大脑升级项目', code: 'PRJ001', client: '深圳市政府', status: '进行中', startDate: '2024-01-01', endDate: '2024-12-31' },
  { id: '2', name: '智慧交通平台二期', code: 'PRJ002', client: '深圳市交通局', status: '进行中', startDate: '2024-02-01', endDate: '2024-11-30' },
  { id: '3', name: '智慧社区平台', code: 'PRJ003', client: '深圳市住建局', status: '已完成', startDate: '2023-06-01', endDate: '2023-12-31' },
];

const PlanningProjectListPage: React.FC = () => {
  const [searchKeyword, setSearchKeyword] = useState('');

  const columns = [
    {
      key: 'code',
      title: '项目编号',
      width: '100px',
    },
    {
      key: 'name',
      title: '项目名称',
      width: '250px',
    },
    {
      key: 'client',
      title: '客户',
      width: '150px',
    },
    {
      key: 'startDate',
      title: '开始日期',
      width: '120px',
    },
    {
      key: 'endDate',
      title: '结束日期',
      width: '120px',
    },
    {
      key: 'status',
      title: '状态',
      width: '100px',
      render: (value: string) => (
        <span className={`status-badge status-${value === '进行中' ? 'active' : value === '已完成' ? 'success' : 'warning'}`}>
          {value}
        </span>
      ),
    },
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <div className="page-title">
          <FolderKanban className="w-6 h-6" />
          <h1>策划项目列表</h1>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          新建项目
        </Button>
      </div>

      <div className="page-content">
        <div className="filter-bar">
          <div className="search-box">
            <Search className="w-4 h-4" />
            <Input
              placeholder="搜索项目名称或客户..."
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
            />
          </div>
        </div>

        <DataTable
          data={mockProjectData}
          columns={columns}
          loading={false}
        />
      </div>
    </div>
  );
};

export default PlanningProjectListPage;
