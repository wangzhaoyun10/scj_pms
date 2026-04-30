// 批量新增WBS里程碑弹窗组件

import React, { useState } from 'react';
import { Plus, Trash2, Save } from 'lucide-react';
import { WBSMilestoneFormData } from '@/types/wbs-milestone.types';
import { validateBatchMilestones } from '@/utils/validators';
import './BatchAddModal.css';

interface BatchAddModalProps {
  onClose: () => void;
  onSave: (formData: WBSMilestoneFormData[]) => void;
}

const BatchAddModal: React.FC<BatchAddModalProps> = ({ onClose, onSave }) => {
  const [milestones, setMilestones] = useState<WBSMilestoneFormData[]>([
    {
      sort_order: 1,
      wbs_code: '1',
      name: '',
      deliverable: '',
      has_stage_confirmation: false,
      has_external_review: false,
      is_active: true,
    },
  ]);
  const [errors, setErrors] = useState<string[]>([]);

  // 添加新行
  const handleAddRow = () => {
    const newSortOrder = milestones.length + 1;
    setMilestones([
      ...milestones,
      {
        sort_order: newSortOrder,
        wbs_code: String(newSortOrder),
        name: '',
        deliverable: '',
        has_stage_confirmation: false,
        has_external_review: false,
        is_active: true,
      },
    ]);
    setErrors([]);
  };

  // 删除行
  const handleDeleteRow = (index: number) => {
    if (milestones.length === 1) {
      return;
    }
    const newMilestones = milestones.filter((_, i) => i !== index);
    // 重新计算排序
    newMilestones.forEach((m, i) => {
      m.sort_order = i + 1;
      m.wbs_code = String(i + 1);
    });
    setMilestones(newMilestones);
    setErrors([]);
  };

  // 更新行数据
  const handleUpdateRow = (index: number, field: keyof WBSMilestoneFormData, value: any) => {
    const newMilestones = [...milestones];
    newMilestones[index][field] = value;

    // 如果修改的是排序字段,同步更新WBS编号
    if (field === 'sort_order') {
      newMilestones[index].wbs_code = String(value);
    }

    setMilestones(newMilestones);
    setErrors([]);
  };

  // 保存
  const handleSave = () => {
    // 验证
    const validation = validateBatchMilestones(milestones);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    onSave(milestones);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content batch-add-modal"
        style={{
          width: '1400px',
          maxWidth: '95vw',
          maxHeight: '95vh',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h3>批量新增WBS里程碑</h3>
        </div>
        <div className="modal-body">
          <table className="batch-add-table">
            <thead>
              <tr>
                <th style={{ width: '70px' }}>排序</th>
                <th style={{ width: '140px' }}>里程碑编号</th>
                <th style={{ width: '250px' }}>WBS里程碑 *</th>
                <th style={{ width: '250px' }}>标的物 *</th>
                <th style={{ width: '110px' }}>需要内部评审</th>
                <th style={{ width: '110px' }}>需要外部会议</th>
                <th style={{ width: '80px' }}>启用</th>
                <th style={{ width: '60px' }}>操作</th>
              </tr>
            </thead>
            <tbody>
              {milestones.map((milestone, index) => (
                <tr key={index}>
                  <td>
                    <input
                      type="number"
                      value={milestone.sort_order}
                      onChange={(e) => handleUpdateRow(index, 'sort_order', Number(e.target.value))}
                      min="1"
                      className="table-input"
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      value={milestone.wbs_code}
                      onChange={(e) => handleUpdateRow(index, 'wbs_code', e.target.value)}
                      className="table-input"
                      placeholder="自动生成"
                      readOnly
                      style={{ backgroundColor: '#F3F4F6', cursor: 'not-allowed' }}
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      value={milestone.name}
                      onChange={(e) => handleUpdateRow(index, 'name', e.target.value)}
                      className="table-input"
                      placeholder="必填"
                      required
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      value={milestone.deliverable}
                      onChange={(e) => handleUpdateRow(index, 'deliverable', e.target.value)}
                      className="table-input"
                      placeholder="必填"
                      required
                    />
                  </td>
                  <td>
                    <select
                      value={milestone.has_stage_confirmation ? 'true' : 'false'}
                      onChange={(e) => handleUpdateRow(index, 'has_stage_confirmation', e.target.value === 'true')}
                      className="table-input"
                    >
                      <option value="false">否</option>
                      <option value="true">是</option>
                    </select>
                  </td>
                  <td>
                    <select
                      value={milestone.has_external_review ? 'true' : 'false'}
                      onChange={(e) => handleUpdateRow(index, 'has_external_review', e.target.value === 'true')}
                      className="table-input"
                    >
                      <option value="false">否</option>
                      <option value="true">是</option>
                    </select>
                  </td>
                  <td>
                    <select
                      value={milestone.is_active ? 'true' : 'false'}
                      onChange={(e) => handleUpdateRow(index, 'is_active', e.target.value === 'true')}
                      className="table-input"
                    >
                      <option value="true">是</option>
                      <option value="false">否</option>
                    </select>
                  </td>
                  <td>
                    <button
                      className="btn-icon btn-danger"
                      onClick={() => handleDeleteRow(index)}
                      title="删除"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <button className="btn-secondary add-row-btn" onClick={handleAddRow}>
            <Plus className="w-4 h-4" />
            添加行
          </button>
          {errors.length > 0 && (
            <div className="error-message">
              {errors.map((error, index) => (
                <div key={index}>{error}</div>
              ))}
            </div>
          )}
        </div>
        <div className="modal-footer">
          <button type="button" className="btn-secondary" onClick={onClose}>
            取消
          </button>
          <button type="button" className="btn-primary" onClick={handleSave}>
            <Save className="w-4 h-4" />
            保存
          </button>
        </div>
      </div>
    </div>
  );
};

export default BatchAddModal;
