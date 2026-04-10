/**
 * 项目评审详情页面
 */

import React, { useState, useEffect } from 'react';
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
import './StageConfirmationDetailPage.css';

interface MeetingOpinion {
  id: string;
  textOrDrawing: string;
  opinionType: string;
  description: string;
  status: string;
}

interface Participant {
  name: string;
  department: string;
  position: string;
}

interface ExternalParticipant {
  name: string;
  unit: string;
  duty: string;
}

const StageConfirmationDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [expandedSections, setExpandedSections] = useState<string[]>(['basic', 'participants', 'opinions']);
  const [showSubmitMenu, setShowSubmitMenu] = useState(false);
  const [meetingOpinions, setMeetingOpinions] = useState<MeetingOpinion[]>([
    { id: '1', textOrDrawing: '总体设计说明书 P15', opinionType: '修改', description: '需补充系统架构图', status: '已落实' },
    { id: '2', textOrDrawing: '总体设计说明书 P28', opinionType: '修改', description: '数据库设计需完善', status: '待落实' },
  ]);

  const toggleSection = (section: string) => {
    setExpandedSections(prev =>
      prev.includes(section) ? prev.filter(s => s !== section) : [...prev, section]
    );
  };

  const addOpinion = () => {
    setMeetingOpinions([...meetingOpinions, {
      id: Date.now().toString(),
      textOrDrawing: '',
      opinionType: '修改',
      description: '',
      status: '待落实'
    }]);
  };

  const removeOpinion = (opinionId: string) => {
    setMeetingOpinions(meetingOpinions.filter(o => o.id !== opinionId));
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
                <label className="required">所属项目</label>
                <input type="text" defaultValue="智慧园区综合集成项目" className="form-input" />
              </div>
              <div className="form-item">
                <label>项目负责人</label>
                <input type="text" defaultValue="李华" className="form-input" />
              </div>
              <div className="form-item">
                <label>项目总师</label>
                <input type="text" defaultValue="张建国" className="form-input" />
              </div>
              <div className="form-item">
                <label className="required">会议议题</label>
                <input type="text" defaultValue="总体设计评审" className="form-input" />
              </div>
              <div className="form-item">
                <label className="required">会议类别</label>
                <select className="form-select">
                  <option>设计评审</option>
                  <option>需求评审</option>
                  <option>验收评审</option>
                </select>
              </div>
              <div className="form-item">
                <label className="required">主持人</label>
                <input type="text" defaultValue="张建国" className="form-input" />
              </div>
              <div className="form-item">
                <label className="required">会议时间</label>
                <input type="date" defaultValue="2024-02-28" className="form-input" />
              </div>
              <div className="form-item">
                <label>会议地点</label>
                <input type="text" defaultValue="3楼会议室A" className="form-input" />
              </div>
              <div className="form-item">
                <label className="required">会议形式</label>
                <div className="radio-group">
                  <label className="radio-label">
                    <input type="radio" name="meetingType" defaultChecked /> 现场
                  </label>
                  <label className="radio-label">
                    <input type="radio" name="meetingType" /> 视频
                  </label>
                </div>
              </div>
              <div className="form-item">
                <label>专业</label>
                <input type="text" defaultValue="软件" className="form-input" />
              </div>
              <div className="form-item">
                <label>所属生产部门</label>
                <input type="text" defaultValue="软件事业部" className="form-input" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 中心主要参与人员 */}
      <div className="section">
        <div className="section-header" onClick={() => toggleSection('participants')}>
          <span className="section-title">中心主要参与人员</span>
          {expandedSections.includes('participants') ? <ChevronUpIcon className="w-4 h-4" /> : <ChevronDownIcon className="w-4 h-4" />}
        </div>
        {expandedSections.includes('participants') && (
          <div className="section-content">
            <div className="form-grid">
              <div className="form-item">
                <label>姓名</label>
                <input type="text" defaultValue="王强" className="form-input" />
              </div>
              <div className="form-item">
                <label>部门</label>
                <input type="text" defaultValue="软件事业部" className="form-input" />
              </div>
              <div className="form-item">
                <label>职级</label>
                <input type="text" defaultValue="G6" className="form-input" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 外部主要参与人员 */}
      <div className="section">
        <div className="section-header" onClick={() => toggleSection('external')}>
          <span className="section-title">外部主要参与人员</span>
          {expandedSections.includes('external') ? <ChevronUpIcon className="w-4 h-4" /> : <ChevronDownIcon className="w-4 h-4" />}
        </div>
        {expandedSections.includes('external') && (
          <div className="section-content">
            <div className="form-grid">
              <div className="form-item">
                <label>姓名</label>
                <input type="text" className="form-input" />
              </div>
              <div className="form-item">
                <label>单位</label>
                <input type="text" className="form-input" />
              </div>
              <div className="form-item">
                <label>职务</label>
                <input type="text" className="form-input" />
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
                <label>姓名</label>
                <input type="text" defaultValue="李华" className="form-input" />
              </div>
              <div className="form-item">
                <label>部门</label>
                <input type="text" defaultValue="软件事业部" className="form-input" />
              </div>
              <div className="form-item">
                <label>职级</label>
                <input type="text" defaultValue="G6" className="form-input" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 会议意见 */}
      <div className="section">
        <div className="section-header" onClick={() => toggleSection('opinions')}>
          <span className="section-title">会议意见</span>
          {expandedSections.includes('opinions') ? <ChevronUpIcon className="w-4 h-4" /> : <ChevronDownIcon className="w-4 h-4" />}
        </div>
        {expandedSections.includes('opinions') && (
          <div className="section-content">
            <div className="table-actions">
              <button className="add-btn" onClick={addOpinion}>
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
                  <th>文本或图册页次</th>
                  <th>意见类型</th>
                  <th>具体意见描述</th>
                  <th>意见落实情况</th>
                </tr>
              </thead>
              <tbody>
                {meetingOpinions.map(opinion => (
                  <tr key={opinion.id}>
                    <td className="col-checkbox"><input type="checkbox" /></td>
                    <td><input type="text" defaultValue={opinion.textOrDrawing} className="table-input" /></td>
                    <td>
                      <select defaultValue={opinion.opinionType} className="table-select">
                        <option>修改</option>
                        <option>补充</option>
                        <option>确认</option>
                      </select>
                    </td>
                    <td><input type="text" defaultValue={opinion.description} className="table-input" /></td>
                    <td>
                      <select defaultValue={opinion.status} className="table-select">
                        <option>待落实</option>
                        <option>已落实</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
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

export default StageConfirmationDetailPage;
