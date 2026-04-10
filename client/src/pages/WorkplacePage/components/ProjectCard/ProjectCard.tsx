/**
 * 项目卡片组件
 */

import React from 'react';
import { AlertCircle, CheckCircle } from 'lucide-react';
import type { ProjectCardProps, ProjectCardData, ProjectStatus } from '@/types/workbench';
import './ProjectCard.css';

/**
 * 进度条组件
 */
const ProgressBar: React.FC<{
  label: string;
  actual: number;
  total?: number;
  planned?: number;
  remaining?: number;
  showPercentage?: boolean;
  colorType?: 'progress' | 'income' | 'cost';
}> = ({ label, actual, total, planned, remaining, showPercentage = true, colorType = 'progress' }) => {
  const percentage = total ? (actual / total) * 100 : actual;
  const status = getProgressStatus(percentage, planned);

  return (
    <div className="progress-container">
      <div className="progress-header">
        <span className="progress-label">{label}</span>
        {showPercentage && (
          <span className="progress-percentage">{percentage.toFixed(1)}%</span>
        )}
      </div>
      <div className="progress-bar">
        <div
          className={`progress-fill ${colorType}`}
          style={{ width: `${Math.min(percentage, 100)}%` }}
        ></div>
      </div>
      <div className="progress-info">
        {total ? (
          <span>
            {actual.toFixed(1)} / {total.toFixed(1)}
          </span>
        ) : planned ? (
          <span>
            实际 {actual.toFixed(1)}% / 计划 {planned.toFixed(1)}%
            {remaining !== undefined && ` / 剩余 ${remaining} 天`}
          </span>
        ) : null}
      </div>
    </div>
  );
};

/**
 * 获取进度状态
 */
const getProgressStatus = (actual: number, planned?: number): ProjectStatus => {
  if (planned) {
    if (actual < planned * 0.9) return 'risk';
    if (actual < planned) return 'warning';
  }
  return 'normal';
};

/**
 * 状态标签组件
 */
const StatusBadge: React.FC<{ status: ProjectStatus }> = ({ status }) => {
  const config = {
    normal: { label: '正常', className: 'tag-success', icon: CheckCircle },
    warning: { label: '预警', className: 'tag-warning', icon: AlertCircle },
    risk: { label: '风险', className: 'tag-error', icon: AlertCircle },
  };

  const { label, className, icon: Icon } = config[status];
  return (
    <span className={`tag ${className}`}>
      <Icon className="w-3 h-3" />
      {label}
    </span>
  );
};

/**
 * 项目卡片组件
 */
const ProjectCard: React.FC<ProjectCardProps> = ({ data, viewType = 'pm' }) => {
  // 决策领导视图：显示项目经理、合同额、立项预算、当前进度
  if (viewType === 'leader') {
    return (
      <div className="project-card leader-view">
        <div className="project-card-header">
          <h3 className="project-name">{data.projectName}</h3>
          <StatusBadge status={data.status} />
        </div>
        
        <div className="project-info-grid">
          {data.projectManager && (
            <div className="info-item">
              <span className="info-label">项目经理</span>
              <span className="info-value">{data.projectManager}</span>
            </div>
          )}
          {data.contractAmount !== undefined && (
            <div className="info-item">
              <span className="info-label">合同额</span>
              <span className="info-value highlight">{(data.contractAmount / 10000).toFixed(0)}万元</span>
            </div>
          )}
          {data.budget !== undefined && (
            <div className="info-item">
              <span className="info-label">立项预算</span>
              <span className="info-value">{(data.budget / 10000).toFixed(0)}万元</span>
            </div>
          )}
          <div className="info-item">
            <span className="info-label">当前进度</span>
            <span className="info-value">{data.actualProgress}%</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="project-card">
      <div className="project-card-header">
        <h3 className="project-name">{data.projectName}</h3>
        <StatusBadge status={data.status} />
      </div>

      {/* 项目经理视图：进度、收入、成本 */}
      {viewType === 'pm' && (
        <>
          <ProgressBar
            label="进度"
            actual={data.actualProgress}
            planned={data.plannedProgress}
            remaining={data.remainingDays}
            colorType="progress"
          />
          {data.receivedAmount !== undefined && data.contractAmount !== undefined && (
            <ProgressBar
              label="收入"
              actual={data.receivedAmount}
              total={data.contractAmount}
              colorType="income"
            />
          )}
          {data.actualCost !== undefined && data.budget !== undefined && (
            <ProgressBar
              label="成本"
              actual={data.actualCost}
              total={data.budget}
              colorType="cost"
            />
          )}
        </>
      )}

      {/* 员工视图：阶段、角色、进度 */}
      {viewType === 'employee' && (
        <>
          {data.currentStage && (
            <div className="project-info-row">
              <span className="info-label">当前阶段：</span>
              <span className="info-value">{data.currentStage}</span>
            </div>
          )}
          {data.myRole && (
            <div className="project-info-row">
              <span className="info-label">我的角色：</span>
              <span className="info-value">{data.myRole}</span>
            </div>
          )}
          <ProgressBar
            label="整体进度"
            actual={data.actualProgress}
            showPercentage={true}
          />
        </>
      )}

      {/* 协作项目视图：主导部门、负责模块 */}
      {viewType === 'collab' && (
        <>
          {data.leadingDept && (
            <div className="project-info-row">
              <span className="info-label">主导部门：</span>
              <span className="info-value">{data.leadingDept}</span>
            </div>
          )}
          {data.myModule && (
            <div className="project-info-row">
              <span className="info-label">负责模块：</span>
              <span className="info-value">{data.myModule}</span>
            </div>
          )}
          <ProgressBar
            label="进度"
            actual={data.actualProgress}
            planned={data.plannedProgress}
          />
        </>
      )}

      {/* 项目经理信息（决策领导视图） */}
      {viewType === 'pm' && data.projectManager && (
        <div className="project-info-row">
          <span className="info-label">项目经理：</span>
          <span className="info-value">{data.projectManager}</span>
        </div>
      )}
    </div>
  );
};

/**
 * 项目卡片列表组件
 */
export const ProjectCardList: React.FC<{
  data: ProjectCardData[];
  loading?: boolean;
  viewType?: 'pm' | 'employee' | 'collab';
  showAllLink?: string;
}> = ({ data, loading, viewType = 'pm', showAllLink }) => {
  if (loading) {
    return <div className="project-grid"><div className="card skeleton-card"></div><div className="card skeleton-card"></div><div className="card skeleton-card"></div></div>;
  }

  if (!data || data.length === 0) {
    return <EmptyState message="暂无项目数据" />;
  }

  return (
    <div>
      <div className="project-grid">
        {data.map((project) => (
          <ProjectCard key={project.projectId} data={project} viewType={viewType} />
        ))}
      </div>
      {showAllLink && (
        <div style={{ textAlign: 'right', marginTop: '16px' }}>
          <a href={showAllLink} className="show-all-link">
            查看全部 &gt;
          </a>
        </div>
      )}
    </div>
  );
};

import EmptyState from '@/components/EmptyState';

export default ProjectCard;
