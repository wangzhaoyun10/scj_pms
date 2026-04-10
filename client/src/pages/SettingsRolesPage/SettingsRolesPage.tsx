/**
 * 角色权限管理页面
 * 标准列表界面：快捷搜索、过滤方案、分页
 */

import React, { useState, useEffect, useMemo } from 'react';
import {
  PlusIcon,
  SearchIcon,
  EditIcon,
  Trash2Icon,
  ShieldIcon,
  FilterIcon,
  ChevronDownIcon,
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

  // 分页状态
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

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
  const filteredRoles = useMemo(() => {
    return roles.filter(role => {
      const matchSearch = !searchText ||
        role.code.toLowerCase().includes(searchText.toLowerCase()) ||
        role.name.toLowerCase().includes(searchText.toLowerCase()) ||
        role.description.toLowerCase().includes(searchText.toLowerCase());
      const matchStatus = statusFilter === 'all' || role.status === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [roles, searchText, statusFilter]);

  // 分页数据
  const totalPages = Math.ceil(filteredRoles.length / pageSize);
  const paginatedRoles = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredRoles.slice(start, start + pageSize);
  }, [filteredRoles, currentPage, pageSize]);

  const handleSearchChange = (value: string) => {
    setSearchText(value);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => setCurrentPage(page);
  const handlePageSizeChange = (size: number) => {
    setPageSize(size);
    setCurrentPage(1);
  };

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

  const handleDelete = async (id: string) => {
    if (!confirm('确定要删除这个角色吗？')) return;
    try {
      await roleApi.delete(id);
      setRoles(roles.filter(r => r.id !== id));
    } catch (error) {
      console.error('删除角色失败:', error);
      alert('删除失败，请重试');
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

  return (
    <div className="roles-page">
      {/* 页面头部 */}
      <div className="page-header">
        <h1 className="page-title">角色权限管理</h1>
        <button className="btn-primary" onClick={handleAdd}>
          <PlusIcon className="w-4 h-4" />
          新增角色
        </button>
      </div>

      {/* 搜索和过滤栏 */}
      <div className="toolbar">
        <div className="toolbar-left">
          <div className="search-box">
            <SearchIcon className="w-4 h-4" />
            <input
              type="text"
              placeholder="搜索角色编码、名称或描述..."
              value={searchText}
              onChange={(e) => handleSearchChange(e.target.value)}
            />
          </div>
          <button
            className={`filter-btn ${showFilterPanel ? 'active' : ''}`}
            onClick={() => setShowFilterPanel(!showFilterPanel)}
          >
            <FilterIcon className="w-4 h-4" />
            <span>过滤方案</span>
            <ChevronDownIcon className="w-3 h-3" />
          </button>
        </div>
        <div className="toolbar-right">
          <span className="data-count">共 {filteredRoles.length} 条数据</span>
        </div>
      </div>

      {/* 过滤面板 */}
      {showFilterPanel && (
        <div className="filter-panel">
          <div className="filter-item">
            <label>状态</label>
            <select
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
            >
              <option value="all">全部状态</option>
              <option value="enabled">启用</option>
              <option value="disabled">禁用</option>
            </select>
          </div>
          <button
            className="reset-btn"
            onClick={() => {
              setStatusFilter('all');
              setSearchText('');
              setCurrentPage(1);
            }}
          >
            重置
          </button>
        </div>
      )}

      {/* 数据表格 */}
      <div className="data-section">
        <table className="data-table">
          <thead>
            <tr>
              <th>角色编码</th>
              <th>角色名称</th>
              <th>描述</th>
              <th>用户数</th>
              <th>状态</th>
              <th>创建时间</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={7} className="loading-cell">加载中...</td></tr>
            ) : paginatedRoles.length === 0 ? (
              <tr><td colSpan={7} className="empty-cell">暂无数据</td></tr>
            ) : (
              paginatedRoles.map(role => (
                <tr key={role.id}>
                  <td>
                    <div className="code-cell">
                      <ShieldIcon className="w-4 h-4" />
                      <span>{role.code}</span>
                    </div>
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
                  <td>{role.createTime}</td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn-icon" onClick={() => handleEdit(role)} title="编辑">
                        <EditIcon className="w-4 h-4" />
                      </button>
                      <button className="btn-icon btn-danger" onClick={() => handleDelete(role.id)} title="删除">
                        <Trash2Icon className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* 分页 */}
      {filteredRoles.length > 0 && (
        <div className="pagination-wrapper">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            pageSize={pageSize}
            totalItems={filteredRoles.length}
            onPageChange={handlePageChange}
            onPageSizeChange={handlePageSizeChange}
          />
        </div>
      )}

      {/* 新增/编辑角色模态框 */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingRole ? '编辑角色' : '新增角色'}</h2>
              <button className="close-button" onClick={() => setShowModal(false)}>&times;</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-row">
                  <div className="form-group">
                    <label>角色编码 <span className="required">*</span></label>
                    <input
                      type="text"
                      value={formData.code}
                      onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                      placeholder="请输入角色编码"
                      disabled={!!editingRole}
                    />
                  </div>
                  <div className="form-group">
                    <label>角色名称 <span className="required">*</span></label>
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
