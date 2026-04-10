/**
 * 部门管理页面（树形结构）
 */

import React, { useState, useEffect } from 'react';
import { Building2Icon, PlusIcon, EditIcon, Trash2Icon, ChevronRightIcon } from 'lucide-react';
import type { Department, DepartmentFormData } from '@/types/base-data.types';
import { departmentApi, referenceDataApi } from '@/services/base-data.api';
import { validateRequired } from '@/utils/validators';
import { IDGenerators } from '@/utils/idGenerator';
import './DepartmentPage.css';

interface EmployeeOption {
  id: string;
  name: string;
}

const DepartmentPage: React.FC = () => {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [employees, setEmployees] = useState<EmployeeOption[]>([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingDepartment, setEditingDepartment] = useState<Department | null>(null);
  const [formData, setFormData] = useState<DepartmentFormData>({
    name: '',
    parent_id: '',
    code: '',
    manager_id: '',
    description: '',
    sort_order: 0,
    is_active: true,
  });

  useEffect(() => {
    loadDepartments();
    loadEmployees();
  }, []);

  const loadDepartments = async () => {
    setLoading(true);
    try {
      const response = await departmentApi.getTree();
      if (response.success && response.data) {
        setDepartments(response.data);
      }
    } catch (error) {
      console.error('加载部门失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadEmployees = async () => {
    try {
      const response = await referenceDataApi.getDepartments();
      // 这里实际应该获取员工列表，暂时使用部门列表代替
      // TODO: 修改为调用员工API
      if (response.success && response.data) {
        const employeeOptions: EmployeeOption[] = response.data.map(dep => ({
          id: dep.id,
          name: dep.manager_name || dep.name,
        }));
        setEmployees(employeeOptions);
      }
    } catch (error) {
      console.error('加载员工失败:', error);
    }
  };

  const handleAdd = () => {
    setEditingDepartment(null);
    setFormData({
      name: '',
      parent_id: '',
      code: '',
      manager_id: '',
      description: '',
      sort_order: 0,
      is_active: true,
    });
    setShowModal(true);
  };

  const handleEdit = (department: Department) => {
    setEditingDepartment(department);
    setFormData({
      name: department.name,
      parent_id: department.parent_id || '',
      code: department.code || '',
      manager_id: department.manager_id || '',
      description: department.description || '',
      sort_order: department.sort_order,
      is_active: department.is_active,
    });
    setShowModal(true);
  };

  const handleDelete = async (department: Department) => {
    if (!window.confirm(`确定要删除"${department.name}"吗?`)) {
      return;
    }
    try {
      const response = await departmentApi.delete(department.id);
      if (response.success) {
        loadDepartments();
      } else {
        alert(response.error || '删除失败');
      }
    } catch (error) {
      console.error('删除失败:', error);
      alert('删除失败，请稍后重试');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // 表单验证
    if (!validateRequired(formData.name)) {
      alert('请填写部门名称');
      return;
    }

    // 循环引用检测
    if (editingDepartment && formData.parent_id === editingDepartment.id) {
      alert('不能将父部门设置为自己');
      return;
    }

    try {
      let response;
      if (editingDepartment) {
        response = await departmentApi.update(editingDepartment.id, formData);
      } else {
        // 新增 - 使用统一ID生成工具
        response = await departmentApi.create({
          ...formData,
          id: IDGenerators.department(),
        });
      }

      if (response.success) {
        setShowModal(false);
        loadDepartments();
      } else {
        alert(response.error || '保存失败');
      }
    } catch (error) {
      console.error('保存失败:', error);
      alert('保存失败，请稍后重试');
    }
  };

  // 获取父部门选项
  const getParentOptions = () => {
    const options: { value: string; label: string }[] = [
      { value: '', label: '顶级部门' },
    ];

    const flattenDepartments = (deps: Department[]): Department[] => {
      let result: Department[] = [];
      deps.forEach(dep => {
        result.push(dep);
        if (dep.children && dep.children.length > 0) {
          result = result.concat(flattenDepartments(dep.children));
        }
      });
      return result;
    };

    const allDepartments = flattenDepartments(departments);

    // 排除当前编辑的部门及其子部门（防止循环引用）
    const filterDepartments = editingDepartment
      ? allDepartments.filter(dep => dep.id !== editingDepartment.id)
      : allDepartments;

    filterDepartments.forEach(dep => {
      options.push({ value: dep.id, label: dep.name });
    });

    return options;
  };

  // 渲染树形结构
  const renderTree = (deps: Department[], level: number = 0) => {
    return deps.map((dept) => (
      <div key={dept.id} className="tree-item">
        <div className="tree-row" style={{ paddingLeft: `${level * 20 + 20}px` }}>
          <div className="tree-info">
            {dept.children && dept.children.length > 0 && (
              <ChevronRightIcon className="w-4 h-4 tree-icon" />
            )}
            <span className="tree-name">{dept.name}</span>
            <span className="tree-code">{dept.code || '-'}</span>
            {dept.manager_name && (
              <span className="tree-manager">负责人: {dept.manager_name}</span>
            )}
            <span className={`status-badge ${dept.is_active ? 'active' : 'inactive'}`}>
              {dept.is_active ? '启用' : '禁用'}
            </span>
          </div>
          <div className="tree-actions">
            <button className="btn-icon" onClick={() => handleEdit(dept)} title="编辑">
              <EditIcon className="w-4 h-4" />
            </button>
            <button className="btn-icon btn-danger" onClick={() => handleDelete(dept)} title="删除">
              <Trash2Icon className="w-4 h-4" />
            </button>
          </div>
        </div>
        {dept.children && dept.children.length > 0 && (
          <div className="tree-children">
            {renderTree(dept.children, level + 1)}
          </div>
        )}
      </div>
    ));
  };

  return (
    <div className="department-page base-data-page">
      {/* 页面头部 */}
      <div className="page-header">
        <div className="header-left">
          <Building2Icon className="w-5 h-5" />
          <h2>部门管理</h2>
        </div>
        <button className="btn-primary" onClick={handleAdd}>
          <PlusIcon className="w-4 h-4" />
          新增部门
        </button>
      </div>

      {/* 页面内容 */}
      <div className="page-content">
        {loading ? (
          <div className="loading">加载中...</div>
        ) : (
          <div className="department-tree">
            {renderTree(departments)}
          </div>
        )}
      </div>

      {/* 新增/编辑弹窗 */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editingDepartment ? '编辑部门' : '新增部门'}</h3>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label>部门名称 *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="请输入部门名称"
                  />
                </div>
                <div className="form-group">
                  <label>父部门</label>
                  <select
                    value={formData.parent_id}
                    onChange={(e) => setFormData({ ...formData, parent_id: e.target.value })}
                  >
                    {getParentOptions().map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>部门编码</label>
                  <input
                    type="text"
                    value={formData.code}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                    placeholder="请输入部门编码"
                  />
                </div>
                <div className="form-group">
                  <label>负责人</label>
                  <select
                    value={formData.manager_id}
                    onChange={(e) => setFormData({ ...formData, manager_id: e.target.value })}
                  >
                    <option value="">请选择负责人</option>
                    {employees.map((emp) => (
                      <option key={emp.id} value={emp.id}>
                        {emp.name}
                      </option>
                    ))}
                  </select>
                </div>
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
                  <label>描述</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={3}
                    placeholder="请输入描述"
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

export default DepartmentPage;
