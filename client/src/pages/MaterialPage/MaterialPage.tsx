/**
 * 物料管理页面
 * 左侧显示物料类别树状结构，每个类别节点对应维护物料
 */

import React, { useState, useEffect } from 'react';
import { PackageIcon, PlusIcon, EditIcon, Trash2Icon, DollarSignIcon } from 'lucide-react';
import type { Material, MaterialFormData } from '@/types/base-data.types';
import { materialApi } from '@/services/base-data.api';
import { validateRequired, validatePositiveNumber } from '@/utils/validators';
import { IDGenerators } from '@/utils/idGenerator';
import TreeLayout from '@/components/layouts/TreeLayout/TreeLayout';
import { materialCategoryTreeData } from '@/data/treeData';
import { TreeNode } from '@/data/treeData';
import './MaterialPage.css';

const MaterialPage: React.FC = () => {
  const [materials, setMaterials] = useState<Material[]>([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingMaterial, setEditingMaterial] = useState<Material | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<TreeNode | null>(null);
  const [formData, setFormData] = useState<MaterialFormData>({
    name: '',
    code: '',
    category_id: '',
    unit: '',
    unit_price: 0,
    description: '',
    is_active: true,
  });

  useEffect(() => {
    loadMaterials();
  }, [selectedCategory]);

  const loadMaterials = async () => {
    setLoading(true);
    try {
      const response = await materialApi.getList();
      if (response.success && response.data) {
        // 如果选择了类别，过滤出该类别的物料
        const filteredData = selectedCategory
          ? response.data.filter(mat => mat.category_id === selectedCategory.id)
          : response.data;
        setMaterials(filteredData);
      }
    } catch (error) {
      console.error('加载物料数据失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    setEditingMaterial(null);
    setFormData({
      name: '',
      code: '',
      category_id: selectedCategory?.id || '',
      unit: '',
      unit_price: 0,
      description: '',
      is_active: true,
    });
    setShowModal(true);
  };

  const handleEdit = (material: Material) => {
    setEditingMaterial(material);
    setFormData({
      name: material.name,
      code: material.code,
      category_id: material.category_id,
      unit: material.unit,
      unit_price: material.unit_price,
      description: material.description,
      is_active: material.is_active,
    });
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('确定要删除这个物料吗？')) {
      return;
    }

    try {
      const response = await materialApi.delete(id);
      if (response.success) {
        await loadMaterials();
      }
    } catch (error) {
      console.error('删除物料失败:', error);
      alert('删除失败，请重试');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // 验证
    const errors = {
      name: validateRequired(formData.name, '物料名称'),
      code: validateRequired(formData.code, '物料编码'),
      category_id: validateRequired(formData.category_id, '物料类别'),
      unit_price: validatePositiveNumber(formData.unit_price, '单价'),
    };

    if (Object.values(errors).some(Boolean)) {
      alert(Object.values(errors).filter(Boolean).join('\n'));
      return;
    }

    try {
      if (editingMaterial) {
        // 更新
        const response = await materialApi.update(editingMaterial.id, formData);
        if (response.success) {
          setShowModal(false);
          await loadMaterials();
        }
      } else {
        // 新增 - 使用统一ID生成工具
        const response = await materialApi.create({
          ...formData,
          id: IDGenerators.material(),
        });
        if (response.success) {
          setShowModal(false);
          await loadMaterials();
        }
      }
    } catch (error) {
      console.error('保存物料失败:', error);
      alert('保存失败，请重试');
    }
  };

  const formatPrice = (price: number) => {
    return `¥${price.toFixed(2)}`;
  };

  return (
    <TreeLayout
      title="物料管理"
      treeData={materialCategoryTreeData}
      selectedNodeId={selectedCategory?.id}
      onNodeSelect={setSelectedCategory}
      treeTitle="物料类别"
      actionButton={
        <button className="action-button primary" onClick={handleAdd}>
          <PlusIcon className="w-4 h-4" />
          新增物料
        </button>
      }
    >
      {loading ? (
        <div className="loading">加载中...</div>
      ) : (
        <div className="material-list">
          {selectedCategory ? (
            <div className="category-info">
              <div className="category-info-header">
                <PackageIcon className="w-5 h-5" />
                <span className="category-name">{selectedCategory.name}</span>
              </div>
              <p className="category-description">该类别下的物料列表</p>
            </div>
          ) : (
            <div className="empty-state">
              <PackageIcon className="w-12 h-12" />
              <p>请从左侧选择一个物料类别</p>
              <p className="empty-hint">选择后将显示该类别下的物料</p>
            </div>
          )}

          {selectedCategory && materials.length > 0 && (
            <div className="material-cards">
              {materials.map((material) => (
                <div key={material.id} className="material-card">
                  <div className="material-card-header">
                    <div className="material-icon">
                      <PackageIcon className="w-6 h-6" />
                    </div>
                    <div className="material-info">
                      <h3 className="material-name">{material.name}</h3>
                      <p className="material-code">{material.code}</p>
                    </div>
                    <div className="material-actions">
                      <button
                        className="icon-button"
                        onClick={() => handleEdit(material)}
                        title="编辑"
                      >
                        <EditIcon className="w-4 h-4" />
                      </button>
                      <button
                        className="icon-button"
                        onClick={() => handleDelete(material.id)}
                        title="删除"
                      >
                        <Trash2Icon className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <div className="material-card-body">
                    <div className="material-price">
                      <DollarSignIcon className="w-4 h-4" />
                      <span className="price-value">{formatPrice(material.unit_price)}</span>
                      <span className="price-unit">/{material.unit || '个'}</span>
                    </div>
                    <div className="material-description">
                      {material.description || '暂无描述'}
                    </div>
                    <div className="material-status">
                      {material.is_active ? (
                        <span className="tag tag-success">启用</span>
                      ) : (
                        <span className="tag tag-danger">禁用</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {selectedCategory && materials.length === 0 && (
            <div className="empty-state">
              <PackageIcon className="w-12 h-12" />
              <p>该类别下暂无物料</p>
              <button className="action-button primary" onClick={handleAdd}>
                <PlusIcon className="w-4 h-4" />
                新增物料
              </button>
            </div>
          )}
        </div>
      )}

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingMaterial ? '编辑物料' : '新增物料'}</h2>
              <button className="close-button" onClick={() => setShowModal(false)}>&times;</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-row">
                  <div className="form-group">
                    <label>物料名称 *</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="请输入物料名称"
                    />
                  </div>
                  <div className="form-group">
                    <label>物料编码 *</label>
                    <input
                      type="text"
                      value={formData.code}
                      onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                      placeholder="请输入物料编码"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>物料类别 *</label>
                  <input
                    type="text"
                    value={selectedCategory?.name || ''}
                    disabled
                    placeholder="请先选择物料类别"
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>计量单位</label>
                    <input
                      type="text"
                      value={formData.unit}
                      onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                      placeholder="如：个、箱、kg"
                    />
                  </div>
                  <div className="form-group">
                    <label>单价 *</label>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={formData.unit_price}
                      onChange={(e) => setFormData({ ...formData, unit_price: parseFloat(e.target.value) || 0 })}
                      placeholder="请输入单价"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>描述</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="请输入物料描述"
                    rows={3}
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
    </TreeLayout>
  );
};

export default MaterialPage;
