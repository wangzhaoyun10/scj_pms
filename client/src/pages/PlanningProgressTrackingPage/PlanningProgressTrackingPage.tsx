/**
 * 策划项目 - 进度跟踪页面
 * 采用金蝶云苍穹风格的分格/列表设计
 */
import React, { useState } from 'react';
import {
  TrendingUpIcon,
  FlagIcon,
  AlertTriangleIcon,
  CheckCircleIcon,
  ClockIcon,
  BarChart3Icon,
} from 'lucide-react';
import './PlanningProgressTrackingPage.css';

interface IProgressData {
  overallProgress: number;
  milestoneCompletionRate: number;
  progressDeviation: number;
  warningStatus: 'normal' | 'warning' | 'danger';
  completedMilestones: number;
  totalMilestones: number;
  delayedMilestones: number;
  inProgressMilestones: number;
}

interface IMilestoneProgress {
  id: string;
  name: string;
  planProgress: number;
  actualProgress: number;
  deviation: number;
  status: 'normal' | 'delayed' | 'ahead';
  startDate: string;
  endDate: string;
  responsiblePerson: string;
}

const mockProgressData: IProgressData = {
  overallProgress: 45,
  milestoneCompletionRate: 37.5,
  progressDeviation: -5,
  warningStatus: 'warning',
  completedMilestones: 3,
  totalMilestones: 8,
  delayedMilestones: 0,
  inProgressMilestones: 1,
};

const mockMilestoneProgress: IMilestoneProgress[] = [
  {
    id: '1',
    name: '项目启动',
    planProgress: 100,
    actualProgress: 100,
    deviation: 0,
    status: 'normal',
    startDate: '2024-01-01',
    endDate: '2024-01-14',
    responsiblePerson: '张三',
  },
  {
    id: '2',
    name: '需求调研',
    planProgress: 100,
    actualProgress: 100,
    deviation: 0,
    status: 'normal',
    startDate: '2024-01-16',
    endDate: '2024-02-25',
    responsiblePerson: '李四',
  },
  {
    id: '3',
    name: '总体设计',
    planProgress: 100,
    actualProgress: 100,
    deviation: 0,
    status: 'normal',
    startDate: '2024-03-01',
    endDate: '2024-03-28',
    responsiblePerson: '王五',
  },
  {
    id: '4',
    name: '系统开发',
    planProgress: 60,
    actualProgress: 55,
    deviation: -5,
    status: 'delayed',
    startDate: '2024-04-01',
    endDate: '2024-06-30',
    responsiblePerson: '赵六',
  },
  {
    id: '5',
    name: '集成测试',
    planProgress: 0,
    actualProgress: 0,
    deviation: 0,
    status: 'normal',
    startDate: '2024-07-01',
    endDate: '2024-07-31',
    responsiblePerson: '钱七',
  },
  {
    id: '6',
    name: '初验',
    planProgress: 0,
    actualProgress: 0,
    deviation: 0,
    status: 'normal',
    startDate: '2024-08-01',
    endDate: '2024-08-15',
    responsiblePerson: '孙八',
  },
  {
    id: '7',
    name: '试运行',
    planProgress: 0,
    actualProgress: 0,
    deviation: 0,
    status: 'normal',
    startDate: '2024-08-16',
    endDate: '2024-09-30',
    responsiblePerson: '周九',
  },
  {
    id: '8',
    name: '终验',
    planProgress: 0,
    actualProgress: 0,
    deviation: 0,
    status: 'normal',
    startDate: '2024-10-01',
    endDate: '2024-10-30',
    responsiblePerson: '吴十',
  },
];

