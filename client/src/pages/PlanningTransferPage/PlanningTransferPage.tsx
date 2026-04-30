import React from 'react';
import { CheckCircleIcon, RefreshCwIcon } from 'lucide-react';
import '../PlanningTaskPage/PlanningTaskPage.css';
import './PlanningTransferPage.css';

const checkRows = [
  ['合同是否签订', '已满足', '合同编号 HT-2026-001 已归档'],
  ['项目范围是否明确', '已满足', '方案边界与交付范围已确认'],
  ['预算是否确认', '待确认', '策划预算已完成，交付预算待项目经理复核'],
  ['里程碑是否生成', '已满足', '已生成 6 个交付里程碑'],
  ['方案文档是否归档', '已满足', '方案、纪要、预算测算均已归档'],
  ['交付负责人是否确认', '待确认', '待交付经理接收'],
  ['技术交底是否完成', '未开始', '转交付前组织交底会'],
];

const PlanningTransferPage: React.FC = () => (
  <div className="planning-space-page">
    <div className="planning-space-toolbar">
      <div className="planning-space-toolbar-left">
        <button className="planning-primary-btn">
          <CheckCircleIcon className="w-4 h-4" />
          生成交付项目
        </button>
        <button className="planning-toolbar-btn">发起交底</button>
        <button className="planning-toolbar-btn">交付经理接收</button>
      </div>
      <div className="planning-space-toolbar-right">
        <button className="planning-toolbar-btn">
          <RefreshCwIcon className="w-4 h-4" />
          刷新
        </button>
      </div>
    </div>

    <section className="transfer-summary">
      <div>
        <span>转交付状态</span>
        <strong>待交付接收</strong>
      </div>
      <div>
        <span>交付项目编号</span>
        <strong>暂未生成</strong>
      </div>
      <div>
        <span>交付经理</span>
        <strong>待确认</strong>
      </div>
      <div>
        <span>检查完成度</span>
        <strong>4/7</strong>
      </div>
    </section>

    <div className="planning-space-card">
      <table className="planning-space-table">
        <thead>
          <tr>
            <th>检查项</th>
            <th>状态</th>
            <th>说明</th>
          </tr>
        </thead>
        <tbody>
          {checkRows.map((row) => (
            <tr key={row[0]}>
              <td>{row[0]}</td>
              <td>{row[1]}</td>
              <td>{row[2]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default PlanningTransferPage;
