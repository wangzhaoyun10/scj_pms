import React from 'react';
import { FolderKanban } from 'lucide-react';
import '../TimesheetPage/TimesheetPage.css';

const PlanningWorkReportPage: React.FC = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <div className="page-title">
          <FolderKanban className="w-6 h-6" />
          <h1>PlanningWorkReportPage</h1>
        </div>
      </div>
      <div className="page-content">
        <div className="empty-state">
          <div className="empty-icon">🚧</div>
          <div className="empty-text">功能开发中</div>
        </div>
      </div>
    </div>
  );
};

export default PlanningWorkReportPage;
