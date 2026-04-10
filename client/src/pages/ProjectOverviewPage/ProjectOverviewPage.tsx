/**
 * 项目概览页 - 完整版本
 * 包含所有模块：KPI卡片、里程碑进度、子项目进度、预算执行等
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  DollarSignIcon,
  UsersIcon,
  ShoppingCartIcon,
  FileTextIcon,
  ClockIcon,
  CheckCircleIcon,
} from 'lucide-react';
import './ProjectOverviewPage.css';

// 核心指标卡数据
const kpiData = [
  { label: '总收款预算', value: '580.00万', icon: DollarSignIcon, subMetrics: [{ label: '当前应回款', value: '320.00万' }, { label: '实际回款', value: '280.00万' }] },
  { label: '总成本预算', value: '480.00万', icon: ShoppingCartIcon, subMetrics: [{ label: '已发生', value: '324.50万' }, { label: '剩余', value: '155.50万' }] },
  { label: '质量成果', value: '48个', icon: FileTextIcon, subMetrics: [{ label: '计划', value: '50个' }, { label: '实际', value: '48个' }] },
  { label: '团队成员', value: '12人', icon: UsersIcon, subMetrics: [{ label: '自有', value: '8人' }, { label: '外包', value: '4人' }] },
  { label: '采购预算', value: '200.00万', icon: ShoppingCartIcon, subMetrics: [{ label: '实际已采购', value: '165.00万' }, { label: '待采购预算', value: '35.00万' }] },
  { label: '报销预算', value: '80.00万', icon: FileTextIcon, subMetrics: [{ label: '已发生', value: '45.00万' }, { label: '剩余', value: '35.00万' }] },
  { label: '人工预算', value: '200.00万', icon: UsersIcon, subMetrics: [{ label: '当前阶段预算', value: '180.00万' }, { label: '已发生', value: '114.50万' }] },
  { label: '项目进度', value: '56%', icon: ClockIcon, subMetrics: [{ label: '计划', value: '60%' }, { label: '实际', value: '56%' }] },
];

// 里程碑数据
const milestones = [
  { id: '1', name: '计划', status: 'completed', plannedDate: '2024-01-15', actualDate: '2024-01-15' },
  { id: '2', name: '需求调研', status: 'completed', plannedDate: '2024-02-28', actualDate: '2024-02-25' },
  { id: '3', name: '总体设计', status: 'completed', plannedDate: '2024-03-30', actualDate: '2024-03-28' },
  { id: '4', name: '集成联调', status: 'in_progress', plannedDate: '2024-06-30', actualDate: null },
  { id: '5', name: '初验', status: 'pending', plannedDate: '2024-08-15', actualDate: null },
  { id: '6', name: '试运行', status: 'pending', plannedDate: '2024-09-30', actualDate: null },
  { id: '7', name: '终验', status: 'pending', plannedDate: '2024-10-30', actualDate: null },
];

// 子项目信息数据
const subProjects = [
  { id: '1', name: '园区管理平台软件开发', manager: '张三', type: '软件', status: '进行中', milestone: '系统开发', progress: 80, revenue: '150.00万', budget: '180.00万', cost: '120.00万', date: '2024-06-30' },
  { id: '2', name: '安防监控硬件部署', manager: '李四', type: '工程', status: '进行中', milestone: '设备安装', progress: 60, revenue: '80.00万', budget: '120.00万', cost: '65.00万', date: '2024-07-15' },
  { id: '3', name: '园区基础设施建设', manager: '王五', type: '设计', status: '进行中', milestone: '土建施工', progress: 45, revenue: '60.00万', budget: '150.00万', cost: '55.00万', date: '2024-08-30' },
];

// 里程碑预算执行数据
const milestoneBudget = [
  { name: '计划', status: '已完成', budget: '10.00万', cost: '8.50万', remaining: '1.50万', date: '2024-01-15' },
  { name: '需求调研', status: '已完成', budget: '25.00万', cost: '23.00万', remaining: '2.00万', date: '2024-02-28' },
  { name: '总体设计', status: '已完成', budget: '45.00万', cost: '48.00万', remaining: '-3.00万', date: '2024-03-30' },
  { name: '集成联调', status: '进行中', budget: '280.00万', cost: '180.00万', remaining: '100.00万', date: '2024-06-30' },
  { name: '初验', status: '未开始', budget: '120.00万', cost: '35.00万', remaining: '85.00万', date: '2024-08-15' },
  { name: '试运行', status: '未开始', budget: '60.00万', cost: '15.00万', remaining: '45.00万', date: '2024-09-30' },
  { name: '终验', status: '未开始', budget: '40.00万', cost: '15.00万', remaining: '25.00万', date: '2024-10-30' },
];

// 成本结构数据
const costStructure = [
  { name: '人工成本', value: 180, color: '#2970FF' },
  { name: '采购成本', value: 85, color: '#10B981' },
  { name: '报销成本', value: 42, color: '#FA8C16' },
  { name: '其他成本', value: 17.5, color: '#3d5da9' },
];

// 里程碑预算详细执行数据
const milestoneBudgetDetail = [
  { name: '计划', status: '已完成', laborBudget: '6.00万', laborCost: '5.50万', purchaseBudget: '2.50万', purchaseCost: '2.00万', expenseBudget: '1.50万', expenseCost: '1.00万' },
  { name: '需求调研', status: '已完成', laborBudget: '15.00万', laborCost: '14.00万', purchaseBudget: '5.00万', purchaseCost: '4.50万', expenseBudget: '5.00万', expenseCost: '4.50万' },
  { name: '总体设计', status: '已完成', laborBudget: '28.00万', laborCost: '30.00万', purchaseBudget: '10.00万', purchaseCost: '11.00万', expenseBudget: '7.00万', expenseCost: '7.00万' },
  { name: '集成联调', status: '进行中', laborBudget: '180.00万', laborCost: '120.00万', purchaseBudget: '60.00万', purchaseCost: '35.00万', expenseBudget: '40.00万', expenseCost: '25.00万' },
  { name: '初验', status: '未开始', laborBudget: '80.00万', laborCost: '25.00万', purchaseBudget: '25.00万', purchaseCost: '5.00万', expenseBudget: '15.00万', expenseCost: '5.00万' },
  { name: '试运行', status: '未开始', laborBudget: '40.00万', laborCost: '10.00万', purchaseBudget: '12.00万', purchaseCost: '3.00万', expenseBudget: '8.00万', expenseCost: '2.00万' },
  { name: '终验', status: '未开始', laborBudget: '25.00万', laborCost: '10.00万', purchaseBudget: '8.00万', purchaseCost: '3.00万', expenseBudget: '7.00万', expenseCost: '2.00万' },
];

// 人工资源数据
const resourceData = [
  { level: 'G7', budgetDays: '600', budgetAmount: '90.00万', reportedDays: '480', reportedAmount: '72.00万', utilization: '80.0%' },
  { level: 'G6', budgetDays: '800', budgetAmount: '96.00万', reportedDays: '640', reportedAmount: '76.80万', utilization: '80.0%' },
  { level: 'G5', budgetDays: '1000', budgetAmount: '100.00万', reportedDays: '850', reportedAmount: '85.00万', utilization: '85.0%' },
  { level: 'G4', budgetDays: '400', budgetAmount: '32.00万', reportedDays: '380', reportedAmount: '30.40万', utilization: '95.0%' },
];

const ProjectOverviewPage: React.FC = () => {
  const navigate = useNavigate();

  // 处理项目点击跳转
  const handleProjectClick = (projectId: string) => {
    navigate(`/delivery/projects/${projectId}/overview/dashboard`);
  };

  return (
    <div className="project-overview-page">
      {/* 页面标题 */}
      <div className="page-header">
        <h1 className="page-title">项目概览</h1>
        <div className="header-info">
          <span className="status-badge status-in-progress">进行中</span>
          <span className="project-code">项目编号: PRJ-2024-001</span>
        </div>
      </div>

      {/* 核心指标卡 */}
      <div className="kpi-grid">
        {kpiData.map((kpi, index) => (
          <div key={index} className="kpi-card">
            <div className="kpi-header">
              <span className="kpi-label">{kpi.label}</span>
              <div className="kpi-icon"><kpi.icon className="w-5 h-5" /></div>
            </div>
            <div className="kpi-value">{kpi.value}</div>
            <div className="kpi-sub-metrics">
              {kpi.subMetrics.map((metric, idx) => (
                <div key={idx} className="sub-metric">
                  <span className="sub-metric-label">{metric.label}</span>
                  <span className="sub-metric-value">{metric.value}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* 里程碑进度 */}
      <div className="milestone-section">
        <div className="milestone-header">
          <div className="current-stage-info">
            <ClockIcon className="current-stage-icon" />
            <div className="current-stage-text">
              <div className="current-stage-title">当前阶段: 集成联调</div>
              <div className="current-stage-date">预计完成日期: 2024-06-30</div>
            </div>
          </div>
        </div>
        <div className="milestone-timeline">
          {milestones.map((milestone, index) => (
            <div key={milestone.id} className="milestone-node">
              <div className={`milestone-dot milestone-${milestone.status}`}>
                {milestone.status === 'completed' && <CheckCircleIcon className="w-4 h-4" />}
              </div>
              <div className="milestone-info">
                <span className="milestone-name">{milestone.name}</span>
                <span className="milestone-date">计划: {milestone.plannedDate}</span>
                {milestone.actualDate && <span className="milestone-date">实际: {milestone.actualDate}</span>}
              </div>
              {index < milestones.length - 1 && (
                <div className={`milestone-connector ${milestone.status === 'completed' ? 'completed' : ''}`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 子项目信息 */}
      <div className="data-section">
        <h2 className="section-title">子项目信息</h2>
        <div className="data-table">
          <div className="table-header">
            <div className="table-cell">项目</div>
            <div className="table-cell">项目经理</div>
            <div className="table-cell">类型</div>
            <div className="table-cell">状态</div>
            <div className="table-cell">当前阶段</div>
            <div className="table-cell">当前进度</div>
            <div className="table-cell">收入确认</div>
            <div className="table-cell">立项预算</div>
            <div className="table-cell">已发生成本</div>
            <div className="table-cell">里程碑日期</div>
          </div>
          {subProjects.map((project, index) => (
            <div key={index} className="table-row">
              <div className="table-cell project-name clickable" onClick={() => handleProjectClick(project.id)}>{project.name}</div>
              <div className="table-cell">{project.manager}</div>
              <div className="table-cell"><span className={`type-badge type-${project.type}`}>{project.type}</span></div>
              <div className="table-cell"><span className={`status-badge status-${project.status === '进行中' ? 'in-progress' : 'completed'}`}>{project.status}</span></div>
              <div className="table-cell">{project.milestone}</div>
              <div className="table-cell">
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${project.progress}%` }}></div>
                </div>
                <span className="progress-text">{project.progress}%</span>
              </div>
              <div className="table-cell">{project.revenue}</div>
              <div className="table-cell">{project.budget}</div>
              <div className="table-cell">{project.cost}</div>
              <div className="table-cell">{project.date}</div>
            </div>
          ))}
        </div>
      </div>

      {/* 里程碑预算执行 + 成本结构分析 */}
      <div className="two-column-section">
        <div className="data-section">
          <h2 className="section-title">里程碑预算执行</h2>
          <div className="data-table">
            <div className="table-header">
              <div className="table-cell">里程碑</div>
              <div className="table-cell">状态</div>
              <div className="table-cell">立项预算</div>
              <div className="table-cell">已发生成本</div>
              <div className="table-cell">预算剩余</div>
              <div className="table-cell">里程碑日期</div>
            </div>
            {milestoneBudget.map((item, index) => (
              <div key={index} className="table-row">
                <div className="table-cell">{item.name}</div>
                <div className="table-cell"><span className={`status-badge status-${item.status === '已完成' ? 'completed' : item.status === '进行中' ? 'in-progress' : 'pending'}`}>{item.status}</span></div>
                <div className="table-cell">{item.budget}</div>
                <div className="table-cell">{item.cost}</div>
                <div className="table-cell"><span className={item.remaining.startsWith('-') ? 'negative-value' : ''}>{item.remaining}</span></div>
                <div className="table-cell">{item.date}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="data-section">
          <h2 className="section-title">成本结构分析</h2>
          <div className="cost-chart">
            {costStructure.map((item, index) => (
              <div key={index} className="cost-item">
                <div className="cost-bar" style={{ width: `${(item.value / 324.5) * 100}%`, background: item.color }}></div>
                <div className="cost-label">
                  <span className="cost-name">{item.name}</span>
                  <span className="cost-value">{item.value}万</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 里程碑预算详细执行 */}
      <div className="data-section">
        <h2 className="section-title">里程碑预算详细执行</h2>
        <div className="data-table">
          <div className="table-header">
            <div className="table-cell">里程碑</div>
            <div className="table-cell">状态</div>
            <div className="table-cell">人工预算</div>
            <div className="table-cell">人工成本</div>
            <div className="table-cell">采购预算</div>
            <div className="table-cell">采购成本</div>
            <div className="table-cell">报销预算</div>
            <div className="table-cell">报销成本</div>
          </div>
          {milestoneBudgetDetail.map((item, index) => (
            <div key={index} className="table-row">
              <div className="table-cell">{item.name}</div>
              <div className="table-cell"><span className={`status-badge status-${item.status === '已完成' ? 'completed' : item.status === '进行中' ? 'in-progress' : 'pending'}`}>{item.status}</span></div>
              <div className="table-cell">{item.laborBudget}</div>
              <div className="table-cell">{item.laborCost}</div>
              <div className="table-cell">{item.purchaseBudget}</div>
              <div className="table-cell">{item.purchaseCost}</div>
              <div className="table-cell">{item.expenseBudget}</div>
              <div className="table-cell">{item.expenseCost}</div>
            </div>
          ))}
        </div>
      </div>

      {/* 人工资源分析 */}
      <div className="data-section">
        <h2 className="section-title">人工资源分析</h2>
        <div className="data-table">
          <div className="table-header">
            <div className="table-cell">资源级别</div>
            <div className="table-cell">预算（人天）</div>
            <div className="table-cell">预算（金额）</div>
            <div className="table-cell">已汇报（人天）</div>
            <div className="table-cell">已汇报（金额）</div>
            <div className="table-cell">利用率</div>
          </div>
          {resourceData.map((item, index) => (
            <div key={index} className="table-row">
              <div className="table-cell resource-level">{item.level}</div>
              <div className="table-cell">{item.budgetDays}</div>
              <div className="table-cell">{item.budgetAmount}</div>
              <div className="table-cell">{item.reportedDays}</div>
              <div className="table-cell">{item.reportedAmount}</div>
              <div className="table-cell"><span className={parseFloat(item.utilization) > 100 ? 'negative-value' : ''}>{item.utilization}</span></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectOverviewPage;
