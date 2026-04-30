/**
 * 工时成本管理页面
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
import { employeeLevelApi, EmployeeLevel } from '@/api/services/employee-level.api';
import Pagination from '@/components/common/Pagination/Pagination';
import './EmployeeLevelPage.css';

const EmployeeLevelPage: React.FC = () => {
  const [levels, setLevels] = useState<EmployeeLevel[]>([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingLevel, setEditingLevel] = useState<EmployeeLevel | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    daily_rate: 0,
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
    loadLevels();
  }, []);

  const loadLevels = async () => {
    setLoading(true);
    try {
      const data = await employeeLevelApi.getAll();
      setLevels(data);
    } catch (error) {
      console.error('加载工时成本失败:', error);
      setLevels([]);
    } finally {
      setLoading(false);
    }
  };

  // 过滤数据
  const filteredData = useMemo(() => {
    return levels.filter(item => {
      const matchSearch = !searchText ||
        item.name.toLowerCase().includes(searchText.toLowerCase()) ||
        item.code.toLowerCase().includes(searchText.toLowerCase());
      const matchStatus = statusFilter === 'all' ||
        (statusFilter === 'active' && item.is_active) ||
        (statusFilter === 'inactive' && !item.is_active);
      return matchSearch && matchStatus;
    });
  }, [levels, searchText, statusFilter]);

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
    setEditingLevel(null);
    setFormData({ name: '', code: '', daily_rate: 0, description: '', sort_order: 0, is_active: true });
    setShowModal(true);
  };

  const handleEdit = (level: EmployeeLevel) => {
    setEditingLevel(level);
    setFormData({
      name: level.name,
      code: level.code,
      daily_rate: level.daily_rate,
      description: level.description,
      sort_order: level.sort_order,
      is_active: level.is_active,
    });
    setShowModal(true);
  };

  // 批量删除
  const handleBatchDelete = async () => {
    if (selectedIds.length === 0) {
      alert('请先选择要删除的级别');
      return;
    }
    if (!window.confirm(`确定要删除选中的 ${selectedIds.length} 个级别吗？`)) {
      return;
    }
    try {
      for (const id of selectedIds) {
        await employeeLevelApi.delete(id);
      }
      await loadLevels();
      setSelectedIds([]);
    } catch (error) {
      console.error('批量删除失败:', error);
      alert('批量删除失败，请重试');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.code) {
      alert('请填写级别名称和编码');
      return;
    }

    try {
      if (editingLevel) {
        const response = await employeeLevelApi.update(editingLevel.id, formData);
        if (response.success) {
          setShowModal(false);
          await loadLevels();
        } else {
          alert(response.error || '更新失败');
        }
      } else {
        const response = await employeeLevelApi.create({
          ...formData,
          id: IDGenerators.employeeLevel(),
        });
        if (response.success) {
          setShowModal(false);
          await loadLevels();
        } else {
          alert(response.error || '新增失败');
        }
      }
    } catch (error) {
      console.error('保存失败:', error);
      alert('保存失败，请重试');
    }
  };

  // 重置过滤
  const handleResetFilter = () => {
    setSearchText('');
    setStatusFilter('all');
    setCurrentPage(1);
  };

  return (
    <div className="employee-level-page">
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
              placeholder="搜索级别名称或编码..."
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
                    <th>级别编码</th>
                    <th>级别名称</th>
                    <th>人天单价(元)</th>
                    <th>状态</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedData.map((level) => {
                    const isSelected = selectedIds.includes(level.id);
                    return (
                      <tr key={level.id} className={isSelected ? 'selected' : ''}>
                        <td className="col-checkbox">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => handleSelect(level.id)}
                            className="checkbox"
                          />
                        </td>
                        <td>
                          <span className="code-link" onClick={() => handleEdit(level)}>
                            {level.code}
                          </span>
                        </td>
                        <td>{level.name}</td>
                        <td className="amount">¥{level.daily_rate.toLocaleString()}</td>
                        <td>
                          <span className={`status-badge ${level.is_active ? 'active' : 'inactive'}`}>
                            {level.is_active ? '启用' : '禁用'}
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
              <h3>{editingLevel ? '编辑工时成本' : '新增工时成本'}</h3>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-row">
                  <div className="form-group">
                    <label>级别编码 *</label>
                    <input type="text" value={formData.code} onChange={(e) => setFormData({ ...formData, code: e.target.value })} required />
                  </div>
                  <div className="form-group">
                    <label>级别名称 *</label>
                    <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>人天单价(元) *</label>
                    <input type="number" value={formData.daily_rate} onChange={(e) => setFormData({ ...formData, daily_rate: Number(e.target.value) })} required min="0" />
                  </div>
                  <div className="form-group">
                    <label>排序号</label>
                    <input type="number" value={formData.sort_order} onChange={(e) => setFormData({ ...formData, sort_order: Number(e.target.value) })} />
                  </div>
                </div>
                <div className="form-group">
                  <label>描述</label>
                  <textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} rows={3} />
                </div>
                <div className="form-group">
                  <label className="checkbox-label">
                    <input type="checkbox" checked={formData.is_active} onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })} />
                    启用
                  </label>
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

export default EmployeeLevelPage;
