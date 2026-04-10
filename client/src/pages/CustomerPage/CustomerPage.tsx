import React, { useState } from 'react';
import { Plus, Search, Users } from 'lucide-react';
import { DataTable } from '@/components/ui/DataTable';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import './CustomerPage.css';

interface ICustomer {
  id: string;
  name: string;
  type: string;
  contact: string;
  phone: string;
  email: string;
  address: string;
}

const mockCustomerData: ICustomer[] = [
  { id: '1', name: '深圳市政府', type: '政府', contact: '张主任', phone: '13800138000', email: 'zhang@sz.gov.cn', address: '深圳市福田区' },
  { id: '2', name: '深圳市交通局', type: '政府', contact: '李处长', phone: '13800138001', email: 'li@szjt.gov.cn', address: '深圳市罗湖区' },
];

const CustomerPage: React.FC = () => {
  const [searchKeyword, setSearchKeyword] = useState('');

  const columns = [
    {
      key: 'name',
      title: '客户名称',
      width: '200px',
    },
    {
      key: 'type',
      title: '客户类型',
      width: '100px',
      render: (value: string) => (
        <span className={`badge badge-${value === '政府' ? 'blue' : 'green'}`}>
          {value}
        </span>
      ),
    },
    {
      key: 'contact',
      title: '联系人',
      width: '100px',
    },
    {
      key: 'phone',
      title: '电话',
      width: '140px',
    },
    {
      key: 'email',
      title: '邮箱',
      width: '200px',
    },
    {
      key: 'address',
      title: '地址',
      width: '200px',
    },
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <div className="page-title">
          <Users className="w-6 h-6" />
          <h1>客户管理</h1>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          新增客户
        </Button>
      </div>

      <div className="page-content">
        <div className="filter-bar">
          <div className="search-box">
            <Search className="w-4 h-4" />
            <Input
              placeholder="搜索客户名称或联系人..."
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
            />
          </div>
        </div>

        <DataTable
          data={mockCustomerData}
          columns={columns}
          loading={false}
        />
      </div>
    </div>
  );
};

export default CustomerPage;
