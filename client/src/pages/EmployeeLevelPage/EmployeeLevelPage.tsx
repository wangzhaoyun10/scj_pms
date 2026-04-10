/**
 * 员工级别管理页面
 */

import React, { useState, useEffect } from 'react';
import { AwardIcon, PlusIcon, EditIcon, Trash2Icon } from 'lucide-react';
import { IDGenerators } from '@/utils/idGenerator';
import { employeeLevelApi, EmployeeLevel } from '@/api/services/employee-level.api';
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

  useEffect(() => {
    loadLevels();
  }, []);

  const loadLevels = async () => {
    setLoading(true);
    try {
      const data = await employeeLevelApi.getAll();
      setLevels(data);
    } catch (error) {
      console.error('加载员工级别失败:', error);
      setLevels([]);
    } finally {
      setLoading(false);
    }
  };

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

  const handleDelete = async (level: EmployeeLevel) => {
    if (!window.confirm(`确定要删除"${level.name}"吗?`)) return;
    try {
      const response = await employeeLevelApi.delete(level.id);
      if (response.success) {
        await loadLevels();
      } else {
        alert(response.error || '删除失败');
      }
    } catch (error) {
      console.error('删除失败:', error);
      alert('删除失败，请重试');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // 验证必填字段
    if (!formData.name || !formData.code) {
      alert('请填写级别名称和编码');
      return;
    }
    
    try {
      if (editingLevel) {
        // 更新
        const response = await employeeLevelApi.update(editingLevel.id, formData);
        if (response.success) {
          setShowModal(false);
          await loadLevels();
        } else {
          alert(response.error || '更新失败');
        }
      } else {
        // 新增 - 使用统一ID生成工具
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

  return (
    <div className="employee-level-page">
      <div className="page-header">
        <div className="header-left">
          <AwardIcon className="w-5 h-5" />
          <h2>员工级别管理</h2>
        </div>
        <button className="btn-primary" onClick={handleAdd}>
          <PlusIcon className="w-4 h-4" />
          新增级别
        </button>
      </div>

      <div className="page-content">
        {loading ? (
          <div className="loading">加载中...</div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>排序</th>
                <th>级别名称</th>
                <th>级别编码</th>
                <th>人天单价(元)</th>
                <th>状态</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {levels.map((level) => (
                <tr key={level.id}>
                  <td>{level.sort_order}</td>
                  <td>{level.name}</td>
                  <td><span className="code-badge">{level.code}</span></td>
                  <td className="amount">¥{level.daily_rate.toLocaleString()}</td>
                  <td>
                    <span className={`status-badge ${level.is_active ? 'active' : 'inactive'}`}>
                      {level.is_active ? '启用' : '禁用'}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn-icon" onClick={() => handleEdit(level)} title="编辑">
                        <EditIcon className="w-4 h-4" />
                      </button>
                      <button className="btn-icon btn-danger" onClick={() => handleDelete(level)} title="删除">
                        <Trash2Icon className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editingLevel ? '编辑员工级别' : '新增员工级别'}</h3>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label>级别名称 *</label>
                  <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label>级别编码</label>
                  <input type="text" value={formData.code} onChange={(e) => setFormData({ ...formData, code: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>人天单价(元) *</label>
                  <input type="number" value={formData.daily_rate} onChange={(e) => setFormData({ ...formData, daily_rate: Number(e.target.value) })} required min="0" />
                </div>
                <div className="form-group">
                  <label>排序号</label>
                  <input type="number" value={formData.sort_order} onChange={(e) => setFormData({ ...formData, sort_order: Number(e.target.value) })} />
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
