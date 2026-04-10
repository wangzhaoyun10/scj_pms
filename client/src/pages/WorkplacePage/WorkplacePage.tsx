/**
 * 工作台页面主组件
 * 根据当前角色动态渲染对应的工作台
 */

import React from 'react';
import { useRoleContext } from '@/contexts/RoleContext';
import ErrorBoundary from '@/components/ErrorBoundary';
import LeaderWorkbench from './components/workbenches/LeaderWorkbench';
import PMWorkbench from './components/workbenches/PMWorkbench';
import DeptWorkbench from './components/workbenches/DeptWorkbench';
import EmployeeWorkbench from './components/workbenches/EmployeeWorkbench';
import './WorkplacePage.css';

const WorkplacePage: React.FC = () => {
  const { currentRole, isLoading, error } = useRoleContext();

  // 根据当前角色渲染对应的工作台
  const renderWorkbench = () => {
    if (isLoading) {
      return (
        <div className="loading-container">
          <div className="loading-spinner"></div>
        </div>
      );
    }

    if (error) {
      return (
        <div className="error-fallback">
          <p>{error}</p>
          <button className="btn-primary" onClick={() => window.location.reload()}>
            刷新页面
          </button>
        </div>
      );
    }

    switch (currentRole) {
      case 'leader':
        return <LeaderWorkbench />;
      case 'pm':
        return <PMWorkbench />;
      case 'dept':
        return <DeptWorkbench />;
      case 'employee':
        return <EmployeeWorkbench />;
      default:
        return <LeaderWorkbench />;
    }
  };

  return (
    <ErrorBoundary>
      <div className="workplace-page">
        {renderWorkbench()}
      </div>
    </ErrorBoundary>
  );
};

export default WorkplacePage;
