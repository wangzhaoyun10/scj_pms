import React, { useState } from 'react';
import { Plus, Search, TrendingUp } from 'lucide-react';
import { DataTable } from '@/components/ui/DataTable';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import './OpportunityPage.css';

interface IOpportunity {
  id: string;
  name: string;
  customer: string;
  amount: number;
  stage: string;
  probability: number;
  expectedCloseDate: string;
}

const mockOpportunityData: IOpportunity[] = [
  { id: '1', name: '智慧城市大脑升级项目', customer: '深圳市政府', amount: 5000000, stage: '方案阶段', probability: 30, expectedCloseDate: '2024-06-30' },
  { id: '2', name: '智慧交通平台二期', customer: '深圳市交通局', amount: 3000000, stage: '谈判阶段', probability: 70, expectedCloseDate: '2024-05-15' },
];

const OpportunityPage: React.FC = () => {
  const [searchKeyword, setSearchKeyword] = useState('');

  const columns = [
    {
      key: 'name',
      title: '商机名称',
      width: '250px',
    },
    {
      key: 'customer',
      title: '客户',
      width: '150px',
    },
    {
      key: 'amount',
      title: '金额',
      width: '120px',
      render: (value: number) => `¥${(value / 10000).toFixed(0)}万`,
    },
    {
      key: 'stage',
      title: '阶段',
      width: '120px',
      render: (value: string) => (
        <span className={`badge badge-${value === '方案阶段' ? 'blue' : 'green'}`}>
          {value}
        </span>
      ),
    },
    {
      key: 'probability',
      title: '成单率',
      width: '100px',
      render: (value: number) => `${value}%`,
    },
    {
      key: 'expectedCloseDate',
      title: '预计成单日期',
      width: '140px',
    },
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <div className="page-title">
          <TrendingUp className="w-6 h-6" />
          <h1>销售商机</h1>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          新增商机
        </Button>
      </div>

      <div className="page-content">
        <div className="filter-bar">
          <div className="search-box">
            <Search className="w-4 h-4" />
            <Input
              placeholder="搜索商机名称或客户..."
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
            />
          </div>
        </div>

        <DataTable
          data={mockOpportunityData}
          columns={columns}
          loading={false}
        />
      </div>
    </div>
  );
};

export default OpportunityPage;
