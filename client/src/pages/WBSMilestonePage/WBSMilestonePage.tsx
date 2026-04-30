// WBS里程碑管理页面组件
// 按照标准列表界面规范重构（带树形结构）

import React, { useState, useEffect, useMemo } from 'react';
import {
  Flag,
  Plus,
  Trash2,
  SearchIcon,
  FilterIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  RefreshCwIcon,
  DownloadIcon,
  ChevronRightIcon,
} from 'lucide-react';
import { WBSMilestone, WBSMilestoneFormData } from '@/types/wbs-milestone.types';
import { wbsMilestoneApi } from '@/api/wbs-milestone.api';
import { projectCategoryApi } from '@/api/services';
import BatchAddModal from './BatchAddModal';
import EditModal from './EditModal';
import Pagination from '@/components/common/Pagination/Pagination';
import './WBSMilestonePage.css';

interface ProjectCategory {
  id: string;
  name: string;
  code: string;
  parent_id: string | null;
  is_active: boolean;
}

interface TreeNode {
  id: string;
  name: string;
  children?: TreeNode[];
}

const WBSMilestonePage: React.FC = () => {
  // 状态管理
  const [selectedCategory, setSelectedCategory] = useState<TreeNode | null>(null);
  const [categories, setCategories] = useState<TreeNode[]>([]);
  const [milestones, setMilestones] = useState<WBSMilestone[]>([]);
  const [loading, setLoading] = useState(false);
  const [showBatchAddModal, setShowBatchAddModal] = useState(false);
  const [editingMilestone, setEditingMilestone] = useState<WBSMilestone | null>(null);

  // 搜索和过滤状态
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showFilterPanel, setShowFilterPanel] = useState(false);

  // 分页和勾选状态
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // 树形展开状态
  const [expandedNodes, setExpandedNodes] = useState<string[]>([]);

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
      const data = await projectCategoryApi.getTree();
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
      children: data
        .filter(item => item.parent_id === root.id)
        .map(child => ({
          id: child.id,
          name: child.name,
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

  // 过滤数据
  const filteredData = useMemo(() => {
    return milestones.filter(item => {
      const matchSearch = !searchText ||
        item.name.toLowerCase().includes(searchText.toLowerCase()) ||
        (item.wbs_code && item.wbs_code.toLowerCase().includes(searchText.toLowerCase()));
      const matchStatus = statusFilter === 'all' ||
        (statusFilter === 'active' && item.is_active) ||
        (statusFilter === 'inactive' && !item.is_active);
      return matchSearch && matchStatus;
    });
  }, [milestones, searchText, statusFilter]);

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

  // 树形节点展开/折叠
  const toggleNode = (id: string) => {
    setExpandedNodes(prev =>
      prev.includes(id) ? prev.filter(n => n !== id) : [...prev, id]
    );
  };

  // 批量删除
  const handleBatchDelete = async () => {
    if (selectedIds.length === 0) {
      alert('请先选择要删除的里程碑');
      return;
    }
    if (!window.confirm(`确定要删除选中的 ${selectedIds.length} 个里程碑吗？`)) {
      return;
    }
    try {
      for (const id of selectedIds) {
        await wbsMilestoneApi.delete(id);
      }
      if (selectedCategory) {
        loadMilestones(selectedCategory.id);
      }
      setSelectedIds([]);
    } catch (error) {
      console.error('批量删除失败:', error);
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
    const isSelected = selectedCategory?.id === node.id;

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
              setSelectedCategory(node);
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
    <div className="wbs-milestone-page">
      {/* 工具栏 */}
      <div className="toolbar">
        <div className="toolbar-left">
          <button className="action-button">
            <RefreshCwIcon className="w-4 h-4" />
            <span>刷新</span>
          </button>
          <button className="action-button">
            <DownloadIcon className="w-4 h-4" />
            <span>导出</span>
          </button>
          <button
            className="btn-primary"
            onClick={() => setShowBatchAddModal(true)}
            disabled={!selectedCategory}
          >
            <Plus className="w-4 h-4" />
            <span>新增</span>
          </button>
          {selectedIds.length > 0 && (
            <button className="action-button" onClick={handleBatchDelete}>
              <Trash2 className="w-4 h-4" />
              <span>删除 ({selectedIds.length})</span>
            </button>
          )}
        </div>
        <div className="toolbar-right">
          <div className="search-box">
            <SearchIcon className="w-4 h-4" />
            <input
              type="text"
              placeholder="搜索里程碑名称或编号..."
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

      {/* 树形结构 + 表格 */}
      <div className="tree-table-layout">
        {/* 左侧：树形结构 */}
        <div className="tree-panel">
          {categories.map(cat => renderTreeNode(cat))}
        </div>

        {/* 右侧：数据表格 */}
        <div className="table-panel">
          {loading ? (
            <div className="loading">加载中...</div>
          ) : !selectedCategory ? (
            <div className="empty-hint">请从左侧选择项目分类</div>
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
                      <th>WBS编号</th>
                      <th>WBS里程碑</th>
                      <th>标的物</th>
                      <th>需要内部评审</th>
                      <th>需要外部会议</th>
                      <th>状态</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedData.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="empty-data">暂无数据</td>
                      </tr>
                    ) : (
                      paginatedData.map((milestone) => {
                        const isSelected = selectedIds.includes(milestone.id);
                        return (
                          <tr key={milestone.id} className={isSelected ? 'selected' : ''}>
                            <td className="col-checkbox">
                              <input
                                type="checkbox"
                                checked={isSelected}
                                onChange={() => handleSelect(milestone.id)}
                                className="checkbox"
                              />
                            </td>
                            <td>
                              <span className="code-link" onClick={() => handleEdit(milestone)}>
                                {milestone.wbs_code || '-'}
                              </span>
                            </td>
                            <td>{milestone.name}</td>
                            <td>{milestone.deliverable || '-'}</td>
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
};

export default WBSMilestonePage;
