import React from 'react';
import { FolderKanban, TrendingUp, Users, DollarSign, Calendar } from 'lucide-react';
import './PlanningProjectOverviewPage.css';

interface IProjectStats {
  totalProjects: number;
  activeProjects: number;
  totalBudget: number;
  teamSize: number;
}

const mockStats: IProjectStats = {
  totalProjects: 12,
  activeProjects: 8,
  totalBudget: 5000000,
  teamSize: 45,
};

const PlanningProjectOverviewPage: React.FC = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <div className="page-title">
          <FolderKanban className="w-6 h-6" />
          <h1>策划项目概览</h1>
        </div>
      </div>

      <div className="page-content">
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon stat-blue">
              <FolderKanban className="w-6 h-6" />
            </div>
            <div className="stat-info">
              <div className="stat-value">{mockStats.totalProjects}</div>
              <div className="stat-label">项目总数</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon stat-green">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div className="stat-info">
              <div className="stat-value">{mockStats.activeProjects}</div>
              <div className="stat-label">进行中</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon stat-orange">
              <DollarSign className="w-6 h-6" />
            </div>
            <div className="stat-info">
              <div className="stat-value">¥{(mockStats.totalBudget / 10000).toFixed(0)}万</div>
              <div className="stat-label">总预算</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon stat-purple">
              <Users className="w-6 h-6" />
            </div>
            <div className="stat-info">
              <div className="stat-value">{mockStats.teamSize}</div>
              <div className="stat-label">团队规模</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlanningProjectOverviewPage;