const PlanningProgressTrackingPage: React.FC = () => {
  const [progressData] = useState<IProgressData>(mockProgressData);
  const [milestoneProgress] = useState<IMilestoneProgress[]>(mockMilestoneProgress);

  const getWarningConfig = (status: string) => {
    const statusMap: Record<
      string,
      { label: string; className: string; icon: React.ElementType }
    > = {
      normal: {
        label: '正常',
        className: 'warning-normal',
        icon: CheckCircleIcon,
      },
      warning: {
        label: '预警',
        className: 'warning-warning',
        icon: AlertTriangleIcon,
      },
      danger: {
        label: '严重',
        className: 'warning-danger',
        icon: AlertTriangleIcon,
      },
    };
    return (
      statusMap[status] || {
        label: '未知',
        className: 'warning-normal',
        icon: CheckCircleIcon,
      }
    );
  };

  const getDeviationColor = (deviation: number) => {
    if (deviation > 0) return '#059669'; // 提前 - 绿色
    if (deviation < 0) return '#dc2626'; // 延期 - 红色
    return '#6b7280'; // 正常 - 灰色
  };

  return (
    <div className="planning-progress-tracking-page">
      {/* 页面标题区 */}
      <div className="page-header">
        <div className="header-left">
          <h1 className="page-title">进度跟踪</h1>
          <p className="page-subtitle">实时监控项目进度与里程碑完成情况</p>
        </div>
      </div>

      {/* 核心指标区 - 分格设计 */}
      <div className="core-metrics-section">
        <div className="section-title-bar">
          <BarChart3Icon className="section-icon" />
          <span>核心指标</span>
        </div>
        <div className="metrics-grid">
          <div className="metric-card">
            <div className="metric-header">
              <TrendingUpIcon className="metric-icon" />
              <span className="metric-label">当前总体进度</span>
            </div>
            <div className="metric-content">
              <div className="progress-bar-container">
                <div
                  className="progress-bar-fill"
                  style={{ width: `${progressData.overallProgress}%` }}
                />
              </div>
              <div className="progress-value">{progressData.overallProgress}%</div>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-header">
              <FlagIcon className="metric-icon" />
              <span className="metric-label">里程碑完成率</span>
            </div>
            <div className="metric-content">
              <div className="progress-bar-container">
                <div
                  className="progress-bar-fill completion"
                  style={{ width: `${progressData.milestoneCompletionRate}%` }}
                />
              </div>
              <div className="progress-value">
                {progressData.milestoneCompletionRate}%
              </div>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-header">
              <ClockIcon className="metric-icon" />
              <span className="metric-label">进度偏差</span>
            </div>
            <div className="metric-content">
              <div
                className="deviation-value"
                style={{ color: getDeviationColor(progressData.progressDeviation) }}
              >
                {progressData.progressDeviation > 0 ? '+' : ''}
                {progressData.progressDeviation}%
              </div>
              <div className="deviation-label">
                {progressData.progressDeviation > 0
                  ? '提前'
                  : progressData.progressDeviation < 0
                  ? '延期'
                  : '正常'}
              </div>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-header">
              <AlertTriangleIcon className="metric-icon" />
              <span className="metric-label">预警状态</span>
            </div>
            <div className="metric-content">
              {(() => {
                const config = getWarningConfig(progressData.warningStatus);
                const Icon = config.icon;
                return (
                  <div className={`warning-badge ${config.className}`}>
                    <Icon className="warning-icon" />
                    <span>{config.label}</span>
                  </div>
                );
              })()}
            </div>
          </div>
        </div>
      </div>

      {/* 里程碑进度详情区 */}
      <div className="milestone-progress-section">
        <div className="section-title-bar">
          <FlagIcon className="section-icon" />
          <span>里程碑进度详情</span>
        </div>
        <div className="progress-list">
          {milestoneProgress.map((milestone) => (
            <div key={milestone.id} className="progress-item">
              <div className="item-header">
                <div className="item-name">{milestone.name}</div>
                <div className="item-person">{milestone.responsiblePerson}</div>
              </div>
              <div className="item-dates">
                <span>{milestone.startDate}</span>
                <span className="date-separator">~</span>
                <span>{milestone.endDate}</span>
              </div>
              <div className="item-progress">
                <div className="progress-info">
                  <div className="progress-row">
                    <span className="progress-label">计划进度:</span>
                    <span className="progress-text">{milestone.planProgress}%</span>
                  </div>
                  <div className="progress-row">
                    <span className="progress-label">实际进度:</span>
                    <span className="progress-text">{milestone.actualProgress}%</span>
                  </div>
                </div>
                <div className="progress-bars">
                  <div className="bar-group">
                    <div className="bar-label">计划</div>
                    <div className="bar-container">
                      <div
                        className="bar-fill plan"
                        style={{ width: `${milestone.planProgress}%` }}
                      />
                    </div>
                  </div>
                  <div className="bar-group">
                    <div className="bar-label">实际</div>
                    <div className="bar-container">
                      <div
                        className={`bar-fill actual ${milestone.status}`}
                        style={{ width: `${milestone.actualProgress}%` }}
                      />
                    </div>
                  </div>
                </div>
                <div className="deviation-info">
                  <span className="deviation-label">偏差:</span>
                  <span
                    className="deviation-value"
                    style={{ color: getDeviationColor(milestone.deviation) }}
                  >
                    {milestone.deviation > 0 ? '+' : ''}
                    {milestone.deviation}%
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 统计汇总区 */}
      <div className="summary-section">
        <div className="summary-grid">
          <div className="summary-item">
            <div className="summary-label">已完成里程碑</div>
            <div className="summary-value completed">
              {progressData.completedMilestones} / {progressData.totalMilestones}
            </div>
          </div>
          <div className="summary-item">
            <div className="summary-label">进行中里程碑</div>
            <div className="summary-value in-progress">
              {progressData.inProgressMilestones}
            </div>
          </div>
          <div className="summary-item">
            <div className="summary-label">延期里程碑</div>
            <div className="summary-value delayed">
              {progressData.delayedMilestones}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlanningProgressTrackingPage;
