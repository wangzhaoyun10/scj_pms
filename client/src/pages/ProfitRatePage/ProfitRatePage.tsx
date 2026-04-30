/**
 * 标准毛利率管理页面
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
import type { StandardProfitRate, ProfitRateFormData } from '@/types/base-data.types';
import { profitRateApi } from '@/services/base-data.api';
import { projectCategoryApi } from '@/api/services';
import { IDGenerators } from '@/utils/idGenerator';
import Pagination from '@/components/common/Pagination/Pagination';
import './ProfitRatePage.css';

interface Category {
  id: string;
  name: string;
  code: string;
  parent_id: string | null;
  parent_name?: string;
}

const ProfitRatePage: React.FC = () => {
  const [profitRates, setProfitRates] = useState<StandardProfitRate[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingRate, setEditingRate] = useState<StandardProfitRate | null>(null);
  const [formData, setFormData] = useState<ProfitRateFormData>({
    project_type_id: '',
    min_profit_rate: 0,
    standard_profit_rate: 0,
    max_profit_rate: 0,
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
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const categoriesData = await projectCategoryApi.getAll();
      setCategories(categoriesData);

      const response = await profitRateApi.getList();
      if (response.success && response.data) {
        setProfitRates(response.data);
      }
    } catch (error) {
      console.error('加载数据失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const getCategoryInfo = (categoryId: string) => {
    const category = categories.find(c => c.id === categoryId);
    if (!category) return { parentName: '-', childName: '-', code: '-' };

    if (category.parent_id) {
      const parent = categories.find(c => c.id === category.parent_id);
      return {
        parentName: parent?.name || '-',
        childName: category.name,
        code: category.code || '-',
      };
    } else {
      return {
        parentName: category.name,
        childName: '-',
        code: category.code || '-',
      };
    }
  };

  // 过滤数据
  const filteredData = useMemo(() => {
    return profitRates.filter(item => {
      const { parentName, childName } = getCategoryInfo(item.project_type_id);
      const matchSearch = !searchText ||
        parentName.toLowerCase().includes(searchText.toLowerCase()) ||
        childName.toLowerCase().includes(searchText.toLowerCase());
      const matchStatus = statusFilter === 'all' ||
        (statusFilter === 'active' && item.is_active) ||
        (statusFilter === 'inactive' && !item.is_active);
      return matchSearch && matchStatus;
    });
  }, [profitRates, searchText, statusFilter, categories]);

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
    setEditingRate(null);
    setFormData({
      project_type_id: '',
      min_profit_rate: 0,
      standard_profit_rate: 0,
      max_profit_rate: 0,
      is_active: true,
    });
    setShowModal(true);
  };

  const handleEdit = (rate: StandardProfitRate) => {
    setEditingRate(rate);
    setFormData({
      project_type_id: rate.project_type_id || '',
      min_profit_rate: Number(rate.min_profit_rate) || 0,
      standard_profit_rate: Number(rate.standard_profit_rate) || 0,
      max_profit_rate: Number(rate.max_profit_rate) || 0,
      is_active: rate.is_active !== undefined ? rate.is_active : true,
    });
    setShowModal(true);
  };

  // 批量删除
  const handleBatchDelete = async () => {
    if (selectedIds.length === 0) {
      alert('请先选择要删除的标准');
      return;
    }
    if (!window.confirm(`确定要删除选中的 ${selectedIds.length} 个标准吗？`)) {
      return;
    }
    try {
      for (const id of selectedIds) {
        await profitRateApi.delete(id);
      }
      loadData();
      setSelectedIds([]);
    } catch (error) {
      console.error('批量删除失败:', error);
      alert('批量删除失败，请重试');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const errors: string[] = [];

    if (!formData.project_type_id) {
      errors.push('请选择项目分类');
    }
    if (formData.min_profit_rate >= formData.standard_profit_rate) {
      errors.push('最低毛利率必须小于标准毛利率');
    }
    if (formData.max_profit_rate <= formData.standard_profit_rate) {
      errors.push('最高毛利率必须大于标准毛利率');
    }

    if (errors.length > 0) {
      alert(errors.join('\n'));
      return;
    }

    try {
      if (editingRate) {
        const response = await profitRateApi.update(editingRate.id, formData);
        if (response.success) {
          setShowModal(false);
          await loadData();
        } else {
          alert(response.error || '更新失败');
        }
      } else {
        const response = await profitRateApi.create({
          ...formData,
          id: IDGenerators.profitRate(),
        });
        if (response.success) {
          setShowModal(false);
          await loadData();
        } else {
          alert(response.error || '保存失败');
        }
      }
    } catch (error) {
      console.error('保存毛利率标准失败:', error);
      alert('保存失败，请重试');
    }
  };

  // 重置过滤
  const handleResetFilter = () => {
    setSearchText('');
    setStatusFilter('all');
    setCurrentPage(1);
  };

  const formatProfitRate = (rate: number | undefined | null) => {
    if (rate === undefined || rate === null) {
      return '0%';
    }
    return `${rate}%`;
  };

  return (
    <div className="profit-rate-page">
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
              placeholder="搜索项目大类或小类..."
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
                    <th>项目大类</th>
                    <th>项目小类</th>
                    <th>最低毛利率</th>
                    <th>标准毛利率</th>
                    <th>最高毛利率</th>
                    <th>状态</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedData.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="empty-data">暂无数据</td>
                    </tr>
                  ) : (
                    paginatedData.map((rate) => {
                      const { parentName, childName, code } = getCategoryInfo(rate.project_type_id);
                      const isSelected = selectedIds.includes(rate.id);
                      return (
                        <tr key={rate.id} className={isSelected ? 'selected' : ''}>
                          <td className="col-checkbox">
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => handleSelect(rate.id)}
                              className="checkbox"
                            />
                          </td>
                          <td>{parentName}</td>
                          <td>
                            <span className="code-link" onClick={() => handleEdit(rate)}>
                              {childName}
                            </span>
                          </td>
                          <td>{formatProfitRate(rate.min_profit_rate)}</td>
                          <td className="highlight">{formatProfitRate(rate.standard_profit_rate)}</td>
                          <td>{formatProfitRate(rate.max_profit_rate)}</td>
                          <td>
                            <span className={`status-badge ${rate.is_active ? 'active' : 'inactive'}`}>
                              {rate.is_active ? '启用' : '禁用'}
                            </span>
                          </td>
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
              <h3>{editingRate ? '编辑毛利率标准' : '新增毛利率标准'}</h3>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label>项目分类 *</label>
                  <select
                    value={formData.project_type_id}
                    onChange={(e) => setFormData({ ...formData, project_type_id: e.target.value })}
                    required
                  >
                    <option value="">请选择项目分类</option>
                    {categories.map(cat => (
                      <option key={cat.id} value={cat.id}>
                        {cat.parent_name ? `${cat.parent_name} - ${cat.name}` : cat.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>最低毛利率 (%) *</label>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.min_profit_rate}
                      onChange={(e) => setFormData({ ...formData, min_profit_rate: Number(e.target.value) })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>标准毛利率 (%) *</label>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.standard_profit_rate}
                      onChange={(e) => setFormData({ ...formData, standard_profit_rate: Number(e.target.value) })}
                      required
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>最高毛利率 (%) *</label>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.max_profit_rate}
                      onChange={(e) => setFormData({ ...formData, max_profit_rate: Number(e.target.value) })}
                      required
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

export default ProfitRatePage;
