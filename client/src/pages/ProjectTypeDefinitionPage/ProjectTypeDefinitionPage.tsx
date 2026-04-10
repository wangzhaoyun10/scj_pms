/**
 * 项目类型定义页面
 * 使用统一UI规范，移除飞书组件
 */

import React, { useState } from 'react';
import { TagIcon, PlusIcon, EditIcon, Trash2Icon, SaveIcon, XIcon } from 'lucide-react';
import './ProjectTypeDefinitionPage.css';

interface ProjectType {
  id: string;
  category: string;
  type: string;
  description?: string;
  status: 'active' | 'inactive';
}

interface EditingData {
  category: string;
  type: string;
  description: string;
}

const ProjectTypeDefinitionPage: React.FC = () => {
  const [data, setData] = useState<ProjectType[]>([
    { id: '1', category: '软件开发类', type: '智慧城市', description: '智慧城市建设项目', status: 'active' },
    { id: '2', category: '软件开发类', type: '企业信息化', description: '企业信息化建设项目', status: 'active' },
    { id: '3', category: '系统集成类', type: '数据中心', description: '数据中心建设项目', status: 'active' },
    { id: '4', category: '规划设计类', type: '城市规划', description: '城市规划项目', status: 'active' },
    { id: '5', category: '规划设计类', type: '交通规划', description: '交通规划项目', status: 'active' },
    { id: '6', category: '工程实施类', type: '市政工程', description: '市政工程项目', status: 'active' },
    { id: '7', category: '工程实施类', type: '交通工程', description: '交通工程项目', status: 'active' },
    { id: '8', category: '咨询服务类', type: '管理咨询', description: '管理咨询项目', status: 'active' },
    { id: '9', category: '咨询服务类', type: '技术咨询', description: '技术咨询项目', status: 'active' },
    { id: '10', category: '运营/运维类', type: '系统运维', description: '系统运维服务', status: 'active' },
  ]);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingData, setEditingData] = useState<EditingData>({
    category: '',
    type: '',
    description: '',
  });
  const [showAddForm, setShowAddForm] = useState(false);

  // 按大类分组统计
  const groupedStats = data.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = 0;
    }
    acc[item.category]++;
    return acc;
  }, {} as Record<string, number>);

  const handleAdd = () => {
    setShowAddForm(true);
    setEditingData({ category: '', type: '', description: '' });
  };

  const handleEdit = (item: ProjectType) => {
    setEditingId(item.id);
    setEditingData({
      category: item.category,
      type: item.type,
      description: item.description || '',
    });
  };

  const handleSave = (id: string | null) => {
    if (!editingData.category.trim() || !editingData.type.trim()) {
      alert('请填写项目类别和类型');
      return;
    }

    if (id) {
      // 编辑
      setData(data.map(item =>
        item.id === id
          ? { ...item, ...editingData }
          : item
      ));
      setEditingId(null);
    } else {
      // 新增
      const newItem: ProjectType = {
        id: Date.now().toString(),
        ...editingData,
        status: 'active',
      };
      setData([...data, newItem]);
      setShowAddForm(false);
    }
    setEditingData({ category: '', type: '', description: '' });
  };

  const handleCancel = () => {
    setEditingId(null);
    setShowAddForm(false);
    setEditingData({ category: '', type: '', description: '' });
  };

  const handleDelete = (id: string) => {
    if (!window.confirm('确定要删除该项目类型吗？')) {
      return;
    }
    setData(data.filter(item => item.id !== id));
  };

  const handleToggleStatus = (id: string) => {
    setData(data.map(item =>
      item.id === id
        ? { ...item, status: item.status === 'active' ? 'inactive' : 'active' }
        : item
    ));
  };

  const isEditing = (id: string) => editingId === id;

  return (
    <div className="project-type-page base-data-page">
      {/* 页面头部 */}
      <div className="page-header">
        <div className="header-left">
          <TagIcon className="w-5 h-5" />
          <h2>项目类型定义</h2>
        </div>
        <button className="btn-primary" onClick={handleAdd}>
          <PlusIcon className="w-4 h-4" />
          新增类型
        </button>
      </div>

      {/* 页面内容 */}
      <div className="page-content">
        {/* 统计卡片 */}
        <div className="stats-grid">
          {Object.entries(groupedStats).map(([category, count]) => (
            <div key={category} className="stat-card">
              <div className="stat-icon">
                <TagIcon className="w-5 h-5" />
              </div>
              <div className="stat-content">
                <div className="stat-value">{count}</div>
                <div className="stat-label">{category}</div>
              </div>
            </div>
          ))}
        </div>

        {/* 新增表单 */}
        {showAddForm && (
          <div className="form-card">
            <h3 className="form-title">新增项目类型</h3>
            <div className="form-row">
              <div className="form-group">
                <label>项目类别 *</label>
                <input
                  type="text"
                  value={editingData.category}
                  onChange={(e) => setEditingData({ ...editingData, category: e.target.value })}
                  placeholder="请输入项目类别"
                />
              </div>
              <div className="form-group">
                <label>项目类型 *</label>
                <input
                  type="text"
                  value={editingData.type}
                  onChange={(e) => setEditingData({ ...editingData, type: e.target.value })}
                  placeholder="请输入项目类型"
                />
              </div>
            </div>
            <div className="form-group">
              <label>描述</label>
              <textarea
                value={editingData.description}
                onChange={(e) => setEditingData({ ...editingData, description: e.target.value })}
                rows={3}
                placeholder="请输入描述"
              />
            </div>
            <div className="form-actions">
              <button className="btn-secondary" onClick={handleCancel}>
                <XIcon className="w-4 h-4" />
                取消
              </button>
              <button className="btn-primary" onClick={() => handleSave(null)}>
                <SaveIcon className="w-4 h-4" />
                保存
              </button>
            </div>
          </div>
        )}

        {/* 项目类型列表 */}
        <table className="data-table">
          <thead>
            <tr>
              <th>项目类别</th>
              <th>项目类型</th>
              <th>描述</th>
              <th>状态</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr key={item.id}>
                {isEditing(item.id) ? (
                  <>
                    <td>
                      <input
                        type="text"
                        value={editingData.category}
                        onChange={(e) => setEditingData({ ...editingData, category: e.target.value })}
                        className="inline-input"
                      />
                    </td>
                    <td>
                      <input
                        type="text"
                        value={editingData.type}
                        onChange={(e) => setEditingData({ ...editingData, type: e.target.value })}
                        className="inline-input"
                      />
                    </td>
                    <td>
                      <input
                        type="text"
                        value={editingData.description}
                        onChange={(e) => setEditingData({ ...editingData, description: e.target.value })}
                        className="inline-input"
                      />
                    </td>
                    <td>
                      <span className={`status-badge ${item.status === 'active' ? 'active' : 'inactive'}`}>
                        {item.status === 'active' ? '启用' : '禁用'}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button className="btn-primary" onClick={() => handleSave(item.id)}>
                          <SaveIcon className="w-4 h-4" />
                        </button>
                        <button className="btn-secondary" onClick={handleCancel}>
                          <XIcon className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </>
                ) : (
                  <>
                    <td>
                      <span className="category-badge">{item.category}</span>
                    </td>
                    <td>{item.type}</td>
                    <td>{item.description || '-'}</td>
                    <td>
                      <button
                        className={`status-toggle ${item.status === 'active' ? 'active' : 'inactive'}`}
                        onClick={() => handleToggleStatus(item.id)}
                      >
                        {item.status === 'active' ? '启用' : '禁用'}
                      </button>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button className="btn-icon" onClick={() => handleEdit(item)} title="编辑">
                          <EditIcon className="w-4 h-4" />
                        </button>
                        <button className="btn-icon btn-danger" onClick={() => handleDelete(item.id)} title="删除">
                          <Trash2Icon className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>

        {data.length === 0 && (
          <div className="empty-state">
            <TagIcon className="w-12 h-12" />
            <p>暂无项目类型，点击"新增类型"开始添加</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectTypeDefinitionPage;
