/**
 * 角色权限管理页面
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
import { roleApi, Role } from '@/api/services';
import { IDGenerators } from '@/utils/idGenerator';
import Pagination from '@/components/common/Pagination/Pagination';
import './SettingsRolesPage.css';

const SettingsRolesPage: React.FC = () => {
  const [roles, setRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingRole, setEditingRole] = useState<Role | null>(null);
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    description: '',
    status: 'enabled' as 'enabled' | 'disabled',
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
    loadRoles();
  }, []);

  const loadRoles = async () => {
    setLoading(true);
    try {
      const data = await roleApi.getAll({ search: '' });
      setRoles(data);
    } catch (error) {
      console.error('加载角色数据失败:', error);
    } finally {
      setLoading(false);
    }
  };

  // 过滤数据
  const filteredData = useMemo(() => {
    return roles.filter(role => {
      const matchSearch = !searchText ||
        role.code.toLowerCase().includes(searchText.toLowerCase()) ||
        role.name.toLowerCase().includes(searchText.toLowerCase()) ||
        role.description.toLowerCase().includes(searchText.toLowerCase());
      const matchStatus = statusFilter === 'all' || role.status === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [roles, searchText, statusFilter]);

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
    setEditingRole(null);
    setFormData({
      code: '',
      name: '',
      description: '',
      status: 'enabled',
    });
    setShowModal(true);
  };

  const handleEdit = (role: Role) => {
    setEditingRole(role);
    setFormData({
      code: role.code,
      name: role.name,
      description: role.description,
      status: role.status,
    });
    setShowModal(true);
  };

  // 批量删除
  const handleBatchDelete = async () => {
    if (selectedIds.length === 0) {
      alert('请先选择要删除的角色');
      return;
    }
    if (!window.confirm(`确定要删除选中的 ${selectedIds.length} 个角色吗？`)) {
      return;
    }
    try {
      for (const id of selectedIds) {
        await roleApi.delete(id);
      }
      loadRoles();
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
      if (editingRole) {
        const updated = await roleApi.update(editingRole.id, formData);
        setRoles(roles.map(r => r.id === editingRole.id ? updated : r));
      } else {
        const newRole = await roleApi.create({
          ...formData,
          id: IDGenerators.role(),
        });
        setRoles([...roles, newRole]);
      }
      setShowModal(false);
    } catch (error) {
      console.error('保存角色失败:', error);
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
    <div className="roles-page">
      {/* 工具栏 */}
      <div className="toolbar">
        <div className="toolbar-left">
          <button className="action-button" onClick={loadRoles}>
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
              placeholder="搜索角色编码、名称或描述..."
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
                <option value="enabled">启用</option>
                <option value="disabled">禁用</option>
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
                    <th>角色编码</th>
                    <th>角色名称</th>
                    <th>描述</th>
                    <th>用户数</th>
                    <th>状态</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedData.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="empty-data">暂无数据</td>
                    </tr>
                  ) : (
                    paginatedData.map((role) => {
                      const isSelected = selectedIds.includes(role.id);
                      return (
                        <tr key={role.id} className={isSelected ? 'selected' : ''}>
                          <td className="col-checkbox">
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => handleSelect(role.id)}
                              className="checkbox"
                            />
                          </td>
                          <td>
                            <span className="code-link" onClick={() => handleEdit(role)}>
                              {role.code}
                            </span>
                          </td>
                          <td>{role.name}</td>
                          <td>{role.description || '-'}</td>
                          <td>
                            <span className="user-count">{role.userCount}</span>
                          </td>
                          <td>
                            <span className={`status-badge ${role.status}`}>
                              {role.status === 'enabled' ? '启用' : '禁用'}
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

      {/* 新增/编辑角色模态框 */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editingRole ? '编辑角色' : '新增角色'}</h3>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-row">
                  <div className="form-group">
                    <label>角色编码 *</label>
                    <input
                      type="text"
                      value={formData.code}
                      onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                      placeholder="请输入角色编码"
                      disabled={!!editingRole}
                    />
                  </div>
                  <div className="form-group">
                    <label>角色名称 *</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="请输入角色名称"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>描述</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="请输入角色描述"
                    rows={3}
                  />
                </div>
                <div className="form-group">
                  <label>状态</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as 'enabled' | 'disabled' })}
                  >
                    <option value="enabled">启用</option>
                    <option value="disabled">禁用</option>
                  </select>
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

export default SettingsRolesPage;
