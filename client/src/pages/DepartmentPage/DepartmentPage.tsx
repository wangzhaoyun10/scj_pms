/**
 * 部门管理页面（树形结构）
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
  ChevronRightIcon,
  RefreshCwIcon,
  DownloadIcon,
} from 'lucide-react';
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

  // 搜索和过滤状态
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showFilterPanel, setShowFilterPanel] = useState(false);

  // 勾选状态
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [expandedIds, setExpandedIds] = useState<string[]>([]);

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
        // 默认展开所有
        const allIds = flattenDepartments(response.data).map(d => d.id);
        setExpandedIds(allIds);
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

  // 扁平化部门树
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

  // 过滤数据
  const filteredDepartments = useMemo(() => {
    const allDeps = flattenDepartments(departments);
    return allDeps.filter(dep => {
      const matchSearch = !searchText ||
        dep.name.toLowerCase().includes(searchText.toLowerCase()) ||
        (dep.code && dep.code.toLowerCase().includes(searchText.toLowerCase()));
      const matchStatus = statusFilter === 'all' ||
        (statusFilter === 'active' && dep.is_active) ||
        (statusFilter === 'inactive' && !dep.is_active);
      return matchSearch && matchStatus;
    });
  }, [departments, searchText, statusFilter]);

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

  // 批量删除
  const handleBatchDelete = async () => {
    if (selectedIds.length === 0) {
      alert('请先选择要删除的部门');
      return;
    }
    if (!window.confirm(`确定要删除选中的 ${selectedIds.length} 个部门吗？`)) {
      return;
    }
    try {
      for (const id of selectedIds) {
        await departmentApi.delete(id);
      }
      loadDepartments();
      setSelectedIds([]);
    } catch (error) {
      console.error('批量删除失败:', error);
      alert('批量删除失败，请重试');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateRequired(formData.name)) {
      alert('请填写部门名称');
      return;
    }

    if (editingDepartment && formData.parent_id === editingDepartment.id) {
      alert('不能将父部门设置为自己');
      return;
    }

    try {
      let response;
      if (editingDepartment) {
        response = await departmentApi.update(editingDepartment.id, formData);
      } else {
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

    const allDepartments = flattenDepartments(departments);
    const filterDepartments = editingDepartment
      ? allDepartments.filter(dep => dep.id !== editingDepartment.id)
      : allDepartments;

    filterDepartments.forEach(dep => {
      options.push({ value: dep.id, label: dep.name });
    });

    return options;
  };

  // 勾选处理
  const handleSelectAll = () => {
    if (selectedIds.length === filteredDepartments.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredDepartments.map(d => d.id));
    }
  };

  const handleSelect = (id: string) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  // 展开/折叠
  const toggleExpand = (id: string) => {
    setExpandedIds(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const isAllSelected = filteredDepartments.length > 0 && selectedIds.length === filteredDepartments.length;
  const isPartialSelected = selectedIds.length > 0 && selectedIds.length < filteredDepartments.length;

  // 重置过滤
  const handleResetFilter = () => {
    setSearchText('');
    setStatusFilter('all');
  };

  // 渲染树形结构
  const renderTree = (deps: Department[], level: number = 0) => {
    return deps.map((dept) => {
      const isSelected = selectedIds.includes(dept.id);
      const isExpanded = expandedIds.includes(dept.id);
      const hasChildren = dept.children && dept.children.length > 0;

      return (
        <div key={dept.id} className="tree-item">
          <div
            className={`tree-row ${isSelected ? 'selected' : ''}`}
            style={{ paddingLeft: `${level * 24 + 16}px` }}
          >
            <div className="tree-checkbox">
              <input
                type="checkbox"
                checked={isSelected}
                onChange={() => handleSelect(dept.id)}
                className="checkbox"
              />
            </div>
            <div className="tree-expand">
              {hasChildren && (
                <button className="expand-btn" onClick={() => toggleExpand(dept.id)}>
                  <ChevronRightIcon className={`w-4 h-4 ${isExpanded ? 'rotated' : ''}`} />
                </button>
              )}
            </div>
            <div className="tree-content">
              <span
                className="code-link"
                onClick={() => handleEdit(dept)}
              >
                {dept.code || '-'}
              </span>
              <span className="tree-name">{dept.name}</span>
              {dept.manager_name && (
                <span className="tree-manager">{dept.manager_name}</span>
              )}
            </div>
            <div className="tree-status">
              <span className={`status-badge ${dept.is_active ? 'active' : 'inactive'}`}>
                {dept.is_active ? '启用' : '禁用'}
              </span>
            </div>
          </div>
          {hasChildren && isExpanded && (
            <div className="tree-children">
              {renderTree(dept.children!, level + 1)}
            </div>
          )}
        </div>
      );
    });
  };

  return (
    <div className="department-page">
      {/* 工具栏 */}
      <div className="toolbar">
        <div className="toolbar-left">
          <button className="action-button" onClick={loadDepartments}>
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
              placeholder="搜索部门名称或编码..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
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
                onChange={(e) => setStatusFilter(e.target.value)}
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
                  <>已选<span className="count-selected">{selectedIds.length}</span>条，共{filteredDepartments.length}条</>
                ) : (
                  <>共{filteredDepartments.length}条</>
                )}
              </span>
            </div>
            <div className="tree-wrapper">
              <div className="tree-header">
                <div className="tree-header-row">
                  <div className="col-checkbox">
                    <input
                      type="checkbox"
                      checked={isAllSelected}
                      ref={input => {
                        if (input) input.indeterminate = isPartialSelected;
                      }}
                      onChange={handleSelectAll}
                      className="checkbox"
                    />
                  </div>
                  <div className="col-expand"></div>
                  <div className="col-code">编码</div>
                  <div className="col-name">部门名称</div>
                  <div className="col-manager">负责人</div>
                  <div className="col-status">状态</div>
                </div>
              </div>
              <div className="tree-body">
                {filteredDepartments.length === 0 ? (
                  <div className="empty-data">暂无数据</div>
                ) : (
                  renderTree(departments)
                )}
              </div>
            </div>
          </>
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
                <div className="form-row">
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
                <div className="form-group">
                  <label>描述</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={3}
                    placeholder="请输入描述"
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

export default DepartmentPage;
