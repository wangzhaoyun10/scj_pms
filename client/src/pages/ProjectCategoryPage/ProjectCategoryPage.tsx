/**
 * 项目分类管理页面
 * 使用表格显示项目分类数据
 * 对接后端API
 */

import React, { useState, useEffect } from 'react';
import { PlusIcon, EditIcon, Trash2Icon, SearchIcon } from 'lucide-react';
import { projectCategoryApi, ProjectCategory } from '@/api/services';
import './ProjectCategoryPage.css';

const ProjectCategoryPage: React.FC = () => {
  const [categories, setCategories] = useState<ProjectCategory[]>([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState<ProjectCategory | null>(null);
  const [searchText, setSearchText] = useState('');
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    parent_id: '',
    status: 'active' as 'active' | 'inactive',
    description: '',
  });

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    setLoading(true);
    try {
      const data = await projectCategoryApi.getAll({ search: searchText });
      // 确保data是数组且不包含null元素
      const validData = Array.isArray(data) ? data.filter(item => item && item.id) : [];
      setCategories(validData);
    } catch (error) {
      console.error('加载项目分类数据失败:', error);
      // 不显示错误提示，静默处理
      setCategories([]);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    setEditingCategory(null);
    setFormData({
      code: '',
      name: '',
      parent_id: '',
      status: 'active',
      description: '',
    });
    setShowModal(true);
  };

  const handleEdit = (category: ProjectCategory) => {
    setEditingCategory(category);
    setFormData({
      code: category.code,
      name: category.name,
      parent_id: category.parent_id || '',
      status: category.status,
      description: category.description,
    });
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('确定要删除这个项目分类吗？')) {
      return;
    }

    try {
      await projectCategoryApi.delete(id);
      setCategories(categories.filter(cat => cat.id !== id));
    } catch (error) {
      console.error('删除项目分类失败:', error);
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
      if (editingCategory) {
        // 更新
        const updated = await projectCategoryApi.update(editingCategory.id, formData);
        setCategories(categories.map(cat =>
          cat.id === editingCategory.id ? updated : cat
        ));
      } else {
        // 新增 - 生成唯一ID
        const newId = `cat-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        const newCategory = await projectCategoryApi.create({
          ...formData,
          id: newId,
          parent_id: formData.parent_id || null,
        });
        setCategories([...categories, newCategory]);
      }
      setShowModal(false);
      // 重新加载数据以确保同步
      await loadCategories();
    } catch (error) {
      console.error('保存项目分类失败:', error);
      alert('保存失败，请重试');
    }
  };

  // 筛选数据
  const filteredCategories = categories.filter(cat => {
    // 确保cat不为null或undefined
    if (!cat) return false;
    
    return (cat.code && cat.code.toLowerCase().includes(searchText.toLowerCase())) ||
           (cat.name && cat.name.toLowerCase().includes(searchText.toLowerCase())) ||
           (cat.parent_name && cat.parent_name.toLowerCase().includes(searchText.toLowerCase()));
  });

  // 获取父级分类选项（只包含大类）
  const parentOptions = categories.filter(cat => cat && !cat.parent_id);

  return (
    <div className="project-category-page">
      <div className="page-header">
        <h1 className="page-title">项目分类管理</h1>
        <button className="btn-primary" onClick={handleAdd}>
          <PlusIcon className="w-4 h-4" />
          新增分类
        </button>
      </div>

      <div className="filter-bar">
        <div className="search-box">
          <SearchIcon className="w-4 h-4" />
          <input
            type="text"
            placeholder="搜索分类编码、名称或父级分类..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
        </div>
      </div>

      <div className="data-card">
        <div className="card-header">
          <span className="data-count">共 {filteredCategories.length} 条数据</span>
        </div>

        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>分类编码</th>
                <th>分类名称</th>
                <th>父级分类</th>
                <th>状态</th>
                <th>描述</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6} className="loading-cell">加载中...</td>
                </tr>
              ) : filteredCategories.length === 0 ? (
                <tr>
                  <td colSpan={6} className="empty-cell">暂无数据</td>
                </tr>
              ) : (
                filteredCategories.map(category => (
                  <tr key={category.id} className="data-row">
                    <td className="col-code">{category.code}</td>
                    <td className="col-name">{category.name}</td>
                    <td className="col-parent">{category.parent_name}</td>
                    <td className="col-status">
                      <span className={`status-badge ${category.status}`}>
                        {category.status === 'active' ? '启用' : '禁用'}
                      </span>
                    </td>
                    <td className="col-description">{category.description || '-'}</td>
                    <td className="col-actions">
                      <button
                        className="action-btn edit"
                        onClick={() => handleEdit(category)}
                        title="编辑"
                      >
                        <EditIcon className="w-4 h-4" />
                      </button>
                      <button
                        className="action-btn delete"
                        onClick={() => handleDelete(category.id)}
                        title="删除"
                      >
                        <Trash2Icon className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingCategory ? '编辑项目分类' : '新增项目分类'}</h2>
              <button className="close-button" onClick={() => setShowModal(false)}>&times;</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-row">
                  <div className="form-group">
                    <label>分类编码 <span className="required">*</span></label>
                    <input
                      type="text"
                      value={formData.code}
                      onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                      placeholder="请输入分类编码"
                    />
                  </div>
                  <div className="form-group">
                    <label>分类名称 <span className="required">*</span></label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="请输入分类名称"
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>父级分类</label>
                    <select
                      value={formData.parent_id}
                      onChange={(e) => setFormData({ ...formData, parent_id: e.target.value })}
                    >
                      <option value="">无（作为大类）</option>
                      {parentOptions.map(opt => (
                        <option key={opt.id} value={opt.id}>{opt.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>状态</label>
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value as 'active' | 'inactive' })}
                    >
                      <option value="active">启用</option>
                      <option value="inactive">禁用</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label>描述</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="请输入分类描述"
                    rows={3}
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

export default ProjectCategoryPage;
