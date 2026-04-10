/**
 * 费用项目管理页面
 */

import React, { useState, useEffect } from 'react';
import { TagIcon, PlusIcon, EditIcon, Trash2Icon } from 'lucide-react';
import { expenseItemApi, ExpenseItem, ExpenseItemFormData } from '@/api/expense-item.api';
import './CostItemPage.css';

const CostItemPage: React.FC = () => {
  const [items, setItems] = useState<ExpenseItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState<ExpenseItem | null>(null);
  const [formData, setFormData] = useState<ExpenseItemFormData>({
    name: '',
    category: '人工',
    code: '',
    unit: '',
    description: '',
    sort_order: 0,
    is_active: true,
  });

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    setLoading(true);
    try {
      const response = await expenseItemApi.getList();
      if (response.success && response.data) {
        setItems(response.data);
      }
    } catch (error) {
      console.error('加载费用项目失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    setEditingItem(null);
    setFormData({
      name: '',
      category: '人工',
      code: '',
      unit: '',
      description: '',
      sort_order: 0,
      is_active: true,
    });
    setShowModal(true);
  };

  const handleEdit = (item: CostItem) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      category: item.category,
      code: item.code || '',
      unit: item.unit,
      description: item.description || '',
      sort_order: item.sort_order,
      is_active: item.is_active,
    });
    setShowModal(true);
  };

  const handleDelete = async (item: CostItem) => {
    if (!window.confirm(`确定要删除"${item.name}"吗?`)) {
      return;
    }
    try {
      const response = await expenseItemApi.delete(item.id);
      if (response.success) {
        loadItems();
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
      alert('请填写名称');
      return;
    }

    try {
      let response;
      if (editingItem) {
        response = await expenseItemApi.update(editingItem.id, formData);
      } else {
        // 新增 - 使用统一ID生成工具
        response = await expenseItemApi.create({
          ...formData,
          id: IDGenerators.costProject(),
        });
      }

      if (response.success) {
        setShowModal(false);
        loadItems();
      } else {
        alert(response.error || '保存失败');
      }
    } catch (error) {
      console.error('保存失败:', error);
      alert('保存失败，请稍后重试');
    }
  };

  const getCategoryColor = (category: CostItemCategory) => {
    switch (category) {
      case '人工':
        return 'category-labor';
      case '费用':
        return 'category-expense';
      case '采购':
        return 'category-procurement';
      default:
        return '';
    }
  };

  return (
    <div className="cost-item-page base-data-page">
      {/* 页面头部 */}
      <div className="page-header">
        <div className="header-left">
          <TagIcon className="w-5 h-5" />
          <h2>费用项目管理</h2>
        </div>
        <button className="btn-primary" onClick={handleAdd}>
          <PlusIcon className="w-4 h-4" />
          新增项目
        </button>
      </div>

      {/* 页面内容 */}
      <div className="page-content">
        {loading ? (
          <div className="loading">加载中...</div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>排序</th>
                <th>名称</th>
                <th>编码</th>
                <th>状态</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td>{item.sort_order}</td>
                  <td>{item.name}</td>
                  <td><span className="code-badge">{item.code || '-'}</span></td>
                  <td>
                    <span className={`status-badge ${item.is_active ? 'active' : 'inactive'}`}>
                      {item.is_active ? '启用' : '禁用'}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn-icon" onClick={() => handleEdit(item)} title="编辑">
                        <EditIcon className="w-4 h-4" />
                      </button>
                      <button className="btn-icon btn-danger" onClick={() => handleDelete(item)} title="删除">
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

      {/* 新增/编辑弹窗 */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editingItem ? '编辑费用项目' : '新增费用项目'}</h3>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label>名称 *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="请输入名称"
                  />
                </div>
                <div className="form-group">
                  <label>编码</label>
                  <input
                    type="text"
                    value={formData.code}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                    placeholder="请输入编码"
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

export default CostItemPage;
