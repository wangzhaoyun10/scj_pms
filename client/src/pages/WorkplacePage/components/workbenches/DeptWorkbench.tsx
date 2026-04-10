/**
 * 部门负责人工作台组件
 */

import React from 'react';
import { useTodoList, useDeptProjects, useCollabProjects, useWorkHourAnalysis, usePerformanceOverview } from '@/hooks/useWorkbench';
import TodoList from '../TodoList/TodoList';
import { ProjectCardList } from '../ProjectCard/ProjectCard';
import WorkHourChart from '../WorkHourChart/WorkHourChart';
import PerformanceOverview from '../PerformanceOverview/PerformanceOverview';

const DeptWorkbench: React.FC = () => {
  const { data: todoList, loading: todoLoading } = useTodoList('dept', 1, 4);
  const { data: deptProjects, loading: deptLoading } = useDeptProjects();
  const { data: collabProjects, loading: collabLoading } = useCollabProjects();
  const { data: workHours, loading: workHoursLoading } = useWorkHourAnalysis('dept');
  const { data: performance, loading: performanceLoading } = usePerformanceOverview('dept');

  return (
    <div className="dept-workbench">
      {/* 欢迎语 */}
      <div className="page-header">
        <h1 className="page-title">Hello，王建国部门负责人！</h1>
      </div>

      {/* 我的待办 */}
      <section className="section">
        <h2 className="section-title">我的待办</h2>
        <TodoList data={todoList || []} loading={todoLoading} />
      </section>

      {/* 部门项目 */}
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">部门项目</h2>
          <a href="/projects" className="show-all-link">查看全部 &gt;</a>
        </div>
        <ProjectCardList data={deptProjects || []} loading={deptLoading} viewType="pm" />
      </section>

      {/* 协作项目 */}
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">协作项目</h2>
          <a href="/projects" className="show-all-link">查看全部 &gt;</a>
        </div>
        <ProjectCardList data={collabProjects || []} loading={collabLoading} viewType="collab" />
      </section>

      {/* 部门工时 */}
      <section className="section">
        <h2 className="section-title">部门工时</h2>
        <WorkHourChart data={workHours} loading={workHoursLoading} chartType="personnel" />
      </section>

      {/* 业绩概览 */}
      <section className="section">
        <h2 className="section-title">业绩概览</h2>
        <PerformanceOverview data={performance} loading={performanceLoading} />
      </section>
    </div>
  );
};

export default DeptWorkbench;
