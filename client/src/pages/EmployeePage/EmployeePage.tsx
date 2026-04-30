/**
 * 员工管理页面
 * 左侧显示部门结构树，右侧显示员工表格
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
import type { Employee, EmployeeFormData } from '@/types/base-data.types';
import { employeeApi } from '@/services/base-data.api';
import { validateRequired, validateEmail, validatePhone } from '@/utils/validators';
import { IDGenerators } from '@/utils/idGenerator';
import { departmentTreeData } from '@/data/treeData';
import { TreeNode } from '@/data/treeData';
import Pagination from '@/components/common/Pagination/Pagination';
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
    loadEmployees();
  }, [selectedDepartment]);

  const loadEmployees = async () => {
    setLoading(true);
    try {
      const response = await employeeApi.getList();
      if (response.success && response.data) {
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

  // 过滤数据
  const filteredData = useMemo(() => {
    return employees.filter(item => {
      const matchSearch = !searchText ||
        item.name.toLowerCase().includes(searchText.toLowerCase()) ||
        item.code.toLowerCase().includes(searchText.toLowerCase());
      const matchStatus = statusFilter === 'all' ||
        (statusFilter === 'active' && item.is_active) ||
        (statusFilter === 'inactive' && !item.is_active);
      return matchSearch && matchStatus;
    });
  }, [employees, searchText, statusFilter]);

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
    if (!selectedDepartment) {
      alert('请先选择部门');
      return;
    }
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

  // 批量删除
  const handleBatchDelete = async () => {
    if (selectedIds.length === 0) {
      alert('请先选择要删除的员工');
      return;
    }
    if (!window.confirm(`确定要删除选中的 ${selectedIds.length} 个员工吗？`)) {
      return;
    }
    try {
      for (const id of selectedIds) {
        await employeeApi.delete(id);
      }
      loadEmployees();
      setSelectedIds([]);
    } catch (error) {
      console.error('批量删除失败:', error);
      alert('批量删除失败，请重试');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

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
        const response = await employeeApi.update(editingEmployee.id, formData);
        if (response.success) {
          setShowModal(false);
          await loadEmployees();
        }
      } else {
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
    const isSelected = selectedDepartment?.id === node.id;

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
              setSelectedDepartment(node);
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

  return (
    <div className="employee-page">
      {/* 工具栏 */}
      <div className="toolbar">
        <div className="toolbar-left">
          <button className="action-button" onClick={loadEmployees}>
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
            disabled={!selectedDepartment}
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
              placeholder="搜索员工姓名或工号..."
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
                <option value="active">在职</option>
                <option value="inactive">离职</option>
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
          {departmentTreeData.map(node => renderTreeNode(node))}
        </div>

        {/* 右侧：数据表格 */}
        <div className="table-panel">
          {loading ? (
            <div className="loading">加载中...</div>
          ) : !selectedDepartment ? (
            <div className="empty-hint">请从左侧选择部门</div>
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
                      <th>工号</th>
                      <th>姓名</th>
                      <th>职位</th>
                      <th>邮箱</th>
                      <th>电话</th>
                      <th>状态</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedData.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="empty-data">暂无数据</td>
                      </tr>
                    ) : (
                      paginatedData.map((employee) => {
                        const isSelected = selectedIds.includes(employee.id);
                        return (
                          <tr key={employee.id} className={isSelected ? 'selected' : ''}>
                            <td className="col-checkbox">
                              <input
                                type="checkbox"
                                checked={isSelected}
                                onChange={() => handleSelect(employee.id)}
                                className="checkbox"
                              />
                            </td>
                            <td>
                              <span className="code-link" onClick={() => handleEdit(employee)}>
                                {employee.code}
                              </span>
                            </td>
                            <td>{employee.name}</td>
                            <td>{employee.position || '-'}</td>
                            <td>{employee.email || '-'}</td>
                            <td>{employee.phone || '-'}</td>
                            <td>
                              <span className={`status-badge ${employee.is_active ? 'active' : 'inactive'}`}>
                                {employee.is_active ? '在职' : '离职'}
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
              <h3>{editingEmployee ? '编辑员工' : '新增员工'}</h3>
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
                <div className="form-row">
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
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={formData.is_active}
                        onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                      />
                      在职
                    </label>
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

export default EmployeePage;
