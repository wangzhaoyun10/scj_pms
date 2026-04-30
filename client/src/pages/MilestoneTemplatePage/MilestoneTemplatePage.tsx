/**
 * WBS里程碑管理页面
 * 左侧显示项目分类树状结构，右侧显示里程碑模板列表
 * 动态获取项目分类数据
 */

import React, { useState, useEffect } from 'react';
import { FlagIcon, PlusIcon, EditIcon, Trash2Icon } from 'lucide-react';
import type { MilestoneTemplate, MilestoneTemplateFormData } from '@/types/base-data.types';
import { milestoneTemplateApi } from '@/services/base-data.api';
import { projectCategoryApi } from '@/api/services';
import { validateRequired, validatePositiveInteger } from '@/utils/validators';
import { IDGenerators } from '@/utils/idGenerator';
import TreeLayout from '@/components/layouts/TreeLayout/TreeLayout';
import { TreeNode } from '@/data/treeData';
import './MilestoneTemplatePage.css';

const MilestoneTemplatePage: React.FC = () => {
  const [templates, setTemplates] = useState<MilestoneTemplate[]>([]);
  const [categories, setCategories] = useState<TreeNode[]>([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState<MilestoneTemplate | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<TreeNode | null>(null);
  const [formData, setFormData] = useState<MilestoneTemplateFormData>({
    name: '',
    wbs_code: '',
    deliverable: '',
    duration_days: 1,
    has_stage_confirmation: false,
    has_external_review: false,
    sort_order: 0,
    is_active: true,
  });

  useEffect(() => {
    loadCategories();
  }, []);

  useEffect(() => {
    loadTemplates();
  }, [selectedCategory]);

  const loadCategories = async () => {
    try {
      const data = await projectCategoryApi.getTree();
      // 转换为树状结构
      const treeData = buildTree(data);
      setCategories(treeData);
    } catch (error) {
      console.error('加载项目分类失败:', error);
    }
  };

  const buildTree = (data: any[]): TreeNode[] => {
    const rootItems = data.filter(item => !item.parent_id);
    return rootItems.map(root => ({
      id: root.id,
      name: root.name,
      icon: FlagIcon,
      type: 'folder' as const,
      children: data
        .filter(item => item.parent_id === root.id)
        .map(child => ({
          id: child.id,
          name: child.name,
          icon: FlagIcon,
          type: 'file' as const,
        })),
    }));
  };

  const loadTemplates = async () => {
    setLoading(true);
    try {
      const response = await milestoneTemplateApi.getList();
      if (response.success && response.data) {
        // 如果选择了分类，过滤出该分类的模板
        const filteredData = selectedCategory
          ? response.data.filter(template => template.category_id === selectedCategory.id)
          : response.data;
        setTemplates(filteredData);
      }
    } catch (error) {
      console.error('加载里程碑模板失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    setEditingTemplate(null);
    setFormData({
      name: '',
      wbs_code: '',
      deliverable: '',
      duration_days: 1,
      has_stage_confirmation: false,
      has_external_review: false,
      sort_order: 0,
      is_active: true,
    });
    setShowModal(true);
  };

  const handleEdit = (template: MilestoneTemplate) => {
    setEditingTemplate(template);
    setFormData({
      name: template.name,
      wbs_code: template.wbs_code,
      deliverable: template.deliverable,
      duration_days: template.duration_days,
      has_stage_confirmation: template.has_stage_confirmation,
      has_external_review: template.has_external_review,
      sort_order: template.sort_order,
      is_active: template.is_active,
    });
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('确定要删除这个里程碑模板吗？')) {
      return;
    }

    try {
      const response = await milestoneTemplateApi.delete(id);
      if (response.success) {
        await loadTemplates();
      }
    } catch (error) {
      console.error('删除里程碑模板失败:', error);
      alert('删除失败，请重试');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // 确保有选中的项目分类
    if (!selectedCategory) {
      alert('请先选择项目分类');
      return;
    }

    // 验证
    const errors = {
      name: validateRequired(formData.name, '里程碑名称'),
      wbs_code: validateRequired(formData.wbs_code, 'WBS编码'),
      duration_days: validatePositiveInteger(formData.duration_days, '工期天数'),
    };

    if (errors.name || errors.wbs_code || errors.duration_days) {
      alert(Object.values(errors).filter(Boolean).join('\n'));
      return;
    }

    try {
      if (editingTemplate) {
        // 更新
        const response = await milestoneTemplateApi.update(editingTemplate.id, formData);
        if (response.success) {
          setShowModal(false);
          await loadTemplates();
        }
      } else {
        // 新增 - 使用统一ID生成工具
        const response = await milestoneTemplateApi.create({
          ...formData,
          id: IDGenerators.milestone(),
          category_id: selectedCategory.id,
        });
        if (response.success) {
          setShowModal(false);
          await loadTemplates();
        }
      }
    } catch (error) {
      console.error('保存WBS里程碑失败:', error);
      alert('保存失败，请重试');
    }
  };

  return (
    <TreeLayout
      title="WBS里程碑管理"
      treeData={categories}
      selectedNodeId={selectedCategory?.id}
      onNodeSelect={setSelectedCategory}
      treeTitle="项目分类"
      actionButton={
        <button className="action-button primary" onClick={handleAdd}>
          <PlusIcon className="w-4 h-4" />
          批量新增
        </button>
      }
    >
      {loading ? (
        <div className="loading">加载中...</div>
      ) : (
        <div className="template-list">
          {selectedCategory ? (
            <div className="category-info">
              <div className="category-info-header">
                <FlagIcon className="w-5 h-5" />
                <span className="category-name">{selectedCategory.name}</span>
              </div>
              <p className="category-description">该分类下的WBS里程碑列表</p>
            </div>
          ) : (
            <div className="empty-state">
              <FlagIcon className="w-12 h-12" />
              <p>请从左侧选择一个项目分类</p>
              <p className="empty-hint">选择后将显示该分类下的里程碑模板</p>
            </div>
          )}

          {selectedCategory && templates.length > 0 && (
            <div className="milestone-table-container">
              <table className="milestone-table">
                <thead>
                  <tr>
                    <th>序号</th>
                    <th>WBS编码</th>
                    <th>里程碑名称</th>
                    <th>交付成果</th>
                    <th>工期(天)</th>
                    <th>阶段确认</th>
                    <th>外部评审</th>
                    <th>状态</th>
                    <th>操作</th>
                  </tr>
                </thead>
                <tbody>
                  {templates.map((template, index) => (
                    <tr key={template.id}>
                      <td>{index + 1}</td>
                      <td>{template.wbs_code}</td>
                      <td>{template.name}</td>
                      <td>{template.deliverable || '-'}</td>
                      <td>{template.duration_days}</td>
                      <td>{template.has_stage_confirmation ? '是' : '否'}</td>
                      <td>{template.has_external_review ? '是' : '否'}</td>
                      <td>
                        <span className={`status-badge ${template.is_active ? 'active' : 'inactive'}`}>
                          {template.is_active ? '启用' : '禁用'}
                        </span>
                      </td>
                      <td>
                        <div className="table-actions">
                          <button
                            className="table-action-btn edit"
                            onClick={() => handleEdit(template)}
                            title="编辑"
                          >
                            <EditIcon className="w-4 h-4" />
                          </button>
                          <button
                            className="table-action-btn delete"
                            onClick={() => handleDelete(template.id)}
                            title="删除"
                          >
                            <Trash2Icon className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {selectedCategory && templates.length === 0 && (
            <div className="empty-state">
              <FlagIcon className="w-12 h-12" />
              <p>该分类下暂无WBS里程碑</p>
              <button className="action-button primary" onClick={handleAdd}>
                <PlusIcon className="w-4 h-4" />
                批量新增
              </button>
            </div>
          )}
        </div>
      )}

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingTemplate ? '编辑里程碑模板' : '新增里程碑模板'}</h2>
              <button className="close-button" onClick={() => setShowModal(false)}>&times;</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label>模板名称 *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="请输入模板名称"
                  />
                </div>
                <div className="form-group">
                  <label>WBS编码 *</label>
                  <input
                    type="text"
                    value={formData.wbs_code}
                    onChange={(e) => setFormData({ ...formData, wbs_code: e.target.value })}
                    placeholder="请输入WBS编码"
                  />
                </div>
                <div className="form-group">
                  <label>交付物</label>
                  <textarea
                    value={formData.deliverable}
                    onChange={(e) => setFormData({ ...formData, deliverable: e.target.value })}
                    placeholder="请输入交付物描述"
                    rows={3}
                  />
                </div>
                <div className="form-group">
                  <label>工期天数 *</label>
                  <input
                    type="number"
                    min="1"
                    value={formData.duration_days}
                    onChange={(e) => setFormData({ ...formData, duration_days: parseInt(e.target.value) || 1 })}
                  />
                </div>
                <div className="form-group">
                  <label>排序</label>
                  <input
                    type="number"
                    min="0"
                    value={formData.sort_order}
                    onChange={(e) => setFormData({ ...formData, sort_order: parseInt(e.target.value) || 0 })}
                  />
                </div>
                <div className="form-group checkbox-group">
                  <label>
                    <input
                      type="checkbox"
                      checked={formData.has_stage_confirmation}
                      onChange={(e) => setFormData({ ...formData, has_stage_confirmation: e.target.checked })}
                    />
                    需要阶段确认
                  </label>
                  <label>
                    <input
                      type="checkbox"
                      checked={formData.has_external_review}
                      onChange={(e) => setFormData({ ...formData, has_external_review: e.target.checked })}
                    />
                    需要外部评审
                  </label>
                  <label>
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

export default MilestoneTemplatePage;
