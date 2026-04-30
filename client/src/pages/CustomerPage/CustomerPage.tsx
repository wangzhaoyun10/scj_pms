/**
 * 客户管理页面
 * 按照标准列表界面规范重构
 */

import React, { useState, useMemo } from 'react';
import {
  PlusIcon,
  Trash2Icon,
  SearchIcon,
  FilterIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  RefreshCwIcon,
  DownloadIcon,
} from 'lucide-react';
import Pagination from '@/components/common/Pagination/Pagination';
import './CustomerPage.css';

interface ICustomer {
  id: string;
  code: string;
  name: string;
  type: string;
  contact: string;
  phone: string;
  email: string;
  address: string;
  is_active: boolean;
}

const mockCustomerData: ICustomer[] = [
  { id: '1', code: 'C001', name: '深圳市政府', type: '政府', contact: '张主任', phone: '13800138000', email: 'zhang@sz.gov.cn', address: '深圳市福田区', is_active: true },
  { id: '2', code: 'C002', name: '深圳市交通局', type: '政府', contact: '李处长', phone: '13800138001', email: 'li@szjt.gov.cn', address: '深圳市罗湖区', is_active: true },
  { id: '3', code: 'C003', name: '华为技术有限公司', type: '企业', contact: '王经理', phone: '13900139000', email: 'wang@huawei.com', address: '深圳市龙岗区', is_active: true },
  { id: '4', code: 'C004', name: '腾讯科技', type: '企业', contact: '刘总监', phone: '13900139001', email: 'liu@tencent.com', address: '深圳市南山区', is_active: true },
  { id: '5', code: 'C005', name: '大疆创新', type: '企业', contact: '陈主管', phone: '13900139002', email: 'chen@dji.com', address: '深圳市南山区', is_active: false },
];

