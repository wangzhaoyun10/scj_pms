/**
 * 普通员工工作台组件
 */

import React from 'react';
import { useTodoList, useMyProjects, useWorkHourAnalysis } from '@/hooks/useWorkbench';
import TodoList from '../TodoList/TodoList';
import { ProjectCardList } from '../ProjectCard/ProjectCard';
import WorkHourChart from '../WorkHourChart/WorkHourChart';

const EmployeeWorkbench: React.FC = () => {
  const { data: todoList, loading: todoLoading } = useTodoList('employee', 1, 4);
  const { data: workHours, loading: workHoursLoading } = useWorkHourAnalysis('employee');
  const { data: projects, loading: projectsLoading } = useMyProjects('employee');

  return (
    <div className="employee-workbench">
      {/* 欢迎语 */}
      <div className="page-header">
        <h1 className="page-title">Hello，李小龙工程师！</h1>
      </div>

      {/* 我的待办 */}
      <section className="section">
        <h2 className="section-title">我的待办</h2>
        <TodoList data={todoList || []} loading={todoLoading} />
      </section>

      {/* 我的工时 */}
      <section className="section">
        <h2 className="section-title">我的工时</h2>
        <WorkHourChart data={workHours} loading={workHoursLoading} chartType="project" />
      </section>

      {/* 我的项目 */}
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">我的项目</h2>
          <a href="/projects" className="show-all-link">查看全部 &gt;</a>
        </div>
        <ProjectCardList data={projects || []} loading={projectsLoading} viewType="employee" />
      </section>
    </div>
  );
};

export default EmployeeWorkbench;
