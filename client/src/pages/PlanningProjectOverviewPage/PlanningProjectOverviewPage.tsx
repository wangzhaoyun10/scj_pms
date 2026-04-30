import React from 'react';
import './PlanningProjectOverviewPage.css';

const projectInfo = {
  name: '2023年龙岗区道路交通安全改善提升咨询服务',
  code: 'S230025',
  customer: '深圳市公安局交通警察支队龙岗大队',
  currentStage: '方案策划阶段',
  status: '进行中',
  customerManager: '郭莹',
  projectLeader: '郭莹、孙桦韬',
  leadDepartment: '运营组',
  expectedContractAmount: 300000,
  selfContractAmount: 300000,
  budgetLimit: 500000,
  targetGrossMargin: 40,
  expectedStartDate: '2023-01-29',
  expectedEndDate: '2024-01-29',
  region: '龙岗',
  businessType: '交通咨询项目',
};

const milestoneFlow = [
  '商机阶段',
  '方案策划阶段',
  '投标策划阶段',
  '投标阶段',
  '合同阶段',
];

const progressSummary = {
  progress: 0,
  estimateWan: 30,
  tasks: 0,
  teamCount: 10,
  internalCount: 10,
  externalCount: 0,
  delayDays: 712,
  outcomeCount: 0,
  remainingWorkdays: 69,
  planWorkdays: 55,
};

const costDistribution = [
  { label: '人工成本', value: 126900, color: '#4090e8' },
  { label: '策划项目立项', value: 14100, color: '#55c56f' },
  { label: '采购成本', value: 0, color: '#59c7d9' },
];

const totalCost = costDistribution.reduce((sum, item) => sum + item.value, 0);

const executionRows = [
  ['总计', '141,000', '141,000', '170,725', '121%'],
  ['人工成本', '126,900', '126,900', '170,700', '135%'],
  ['策划项目立项', '14,100', '14,100', '25', '0%'],
  ['采购成本', '0', '0', '0', '0%'],
];

