import React from 'react';
import { DownloadIcon, PlusIcon, RefreshCwIcon } from 'lucide-react';
import './PlanningTaskPage.css';

const taskRows = [
  ['RW-001', '客户需求澄清', '客户沟通', '郭莹', '2026-04-28', '2026-05-06', '高', '进行中', '60%'],
  ['RW-002', '初版方案框架编制', '方案编制', '孙桦韬', '2026-05-02', '2026-05-10', '高', '未开始', '0%'],
  ['RW-003', '策划预算测算', '预算测算', '运营组', '2026-05-08', '2026-05-14', '中', '未开始', '0%'],
  ['RW-004', '内部方案评审', '内部评审', '李文浩', '2026-05-15', '2026-05-18', '中', '未开始', '0%'],
];

const PlanningTaskPage: React.FC = () => (
  <div className="planning-space-page">
    <div className="planning-space-toolbar">
      <div className="planning-space-toolbar-left">
        <button className="planning-primary-btn">
          <PlusIcon className="w-4 h-4" />
          新增任务
        </button>
        <button className="planning-toolbar-btn">分配</button>
        <button className="planning-toolbar-btn">完成</button>
        <button className="planning-toolbar-btn">关闭</button>
      </div>
      <div className="planning-space-toolbar-right">
        <button className="planning-toolbar-btn">
          <DownloadIcon className="w-4 h-4" />
          导出
        </button>
        <button className="planning-toolbar-btn">
          <RefreshCwIcon className="w-4 h-4" />
          刷新
        </button>
      </div>
    </div>

    <section className="planning-space-filter">
      <div className="planning-query-item">
        <label>任务名称</label>
        <input placeholder="请输入任务名称" />
      </div>
      <div className="planning-query-item">
        <label>责任人</label>
        <input placeholder="请输入责任人" />
      </div>
      <div className="planning-query-item">
        <label>状态</label>
        <select>
          <option>全部</option>
          <option>未开始</option>
          <option>进行中</option>
          <option>已完成</option>
        </select>
      </div>
      <button className="planning-primary-btn">查询</button>
    </section>

    <div className="planning-space-card">
      <table className="planning-space-table">
        <thead>
          <tr>
            <th>任务编号</th>
            <th>任务名称</th>
            <th>任务类型</th>
            <th>责任人</th>
            <th>计划开始</th>
            <th>计划完成</th>
            <th>优先级</th>
            <th>状态</th>
            <th>完成率</th>
          </tr>
        </thead>
        <tbody>
          {taskRows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, index) => (
                <td key={`${row[0]}-${index}`}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default PlanningTaskPage;
