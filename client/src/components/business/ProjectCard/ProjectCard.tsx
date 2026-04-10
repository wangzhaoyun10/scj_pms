/**
 * 项目卡片组件
 * 保持原型图的极简黑白风格
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, TrendingUp, AlertCircle, CheckCircle, MoreHorizontal } from 'lucide-react';
import type { Project, ProjectStatus } from '@/types/project';
import './ProjectCard.css';

interface ProjectCardProps {
  project: Project;
  onClick?: (project: Project) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClick }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (onClick) {
      onClick(project);
    } else {
      navigate(`/projects/${project.id}`);
    }
  };

  const getStatusIcon = (status: ProjectStatus) => {
    switch (status) {
      case 'in_progress':
        return <Clock className="w-4 h-4" />;
      case 'completed':
        return <CheckCircle className="w-4 h-4" />;
      case 'paused':
      case 'cancelled':
        return <AlertCircle className="w-4 h-4" />;
      default:
        return null;
    }
  };

  const getStatusText = (status: ProjectStatus) => {
    const statusMap: Record<ProjectStatus, string> = {
      planning: '策划中',
      in_progress: '进行中',
      paused: '暂停',
      completed: '已完成',
      cancelled: '已取消',
    };
    return statusMap[status] || status;
  };

  const getProgressColor = (progress: number, planned: number) => {
    if (progress >= planned) return 'var(--color-success)';
    if (progress >= planned * 0.8) return 'var(--color-warning)';
    return 'var(--color-error)';
  };

  return (
    <div
      className="project-card"
      onClick={handleClick}
    >
      {/* 卡片头部 */}
      <div className="project-card-header">
        <div className="project-card-title">
          <h3 className="project-name">{project.projectName}</h3>
          <span className="project-code">{project.projectCode}</span>
        </div>
        <div className="project-card-actions">
          <button className="icon-button">
            <MoreHorizontal className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* 项目信息 */}
      <div className="project-card-info">
        <div className="info-row">
          <span className="info-label">项目经理</span>
          <span className="info-value">{project.managerName}</span>
        </div>
        <div className="info-row">
          <span className="info-label">客户</span>
          <span className="info-value">{project.customerName || '-'}</span>
        </div>
        <div className="info-row">
          <span className="info-label">状态</span>
          <div className="status-badge">
            {getStatusIcon(project.projectStatus)}
            <span>{getStatusText(project.projectStatus)}</span>
          </div>
        </div>
      </div>

      {/* 进度信息 */}
      <div className="project-card-progress">
        <div className="progress-info">
          <span className="progress-label">进度</span>
          <span className="progress-value">
            {project.actualProgress}% / {project.plannedProgress}%
          </span>
        </div>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{
              width: `${project.actualProgress}%`,
              backgroundColor: getProgressColor(project.actualProgress, project.plannedProgress),
            }}
          />
          <div
            className="progress-planned"
            style={{ left: `${project.plannedProgress}%` }}
          />
        </div>
      </div>

      {/* 财务信息 */}
      {(project.contractAmount || project.budgetAmount) && (
        <div className="project-card-finance">
          {project.contractAmount && (
            <div className="finance-item">
              <span className="finance-label">合同额</span>
              <span className="finance-value">¥{(project.contractAmount / 10000).toFixed(2)}万</span>
            </div>
          )}
          {project.budgetAmount && (
            <div className="finance-item">
              <span className="finance-label">预算</span>
              <span className="finance-value">¥{(project.budgetAmount / 10000).toFixed(2)}万</span>
            </div>
          )}
        </div>
      )}

      {/* 时间信息 */}
      {(project.startDate || project.endDate) && (
        <div className="project-card-time">
          {project.startDate && (
            <div className="time-item">
              <Clock className="w-3 h-3" />
              <span>开始: {new Date(project.startDate).toLocaleDateString()}</span>
            </div>
          )}
          {project.endDate && (
            <div className="time-item">
              <TrendingUp className="w-3 h-3" />
              <span>结束: {new Date(project.endDate).toLocaleDateString()}</span>
            </div>
          )}
        </div>
      )}

      {/* 标签 */}
      {project.tags && project.tags.length > 0 && (
        <div className="project-card-tags">
          {project.tags.map((tag, index) => (
            <span key={index} className="tag">
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProjectCard;