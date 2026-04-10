/**
 * 员工管理页面
 * 左侧显示部门结构树，每个部门节点对应维护员工
 */

import React, { useState, useEffect } from 'react';
import { UserIcon, PlusIcon, EditIcon, Trash2Icon, MailIcon, PhoneIcon } from 'lucide-react';
import type { Employee, EmployeeFormData } from '@/types/base-data.types';
import { employeeApi } from '@/services/base-data.api';
import { validateRequired, validateEmail, validatePhone } from '@/utils/validators';
import { IDGenerators } from '@/utils/idGenerator';
import TreeLayout from '@/components/layouts/TreeLayout/TreeLayout';
import { departmentTreeData } from '@/data/treeData';
import { TreeNode } from '@/data/treeData';
import './EmployeePage.css';

const EmployeePage: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [selectedDepartment, setSelectedDepartment] = useState<TreeNode | null>(null);
  const [formData, setFormData] = useState<EmployeeFormData>({
    name: '',
    code: '',
    department_id: '',
    level_id: '',
    email: '',
    phone: '',
    position: '',
    is_active: true,
  });

  useEffect(() => {
    loadEmployees();
  }, [selectedDepartment]);

  const loadEmployees = async () => {
    setLoading(true);
    try {
      const response = await employeeApi.getList();
      if (response.success && response.data) {
        // 如果选择了部门，过滤出该部门的员工
        const filteredData = selectedDepartment
          ? response.data.filter(emp => emp.department_id === selectedDepartment.id)
          : response.data;
        setEmployees(filteredData);
      }
    } catch (error) {
      console.error('加载员工数据失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    setEditingEmployee(null);
    setFormData({
      name: '',
      code: '',
      department_id: selectedDepartment?.id || '',
      level_id: '',
      email: '',
      phone: '',
      position: '',
      is_active: true,
    });
    setShowModal(true);
  };

  const handleEdit = (employee: Employee) => {
    setEditingEmployee(employee);
    setFormData({
      name: employee.name,
      code: employee.code,
      department_id: employee.department_id,
      level_id: employee.level_id,
      email: employee.email,
      phone: employee.phone,
      position: employee.position,
      is_active: employee.is_active,
    });
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('确定要删除这个员工吗？')) {
      return;
    }

    try {
      const response = await employeeApi.delete(id);
      if (response.success) {
        await loadEmployees();
      }
    } catch (error) {
      console.error('删除员工失败:', error);
      alert('删除失败，请重试');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // 验证
    const errors = {
      name: validateRequired(formData.name, '姓名'),
      code: validateRequired(formData.code, '工号'),
      department_id: validateRequired(formData.department_id, '部门'),
      email: formData.email ? validateEmail(formData.email) : '',
      phone: formData.phone ? validatePhone(formData.phone) : '',
    };

    if (Object.values(errors).some(Boolean)) {
      alert(Object.values(errors).filter(Boolean).join('\n'));
      return;
    }

    try {
      if (editingEmployee) {
        // 更新
        const response = await employeeApi.update(editingEmployee.id, formData);
        if (response.success) {
          setShowModal(false);
          await loadEmployees();
        }
      } else {
        // 新增 - 使用统一ID生成工具
        const response = await employeeApi.create({
          ...formData,
          id: IDGenerators.employee(),
        });
        if (response.success) {
          setShowModal(false);
          await loadEmployees();
        }
      }
    } catch (error) {
      console.error('保存员工失败:', error);
      alert('保存失败，请重试');
    }
  };

  return (
    <TreeLayout
      title="员工管理"
      treeData={departmentTreeData}
      selectedNodeId={selectedDepartment?.id}
      onNodeSelect={setSelectedDepartment}
      treeTitle="部门结构"
      actionButton={
        <button className="action-button primary" onClick={handleAdd}>
          <PlusIcon className="w-4 h-4" />
          新增员工
        </button>
      }
    >
      {loading ? (
        <div className="loading">加载中...</div>
      ) : (
        <div className="employee-list">
          {selectedDepartment ? (
            <div className="department-info">
              <div className="department-info-header">
                <UserIcon className="w-5 h-5" />
                <span className="department-name">{selectedDepartment.name}</span>
              </div>
              <p className="department-description">该部门下的员工列表</p>
            </div>
          ) : (
            <div className="empty-state">
              <UserIcon className="w-12 h-12" />
              <p>请从左侧选择一个部门</p>
              <p className="empty-hint">选择后将显示该部门下的员工</p>
            </div>
          )}

          {selectedDepartment && employees.length > 0 && (
            <div className="employee-cards">
              {employees.map((employee) => (
                <div key={employee.id} className="employee-card">
                  <div className="employee-card-header">
                    <div className="employee-avatar">
                      {employee.name.charAt(0)}
                    </div>
                    <div className="employee-info">
                      <h3 className="employee-name">{employee.name}</h3>
                      <p className="employee-code">{employee.code}</p>
                    </div>
                    <div className="employee-actions">
                      <button
                        className="icon-button"
                        onClick={() => handleEdit(employee)}
                        title="编辑"
                      >
                        <EditIcon className="w-4 h-4" />
                      </button>
                      <button
                        className="icon-button"
                        onClick={() => handleDelete(employee.id)}
                        title="删除"
                      >
                        <Trash2Icon className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <div className="employee-card-body">
                    <div className="employee-field">
                      <MailIcon className="w-4 h-4" />
                      <span>{employee.email || '-'}</span>
                    </div>
                    <div className="employee-field">
                      <PhoneIcon className="w-4 h-4" />
                      <span>{employee.phone || '-'}</span>
                    </div>
                    <div className="employee-field">
                      <UserIcon className="w-4 h-4" />
                      <span>{employee.position || '-'}</span>
                    </div>
                    <div className="employee-status">
                      {employee.is_active ? (
                        <span className="tag tag-success">在职</span>
                      ) : (
                        <span className="tag tag-danger">离职</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {selectedDepartment && employees.length === 0 && (
            <div className="empty-state">
              <UserIcon className="w-12 h-12" />
              <p>该部门下暂无员工</p>
              <button className="action-button primary" onClick={handleAdd}>
                <PlusIcon className="w-4 h-4" />
                新增员工
              </button>
            </div>
          )}
        </div>
      )}

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingEmployee ? '编辑员工' : '新增员工'}</h2>
              <button className="close-button" onClick={() => setShowModal(false)}>&times;</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-row">
                  <div className="form-group">
                    <label>姓名 *</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="请输入姓名"
                    />
                  </div>
                  <div className="form-group">
                    <label>工号 *</label>
                    <input
                      type="text"
                      value={formData.code}
                      onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                      placeholder="请输入工号"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>部门 *</label>
                  <input
                    type="text"
                    value={selectedDepartment?.name || ''}
                    disabled
                    placeholder="请先选择部门"
                  />
                </div>
                <div className="form-group">
                  <label>职位</label>
                  <input
                    type="text"
                    value={formData.position}
                    onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                    placeholder="请输入职位"
                  />
                </div>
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
                <div className="form-group checkbox-group">
                  <label>
                    <input
                      type="checkbox"
                      checked={formData.is_active}
                      onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                    />
                    在职
                  </label>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="action-button" onClick={() => setShowModal(false)}>
                  取消
                </button>
                <button type="submit" className="action-button primary">
                  保存
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </TreeLayout>
  );
};

export default EmployeePage;