const CustomerPage: React.FC = () => {
  const [customers] = useState<ICustomer[]>(mockCustomerData);
  const [showModal, setShowModal] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<ICustomer | null>(null);

  // 搜索和过滤状态
  const [searchText, setSearchText] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showFilterPanel, setShowFilterPanel] = useState(false);

  // 分页和勾选状态
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // 过滤数据
  const filteredData = useMemo(() => {
    return customers.filter(item => {
      const matchSearch = !searchText ||
        item.name.toLowerCase().includes(searchText.toLowerCase()) ||
        item.code.toLowerCase().includes(searchText.toLowerCase()) ||
        item.contact.toLowerCase().includes(searchText.toLowerCase());
      const matchType = typeFilter === 'all' || item.type === typeFilter;
      const matchStatus = statusFilter === 'all' ||
        (statusFilter === 'active' && item.is_active) ||
        (statusFilter === 'inactive' && !item.is_active);
      return matchSearch && matchType && matchStatus;
    });
  }, [customers, searchText, typeFilter, statusFilter]);

  // 分页计算
  const totalPages = Math.ceil(filteredData.length / pageSize);
  const paginatedData = filteredData.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  // 勾选处理
  const handleSelectAll = () => {
    if (selectedIds.length === paginatedData.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(paginatedData.map(item => item.id));
    }
  };

  const handleSelect = (id: string) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const isAllSelected = paginatedData.length > 0 && selectedIds.length === paginatedData.length;
  const isPartialSelected = selectedIds.length > 0 && selectedIds.length < paginatedData.length;

  const handleAdd = () => {
    setEditingCustomer(null);
    setShowModal(true);
  };

  const handleEdit = (customer: ICustomer) => {
    setEditingCustomer(customer);
    setShowModal(true);
  };

  // 批量删除
  const handleBatchDelete = () => {
    if (selectedIds.length === 0) {
      alert('请先选择要删除的客户');
      return;
    }
    if (!window.confirm(`确定要删除选中的 ${selectedIds.length} 个客户吗？`)) {
      return;
    }
    alert('删除成功');
    setSelectedIds([]);
  };

  // 重置过滤
  const handleResetFilter = () => {
    setSearchText('');
    setTypeFilter('all');
    setStatusFilter('all');
    setCurrentPage(1);
  };

  return (
    <div className="customer-page">
      <div className="customer-breadcrumb">
        <span>策划管理</span>
        <span>/</span>
        <span>客户管理</span>
        <span>/</span>
        <strong>客户列表</strong>
      </div>
      {/* 工具栏 */}
      <div className="toolbar">
        <div className="toolbar-left">
          <button className="action-button">
            <RefreshCwIcon className="w-4 h-4" />
            <span>刷新</span>
          </button>
          <button className="action-button">
            <DownloadIcon className="w-4 h-4" />
            <span>导出</span>
          </button>
          <button className="btn-primary" onClick={handleAdd}>
            <PlusIcon className="w-4 h-4" />
            <span>新增</span>
          </button>
          {selectedIds.length > 0 && (
            <button className="action-button" onClick={handleBatchDelete}>
              <Trash2Icon className="w-4 h-4" />
              <span>删除 ({selectedIds.length})</span>
            </button>
          )}
        </div>
        <div className="toolbar-right">
          <div className="search-box">
            <SearchIcon className="w-4 h-4" />
            <input
              type="text"
              placeholder="搜索客户名称、编码或联系人..."
              value={searchText}
              onChange={(e) => {
                setSearchText(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>
          <button
            className={`filter-toggle-btn ${showFilterPanel ? 'active' : ''}`}
            onClick={() => setShowFilterPanel(!showFilterPanel)}
          >
            <FilterIcon className="w-4 h-4" />
            <span>过滤</span>
            {showFilterPanel ? <ChevronUpIcon className="w-3 h-3" /> : <ChevronDownIcon className="w-3 h-3" />}
          </button>
        </div>
      </div>

      {/* 过滤面板 */}
      {showFilterPanel && (
        <div className="filter-panel">
          <div className="filter-row">
            <div className="filter-item">
              <label>客户类型</label>
              <select
                className="filter-select"
                value={typeFilter}
                onChange={(e) => {
                  setTypeFilter(e.target.value);
                  setCurrentPage(1);
                }}
              >
                <option value="all">全部</option>
                <option value="政府">政府</option>
                <option value="企业">企业</option>
              </select>
            </div>
            <div className="filter-item">
              <label>状态</label>
              <select
                className="filter-select"
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setCurrentPage(1);
                }}
              >
                <option value="all">全部</option>
                <option value="active">启用</option>
                <option value="inactive">禁用</option>
              </select>
            </div>
          </div>
          <div className="filter-actions">
            <button className="filter-btn-primary" onClick={() => setCurrentPage(1)}>查询</button>
            <button className="filter-btn-secondary" onClick={handleResetFilter}>重置</button>
          </div>
        </div>
      )}

      {/* 数据卡片 */}
      <div className="data-card">
        <div className="card-header">
          <span className="data-count">
            {selectedIds.length > 0 ? (
              <>已选<span className="count-selected">{selectedIds.length}</span>条，共{filteredData.length}条</>
            ) : (
              <>共{filteredData.length}条</>
            )}
          </span>
        </div>
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th className="col-checkbox">
                  <input
                    type="checkbox"
                    checked={isAllSelected}
                    ref={input => {
                      if (input) input.indeterminate = isPartialSelected;
                    }}
                    onChange={handleSelectAll}
                    className="checkbox"
                  />
                </th>
                <th>客户编码</th>
                <th>客户名称</th>
                <th>客户类型</th>
                <th>联系人</th>
                <th>电话</th>
                <th>邮箱</th>
                <th>状态</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.length === 0 ? (
                <tr>
                  <td colSpan={9} className="empty-data">暂无数据</td>
                </tr>
              ) : (
                paginatedData.map((customer) => {
                  const isSelected = selectedIds.includes(customer.id);
                  return (
                    <tr key={customer.id} className={isSelected ? 'selected' : ''}>
                      <td className="col-checkbox">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => handleSelect(customer.id)}
                          className="checkbox"
                        />
                      </td>
                      <td>
                        <span className="code-link" onClick={() => handleEdit(customer)}>
                          {customer.code}
                        </span>
                      </td>
                      <td>{customer.name}</td>
                      <td>
                        <span className={`type-badge ${customer.type === '政府' ? 'gov' : 'ent'}`}>
                          {customer.type}
                        </span>
                      </td>
                      <td>{customer.contact}</td>
                      <td>{customer.phone}</td>
                      <td>{customer.email}</td>
                      <td>
                        <span className={`status-badge ${customer.is_active ? 'active' : 'inactive'}`}>
                          {customer.is_active ? '启用' : '禁用'}
                        </span>
                      </td>
                      <td>
                        <div className="standard-list-actions">
                          <button className="standard-list-link-btn" onClick={() => handleEdit(customer)}>查看</button>
                          <button className="standard-list-link-btn" onClick={() => handleEdit(customer)}>编辑</button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
        <div className="standard-list-pagination">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            pageSize={pageSize}
            totalItems={filteredData.length}
            onPageChange={setCurrentPage}
            onPageSizeChange={(size) => {
              setPageSize(size);
              setCurrentPage(1);
              setSelectedIds([]);
            }}
          />
        </div>
      </div>

      {/* 新增/编辑弹窗 */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editingCustomer ? '编辑客户' : '新增客户'}</h3>
            </div>
            <div className="modal-body">
              <div className="form-row">
                <div className="form-group">
                  <label>客户编码 *</label>
                  <input type="text" placeholder="请输入客户编码" defaultValue={editingCustomer?.code || ''} />
                </div>
                <div className="form-group">
                  <label>客户名称 *</label>
                  <input type="text" placeholder="请输入客户名称" defaultValue={editingCustomer?.name || ''} />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>客户类型 *</label>
                  <select defaultValue={editingCustomer?.type || ''}>
                    <option value="">请选择</option>
                    <option value="政府">政府</option>
                    <option value="企业">企业</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>联系人 *</label>
                  <input type="text" placeholder="请输入联系人" defaultValue={editingCustomer?.contact || ''} />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>电话</label>
                  <input type="tel" placeholder="请输入电话" defaultValue={editingCustomer?.phone || ''} />
                </div>
                <div className="form-group">
                  <label>邮箱</label>
                  <input type="email" placeholder="请输入邮箱" defaultValue={editingCustomer?.email || ''} />
                </div>
              </div>
              <div className="form-group">
                <label>地址</label>
                <input type="text" placeholder="请输入地址" defaultValue={editingCustomer?.address || ''} />
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>取消</button>
              <button type="button" className="btn-primary" onClick={() => setShowModal(false)}>保存</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerPage;
