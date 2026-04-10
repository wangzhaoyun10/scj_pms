import React from 'react';
import { FolderKanban } from 'lucide-react';
import './ProjectPlanningPage.css';

const ProjectPlanningPage: React.FC = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <div className="page-title">
          <FolderKanban className="w-6 h-6" />
          <h1>项目规划</h1>
        </div>
      </div>
      <div className="page-content">
        <div className="empty-state">
          <div className="empty-icon">📋</div>
          <div className="empty-text">项目规划功能开发中</div>
        </div>
      </div>
    </div>
  );
};

export default ProjectPlanningPage;
