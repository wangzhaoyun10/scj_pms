/**
 * 外部会议详情页面
 */

import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ChevronDownIcon,
  ChevronUpIcon,
  PlusIcon,
  TrashIcon,
  SaveIcon,
  SendIcon,
  UndoIcon,
} from 'lucide-react';
import './ExternalReviewDetailPage.css';

interface ExternalLeader {
  id: string;
  name: string;
  duty: string;
}

interface FeeItem {
  id: string;
  feeProject: string;
  feeDescription: string;
  amount: number;
}

const ExternalReviewDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [expandedSections, setExpandedSections] = useState<string[]>(['basic', 'internal', 'materials', 'leaders', 'fees']);
  const [showSubmitMenu, setShowSubmitMenu] = useState(false);
  
  const [externalLeaders, setExternalLeaders] = useState<ExternalLeader[]>([
    { id: '1', name: '张局长', duty: '局长' },
  ]);

  const [feeItems, setFeeItems] = useState<FeeItem[]>([
    { id: '1', feeProject: '专家费', feeDescription: '评审专家费用', amount: 5000 },
  ]);

  const toggleSection = (section: string) => {
    setExpandedSections(prev =>
      prev.includes(section) ? prev.filter(s => s !== section) : [...prev, section]
    );
  };

  const addLeader = () => {
    setExternalLeaders([...externalLeaders, { id: Date.now().toString(), name: '', duty: '' }]);
  };

  const addFee = () => {
    setFeeItems([...feeItems, { id: Date.now().toString(), feeProject: '', feeDescription: '', amount: 0 }]);
  };

  const handleBack = () => {
    navigate(-1);
  };

  const handleSave = () => {
    console.log('保存');
  };

  const handleSubmit = () => {
    console.log('提交');
    setShowSubmitMenu(false);
  };

  const handleUndo = () => {
    console.log('撤销');
    setShowSubmitMenu(false);
  };

  return (
    <div className="detail-page">
      {/* 顶部菜单栏 */}
      <div className="top-menu-bar">
        <div className="menu-left">
          <button className="menu-button primary" onClick={handleSave}>
            <SaveIcon className="w-4 h-4" />
            <span>保存</span>
          </button>
          <div className="menu-group">
            <button
              className="menu-button"
              onClick={() => setShowSubmitMenu(!showSubmitMenu)}
            >
              <SendIcon className="w-4 h-4" />
              <span>提交</span>
              <ChevronDownIcon className="w-3 h-3" />
            </button>
            {showSubmitMenu && (
              <div className="dropdown-menu">
                <button onClick={handleSubmit}>
                  <SendIcon className="w-4 h-4" />
                  <span>提交</span>
                </button>
                <button onClick={handleUndo}>
                  <UndoIcon className="w-4 h-4" />
                  <span>撤销</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 内容区域 */}
      <div className="detail-content">

      {/* 基本信息 */}
      <div className="section">
        <div className="section-header" onClick={() => toggleSection('basic')}>
          <span className="section-title">基本信息</span>
          {expandedSections.includes('basic') ? <ChevronUpIcon className="w-4 h-4" /> : <ChevronDownIcon className="w-4 h-4" />}
        </div>
        {expandedSections.includes('basic') && (
          <div className="section-content">
            <div className="form-grid">
              <div className="form-item">
                <label className="required">会议标题</label>
                <input type="text" defaultValue="总体设计外部评审会议" className="form-input" />
              </div>
              <div className="form-item">
                <label className="required">会议级别</label>
                <select className="form-select">
                  <option>重要</option>
                  <option>一般</option>
                </select>
              </div>
              <div className="form-item">
                <label className="required">会议类别</label>
                <select className="form-select">
                  <option>设计评审</option>
                  <option>验收评审</option>
                </select>
              </div>
              <div className="form-item">
                <label className="required">项目</label>
                <input type="text" defaultValue="智慧园区综合集成项目" className="form-input" />
              </div>
              <div className="form-item">
                <label>业务类型</label>
                <input type="text" defaultValue="软件开发" className="form-input" />
              </div>
              <div className="form-item">
                <label>项目级别</label>
                <input type="text" defaultValue="A类" className="form-input" />
              </div>
              <div className="form-item">
                <label>承担部门</label>
                <input type="text" defaultValue="软件事业部" className="form-input" />
              </div>
              <div className="form-item">
                <label className="required">是否中国区</label>
                <div className="radio-group">
                  <label className="radio-label">
                    <input type="radio" name="isChina" defaultChecked /> 是
                  </label>
                  <label className="radio-label">
                    <input type="radio" name="isChina" /> 否
                  </label>
                </div>
              </div>
              <div className="form-item">
                <label className="required">是否涉及费用</label>
                <div className="radio-group">
                  <label className="radio-label">
                    <input type="radio" name="hasFee" defaultChecked /> 是
                  </label>
                  <label className="radio-label">
                    <input type="radio" name="hasFee" /> 否
                  </label>
                </div>
              </div>
              <div className="form-item">
                <label>会议天数</label>
                <input type="number" defaultValue="1" className="form-input" />
              </div>
              <div className="form-item full-width">
                <label>会议议题及内容</label>
                <textarea className="form-textarea" defaultValue="对项目总体设计方案进行外部专家评审" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 内部人员信息 */}
      <div className="section">
        <div className="section-header" onClick={() => toggleSection('internal')}>
          <span className="section-title">内部人员信息</span>
          {expandedSections.includes('internal') ? <ChevronUpIcon className="w-4 h-4" /> : <ChevronDownIcon className="w-4 h-4" />}
        </div>
        {expandedSections.includes('internal') && (
          <div className="section-content">
            <div className="form-grid">
              <div className="form-item">
                <label>项目负责人</label>
                <input type="text" defaultValue="李华" className="form-input" />
              </div>
              <div className="form-item">
                <label>参与部门负责人</label>
                <input type="text" defaultValue="张建国" className="form-input" />
              </div>
              <div className="form-item">
                <label>部门负责人是否参会</label>
                <div className="radio-group">
                  <label className="radio-label">
                    <input type="radio" name="leaderAttend" defaultChecked /> 是
                  </label>
                  <label className="radio-label">
                    <input type="radio" name="leaderAttend" /> 否
                  </label>
                </div>
              </div>
              <div className="form-item">
                <label>内部拟参与人员</label>
                <input type="text" defaultValue="王强、徐明" className="form-input" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 汇报人 */}
      <div className="section">
        <div className="section-header" onClick={() => toggleSection('reporter')}>
          <span className="section-title">汇报人</span>
          {expandedSections.includes('reporter') ? <ChevronUpIcon className="w-4 h-4" /> : <ChevronDownIcon className="w-4 h-4" />}
        </div>
        {expandedSections.includes('reporter') && (
          <div className="section-content">
            <div className="form-grid">
              <div className="form-item">
                <label>内部汇报人</label>
                <input type="text" defaultValue="李华" className="form-input" />
              </div>
              <div className="form-item">
                <label>外部汇报人</label>
                <input type="text" className="form-input" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 其他信息 */}
      <div className="section">
        <div className="section-header" onClick={() => toggleSection('materials')}>
          <span className="section-title">其他信息</span>
          {expandedSections.includes('materials') ? <ChevronUpIcon className="w-4 h-4" /> : <ChevronDownIcon className="w-4 h-4" />}
        </div>
        {expandedSections.includes('materials') && (
          <div className="section-content">
            <div className="form-grid">
              <div className="form-item">
                <label>是否有正式会议通知</label>
                <div className="radio-group">
                  <label className="radio-label">
                    <input type="radio" name="hasNotice" /> 是
                  </label>
                  <label className="radio-label">
                    <input type="radio" name="hasNotice" defaultChecked /> 否
                  </label>
                </div>
              </div>
              <div className="form-item full-width">
                <label>说明</label>
                <textarea className="form-textarea" />
              </div>
              <div className="form-item">
                <label>是否有汇报材料</label>
                <div className="radio-group">
                  <label className="radio-label">
                    <input type="radio" name="hasMaterial" defaultChecked /> 是
                  </label>
                  <label className="radio-label">
                    <input type="radio" name="hasMaterial" /> 否
                  </label>
                </div>
              </div>
              <div className="form-item full-width">
                <label>说明</label>
                <textarea className="form-textarea" defaultValue="总体设计说明书、汇报PPT" />
              </div>
              <div className="form-item">
                <label>是否有会议纪要</label>
                <div className="radio-group">
                  <label className="radio-label">
                    <input type="radio" name="hasMinutes" /> 是
                  </label>
                  <label className="radio-label">
                    <input type="radio" name="hasMinutes" defaultChecked /> 否
                  </label>
                </div>
              </div>
              <div className="form-item full-width">
                <label>说明</label>
                <textarea className="form-textarea" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 外部出席领导 */}
      <div className="section">
        <div className="section-header" onClick={() => toggleSection('leaders')}>
          <span className="section-title">外部出席领导</span>
          {expandedSections.includes('leaders') ? <ChevronUpIcon className="w-4 h-4" /> : <ChevronDownIcon className="w-4 h-4" />}
        </div>
        {expandedSections.includes('leaders') && (
          <div className="section-content">
            <div className="table-actions">
              <button className="add-btn" onClick={addLeader}>
                <PlusIcon className="w-4 h-4" /> 添加
              </button>
              <button className="delete-btn">
                <TrashIcon className="w-4 h-4" /> 删除
              </button>
            </div>
            <table className="data-table">
              <thead>
                <tr>
                  <th className="col-checkbox"><input type="checkbox" /></th>
                  <th>姓名</th>
                  <th>职务</th>
                </tr>
              </thead>
              <tbody>
                {externalLeaders.map(leader => (
                  <tr key={leader.id}>
                    <td className="col-checkbox"><input type="checkbox" /></td>
                    <td><input type="text" defaultValue={leader.name} className="table-input" /></td>
                    <td><input type="text" defaultValue={leader.duty} className="table-input" /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* 费用申请 */}
      <div className="section">
        <div className="section-header" onClick={() => toggleSection('fees')}>
          <span className="section-title">费用申请</span>
          {expandedSections.includes('fees') ? <ChevronUpIcon className="w-4 h-4" /> : <ChevronDownIcon className="w-4 h-4" />}
        </div>
        {expandedSections.includes('fees') && (
          <div className="section-content">
            <div className="table-actions">
              <button className="add-btn" onClick={addFee}>
                <PlusIcon className="w-4 h-4" /> 添加
              </button>
              <button className="delete-btn">
                <TrashIcon className="w-4 h-4" /> 删除
              </button>
            </div>
            <table className="data-table">
              <thead>
                <tr>
                  <th className="col-checkbox"><input type="checkbox" /></th>
                  <th>费用项目</th>
                  <th>费用说明</th>
                  <th>金额(元)</th>
                </tr>
              </thead>
              <tbody>
                {feeItems.map(fee => (
                  <tr key={fee.id}>
                    <td className="col-checkbox"><input type="checkbox" /></td>
                    <td><input type="text" defaultValue={fee.feeProject} className="table-input" /></td>
                    <td><input type="text" defaultValue={fee.feeDescription} className="table-input" /></td>
                    <td><input type="number" defaultValue={fee.amount} className="table-input" /></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="fee-tip">提示：专家费需在费用说明中填写专家姓名、职称、工作单位、评审时长等信息</p>
          </div>
        )}
      </div>

      {/* 附件 */}
      <div className="section">
        <div className="section-header" onClick={() => toggleSection('attachments')}>
          <span className="section-title">附件</span>
          <span className="attachment-count">0</span>
          {expandedSections.includes('attachments') ? <ChevronUpIcon className="w-4 h-4" /> : <ChevronDownIcon className="w-4 h-4" />}
        </div>
        {expandedSections.includes('attachments') && (
          <div className="section-content">
            <div className="attachment-actions">
              <button className="attachment-btn">添加附件</button>
              <button className="attachment-btn">关联文档</button>
            </div>
          </div>
        )}
      </div>

      {/* 底部信息 */}
      <div className="footer-info">
        <div className="info-row">
          <span>创建人：李华</span>
          <span>创建时间：2024-02-28 10:30</span>
        </div>
        <div className="info-row">
          <span>修改人：李华</span>
          <span>最后修改时间：2024-02-28 14:20</span>
        </div>
      </div>
      </div>
    </div>
  );
};

export default ExternalReviewDetailPage;
