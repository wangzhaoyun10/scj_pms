/**
 * 项目费用预算页面
 */

import React, { useState, useEffect } from 'react';
import {
  TrendingUpIcon,
  TrendingDownIcon,
  ReceiptIcon,
  DollarSignIcon,
  RefreshCwIcon,
  DownloadIcon,
  FileTextIcon,
} from 'lucide-react';
import { readCurrentProject } from '@/utils/storage';
import './ProjectExpenseBudgetPage.css';

interface ExpenseBudget {
  id: string;
  costItemName: string;
  costType: string;
  planAmount: number;
  actualAmount: number;
}

const ProjectExpenseBudgetPage: React.FC = () => {
  const [budgets, setBudgets] = useState<ExpenseBudget[]>([]);
  const [loading, setLoading] = useState(true);

  const currentProject = readCurrentProject();
  const projectId = currentProject.id || 'proj-001';

  useEffect(() => {
    fetchBudgets();
  }, [projectId]);

  const fetchBudgets = async () => {
    try {
      setLoading(true);
      const mockData: ExpenseBudget[] = [
        { id: 'peb-001', costItemName: '差旅费', costType: '费用', planAmount: 50000, actualAmount: 28000 },
        { id: 'peb-002', costItemName: '培训费', costType: '费用', planAmount: 30000, actualAmount: 15000 },
        { id: 'peb-003', costItemName: '会议费', costType: '费用', planAmount: 20000, actualAmount: 12000 },
        { id: 'peb-004', costItemName: '其他费用', costType: '费用', planAmount: 10000, actualAmount: 5000 },
      ];
      setBudgets(mockData);
    } catch (error) {
      console.error('获取费用预算数据失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateMetrics = () => {
    const totalPlanAmount = budgets.reduce((sum, b) => sum + b.planAmount, 0);
    const totalActualAmount = budgets.reduce((sum, b) => sum + b.actualAmount, 0);
    const remainingBudget = totalPlanAmount - totalActualAmount;

    return [
      { label: '计划总预算', value: `¥${(totalPlanAmount / 10000).toFixed(0)}万`, icon: DollarSignIcon, trend: '预算', trendUp: true },
      { label: '实际总成本', value: `¥${(totalActualAmount / 10000).toFixed(0)}万`, icon: ReceiptIcon, trend: '已发生', trendUp: true },
      { label: '预算执行率', value: `${Math.round((totalActualAmount / totalPlanAmount) * 100)}%`, icon: TrendingUpIcon, trend: totalActualAmount > totalPlanAmount * 0.8 ? '偏高' : '正常', trendUp: totalActualAmount <= totalPlanAmount * 0.8 },
      { label: '剩余预算', value: `¥${(remainingBudget / 10000).toFixed(0)}万`, icon: DollarSignIcon, trend: '可用', trendUp: remainingBudget > 0 },
    ];
  };

  const metrics = calculateMetrics();

  const handleRefresh = () => fetchBudgets();
  const handleExport = () => console.log('导出数据');
  const handleInitiateChange = () => console.log('发起变更');

  if (loading) return <div className="loading">加载中...</div>;

  return (
    <div className="project-expense-budget-page">
      <div className="page-header">
        <h1 className="page-title">费用预算</h1>
      </div>

      <div className="metrics-grid">
        {metrics.map((metric, index) => (
          <div key={index} className="metric-card">
            <div className="metric-header">
              <span className="metric-label">{metric.label}</span>
              <div className="metric-icon"><metric.icon className="w-5 h-5" /></div>
            </div>
            <div className="metric-value">{metric.value}</div>
            <div className={`metric-trend ${metric.trendUp ? 'trend-up' : 'trend-down'}`}>
              {metric.trendUp ? <TrendingUpIcon className="w-4 h-4" /> : <TrendingDownIcon className="w-4 h-4" />}
              <span>{metric.trend}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="action-bar">
        <div className="action-buttons">
          <button className="action-button" onClick={handleInitiateChange}>
            <FileTextIcon className="w-4 h-4" />发起变更
          </button>
          <button className="action-button" onClick={handleRefresh}>
            <RefreshCwIcon className="w-4 h-4" />刷新
          </button>
          <button className="action-button" onClick={handleExport}>
            <DownloadIcon className="w-4 h-4" />导出
          </button>
        </div>
      </div>

      <div className="data-section">
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th rowSpan={2}>成本编码</th>
                <th rowSpan={2}>成本类型</th>
                <th colSpan={2}>预算执行</th>
              </tr>
              <tr>
                <th>计划预算</th>
                <th>实际成本</th>
              </tr>
            </thead>
            <tbody>
              {budgets.map((budget) => (
                <tr key={budget.id}>
                  <td>{budget.costItemName}</td>
                  <td>{budget.costType}</td>
                  <td>¥{budget.planAmount.toLocaleString()}</td>
                  <td>¥{budget.actualAmount.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProjectExpenseBudgetPage;
