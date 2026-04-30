import React, { useMemo, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import {
  ChevronDownIcon,
  FileTextIcon,
  PhoneIcon,
  SaveIcon,
  SendIcon,
  XCircleIcon,
} from 'lucide-react';
import {
  getDisplayFollowStatus,
  getOpportunityById,
  type IOpportunity,
} from '../OpportunityPage/opportunityData';
import './OpportunityFormPage.css';

const tabs = [
  { id: 'basic-info', label: '基本信息', icon: FileTextIcon },
  { id: 'follow-up', label: '跟进记录', icon: PhoneIcon },
];

const emptyOpportunity: IOpportunity = {
  id: '',
  code: '',
  name: '',
  customerName: '',
  amountWan: 0,
  probability: 0,
  stage: '初步接触',
  expectedCloseDate: '',
  currentManager: '',
  assignmentTime: '',
  lastFollowTime: '',
  nextFollowTime: '',
  followStatus: '未分配',
  riskLevel: '低',
  currentStatus: '待分配',
  description: '',
  department: '',
  customerType: '',
  industry: '',
  customerAddress: '',
  contacts: [],
  assignmentRecords: [],
  followRecords: [],
  operationLogs: [],
};

const OpportunityFormPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();
  const isNew = !id;
  const [activeTab, setActiveTab] = useState('basic-info');
  const [showSubmitMenu, setShowSubmitMenu] = useState(false);

  const locationOpportunity = (location.state as { opportunity?: IOpportunity } | null)?.opportunity;
  const opportunity = useMemo(() => {
    if (isNew) {
      return emptyOpportunity;
    }
    return locationOpportunity ?? getOpportunityById(id) ?? emptyOpportunity;
  }, [id, isNew, locationOpportunity]);

  const displayFollowStatus = getDisplayFollowStatus(opportunity);
  const weightedAmount = ((opportunity.amountWan || 0) * (opportunity.probability || 0) / 100).toFixed(2);
  const primaryContact = opportunity.contacts?.find((contact) => contact.isPrimary) ?? opportunity.contacts?.[0];

  const renderBasicInfo = () => (
    <div className="tab-content">
      <div className="form-section">
        <h3 className="section-title">基本信息</h3>
        <div className="info-grid-table">
          <InfoRow label="商机编号" value={opportunity.code || '-'} />
          <InfoRow label="商机名称" value={opportunity.name || '-'} />
          <InfoRow label="客户名称" value={opportunity.customerName || '-'} />
          <InfoRow label="预计金额(万元)" value={String(opportunity.amountWan || 0)} />
          <InfoRow label="成交概率(%)" value={`${opportunity.probability || 0}%`} />
          <InfoRow label="商机阶段" value={opportunity.stage || '-'} />
          <InfoRow label="预计签约时间" value={opportunity.expectedCloseDate || '-'} />
          <InfoRow label="当前客户经理" value={opportunity.currentManager || '未分配'} />
          <InfoRow label="分配时间" value={opportunity.assignmentTime || '-'} />
          <InfoRow label="最近跟进时间" value={opportunity.lastFollowTime || '-'} />
          <InfoRow label="下次跟进时间" value={opportunity.nextFollowTime || '-'} />
          <InfoRow label="跟进状态" value={displayFollowStatus} />
          <InfoRow label="转策划项目编码" value={opportunity.planningProjectCode || '-'} />
          <InfoRow label="所属部门" value={opportunity.department || '-'} />
          <InfoRow label="加权金额(万元)" value={weightedAmount} />
          <InfoRow label="商机描述" value={opportunity.description || '-'} />
          <InfoRow label="客户类型" value={opportunity.customerType || '-'} />
          <InfoRow label="所属行业" value={opportunity.industry || '-'} />
          <InfoRow label="客户地址" value={opportunity.customerAddress || '-'} />
          <InfoRow label="联系人姓名" value={primaryContact?.name || '-'} />
          <InfoRow label="性别" value={primaryContact?.gender || '-'} />
          <InfoRow label="职务" value={primaryContact?.title || '-'} />
          <InfoRow label="部门" value={primaryContact?.department || '-'} />
          <InfoRow label="联系电话" value={primaryContact?.phone || '-'} />
          <InfoRow label="手机号码" value={primaryContact?.mobile || '-'} />
          <InfoRow label="电子邮箱" value={primaryContact?.email || '-'} />
          <InfoRow label="传真" value={primaryContact?.fax || '-'} />
          <InfoRow label="联系地址" value={primaryContact?.address || '-'} />
          <InfoRow label="主要联系人" value={primaryContact ? (primaryContact.isPrimary ? '是' : '否') : '-'} />
          <InfoRow label="联系人备注" value={primaryContact?.remark || '-'} />
        </div>
      </div>
    </div>
  );

  const renderFollowUpRecords = () => (
    <div className="tab-content">
      <h3 className="section-title">跟进记录</h3>

      {opportunity.followRecords.length > 0 ? (
        <div className="timeline">
          {opportunity.followRecords.map((record, index) => (
            <div key={record.id} className="timeline-item">
              <div className="timeline-marker">
                <div className="timeline-dot"></div>
                {index < opportunity.followRecords.length - 1 && <div className="timeline-line"></div>}
              </div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <span className="timeline-time">{record.followTime}</span>
                  <span className="timeline-method">{record.method}</span>
                  <span className="timeline-person">跟进人：{record.operator}</span>
                </div>
                <div className="timeline-body">
                  <div className="record-row">
                    <span className="record-label">跟进内容:</span>
                    <span className="record-value">{record.content}</span>
                  </div>
                  <div className="record-row">
                    <span className="record-label">风险判断:</span>
                    <span className="record-value">{record.riskLevel}</span>
                  </div>
                  <div className="record-row">
                    <span className="record-label">下次跟进:</span>
                    <span className="record-value">{record.nextFollowTime || '-'}</span>
                  </div>
                  <div className="record-row">
                    <span className="record-label">阶段结果:</span>
                    <span className="record-value">{record.stageAfterFollow}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>暂无跟进记录</p>
        </div>
      )}
    </div>
  );

  return (
    <div className="opportunity-form-page">
      <div className="top-menu-bar">
        <div className="menu-left">
          <button className="menu-button primary">
            <SaveIcon className="w-4 h-4" />
            保存
          </button>
          <div className="menu-group">
            <button className="menu-button" onClick={() => setShowSubmitMenu((prev) => !prev)}>
              <SendIcon className="w-4 h-4" />
              提交审核
              <ChevronDownIcon className="w-4 h-4" />
            </button>
            {showSubmitMenu && (
              <div className="dropdown-menu">
                <button>提交审核</button>
              </div>
            )}
          </div>
          <button className="menu-button" onClick={() => navigate('/planning/opportunity')}>
            <XCircleIcon className="w-4 h-4" />
            返回列表
          </button>
        </div>
      </div>

      <div className="tabs-bar">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === 'basic-info' ? renderBasicInfo() : renderFollowUpRecords()}
    </div>
  );
};

const InfoRow: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="info-row">
    <div className="info-label">{label}</div>
    <div className="info-value">{value}</div>
  </div>
);

export default OpportunityFormPage;
