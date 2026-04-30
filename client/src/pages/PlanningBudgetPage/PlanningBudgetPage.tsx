import React from 'react';
import { DownloadIcon, PlusIcon, RefreshCwIcon } from 'lucide-react';
import '../PlanningTaskPage/PlanningTaskPage.css';

const budgetRows = [
  ['CB-001', '人工成本', '126,900.00', '82,400.00', '44,500.00', '运营组', '方案经理、咨询顾问投入'],
  ['CB-002', '差旅费用', '12,000.00', '3,600.00', '8,400.00', '运营组', '客户现场调研与汇报'],
  ['CB-003', '方案材料', '8,500.00', '2,100.00', '6,400.00', '方案组', '汇报材料制作与装订'],
  ['CB-004', '投标费用', '15,000.00', '0.00', '15,000.00', '市场组', '投标文件与保证金准备'],
];

const PlanningBudgetPage: React.FC = () => (
  <div className="planning-space-page">
    <div className="planning-space-toolbar">
      <div className="planning-space-toolbar-left">
        <button className="planning-primary-btn">
          <PlusIcon className="w-4 h-4" />
          新增预算
        </button>
        <button className="planning-toolbar-btn">调整预算</button>
        <button className="planning-toolbar-btn">预算锁定</button>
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
        <label>成本类型</label>
        <select>
          <option>全部</option>
          <option>人工成本</option>
          <option>差旅费用</option>
          <option>方案材料</option>
          <option>投标费用</option>
        </select>
      </div>
      <div className="planning-query-item">
        <label>责任部门</label>
        <input placeholder="请输入责任部门" />
      </div>
      <button className="planning-primary-btn">查询</button>
    </section>

    <div className="planning-space-card">
      <table className="planning-space-table">
        <thead>
          <tr>
            <th>预算编号</th>
            <th>成本类型</th>
            <th>预算金额</th>
            <th>已发生金额</th>
            <th>预计还需</th>
            <th>责任部门</th>
            <th>说明</th>
          </tr>
        </thead>
        <tbody>
          {budgetRows.map((row) => (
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

export default PlanningBudgetPage;