const PlanningProjectOverviewPage: React.FC = () => {
  const activeStageIndex = 1;
  const maxCost = Math.max(...costDistribution.map((item) => item.value), 1);

  return (
    <div className="planning-overview-page">
      <div className="overview-top-grid">
        <section className="overview-card overview-metric-card">
          <div className="overview-card-title">项目进度</div>
          <div className="overview-metric-value">
            {progressSummary.progress}
            <span>%</span>
          </div>
          <div className="overview-progress-line">
            <div className="overview-progress-fill" style={{ width: `${progressSummary.progress}%` }} />
          </div>
          <div className="overview-metric-subtext">计划{progressSummary.progress}%</div>
        </section>

        <section className="overview-card overview-metric-card">
          <div className="overview-card-title">投标概算</div>
          <div className="overview-metric-value">
            {progressSummary.estimateWan.toFixed(1)}
            <span>万元</span>
          </div>
          <div className="overview-progress-line">
            <div className="overview-progress-fill soft" style={{ width: '45%' }} />
          </div>
          <div className="overview-metric-subtext">取值来自预计合同金额</div>
        </section>

        <section className="overview-card overview-metric-card">
          <div className="overview-card-title">项目任务</div>
          <div className="overview-metric-value">
            {progressSummary.tasks}
            <span>个</span>
          </div>
          <div className="overview-progress-line">
            <div className="overview-progress-fill soft" style={{ width: '0%' }} />
          </div>
          <div className="overview-metric-subtext">当前未配置明细任务</div>
        </section>

        <section className="overview-card overview-metric-card">
          <div className="overview-card-title">项目团队</div>
          <div className="overview-metric-value">
            {progressSummary.teamCount}
            <span>人</span>
          </div>
          <div className="overview-progress-line">
            <div className="overview-progress-fill strong" style={{ width: '100%' }} />
          </div>
          <div className="overview-metric-subtext">
            自有{progressSummary.internalCount}人，外包{progressSummary.externalCount}人
          </div>
        </section>
      </div>

      <div className="overview-main-grid">
        <section className="overview-card overview-stage-card">
          <div className="overview-card-title">里程碑</div>
          <div className="overview-stage-flow">
            {milestoneFlow.map((stage, index) => (
              <div
                key={stage}
                className={`overview-stage-item ${index < activeStageIndex ? 'done' : ''} ${index === activeStageIndex ? 'active' : ''}`}
              >
                {index + 1}：{stage}
              </div>
            ))}
          </div>

          <div className="overview-stage-detail">
            <div className="overview-stage-detail-title">{activeStageIndex + 1} {milestoneFlow[activeStageIndex]}</div>
            <div className="overview-stage-metrics">
              <div className="overview-stage-metric">
                <div className="overview-stage-number danger">{progressSummary.delayDays}</div>
                <div className="overview-stage-label">延误天数</div>
                <div className="overview-stage-note">计划 {projectInfo.expectedStartDate}</div>
              </div>
              <div className="overview-stage-metric">
                <div className="overview-stage-number">{progressSummary.outcomeCount}</div>
                <div className="overview-stage-label">成果计划</div>
                <div className="overview-stage-note">计划 0 个 未完成 0 个</div>
              </div>
              <div className="overview-stage-metric">
                <div className="overview-stage-number danger">{progressSummary.remainingWorkdays}</div>
                <div className="overview-stage-label">至本里程碑工作量</div>
                <div className="overview-stage-note">计划 {progressSummary.planWorkdays} 人天；合计 {progressSummary.planWorkdays} 人天</div>
              </div>
            </div>
          </div>
        </section>

        <aside className="overview-side-column">
          <section className="overview-card overview-project-summary">
            <div className="overview-summary-name">{projectInfo.name}</div>
            <div className="overview-summary-badges">
              <span className="summary-status-badge">{projectInfo.status}</span>
              <span className="summary-code-badge">{projectInfo.code}</span>
            </div>
            <div className="overview-summary-row">
              <span>项目经理</span>
              <strong>{projectInfo.projectLeader}</strong>
            </div>
            <div className="overview-summary-row">
              <span>生产部门</span>
              <strong>{projectInfo.leadDepartment}</strong>
            </div>
          </section>

          <section className="overview-card overview-side-card">
            <div className="overview-card-title">项目指标卡</div>
            <div className="overview-side-metric-list">
              <div className="overview-side-metric">
                <span>预计合同金额</span>
                <strong>{formatMoney(projectInfo.expectedContractAmount)}</strong>
              </div>
              <div className="overview-side-metric">
                <span>预算金额限制</span>
                <strong>{formatMoney(projectInfo.budgetLimit)}</strong>
              </div>
              <div className="overview-side-metric">
                <span>目标毛利率</span>
                <strong>{projectInfo.targetGrossMargin}%</strong>
              </div>
              <div className="overview-side-metric">
                <span>业务类型</span>
                <strong>{projectInfo.businessType}</strong>
              </div>
            </div>
          </section>

          <section className="overview-card overview-side-card">
            <div className="overview-card-title">快速链接</div>
            <div className="overview-quick-link">项目文档</div>
          </section>

          <section className="overview-card overview-side-card">
            <div className="overview-card-title">项目状态报告</div>
            <div className="overview-report-link">周报　2025年第45周 11-09</div>
          </section>
        </aside>
      </div>

      <div className="overview-bottom-grid">
        <section className="overview-card">
          <div className="overview-card-title">项目总体成本预算分布</div>
          <div className="overview-cost-layout">
            <div className="overview-pie-placeholder">
              <div className="overview-pie-ring" />
            </div>
            <div className="overview-cost-summary">
              <div className="overview-cost-total">{totalCost.toLocaleString('zh-CN')} 元</div>
              <div className="overview-cost-legend">
                {costDistribution.map((item) => (
                  <div key={item.label} className="overview-cost-legend-row">
                    <div className="overview-cost-legend-left">
                      <span className="overview-cost-dot" style={{ background: item.color }} />
                      <span>{item.label}</span>
                    </div>
                    <strong>{item.value.toLocaleString('zh-CN')} 元</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="overview-card">
          <div className="overview-card-title with-extra">
            <span>项目成本预算执行状况</span>
            <em>单位：元</em>
          </div>
          <table className="overview-cost-table">
            <thead>
              <tr>
                <th>成本类型</th>
                <th>总成本预算</th>
                <th>当前预算</th>
                <th>实际</th>
                <th>执行率</th>
              </tr>
            </thead>
            <tbody>
              {executionRows.map((row) => (
                <tr key={row[0]}>
                  <td>{row[0]}</td>
                  <td>{row[1]}</td>
                  <td>{row[2]}</td>
                  <td>{row[3]}</td>
                  <td>
                    <span className={`overview-rate-badge ${row[4] === '0%' ? 'safe' : row[4] === '121%' ? 'warn' : 'danger'}`}>
                      {row[4]}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
};

function formatMoney(value: number) {
  return value.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default PlanningProjectOverviewPage;
