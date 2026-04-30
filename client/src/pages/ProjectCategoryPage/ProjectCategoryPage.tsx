/**
 * 项目分类管理页面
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
import { projectCategoryApi, ProjectCategory } from '@/api/services';
import Pagination from '@/components/common/Pagination/Pagination';
import './ProjectCategoryPage.css';

const ProjectCategoryPage: React.FC = () => {
  const [categories, setCategories] = useState<ProjectCategory[]>([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState<ProjectCategory | null>(null);
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    parent_id: '',
    sort_order: 0,
    status: 'active' as 'active' | 'inactive',
    description: '',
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
    loadCategories();
  }, []);

  const loadCategories = async () => {
    setLoading(true);
    try {
      const data = await projectCategoryApi.getAll({});
      const validData = Array.isArray(data) ? data.filter(item => item && item.id) : [];
      setCategories(validData);
    } catch (error) {
      console.error('加载项目分类数据失败:', error);
      setCategories([]);
    } finally {
      setLoading(false);
    }
  };

  // 过滤数据
  const filteredData = useMemo(() => {
    return categories.filter(item => {
      if (!item) return false;
      const matchSearch = !searchText ||
        (item.code && item.code.toLowerCase().includes(searchText.toLowerCase())) ||
        (item.name && item.name.toLowerCase().includes(searchText.toLowerCase())) ||
        (item.parent_name && item.parent_name.toLowerCase().includes(searchText.toLowerCase()));
      const matchStatus = statusFilter === 'all' ||
        (statusFilter === 'active' && item.status === 'active') ||
        (statusFilter === 'inactive' && item.status === 'inactive');
      return matchSearch && matchStatus;
    });
  }, [categories, searchText, statusFilter]);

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

  // 获取父级分类选项
  const parentOptions = categories.filter(cat => cat && !cat.parent_id);

  const handleAdd = () => {
    setEditingCategory(null);
    setFormData({
      code: '',
      name: '',
      parent_id: '',
      sort_order: 0,
      status: 'active',
      description: '',
    });
    setShowModal(true);
  };

  const handleEdit = (category: ProjectCategory) => {
    setEditingCategory(category);
    setFormData({
      code: category.code,
      name: category.name,
      parent_id: category.parent_id || '',
      sort_order: category.sort_order ?? 0,
      status: category.status,
      description: category.description,
    });
    setShowModal(true);
  };

  // 批量删除
  const handleBatchDelete = async () => {
    if (selectedIds.length === 0) {
      alert('请先选择要删除的分类');
      return;
    }
    if (!window.confirm(`确定要删除选中的 ${selectedIds.length} 个分类吗？`)) {
      return;
    }
    try {
      for (const id of selectedIds) {
        await projectCategoryApi.delete(id);
      }
      loadCategories();
      setSelectedIds([]);
    } catch (error) {
      console.error('批量删除失败:', error);
      alert('批量删除失败，请重试');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.code || !formData.name) {
      alert('请填写必填项');
      return;
    }

    try {
      if (editingCategory) {
        const updated = await projectCategoryApi.update(editingCategory.id, formData);
        setCategories(categories.map(cat =>
          cat.id === editingCategory.id ? updated : cat
        ));
      } else {
        const newId = `cat-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        const newCategory = await projectCategoryApi.create({
          ...formData,
          id: newId,
          parent_id: formData.parent_id || null,
        });
        setCategories([...categories, newCategory]);
      }
      setShowModal(false);
      await loadCategories();
    } catch (error) {
      console.error('保存项目分类失败:', error);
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
    <div className="project-category-page">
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
              placeholder="搜索分类编码、名称..."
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
                    <th>分类编码</th>
                    <th>分类名称</th>
                    <th>父级分类</th>
                    <th style={{ width: '60px' }}>排序</th>
                    <th>状态</th>
                    <th>描述</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedData.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="empty-data">暂无数据</td>
                    </tr>
                  ) : (
                    paginatedData.map(category => {
                      const isSelected = selectedIds.includes(category.id);
                      return (
                        <tr key={category.id} className={isSelected ? 'selected' : ''}>
                          <td className="col-checkbox">
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => handleSelect(category.id)}
                              className="checkbox"
                            />
                          </td>
                          <td>
                            <span className="code-link" onClick={() => handleEdit(category)}>
                              {category.code}
                            </span>
                          </td>
                          <td>{category.name}</td>
                          <td>{category.parent_name || '-'}</td>
                          <td>{category.sort_order ?? 0}</td>
                          <td>
                            <span className={`status-badge ${category.status}`}>
                              {category.status === 'active' ? '启用' : '禁用'}
                            </span>
                          </td>
                          <td>{category.description || '-'}</td>
                        </tr>
                      );
                    })
                  )}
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
              <h3>{editingCategory ? '编辑项目分类' : '新增项目分类'}</h3>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-row">
                  <div className="form-group">
                    <label>分类编码 *</label>
                    <input
                      type="text"
                      value={formData.code}
                      onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                      placeholder="请输入分类编码"
                    />
                  </div>
                  <div className="form-group">
                    <label>分类名称 *</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="请输入分类名称"
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>父级分类</label>
                    <select
                      value={formData.parent_id}
                      onChange={(e) => setFormData({ ...formData, parent_id: e.target.value })}
                    >
                      <option value="">无（作为大类）</option>
                      {parentOptions.map(opt => (
                        <option key={opt.id} value={opt.id}>{opt.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>状态</label>
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value as 'active' | 'inactive' })}
                    >
                      <option value="active">启用</option>
                      <option value="inactive">禁用</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>排序</label>
                    <input
                      type="number"
                      value={formData.sort_order}
                      onChange={(e) => setFormData({ ...formData, sort_order: parseInt(e.target.value, 10) || 0 })}
                      min={0}
                      placeholder="数值越小排越前"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>描述</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="请输入分类描述"
                    rows={3}
                  />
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

export default ProjectCategoryPage;
