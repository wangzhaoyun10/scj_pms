/**
 * 决策工作台组件
 */

import React from 'react';
import { useTodoList, useFollowedProjects, usePerformanceOverview, useWorkHourAnalysis } from '@/hooks/useWorkbench';
import TodoList from '../TodoList/TodoList';
import { ProjectCardList } from '../ProjectCard/ProjectCard';
import PerformanceOverview from '../PerformanceOverview/PerformanceOverview';
import WorkHourChart from '../WorkHourChart/WorkHourChart';

const LeaderWorkbench: React.FC = () => {
  const { data: todoList, loading: todoLoading } = useTodoList('leader', 1, 4);
  const { data: projects, loading: projectsLoading } = useFollowedProjects();
  const { data: performance, loading: performanceLoading } = usePerformanceOverview('leader');
  const { data: workHours, loading: workHoursLoading } = useWorkHourAnalysis('leader');

  return (
    <div className="leader-workbench">
      {/* 欢迎语 */}
      <div className="page-header">
        <h1 className="page-title">Hello，林木平总经理！</h1>
      </div>

      {/* 我的待办 */}
      <section className="section">
        <h2 className="section-title">我的待办</h2>
        <TodoList data={todoList || []} loading={todoLoading} />
      </section>

      {/* 我关注的项目 */}
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">我关注的项目</h2>
          <a href="/projects" className="show-all-link">显示全部 &gt;</a>
        </div>
        <ProjectCardList data={projects || []} loading={projectsLoading} viewType="leader" />
      </section>

      {/* 业绩概览 */}
      <section className="section">
        <h2 className="section-title">业绩概览</h2>
        <PerformanceOverview data={performance} loading={performanceLoading} />
      </section>

      {/* 工时分析 */}
      <section className="section">
        <h2 className="section-title">工时分析</h2>
        <WorkHourChart data={workHours} loading={workHoursLoading} chartType="monthly" />
      </section>
    </div>
  );
};

export default LeaderWorkbench;
