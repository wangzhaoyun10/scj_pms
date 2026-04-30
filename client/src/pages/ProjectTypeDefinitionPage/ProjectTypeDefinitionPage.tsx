/**
 * 项目类型定义页面
 * 按照标准列表界面规范重构
 */

import React, { useState, useMemo } from 'react';
import {
  TagIcon,
  PlusIcon,
  EditIcon,
  Trash2Icon,
  SearchIcon,
  FilterIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  RefreshCwIcon,
  DownloadIcon,
} from 'lucide-react';
import Pagination from '@/components/common/Pagination/Pagination';
import './ProjectTypeDefinitionPage.css';

interface ProjectType {
  id: string;
  category: string;
  type: string;
  description?: string;
  status: 'active' | 'inactive';
}

const ProjectTypeDefinitionPage: React.FC = () => {
  const [data, setData] = useState<ProjectType[]>([
    { id: '1', category: '软件开发类', type: '智慧城市', description: '智慧城市建设项目', status: 'active' },
    { id: '2', category: '软件开发类', type: '企业信息化', description: '企业信息化建设项目', status: 'active' },
    { id: '3', category: '系统集成类', type: '数据中心', description: '数据中心建设项目', status: 'active' },
    { id: '4', category: '工程设计', type: '城市规划', description: '城市规划项目', status: 'active' },
    { id: '5', category: '工程设计', type: '交通规划', description: '交通规划项目', status: 'active' },
    { id: '6', category: '工程实施类', type: '市政工程', description: '市政工程项目', status: 'active' },
    { id: '7', category: '工程实施类', type: '交通工程', description: '交通工程项目', status: 'active' },
    { id: '8', category: '咨询服务类', type: '管理咨询', description: '管理咨询项目', status: 'active' },
    { id: '9', category: '咨询服务类', type: '技术咨询', description: '技术咨询项目', status: 'active' },
    { id: '10', category: '运营/运维类', type: '系统运维', description: '系统运维服务', status: 'active' },
  ]);

  // 搜索和过滤状态
  const [searchText, setSearchText] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showFilterPanel, setShowFilterPanel] = useState(false);

  // 分页和勾选状态
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // 编辑状态
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingData, setEditingData] = useState({
    category: '',
    type: '',
    description: '',
  });
  const [showAddForm, setShowAddForm] = useState(false);

  // 获取所有类别
  const categories = useMemo(() => {
    const cats = new Set(data.map(item => item.category));
    return Array.from(cats);
  }, [data]);

  // 过滤数据
  const filteredData = useMemo(() => {
    return data.filter(item => {
      const matchSearch = !searchText ||
        item.type.toLowerCase().includes(searchText.toLowerCase()) ||
        item.category.toLowerCase().includes(searchText.toLowerCase());
      const matchCategory = categoryFilter === 'all' || item.category === categoryFilter;
      const matchStatus = statusFilter === 'all' || item.status === statusFilter;
      return matchSearch && matchCategory && matchStatus;
    });
  }, [data, searchText, categoryFilter, statusFilter]);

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

  // 新增
  const handleAdd = () => {
    setShowAddForm(true);
    setEditingData({ category: '', type: '', description: '' });
  };

  // 编辑
  const handleEdit = (item: ProjectType) => {
    setEditingId(item.id);
    setEditingData({
      category: item.category,
      type: item.type,
      description: item.description || '',
    });
  };

  // 保存
  const handleSave = (id: string | null) => {
    if (!editingData.category.trim() || !editingData.type.trim()) {
      alert('请填写项目类别和类型');
      return;
    }

    if (id) {
      setData(data.map(item =>
        item.id === id ? { ...item, ...editingData } : item
      ));
      setEditingId(null);
    } else {
      const newItem: ProjectType = {
        id: Date.now().toString(),
        ...editingData,
        status: 'active',
      };
      setData([...data, newItem]);
      setShowAddForm(false);
    }
    setEditingData({ category: '', type: '', description: '' });
  };

  // 取消
  const handleCancel = () => {
    setEditingId(null);
    setShowAddForm(false);
    setEditingData({ category: '', type: '', description: '' });
  };

  // 删除
  const handleDelete = (id: string) => {
    if (!window.confirm('确定要删除该项目类型吗？')) {
      return;
    }
    setData(data.filter(item => item.id !== id));
    setSelectedIds(prev => prev.filter(i => i !== id));
  };

  // 批量删除
  const handleBatchDelete = () => {
    if (selectedIds.length === 0) {
      alert('请先选择要删除的项目');
      return;
    }
    if (!window.confirm(`确定要删除选中的 ${selectedIds.length} 个项目类型吗？`)) {
      return;
    }
    setData(data.filter(item => !selectedIds.includes(item.id)));
    setSelectedIds([]);
  };

  // 切换状态
  const handleToggleStatus = (id: string) => {
    setData(data.map(item =>
      item.id === id
        ? { ...item, status: item.status === 'active' ? 'inactive' : 'active' }
        : item
    ));
  };

  // 重置过滤
  const handleResetFilter = () => {
    setSearchText('');
    setCategoryFilter('all');
    setStatusFilter('all');
    setCurrentPage(1);
  };

  return (
    <div className="project-type-page">
      {/* 页面头部 */}
      <div className="page-header">
        <div className="header-left">
          <TagIcon className="w-5 h-5" />
          <h2>项目类型定义</h2>
        </div>
        <button className="btn-primary" onClick={handleAdd}>
          <PlusIcon className="w-4 h-4" />
          新增类型
        </button>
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
          {selectedIds.length > 0 && (
            <button className="action-button danger" onClick={handleBatchDelete}>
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
              placeholder="搜索类型名称或类别..."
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
              <label>项目类别</label>
              <select
                className="filter-select"
                value={categoryFilter}
                onChange={(e) => {
                  setCategoryFilter(e.target.value);
                  setCurrentPage(1);
                }}
              >
                <option value="all">全部</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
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
            <button className="filter-btn-secondary" onClick={handleResetFilter}>重置</button>
          </div>
        </div>
      )}

      {/* 新增表单 */}
      {showAddForm && (
        <div className="form-card">
          <h3 className="form-title">新增项目类型</h3>
          <div className="form-row">
            <div className="form-group">
              <label>项目类别 *</label>
              <input
                type="text"
                value={editingData.category}
                onChange={(e) => setEditingData({ ...editingData, category: e.target.value })}
                placeholder="请输入项目类别"
              />
            </div>
            <div className="form-group">
              <label>项目类型 *</label>
              <input
                type="text"
                value={editingData.type}
                onChange={(e) => setEditingData({ ...editingData, type: e.target.value })}
                placeholder="请输入项目类型"
              />
            </div>
          </div>
          <div className="form-group">
            <label>描述</label>
            <textarea
              value={editingData.description}
              onChange={(e) => setEditingData({ ...editingData, description: e.target.value })}
              rows={3}
              placeholder="请输入描述"
            />
          </div>
          <div className="form-actions">
            <button className="btn-secondary" onClick={handleCancel}>取消</button>
            <button className="btn-primary" onClick={() => handleSave(null)}>保存</button>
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
                <th>项目类别</th>
                <th>项目类型</th>
                <th>描述</th>
                <th>状态</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.map((item) => {
                const isSelected = selectedIds.includes(item.id);
                const isEditing = editingId === item.id;

                return (
                  <tr key={item.id} className={isSelected ? 'selected' : ''}>
                    {isEditing ? (
                      <>
                        <td className="col-checkbox">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => handleSelect(item.id)}
                            className="checkbox"
                          />
                        </td>
                        <td>
                          <input
                            type="text"
                            value={editingData.category}
                            onChange={(e) => setEditingData({ ...editingData, category: e.target.value })}
                            className="inline-input"
                          />
                        </td>
                        <td>
                          <input
                            type="text"
                            value={editingData.type}
                            onChange={(e) => setEditingData({ ...editingData, type: e.target.value })}
                            className="inline-input"
                          />
                        </td>
                        <td>
                          <input
                            type="text"
                            value={editingData.description}
                            onChange={(e) => setEditingData({ ...editingData, description: e.target.value })}
                            className="inline-input"
                          />
                        </td>
                        <td>
                          <span className={`status-badge ${item.status === 'active' ? 'active' : 'inactive'}`}>
                            {item.status === 'active' ? '启用' : '禁用'}
                          </span>
                        </td>
                        <td>
                          <div className="action-buttons">
                            <button className="btn-icon btn-primary" onClick={() => handleSave(item.id)} title="保存">
                              <EditIcon className="w-4 h-4" />
                            </button>
                            <button className="btn-icon" onClick={handleCancel} title="取消">
                              <Trash2Icon className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </>
                    ) : (
                      <>
                        <td className="col-checkbox">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => handleSelect(item.id)}
                            className="checkbox"
                          />
                        </td>
                        <td>
                          <span className="category-badge">{item.category}</span>
                        </td>
                        <td>{item.type}</td>
                        <td>{item.description || '-'}</td>
                        <td>
                          <button
                            className={`status-toggle ${item.status === 'active' ? 'active' : 'inactive'}`}
                            onClick={() => handleToggleStatus(item.id)}
                          >
                            {item.status === 'active' ? '启用' : '禁用'}
                          </button>
                        </td>
                        <td>
                          <div className="action-buttons">
                            <button className="btn-icon" onClick={() => handleEdit(item)} title="编辑">
                              <EditIcon className="w-4 h-4" />
                            </button>
                            <button className="btn-icon btn-danger" onClick={() => handleDelete(item.id)} title="删除">
                              <Trash2Icon className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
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
  );
};

export default ProjectTypeDefinitionPage;
