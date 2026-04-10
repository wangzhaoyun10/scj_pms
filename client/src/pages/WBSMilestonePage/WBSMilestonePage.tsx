// WBS里程碑管理页面组件

import React, { useState, useEffect } from 'react';
import { Flag, Plus, Edit, Trash2 } from 'lucide-react';
import { WBSMilestone, WBSMilestoneFormData } from '@/types/wbs-milestone.types';
import { wbsMilestoneApi } from '@/api/wbs-milestone.api';
import { projectCategoryApi } from '@/api/services';
import BatchAddModal from './BatchAddModal';
import EditModal from './EditModal';
import TreeLayout from '@/components/layouts/TreeLayout/TreeLayout';
import { TreeNode } from '@/data/treeData';
import './WBSMilestonePage.css';

interface ProjectCategory {
  id: string;
  name: string;
  code: string;
  parent_id: string | null;
  is_active: boolean;
}

const WBSMilestonePage: React.FC = () => {
  // 状态管理
  const [selectedCategory, setSelectedCategory] = useState<TreeNode | null>(null);
  const [categories, setCategories] = useState<TreeNode[]>([]);
  const [milestones, setMilestones] = useState<WBSMilestone[]>([]);
  const [loading, setLoading] = useState(false);
  const [showBatchAddModal, setShowBatchAddModal] = useState(false);
  const [editingMilestone, setEditingMilestone] = useState<WBSMilestone | null>(null);

  // 生命周期
  useEffect(() => {
    loadCategories();
  }, []);

  useEffect(() => {
    if (selectedCategory) {
      loadMilestones(selectedCategory.id);
    }
  }, [selectedCategory]);

  // 数据加载
  const loadCategories = async () => {
    try {
      const data = await projectCategoryApi.getAll();
      // 转换为树状结构
      const treeData = buildTree(data);
      setCategories(treeData);
    } catch (error) {
      console.error('加载项目分类失败:', error);
    }
  };

  const buildTree = (data: ProjectCategory[]): TreeNode[] => {
    const rootItems = data.filter(item => !item.parent_id);
    return rootItems.map(root => ({
      id: root.id,
      name: root.name,
      icon: Flag,
      type: 'folder' as const,
      children: data
        .filter(item => item.parent_id === root.id)
        .map(child => ({
          id: child.id,
          name: child.name,
          icon: Flag,
          type: 'file' as const,
        })),
    }));
  };

  const loadMilestones = async (categoryId: string) => {
    setLoading(true);
    try {
      const response = await wbsMilestoneApi.getList(categoryId);
      if (response.success && response.data) {
        setMilestones(response.data);
      }
    } catch (error) {
      console.error('加载WBS里程碑失败:', error);
    } finally {
      setLoading(false);
    }
  };

  // CRUD操作
  const handleDelete = async (milestone: WBSMilestone) => {
    try {
      const response = await wbsMilestoneApi.delete(milestone.id);
      if (response.success) {
        if (selectedCategory) {
          loadMilestones(selectedCategory.id);
        }
      }
    } catch (error) {
      console.error('删除失败:', error);
    }
  };

  const handleToggleStatus = async (milestone: WBSMilestone) => {
    try {
      const response = await wbsMilestoneApi.toggleStatus(milestone.id);
      if (response.success) {
        if (selectedCategory) {
          loadMilestones(selectedCategory.id);
        }
      }
    } catch (error) {
      console.error('状态切换失败:', error);
    }
  };

  const handleBatchAdd = async (formData: WBSMilestoneFormData[]) => {
    if (!selectedCategory) {
      return;
    }

    try {
      const response = await wbsMilestoneApi.batchCreate({
        project_category_id: selectedCategory.id,
        milestones: formData,
      });

      if (response.success) {
        setShowBatchAddModal(false);
        loadMilestones(selectedCategory.id);
      }
    } catch (error) {
      console.error('批量添加失败:', error);
    }
  };

  const handleEdit = (milestone: WBSMilestone) => {
    setEditingMilestone(milestone);
  };

  const handleSaveEdit = async (id: string, formData: WBSMilestoneFormData) => {
    try {
      const response = await wbsMilestoneApi.update(id, formData);
      if (response.success && selectedCategory) {
        setEditingMilestone(null);
        loadMilestones(selectedCategory.id);
      }
    } catch (error) {
      console.error('编辑失败:', error);
    }
  };

  // 渲染右侧内容
  const renderContent = () => (
    <div className="wbs-milestone-content">
      {/* 页面头部 */}
      <div className="page-header">
        <div className="header-left">
          <Flag className="w-5 h-5" />
          <h2>WBS里程碑管理</h2>
        </div>
        <div className="header-right">
          <button 
            className="btn-primary" 
            onClick={() => setShowBatchAddModal(true)}
            disabled={!selectedCategory}
          >
            <Plus className="w-4 h-4" />
            批量新增
          </button>
        </div>
      </div>

      {/* 页面内容 */}
      <div className="page-content">
        {!selectedCategory ? (
          <div className="empty-hint">请从左侧选择项目分类</div>
        ) : loading ? (
          <div className="loading">加载中...</div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>排序</th>
                <th>WBS编号</th>
                <th>WBS里程碑</th>
                <th>需要项目评审</th>
                <th>需要外部会议</th>
                <th>启用</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {milestones.length === 0 ? (
                <tr>
                  <td colSpan={7} className="empty-data">
                    {selectedCategory.name}下暂无WBS里程碑
                  </td>
                </tr>
              ) : (
                milestones.map((milestone) => (
                  <tr key={milestone.id}>
                    <td>{milestone.sort_order}</td>
                    <td><span className="code-badge">{milestone.wbs_code || '-'}</span></td>
                    <td>{milestone.name}</td>
                    <td>
                      <span className={`status-badge ${milestone.has_stage_confirmation ? 'active' : 'inactive'}`}>
                        {milestone.has_stage_confirmation ? '是' : '否'}
                      </span>
                    </td>
                    <td>
                      <span className={`status-badge ${milestone.has_external_review ? 'active' : 'inactive'}`}>
                        {milestone.has_external_review ? '是' : '否'}
                      </span>
                    </td>
                    <td>
                      <button
                        className={`status-toggle ${milestone.is_active ? 'active' : 'inactive'}`}
                        onClick={() => handleToggleStatus(milestone)}
                      >
                        {milestone.is_active ? '启用' : '禁用'}
                      </button>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button className="btn-icon" onClick={() => handleEdit(milestone)} title="编辑">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="btn-icon btn-danger" onClick={() => handleDelete(milestone)} title="删除">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>

      {/* 批量新增弹窗 */}
      {showBatchAddModal && selectedCategory && (
        <BatchAddModal
          onClose={() => setShowBatchAddModal(false)}
          onSave={handleBatchAdd}
        />
      )}

      {/* 编辑弹窗 */}
      {editingMilestone && (
        <EditModal
          milestone={editingMilestone}
          onClose={() => setEditingMilestone(null)}
          onSave={handleSaveEdit}
        />
      )}
    </div>
  );

  return (
    <TreeLayout
      title="项目分类"
      treeData={categories}
      selectedNodeId={selectedCategory?.id}
      onNodeSelect={setSelectedCategory}
    >
      {renderContent()}
    </TreeLayout>
  );
};

export default WBSMilestonePage;
