// 编辑WBS里程碑弹窗组件

import React, { useState, useEffect } from 'react';
import { Save } from 'lucide-react';
import { WBSMilestone, WBSMilestoneFormData } from '@/types/wbs-milestone.types';
import './EditModal.css';

interface EditModalProps {
  milestone: WBSMilestone;
  onClose: () => void;
  onSave: (id: string, formData: WBSMilestoneFormData) => void;
}

const EditModal: React.FC<EditModalProps> = ({ milestone, onClose, onSave }) => {
  const [formData, setFormData] = useState<WBSMilestoneFormData>({
    sort_order: milestone.sort_order,
    wbs_code: milestone.wbs_code || '',
    name: milestone.name,
    deliverable: milestone.deliverable || '',
    has_stage_confirmation: milestone.has_stage_confirmation,
    has_external_review: milestone.has_external_review,
    is_active: milestone.is_active,
  });

  const handleChange = (field: keyof WBSMilestoneFormData, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(milestone.id, formData);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content edit-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>编辑WBS里程碑</h3>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-group">
              <label className="form-label">
                排序 <span className="required">*</span>
              </label>
              <input
                type="number"
                value={formData.sort_order}
                onChange={(e) => handleChange('sort_order', Number(e.target.value))}
                min="1"
                className="form-input"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">里程碑编号</label>
              <input
                type="text"
                value={formData.wbs_code}
                onChange={(e) => handleChange('wbs_code', e.target.value)}
                className="form-input"
                placeholder="自动生成"
                readOnly
                style={{ backgroundColor: '#F3F4F6', cursor: 'not-allowed' }}
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                WBS里程碑 <span className="required">*</span>
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                className="form-input"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                交付物 <span className="required">*</span>
              </label>
              <input
                type="text"
                value={formData.deliverable}
                onChange={(e) => handleChange('deliverable', e.target.value)}
                className="form-input"
                placeholder="必填"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">需要项目评审</label>
              <select
                value={formData.has_stage_confirmation ? 'true' : 'false'}
                onChange={(e) => handleChange('has_stage_confirmation', e.target.value === 'true')}
                className="form-input"
              >
                <option value="false">否</option>
                <option value="true">是</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">需要外部会议</label>
              <select
                value={formData.has_external_review ? 'true' : 'false'}
                onChange={(e) => handleChange('has_external_review', e.target.value === 'true')}
                className="form-input"
              >
                <option value="false">否</option>
                <option value="true">是</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">启用</label>
              <select
                value={formData.is_active ? 'true' : 'false'}
                onChange={(e) => handleChange('is_active', e.target.value === 'true')}
                className="form-input"
              >
                <option value="false">否</option>
                <option value="true">是</option>
              </select>
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn-secondary" onClick={onClose}>
              取消
            </button>
            <button type="submit" className="btn-primary">
              <Save className="w-4 h-4" />
              保存
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditModal;
