/**
 * 项目经理工作台组件
 */

import React from 'react';
import { useTodoList, useMyProjects } from '@/hooks/useWorkbench';
import TodoList from '../TodoList/TodoList';
import { ProjectCardList } from '../ProjectCard/ProjectCard';

const PMWorkbench: React.FC = () => {
  const { data: todoList, loading: todoLoading } = useTodoList('pm', 1, 4);
  const { data: projects, loading: projectsLoading } = useMyProjects('pm');

  return (
    <div className="pm-workbench">
      {/* 欢迎语 */}
      <div className="page-header">
        <h1 className="page-title">Hello，张明华项目经理！</h1>
      </div>

      {/* 我的待办 */}
      <section className="section">
        <h2 className="section-title">我的待办</h2>
        <TodoList data={todoList || []} loading={todoLoading} />
      </section>

      {/* 我的项目 */}
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">我的项目</h2>
          <a href="/projects" className="show-all-link">查看全部 &gt;</a>
        </div>
        <ProjectCardList data={projects || []} loading={projectsLoading} viewType="pm" />
      </section>
    </div>
  );
};

export default PMWorkbench;
