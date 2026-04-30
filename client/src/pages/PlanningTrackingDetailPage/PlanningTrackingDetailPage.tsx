import React from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { List, Save, Send, ShieldCheck } from 'lucide-react';
import { getPlanningTrackingById } from '../PlanningTrackingPage/planningTrackingData';
import './PlanningTrackingDetailPage.css';

const detailSections = [
  { key: 'projectBackground', label: '项目背景' },
  { key: 'projectBudget', label: '项目预算' },
  { key: 'projectSituation', label: '项目情况' },
  { key: 'winRateAnalysis', label: '赢率分析' },
  { key: 'competitionRelationship', label: '竞争合作关系' },
  { key: 'marketStrategy', label: '市场竞争策略' },
  { key: 'latestSituation', label: '项目最新进展情况' },
  { key: 'nextPlan', label: '下一步工作计划' },
  { key: 'risks', label: '风险与问题' },
  { key: 'supportNeeded', label: '求助事项' },
] as const;

const PlanningTrackingDetailPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const detail = id ? getPlanningTrackingById(id) : undefined;

  if (!detail) {
    return <Navigate to="/planning/tracking/list" replace />;
  }

  return (
    <div className="planning-tracking-detail-page">
      <div className="detail-toolbar">
        <div className="detail-toolbar-left">
          <button className="detail-primary-btn">
            <Save className="w-4 h-4" />
            保存
          </button>
          <button className="detail-toolbar-btn">
            <Send className="w-4 h-4" />
            提交
          </button>
          <button className="detail-toolbar-btn">
            <ShieldCheck className="w-4 h-4" />
            审核
          </button>
          <button className="detail-toolbar-btn" onClick={() => navigate('/planning/tracking/list')}>
            <List className="w-4 h-4" />
            列表
          </button>
          <button className="detail-toolbar-btn" onClick={() => navigate(-1)}>
            退出
          </button>
        </div>
        <div className="detail-status-badge">{detail.status}</div>
      </div>

      <section className="detail-card">
        <div className="detail-card-title">基本信息</div>
        <div className="detail-form-grid">
          <div className="detail-field">
            <label>所属项目</label>
            <div>{detail.projectName}（{detail.projectCode}）</div>
          </div>
          <div className="detail-field">
            <label>政企客户</label>
            <div>{detail.customerName}</div>
          </div>
          <div className="detail-field">
            <label>策划阶段</label>
            <div>{detail.planningStage}</div>
          </div>
          <div className="detail-field">
            <label>高层决策人</label>
            <div>{detail.seniorDecisionMaker}</div>
          </div>
          <div className="detail-field">
            <label>中层决策人</label>
            <div>{detail.middleDecisionMaker}</div>
          </div>
          <div className="detail-field">
            <label>基层决策人</label>
            <div>{detail.juniorDecisionMaker}</div>
          </div>
          <div className="detail-field">
            <label>客户经理</label>
            <div>{detail.customerManager}</div>
          </div>
          <div className="detail-field">
            <label>策划负责人</label>
            <div>{detail.projectLeader}</div>
          </div>
          <div className="detail-field">
            <label>所属部门</label>
            <div>{detail.department}</div>
          </div>
          <div className="detail-field">
            <label>我方合同金额</label>
            <div>{detail.contractAmount}</div>
          </div>
          <div className="detail-field">
            <label>项目毛利率（%）</label>
            <div>{detail.grossMargin}</div>
          </div>
          <div className="detail-field">
            <label>智慧类项目阶段</label>
            <div>{detail.smartStage}</div>
          </div>
          <div className="detail-field">
            <label>策划总成本占比（%）</label>
            <div>{detail.planningCostRate}</div>
          </div>
          <div className="detail-field">
            <label>策划非人工成本</label>
            <div>{detail.nonLaborCost}</div>
          </div>
          <div className="detail-field">
            <label>策划人工成本</label>
            <div>{detail.laborCost}</div>
          </div>
          <div className="detail-field">
            <label>累计策划人工时</label>
            <div>{detail.totalHours}</div>
          </div>
          <div className="detail-field">
            <label>策划人工成本占比（%）</label>
            <div>{detail.laborCostRate}</div>
          </div>
          <div className="detail-field">
            <label>创建日期</label>
            <div>{detail.createdAt}</div>
          </div>
        </div>

        <div className="detail-merged-section">
          <div className="detail-long-sections">
            {detailSections.map((section) => (
              <div key={section.key} className="detail-long-field">
                <label>{section.label}</label>
                <div>{detail[section.key]}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="detail-card participant-card">
        <div className="detail-card-title">参与部门</div>
        <div className="participant-table-wrap">
          <table className="participant-table">
            <thead>
              <tr>
                <th style={{ width: '70px' }}>序号</th>
                <th>部门</th>
                <th style={{ width: '120px' }}>部门类型</th>
                <th style={{ width: '120px' }}>责任人</th>
                <th style={{ width: '140px' }}>产值切分比例%</th>
                <th style={{ width: '120px' }}>金额</th>
                <th style={{ width: '150px' }}>成本分配比例%</th>
                <th>工作内容</th>
              </tr>
            </thead>
            <tbody>
              {detail.participantDepartments.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>
                  <td>{item.departmentName}</td>
                  <td>{item.departmentType}</td>
                  <td>{item.owner}</td>
                  <td>{item.outputRate}</td>
                  <td>{item.amount}</td>
                  <td>{item.costRate}</td>
                  <td>{item.workContent}</td>
                </tr>
              ))}
              <tr className="participant-total-row">
                <td colSpan={4}>合计</td>
                <td>
                  {detail.participantDepartments.reduce((total, item) => total + Number(item.outputRate.replace('%', '')), 0)}%
                </td>
                <td>-</td>
                <td>
                  {detail.participantDepartments.reduce((total, item) => total + Number(item.costRate.replace('%', '')), 0)}%
                </td>
                <td>-</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default PlanningTrackingDetailPage;
