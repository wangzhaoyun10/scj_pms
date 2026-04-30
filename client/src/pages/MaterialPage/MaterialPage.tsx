/**
 * 物料管理页面
 * 左侧显示物料类别树状结构，右侧显示物料表格
 * 按照标准列表界面规范重构（参考WBS里程碑）
 */

import React, { useState, useEffect, useMemo } from 'react';
import {
  PlusIcon,
  Trash2Icon,
  SearchIcon,
  FilterIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  ChevronRightIcon,
  RefreshCwIcon,
  DownloadIcon,
} from 'lucide-react';
import type { Material, MaterialFormData } from '@/types/base-data.types';
import { materialApi } from '@/services/base-data.api';
import { validateRequired, validatePositiveNumber } from '@/utils/validators';
import { IDGenerators } from '@/utils/idGenerator';
import { materialCategoryTreeData } from '@/data/treeData';
import { TreeNode } from '@/data/treeData';
import Pagination from '@/components/common/Pagination/Pagination';
import './MaterialPage.css';

const MaterialPage: React.FC = () => {
  const [materials, setMaterials] = useState<Material[]>([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingMaterial, setEditingMaterial] = useState<Material | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<TreeNode | null>(null);
  const [formData, setFormData] = useState<MaterialFormData>({
    name: '',
    code: '',
    category_id: '',
    unit: '',
    unit_price: 0,
    description: '',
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

  // 树展开状态
  const [expandedNodes, setExpandedNodes] = useState<string[]>([]);

  useEffect(() => {
    loadMaterials();
  }, [selectedCategory]);

  const loadMaterials = async () => {
    setLoading(true);
    try {
      const response = await materialApi.getList();
      if (response.success && response.data) {
        const filteredData = selectedCategory
          ? response.data.filter(mat => mat.category_id === selectedCategory.id)
          : response.data;
        setMaterials(filteredData);
      }
    } catch (error) {
      console.error('加载物料数据失败:', error);
    } finally {
      setLoading(false);
    }
  };

  // 过滤数据
  const filteredData = useMemo(() => {
    return materials.filter(item => {
      const matchSearch = !searchText ||
        item.name.toLowerCase().includes(searchText.toLowerCase()) ||
        item.code.toLowerCase().includes(searchText.toLowerCase());
      const matchStatus = statusFilter === 'all' ||
        (statusFilter === 'active' && item.is_active) ||
        (statusFilter === 'inactive' && !item.is_active);
      return matchSearch && matchStatus;
    });
  }, [materials, searchText, statusFilter]);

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

  // 树节点展开/折叠
  const toggleNode = (id: string) => {
    setExpandedNodes(prev =>
      prev.includes(id) ? prev.filter(n => n !== id) : [...prev, id]
    );
  };

  const handleAdd = () => {
    if (!selectedCategory) {
      alert('请先选择物料类别');
      return;
    }
    setEditingMaterial(null);
    setFormData({
      name: '',
      code: '',
      category_id: selectedCategory?.id || '',
      unit: '',
      unit_price: 0,
      description: '',
      is_active: true,
    });
    setShowModal(true);
  };

  const handleEdit = (material: Material) => {
    setEditingMaterial(material);
    setFormData({
      name: material.name,
      code: material.code,
      category_id: material.category_id,
      unit: material.unit,
      unit_price: material.unit_price,
      description: material.description,
      is_active: material.is_active,
    });
    setShowModal(true);
  };

  // 批量删除
  const handleBatchDelete = async () => {
    if (selectedIds.length === 0) {
      alert('请先选择要删除的物料');
      return;
    }
    if (!window.confirm(`确定要删除选中的 ${selectedIds.length} 个物料吗？`)) {
      return;
    }
    try {
      for (const id of selectedIds) {
        await materialApi.delete(id);
      }
      loadMaterials();
      setSelectedIds([]);
    } catch (error) {
      console.error('批量删除失败:', error);
      alert('批量删除失败，请重试');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const errors = {
      name: validateRequired(formData.name, '物料名称'),
      code: validateRequired(formData.code, '物料编码'),
      category_id: validateRequired(formData.category_id, '物料类别'),
      unit_price: validatePositiveNumber(formData.unit_price, '单价'),
    };

    if (Object.values(errors).some(Boolean)) {
      alert(Object.values(errors).filter(Boolean).join('\n'));
      return;
    }

    try {
      if (editingMaterial) {
        const response = await materialApi.update(editingMaterial.id, formData);
        if (response.success) {
          setShowModal(false);
          await loadMaterials();
        }
      } else {
        const response = await materialApi.create({
          ...formData,
          id: IDGenerators.material(),
        });
        if (response.success) {
          setShowModal(false);
          await loadMaterials();
        }
      }
    } catch (error) {
      console.error('保存物料失败:', error);
      alert('保存失败，请重试');
    }
  };

  // 重置过滤
  const handleResetFilter = () => {
    setSearchText('');
    setStatusFilter('all');
    setCurrentPage(1);
  };

  // 渲染树形节点
  const renderTreeNode = (node: TreeNode, level: number = 0) => {
    const hasChildren = node.children && node.children.length > 0;
    const isExpanded = expandedNodes.includes(node.id);
    const isSelected = selectedCategory?.id === node.id;

    return (
      <div key={node.id} className="tree-node-wrapper">
        <div
          className={`tree-node ${isSelected ? 'selected' : ''}`}
          style={{ paddingLeft: `${level * 16 + 8}px` }}
        >
          {hasChildren && (
            <button
              className="tree-expand-btn"
              onClick={(e) => {
                e.stopPropagation();
                toggleNode(node.id);
              }}
            >
              <ChevronRightIcon className={`w-4 h-4 ${isExpanded ? 'rotated' : ''}`} />
            </button>
          )}
          <span
            className="tree-node-label"
            onClick={() => {
              setSelectedCategory(node);
              setSelectedIds([]);
              setCurrentPage(1);
            }}
          >
            {node.name}
          </span>
        </div>
        {hasChildren && isExpanded && (
          <div className="tree-children">
            {node.children!.map(child => renderTreeNode(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  const formatPrice = (price: number) => {
    return `¥${price.toFixed(2)}`;
  };

  return (
    <div className="material-page">
      {/* 工具栏 */}
      <div className="toolbar">
        <div className="toolbar-left">
          <button className="action-button" onClick={loadMaterials}>
            <RefreshCwIcon className="w-4 h-4" />
            <span>刷新</span>
          </button>
          <button className="action-button">
            <DownloadIcon className="w-4 h-4" />
            <span>导出</span>
          </button>
          <button
            className="btn-primary"
            onClick={handleAdd}
            disabled={!selectedCategory}
          >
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
              placeholder="搜索物料名称或编码..."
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

      {/* 树形结构 + 表格 */}
      <div className="tree-table-layout">
        {/* 左侧：树形结构 */}
        <div className="tree-panel">
          {materialCategoryTreeData.map(node => renderTreeNode(node))}
        </div>

        {/* 右侧：数据表格 */}
        <div className="table-panel">
          {loading ? (
            <div className="loading">加载中...</div>
          ) : !selectedCategory ? (
            <div className="empty-hint">请从左侧选择物料类别</div>
          ) : (
            <div className="data-card">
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
                      <th>物料编码</th>
                      <th>物料名称</th>
                      <th>计量单位</th>
                      <th>单价</th>
                      <th>状态</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedData.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="empty-data">暂无数据</td>
                      </tr>
                    ) : (
                      paginatedData.map((material) => {
                        const isSelected = selectedIds.includes(material.id);
                        return (
                          <tr key={material.id} className={isSelected ? 'selected' : ''}>
                            <td className="col-checkbox">
                              <input
                                type="checkbox"
                                checked={isSelected}
                                onChange={() => handleSelect(material.id)}
                                className="checkbox"
                              />
                            </td>
                            <td>
                              <span className="code-link" onClick={() => handleEdit(material)}>
                                {material.code}
                              </span>
                            </td>
                            <td>{material.name}</td>
                            <td>{material.unit || '-'}</td>
                            <td>{formatPrice(material.unit_price)}</td>
                            <td>
                              <span className={`status-badge ${material.is_active ? 'active' : 'inactive'}`}>
                                {material.is_active ? '启用' : '禁用'}
                              </span>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 新增/编辑弹窗 */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editingMaterial ? '编辑物料' : '新增物料'}</h3>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-row">
                  <div className="form-group">
                    <label>物料名称 *</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="请输入物料名称"
                    />
                  </div>
                  <div className="form-group">
                    <label>物料编码 *</label>
                    <input
                      type="text"
                      value={formData.code}
                      onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                      placeholder="请输入物料编码"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>物料类别 *</label>
                  <input
                    type="text"
                    value={selectedCategory?.name || ''}
                    disabled
                    placeholder="请先选择物料类别"
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>计量单位</label>
                    <input
                      type="text"
                      value={formData.unit}
                      onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                      placeholder="如：个、箱、kg"
                    />
                  </div>
                  <div className="form-group">
                    <label>单价 *</label>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={formData.unit_price}
                      onChange={(e) => setFormData({ ...formData, unit_price: parseFloat(e.target.value) || 0 })}
                      placeholder="请输入单价"
                    />
                  </div>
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
                <div className="form-group">
                  <label>描述</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="请输入物料描述"
                    rows={3}
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>
                  取消
                </button>
                <button type="submit" className="btn-primary">
                  保存
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MaterialPage;
