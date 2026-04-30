import React from 'react';
import { DownloadIcon, RefreshCwIcon } from 'lucide-react';
import '../PlanningTaskPage/PlanningTaskPage.css';

const logRows = [
  ['2026-04-28 09:20', '郭莹', '客户经理进入', '商机四要素审核通过，客户经理接收策划项目'],
  ['2026-04-28 10:15', '孙桦韬', '方案经理进入', '已分配方案经理并创建方案策划任务'],
  ['2026-04-29 16:30', '李文浩', '新增跟进', '客户反馈需补充预算拆分口径'],
  ['2026-05-02 11:00', '运营组', '预算调整', '补充差旅费用与方案材料费用'],
];

const PlanningOperationLogPage: React.FC = () => (
  <div className="planning-space-page">
    <div className="planning-space-toolbar">
      <div className="planning-space-toolbar-left">
        <button className="planning-toolbar-btn">
          <DownloadIcon className="w-4 h-4" />
          导出
        </button>
      </div>
      <div className="planning-space-toolbar-right">
        <button className="planning-toolbar-btn">
          <RefreshCwIcon className="w-4 h-4" />
          刷新
        </button>
      </div>
    </div>

    <section className="planning-space-filter">
      <div className="planning-query-item">
        <label>操作人</label>
        <input placeholder="请输入操作人" />
      </div>
      <div className="planning-query-item">
        <label>操作类型</label>
        <input placeholder="请输入操作类型" />
      </div>
      <button className="planning-primary-btn">查询</button>
    </section>

    <div className="planning-space-card">
      <table className="planning-space-table">
        <thead>
          <tr>
            <th>操作时间</th>
            <th>操作人</th>
            <th>操作类型</th>
            <th>操作内容</th>
          </tr>
        </thead>
        <tbody>
          {logRows.map((row) => (
            <tr key={`${row[0]}-${row[2]}`}>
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

export default PlanningOperationLogPage;
