/**
 * 标准毛利率管理页面
 * 全屏表格显示，包含项目大类和项目小类列
 */

import React, { useState, useEffect } from 'react';
import { TrendingUpIcon, PlusIcon, EditIcon, Trash2Icon } from 'lucide-react';
import type { StandardProfitRate, ProfitRateFormData } from '@/types/base-data.types';
import { profitRateApi } from '@/services/base-data.api';
import { projectCategoryApi } from '@/api/services';
import { IDGenerators } from '@/utils/idGenerator';
import './ProfitRatePage.css';

interface Category {
  id: string;
  name: string;
  code: string;
  parent_id: string | null;
  parent_name?: string;
}

const ProfitRatePage: React.FC = () => {
  const [profitRates, setProfitRates] = useState<StandardProfitRate[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingRate, setEditingRate] = useState<StandardProfitRate | null>(null);
  const [formData, setFormData] = useState<ProfitRateFormData>({
    project_type_id: '',
    min_profit_rate: 0,
    standard_profit_rate: 0,
    max_profit_rate: 0,
    is_active: true,
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      // 加载项目分类
      const categoriesData = await projectCategoryApi.getAll();
      setCategories(categoriesData);
      
      // 加载所有毛利率标准
      const response = await profitRateApi.getList();
      if (response.success && response.data) {
        setProfitRates(response.data);
      }
    } catch (error) {
      console.error('加载数据失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const getCategoryInfo = (categoryId: string) => {
    const category = categories.find(c => c.id === categoryId);
    if (!category) return { parentName: '-', childName: '-' };
    
    if (category.parent_id) {
      const parent = categories.find(c => c.id === category.parent_id);
      return {
        parentName: parent?.name || '-',
        childName: category.name,
      };
    } else {
      return {
        parentName: category.name,
        childName: '-',
      };
    }
  };

  const handleAdd = () => {
    setEditingRate(null);
    setFormData({
      project_type_id: '',
      min_profit_rate: 0,
      standard_profit_rate: 0,
      max_profit_rate: 0,
      is_active: true,
    });
    setShowModal(true);
  };

  const handleEdit = (rate: StandardProfitRate) => {
    setEditingRate(rate);
    setFormData({
      project_type_id: rate.project_type_id || '',
      min_profit_rate: Number(rate.min_profit_rate) || 0,
      standard_profit_rate: Number(rate.standard_profit_rate) || 0,
      max_profit_rate: Number(rate.max_profit_rate) || 0,
      is_active: rate.is_active !== undefined ? rate.is_active : true,
    });
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('确定要删除这个毛利率标准吗？')) {
      return;
    }

    try {
      const response = await profitRateApi.delete(id);
      if (response.success) {
        await loadData();
      } else {
        alert(response.error || '删除失败');
      }
    } catch (error) {
      console.error('删除毛利率标准失败:', error);
      alert('删除失败，请重试');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // 验证
    const errors: string[] = [];
    
    if (!formData.project_type_id) {
      errors.push('请选择项目分类');
    }
    if (formData.min_profit_rate === undefined || formData.min_profit_rate === null) {
      errors.push('请填写最低毛利率');
    }
    if (formData.standard_profit_rate === undefined || formData.standard_profit_rate === null) {
      errors.push('请填写标准毛利率');
    }
    if (formData.max_profit_rate === undefined || formData.max_profit_rate === null) {
      errors.push('请填写最高毛利率');
    }

    // 验证逻辑关系
    if (formData.min_profit_rate >= formData.standard_profit_rate) {
      errors.push('最低毛利率必须小于标准毛利率');
    }
    if (formData.max_profit_rate <= formData.standard_profit_rate) {
      errors.push('最高毛利率必须大于标准毛利率');
    }

    if (errors.length > 0) {
      alert(errors.join('\n'));
      return;
    }

    try {
      if (editingRate) {
        // 更新
        const response = await profitRateApi.update(editingRate.id, formData);
        if (response.success) {
          alert('更新成功');
          setShowModal(false);
          await loadData();
        } else {
          alert(response.error || '更新失败');
        }
      } else {
        // 新增 - 使用统一ID生成工具
        const response = await profitRateApi.create({
          ...formData,
          id: IDGenerators.profitRate(),
        });
        if (response.success) {
          alert('保存成功');
          setShowModal(false);
          await loadData();
        } else {
          alert(response.error || '保存失败');
        }
      }
    } catch (error) {
      console.error('保存毛利率标准失败:', error);
      alert('保存失败，请重试');
    }
  };

  const formatProfitRate = (rate: number | undefined | null) => {
    if (rate === undefined || rate === null) {
      return '0%';
    }
    return `${rate}%`;
  };

  return (
    <div className="profit-rate-page">
      <div className="page-header">
        <div className="header-left">
          <TrendingUpIcon className="w-5 h-5" />
          <h2>标准毛利率管理</h2>
        </div>
        <button className="action-button primary" onClick={handleAdd}>
          <PlusIcon className="w-4 h-4" />
          新增标准
        </button>
      </div>

      <div className="page-content">
        {loading ? (
          <div className="loading">加载中...</div>
        ) : profitRates.length > 0 ? (
          <div className="profit-rate-table-container">
            <table className="profit-rate-table">
              <thead>
                <tr>
                  <th>序号</th>
                  <th>项目大类</th>
                  <th>项目小类</th>
                  <th>最低毛利率</th>
                  <th>标准毛利率</th>
                  <th>最高毛利率</th>
                  <th>状态</th>
                  <th>操作</th>
                </tr>
              </thead>
              <tbody>
                {profitRates.map((rate, index) => {
                  const { parentName, childName } = getCategoryInfo(rate.project_type_id);
                  return (
                    <tr key={rate.id}>
                      <td>{index + 1}</td>
                      <td>{parentName}</td>
                      <td>{childName}</td>
                      <td>{formatProfitRate(rate.min_profit_rate)}</td>
                      <td>{formatProfitRate(rate.standard_profit_rate)}</td>
                      <td>{formatProfitRate(rate.max_profit_rate)}</td>
                      <td>
                        <span className={`status-badge ${rate.is_active ? 'active' : 'inactive'}`}>
                          {rate.is_active ? '启用' : '禁用'}
                        </span>
                      </td>
                      <td>
                        <div className="table-actions">
                          <button
                            className="table-action-btn edit"
                            onClick={() => handleEdit(rate)}
                            title="编辑"
                          >
                            <EditIcon className="w-4 h-4" />
                          </button>
                          <button
                            className="table-action-btn delete"
                            onClick={() => handleDelete(rate.id)}
                            title="删除"
                          >
                            <Trash2Icon className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-state">
            <TrendingUpIcon className="w-12 h-12" />
            <p>暂无毛利率标准</p>
            <button className="action-button primary" onClick={handleAdd}>
              <PlusIcon className="w-4 h-4" />
              新增标准
            </button>
          </div>
        )}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingRate ? '编辑毛利率标准' : '新增毛利率标准'}</h2>
              <button className="close-button" onClick={() => setShowModal(false)}>
                ×
              </button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label>项目分类 *</label>
                  <select
                    value={formData.project_type_id}
                    onChange={(e) => setFormData({ ...formData, project_type_id: e.target.value })}
                    required
                  >
                    <option value="">请选择项目分类</option>
                    {categories.map(cat => (
                      <option key={cat.id} value={cat.id}>
                        {cat.parent_name ? `${cat.parent_name} - ${cat.name}` : cat.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>最低毛利率 (%) *</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.min_profit_rate}
                    onChange={(e) => setFormData({ ...formData, min_profit_rate: Number(e.target.value) })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>标准毛利率 (%) *</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.standard_profit_rate}
                    onChange={(e) => setFormData({ ...formData, standard_profit_rate: Number(e.target.value) })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>最高毛利率 (%) *</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.max_profit_rate}
                    onChange={(e) => setFormData({ ...formData, max_profit_rate: Number(e.target.value) })}
                    required
                  />
                </div>
                <div className="form-group checkbox-group">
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
    </div>
  );
};

export default ProfitRatePage;
