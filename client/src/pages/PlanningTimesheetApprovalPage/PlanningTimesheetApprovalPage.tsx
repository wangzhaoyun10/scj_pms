import React, { useState } from 'react';
import { CheckCircle, Search } from 'lucide-react';
import { DataTable } from '@/components/ui/DataTable';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import './PlanningTimesheetApprovalPage.css';

interface ITimesheetApprovalItem {
  id: string;
  date: string;
  reporter: string;
  projectName: string;
  hours: number;
  workType: string;
  description: string;
  status: 'pending' | 'approved' | 'rejected';
}

const mockApprovalData: ITimesheetApprovalItem[] = [
  { id: '1', date: '2024-03-20', reporter: '张三', projectName: '深圳市智慧城市大脑升级项目', hours: 8, workType: '研发', description: '完成需求分析文档', status: 'pending' },
  { id: '2', date: '2024-03-20', reporter: '李四', projectName: '智慧交通平台二期', hours: 6, workType: '会议', description: '项目评审会议', status: 'pending' },
];

const PlanningTimesheetApprovalPage: React.FC = () => {
  const [searchKeyword, setSearchKeyword] = useState('');

  const columns = [
    {
      key: 'date',
      title: '日期',
      width: '120px',
    },
    {
      key: 'reporter',
      title: '提交人',
      width: '100px',
    },
    {
      key: 'projectName',
      title: '项目名称',
      width: '250px',
    },
    {
      key: 'hours',
      title: '工时',
      width: '80px',
    },
    {
      key: 'description',
      title: '工作内容',
      width: '300px',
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
          <h1>策划工时审批</h1>
        </div>
        <div className="page-actions">
          <Button variant="secondary">批量通过</Button>
          <Button variant="danger">批量驳回</Button>
        </div>
      </div>

      <div className="page-content">
        <div className="filter-bar">
          <div className="search-box">
            <Search className="w-4 h-4" />
            <Input
              placeholder="搜索提交人、项目名称或工作内容..."
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
            />
          </div>
        </div>

        <DataTable
          data={mockApprovalData}
          columns={columns}
          loading={false}
        />
      </div>
    </div>
  );
};

export default PlanningTimesheetApprovalPage;
