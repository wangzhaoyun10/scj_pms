/**
 * 项目人工预算页面
 */

import React, { useState, useEffect } from 'react';
import {
  TrendingUpIcon,
  TrendingDownIcon,
  UsersIcon,
  DollarSignIcon,
  RefreshCwIcon,
  DownloadIcon,
  FileTextIcon,
} from 'lucide-react';
import { readCurrentProject } from '@/utils/storage';
import './ProjectLaborBudgetPage.css';

interface LaborBudget {
  id: string;
  levelName: string;
  source: string;
  planManDays: number;
  planAmount: number;
  actualManDays: number;
  actualAmount: number;
}

const ProjectLaborBudgetPage: React.FC = () => {
  const [budgets, setBudgets] = useState<LaborBudget[]>([]);
  const [loading, setLoading] = useState(true);

  const currentProject = readCurrentProject();
  const projectId = currentProject.id || 'proj-001';

  useEffect(() => {
    fetchBudgets();
  }, [projectId]);

  const fetchBudgets = async () => {
    try {
      setLoading(true);
      // 模拟数据
      const mockData: LaborBudget[] = [
        { id: 'plb-001', levelName: 'G7', source: '内部', planManDays: 50, planAmount: 125000, actualManDays: 30, actualAmount: 75000 },
        { id: 'plb-002', levelName: 'G6', source: '内部', planManDays: 120, planAmount: 216000, actualManDays: 80, actualAmount: 144000 },
        { id: 'plb-003', levelName: 'G5', source: '内部', planManDays: 200, planAmount: 240000, actualManDays: 120, actualAmount: 144000 },
        { id: 'plb-004', levelName: 'G4', source: '内部', planManDays: 150, planAmount: 120000, actualManDays: 80, actualAmount: 64000 },
        { id: 'plb-005', levelName: 'G5', source: '外包', planManDays: 100, planAmount: 120000, actualManDays: 40, actualAmount: 48000 },
      ];
      setBudgets(mockData);
    } catch (error) {
      console.error('获取人工预算数据失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateMetrics = () => {
    const totalPlanManDays = budgets.reduce((sum, b) => sum + b.planManDays, 0);
    const totalPlanAmount = budgets.reduce((sum, b) => sum + b.planAmount, 0);
    const totalActualManDays = budgets.reduce((sum, b) => sum + b.actualManDays, 0);
    const totalActualAmount = budgets.reduce((sum, b) => sum + b.actualAmount, 0);

    return [
      { label: '计划总人天', value: totalPlanManDays, icon: UsersIcon, trend: '人天', trendUp: true },
      { label: '计划总金额', value: `¥${(totalPlanAmount / 10000).toFixed(0)}万`, icon: DollarSignIcon, trend: '预算', trendUp: true },
      { label: '实际总人天', value: totalActualManDays, icon: UsersIcon, trend: `${Math.round((totalActualManDays / totalPlanManDays) * 100)}%`, trendUp: true },
      { label: '实际总金额', value: `¥${(totalActualAmount / 10000).toFixed(0)}万`, icon: DollarSignIcon, trend: `${Math.round((totalActualAmount / totalPlanAmount) * 100)}%`, trendUp: totalActualAmount <= totalPlanAmount },
    ];
  };

  const metrics = calculateMetrics();

  const handleRefresh = () => fetchBudgets();
  const handleExport = () => console.log('导出数据');
  const handleInitiateChange = () => console.log('发起变更');

  if (loading) return <div className="loading">加载中...</div>;

  return (
    <div className="project-labor-budget-page">
      <div className="page-header">
        <h1 className="page-title">人工预算</h1>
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
                <th rowSpan={2}>级别</th>
                <th rowSpan={2}>来源</th>
                <th colSpan={2}>计划</th>
                <th colSpan={2}>执行</th>
              </tr>
              <tr>
                <th>预算(人天)</th>
                <th>预算(金额)</th>
                <th>实际人天</th>
                <th>实际成本</th>
              </tr>
            </thead>
            <tbody>
              {budgets.map((budget) => (
                <tr key={budget.id}>
                  <td>{budget.levelName}</td>
                  <td>{budget.source}</td>
                  <td>{budget.planManDays}</td>
                  <td>¥{budget.planAmount.toLocaleString()}</td>
                  <td>{budget.actualManDays}</td>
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

export default ProjectLaborBudgetPage;
