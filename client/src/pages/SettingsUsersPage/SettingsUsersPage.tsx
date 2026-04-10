/**
 * 用户管理页面
 * 标准列表界面：快捷搜索、过滤方案、分页
 */

import React, { useState, useEffect, useMemo } from 'react';
import {
  PlusIcon,
  SearchIcon,
  EditIcon,
  Trash2Icon,
  LockIcon,
  UnlockIcon,
  KeyIcon,
  FilterIcon,
  ChevronDownIcon,
} from 'lucide-react';
import { userApi, User } from '@/api/services';
import { IDGenerators } from '@/utils/idGenerator';
import Pagination from '@/components/common/Pagination/Pagination';
import './SettingsUsersPage.css';

const SettingsUsersPage: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [formData, setFormData] = useState({
    account: '',
    name: '',
    department: '',
    role: '',
    status: 'enabled' as 'enabled' | 'disabled',
    email: '',
    phone: '',
  });

  // 搜索和过滤状态
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [roleFilter, setRoleFilter] = useState('all');
  const [showFilterPanel, setShowFilterPanel] = useState(false);

  // 分页状态
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const data = await userApi.getAll({ search: '' });
      setUsers(data);
    } catch (error) {
      console.error('加载用户数据失败:', error);
    } finally {
      setLoading(false);
    }
  };

  // 获取角色选项
  const roleOptions = useMemo(() => {
    const roles = [...new Set(users.map(u => u.role).filter(Boolean))];
    return roles;
  }, [users]);

  // 过滤数据
  const filteredUsers = useMemo(() => {
    return users.filter(user => {
      const matchSearch = !searchText ||
        user.account.toLowerCase().includes(searchText.toLowerCase()) ||
        user.name.toLowerCase().includes(searchText.toLowerCase()) ||
        user.department.toLowerCase().includes(searchText.toLowerCase()) ||
        user.role.toLowerCase().includes(searchText.toLowerCase());
      const matchStatus = statusFilter === 'all' || user.status === statusFilter;
      const matchRole = roleFilter === 'all' || user.role === roleFilter;
      return matchSearch && matchStatus && matchRole;
    });
  }, [users, searchText, statusFilter, roleFilter]);

  // 分页数据
  const totalPages = Math.ceil(filteredUsers.length / pageSize);
  const paginatedUsers = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredUsers.slice(start, start + pageSize);
  }, [filteredUsers, currentPage, pageSize]);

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
    setEditingUser(null);
    setFormData({
      account: '',
      name: '',
      department: '',
      role: '',
      status: 'enabled',
      email: '',
      phone: '',
    });
    setShowModal(true);
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setFormData({
      account: user.account,
      name: user.name,
      department: user.department,
      role: user.role,
      status: user.status,
      email: user.email,
      phone: user.phone,
    });
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('确定要删除这个用户吗？')) return;
    try {
      await userApi.delete(id);
      setUsers(users.filter(u => u.id !== id));
    } catch (error) {
      console.error('删除用户失败:', error);
      alert('删除失败，请重试');
    }
  };

  const handleToggleStatus = async (user: User) => {
    const newStatus = user.status === 'enabled' ? 'disabled' : 'enabled';
    const action = newStatus === 'enabled' ? '启用' : '禁用';
    if (!confirm(`确定要${action}这个用户吗？`)) return;
    try {
      const updated = await userApi.toggleStatus(user.id);
      setUsers(users.map(u => u.id === user.id ? updated : u));
    } catch (error) {
      console.error('更新用户状态失败:', error);
      alert('操作失败，请重试');
    }
  };

  const handleResetPassword = (user: User) => {
    setEditingUser(user);
    setShowPasswordModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.account || !formData.name) {
      alert('请填写必填项');
      return;
    }
    try {
      if (editingUser) {
        const updated = await userApi.update(editingUser.id, formData);
        setUsers(users.map(u => u.id === editingUser.id ? updated : u));
      } else {
        const newUser = await userApi.create({
          ...formData,
          id: IDGenerators.user(),
        });
        setUsers([...users, newUser]);
      }
      setShowModal(false);
    } catch (error) {
      console.error('保存用户失败:', error);
      alert('保存失败，请重试');
    }
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser) return;
    try {
      await userApi.resetPassword(editingUser.id);
      alert('密码已重置为：123456');
      setShowPasswordModal(false);
    } catch (error) {
      console.error('重置密码失败:', error);
      alert('重置密码失败，请重试');
    }
  };

  return (
    <div className="users-page">
      {/* 页面头部 */}
      <div className="page-header">
        <h1 className="page-title">用户管理</h1>
        <button className="btn-primary" onClick={handleAdd}>
          <PlusIcon className="w-4 h-4" />
          新增用户
        </button>
      </div>

      {/* 搜索和过滤栏 */}
      <div className="toolbar">
        <div className="toolbar-left">
          <div className="search-box">
            <SearchIcon className="w-4 h-4" />
            <input
              type="text"
              placeholder="搜索账号、姓名、部门或角色..."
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
          <span className="data-count">共 {filteredUsers.length} 条数据</span>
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
          <div className="filter-item">
            <label>角色</label>
            <select
              value={roleFilter}
              onChange={(e) => { setRoleFilter(e.target.value); setCurrentPage(1); }}
            >
              <option value="all">全部角色</option>
              {roleOptions.map(role => (
                <option key={role} value={role}>{role}</option>
              ))}
            </select>
          </div>
          <button
            className="reset-btn"
            onClick={() => {
              setStatusFilter('all');
              setRoleFilter('all');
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
              <th>账号</th>
              <th>姓名</th>
              <th>部门</th>
              <th>角色</th>
              <th>状态</th>
              <th>邮箱</th>
              <th>电话</th>
              <th>最后登录时间</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={9} className="loading-cell">加载中...</td></tr>
            ) : paginatedUsers.length === 0 ? (
              <tr><td colSpan={9} className="empty-cell">暂无数据</td></tr>
            ) : (
              paginatedUsers.map(user => (
                <tr key={user.id}>
                  <td>{user.account}</td>
                  <td>{user.name}</td>
                  <td>{user.department}</td>
                  <td>{user.role}</td>
                  <td>
                    <span className={`status-badge ${user.status}`}>
                      {user.status === 'enabled' ? '启用' : '禁用'}
                    </span>
                  </td>
                  <td>{user.email}</td>
                  <td>{user.phone}</td>
                  <td>{user.lastLoginTime}</td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn-icon" onClick={() => handleEdit(user)} title="编辑">
                        <EditIcon className="w-4 h-4" />
                      </button>
                      <button className="btn-icon" onClick={() => handleToggleStatus(user)} title={user.status === 'enabled' ? '禁用' : '启用'}>
                        {user.status === 'enabled' ? <LockIcon className="w-4 h-4" /> : <UnlockIcon className="w-4 h-4" />}
                      </button>
                      <button className="btn-icon" onClick={() => handleResetPassword(user)} title="重置密码">
                        <KeyIcon className="w-4 h-4" />
                      </button>
                      <button className="btn-icon btn-danger" onClick={() => handleDelete(user.id)} title="删除">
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
      {filteredUsers.length > 0 && (
        <div className="pagination-wrapper">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            pageSize={pageSize}
            totalItems={filteredUsers.length}
            onPageChange={handlePageChange}
            onPageSizeChange={handlePageSizeChange}
          />
        </div>
      )}

      {/* 新增/编辑用户模态框 */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingUser ? '编辑用户' : '新增用户'}</h2>
              <button className="close-button" onClick={() => setShowModal(false)}>&times;</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-row">
                  <div className="form-group">
                    <label>账号 <span className="required">*</span></label>
                    <input
                      type="text"
                      value={formData.account}
                      onChange={(e) => setFormData({ ...formData, account: e.target.value })}
                      placeholder="请输入账号"
                      disabled={!!editingUser}
                    />
                  </div>
                  <div className="form-group">
                    <label>姓名 <span className="required">*</span></label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="请输入姓名"
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>部门</label>
                    <input
                      type="text"
                      value={formData.department}
                      onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                      placeholder="请输入部门"
                    />
                  </div>
                  <div className="form-group">
                    <label>角色</label>
                    <input
                      type="text"
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      placeholder="请输入角色"
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>邮箱</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="请输入邮箱"
                    />
                  </div>
                  <div className="form-group">
                    <label>电话</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="请输入电话"
                    />
                  </div>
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

      {/* 重置密码模态框 */}
      {showPasswordModal && (
        <div className="modal-overlay" onClick={() => setShowPasswordModal(false)}>
          <div className="modal-content small" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>重置密码</h2>
              <button className="close-button" onClick={() => setShowPasswordModal(false)}>&times;</button>
            </div>
            <form onSubmit={handlePasswordSubmit}>
              <div className="modal-body">
                <p className="password-hint">确定要重置用户 <strong>{editingUser?.name}</strong> 的密码吗？</p>
                <p className="password-note">密码将被重置为默认密码：123456</p>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={() => setShowPasswordModal(false)}>取消</button>
                <button type="submit" className="btn-primary">确定重置</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default SettingsUsersPage;
