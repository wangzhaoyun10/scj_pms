/**
 * 费用项目管理页面
 * 按照标准列表界面规范重构
 */

import React, { useState, useEffect, useMemo } from 'react';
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
import { IDGenerators } from '@/utils/idGenerator';
import { expenseItemApi, ExpenseItem, ExpenseItemFormData } from '@/api/expense-item.api';
import Pagination from '@/components/common/Pagination/Pagination';
import './CostItemPage.css';

const CostItemPage: React.FC = () => {
  const [items, setItems] = useState<ExpenseItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState<ExpenseItem | null>(null);
  const [formData, setFormData] = useState<ExpenseItemFormData>({
    name: '',
    category: '人工',
    code: '',
    unit: '',
    description: '',
    sort_order: 0,
    is_active: true,
  });

  // 搜索和过滤状态
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showFilterPanel, setShowFilterPanel] = useState(false);

  // 分页和勾选状态
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    setLoading(true);
    try {
      const response = await expenseItemApi.getList();
      if (response.success && response.data) {
        setItems(response.data);
      }
    } catch (error) {
      console.error('加载费用项目失败:', error);
    } finally {
      setLoading(false);
    }
  };

  // 过滤数据
  const filteredData = useMemo(() => {
    return items.filter(item => {
      const matchSearch = !searchText ||
        item.name.toLowerCase().includes(searchText.toLowerCase()) ||
        (item.code && item.code.toLowerCase().includes(searchText.toLowerCase()));
      const matchStatus = statusFilter === 'all' ||
        (statusFilter === 'active' && item.is_active) ||
        (statusFilter === 'inactive' && !item.is_active);
      return matchSearch && matchStatus;
    });
  }, [items, searchText, statusFilter]);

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
    setEditingItem(null);
    setFormData({
      name: '',
      category: '人工',
      code: '',
      unit: '',
      description: '',
      sort_order: 0,
      is_active: true,
    });
    setShowModal(true);
  };

  const handleEdit = (item: ExpenseItem) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      category: item.category,
      code: item.code || '',
      unit: item.unit,
      description: item.description || '',
      sort_order: item.sort_order,
      is_active: item.is_active,
    });
    setShowModal(true);
  };

  // 批量删除
  const handleBatchDelete = async () => {
    if (selectedIds.length === 0) {
      alert('请先选择要删除的项目');
      return;
    }
    if (!window.confirm(`确定要删除选中的 ${selectedIds.length} 个项目吗？`)) {
      return;
    }
    try {
      for (const id of selectedIds) {
        await expenseItemApi.delete(id);
      }
      loadItems();
      setSelectedIds([]);
    } catch (error) {
      console.error('批量删除失败:', error);
      alert('批量删除失败，请稍后重试');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name) {
      alert('请填写名称');
      return;
    }

    try {
      let response;
      if (editingItem) {
        response = await expenseItemApi.update(editingItem.id, formData);
      } else {
        response = await expenseItemApi.create({
          ...formData,
          id: IDGenerators.costProject(),
        });
      }

      if (response.success) {
        setShowModal(false);
        loadItems();
      } else {
        alert(response.error || '保存失败');
      }
    } catch (error) {
      console.error('保存失败:', error);
      alert('保存失败，请稍后重试');
    }
  };

  // 重置过滤
  const handleResetFilter = () => {
    setSearchText('');
    setStatusFilter('all');
    setCurrentPage(1);
  };

  return (
    <div className="cost-item-page">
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
              placeholder="搜索项目名称或编码..."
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
            <button className="filter-btn-secondary" onClick={handleResetFilter}>重置</button>
          </div>
        </div>
      )}

      {/* 数据卡片 */}
      <div className="data-card">
        {loading ? (
          <div className="loading">加载中...</div>
        ) : (
          <>
            <div className="card-header">
              <span className="data-count">
                {selectedIds.length > 0 ? (
                  <>已选<span className="count-selected">{selectedIds.length}</span>条，共{filteredData.length}条</>
                ) : (
                  <>共{filteredData.length}条</>
                )}
              </span>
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
                    <th>编码</th>
                    <th>名称</th>
                    <th>描述</th>
                    <th>状态</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedData.map((item) => {
                    const isSelected = selectedIds.includes(item.id);
                    return (
                      <tr key={item.id} className={isSelected ? 'selected' : ''}>
                        <td className="col-checkbox">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => handleSelect(item.id)}
                            className="checkbox"
                          />
                        </td>
                        <td>
                          <span className="code-link" onClick={() => handleEdit(item)}>
                            {item.code || '-'}
                          </span>
                        </td>
                        <td>{item.name}</td>
                        <td>{item.description || '-'}</td>
                        <td>
                          <span className={`status-badge ${item.is_active ? 'active' : 'inactive'}`}>
                            {item.is_active ? '启用' : '禁用'}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>

      {/* 新增/编辑弹窗 */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editingItem ? '编辑费用项目' : '新增费用项目'}</h3>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-row">
                  <div className="form-group">
                    <label>编码</label>
                    <input
                      type="text"
                      value={formData.code}
                      onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                      placeholder="请输入编码"
                    />
                  </div>
                  <div className="form-group">
                    <label>名称 *</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="请输入名称"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>描述</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={3}
                    placeholder="请输入描述"
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>排序号</label>
                    <input
                      type="number"
                      value={formData.sort_order}
                      onChange={(e) => setFormData({ ...formData, sort_order: Number(e.target.value) })}
                      placeholder="请输入排序号"
                    />
                  </div>
                  <div className="form-group">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={formData.is_active}
                        onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                      />
                      启用
                    </label>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>取消</button>
                <button type="submit" className="btn-primary">保存</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CostItemPage;
