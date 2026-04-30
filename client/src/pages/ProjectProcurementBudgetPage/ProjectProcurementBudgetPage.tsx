/**
 * 项目采购预算页面
 */

import React, { useState, useEffect } from 'react';
import {
  TrendingUpIcon,
  TrendingDownIcon,
  PackageIcon,
  DollarSignIcon,
  RefreshCwIcon,
  DownloadIcon,
  FileTextIcon,
} from 'lucide-react';
import { readCurrentProject } from '@/utils/storage';
import './ProjectProcurementBudgetPage.css';

interface ProcurementBudget {
  id: string;
  materialName: string;
  materialType: string;
  unit: string;
  planQuantity: number;
  taxRate: number;
  planAmountWithTax: number;
  planAmountWithoutTax: number;
  submittedQuantity: number;
  approvedQuantity: number;
  approvedAmount: number;
}

const ProjectProcurementBudgetPage: React.FC = () => {
  const [budgets, setBudgets] = useState<ProcurementBudget[]>([]);
  const [loading, setLoading] = useState(true);

  const currentProject = readCurrentProject();
  const projectId = currentProject.id || 'proj-001';

  useEffect(() => {
    fetchBudgets();
  }, [projectId]);

  const fetchBudgets = async () => {
    try {
      setLoading(true);
      const mockData: ProcurementBudget[] = [
        { id: 'ppb-001', materialName: '服务器-Dell R750', materialType: '硬件', unit: '台', planQuantity: 10, taxRate: 13, planAmountWithTax: 565000, planAmountWithoutTax: 500000, submittedQuantity: 8, approvedQuantity: 6, approvedAmount: 339000 },
        { id: 'ppb-002', materialName: '交换机-华为S5735', materialType: '硬件', unit: '台', planQuantity: 20, taxRate: 13, planAmountWithTax: 226000, planAmountWithoutTax: 200000, submittedQuantity: 15, approvedQuantity: 12, approvedAmount: 135600 },
        { id: 'ppb-003', materialName: '监控摄像头-海康威视', materialType: '硬件', unit: '个', planQuantity: 100, taxRate: 13, planAmountWithTax: 565000, planAmountWithoutTax: 500000, submittedQuantity: 80, approvedQuantity: 60, approvedAmount: 339000 },
        { id: 'ppb-004', materialName: 'Oracle数据库许可', materialType: '软件', unit: '套', planQuantity: 2, taxRate: 6, planAmountWithTax: 212000, planAmountWithoutTax: 200000, submittedQuantity: 2, approvedQuantity: 2, approvedAmount: 212000 },
        { id: 'ppb-005', materialName: '中间件-WebLogic', materialType: '软件', unit: '套', planQuantity: 4, taxRate: 6, planAmountWithTax: 424000, planAmountWithoutTax: 400000, submittedQuantity: 2, approvedQuantity: 2, approvedAmount: 212000 },
      ];
      setBudgets(mockData);
    } catch (error) {
      console.error('获取采购预算数据失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateMetrics = () => {
    const totalPlanAmount = budgets.reduce((sum, b) => sum + b.planAmountWithTax, 0);
    const totalApprovedAmount = budgets.reduce((sum, b) => sum + b.approvedAmount, 0);
    const totalPlanQuantity = budgets.reduce((sum, b) => sum + b.planQuantity, 0);
    const totalApprovedQuantity = budgets.reduce((sum, b) => sum + b.approvedQuantity, 0);

    return [
      { label: '计划总数量', value: totalPlanQuantity, icon: PackageIcon, trend: '件', trendUp: true },
      { label: '计划总金额', value: `¥${(totalPlanAmount / 10000).toFixed(0)}万`, icon: DollarSignIcon, trend: '预算', trendUp: true },
      { label: '已审批数量', value: totalApprovedQuantity, icon: PackageIcon, trend: `${Math.round((totalApprovedQuantity / totalPlanQuantity) * 100)}%`, trendUp: true },
      { label: '已审批金额', value: `¥${(totalApprovedAmount / 10000).toFixed(0)}万`, icon: DollarSignIcon, trend: `${Math.round((totalApprovedAmount / totalPlanAmount) * 100)}%`, trendUp: true },
    ];
  };

  const metrics = calculateMetrics();

  const handleRefresh = () => fetchBudgets();
  const handleExport = () => console.log('导出数据');
  const handleInitiateChange = () => console.log('发起变更');

  if (loading) return <div className="loading">加载中...</div>;

  return (
    <div className="project-procurement-budget-page">
      <div className="page-header">
        <h1 className="page-title">采购预算</h1>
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
                <th rowSpan={2}>物料</th>
                <th rowSpan={2}>物料类型</th>
                <th rowSpan={2}>单位</th>
                <th colSpan={4}>计划</th>
                <th colSpan={3}>执行</th>
              </tr>
              <tr>
                <th>数量</th>
                <th>税率(%)</th>
                <th>含税金额</th>
                <th>不含税金额</th>
                <th>已提交申请</th>
                <th>采购已审批</th>
                <th>已审批金额</th>
              </tr>
            </thead>
            <tbody>
              {budgets.map((budget) => (
                <tr key={budget.id}>
                  <td>{budget.materialName}</td>
                  <td>{budget.materialType}</td>
                  <td>{budget.unit}</td>
                  <td>{budget.planQuantity}</td>
                  <td>{budget.taxRate}</td>
                  <td>¥{budget.planAmountWithTax.toLocaleString()}</td>
                  <td>¥{budget.planAmountWithoutTax.toLocaleString()}</td>
                  <td>{budget.submittedQuantity}</td>
                  <td>{budget.approvedQuantity}</td>
                  <td>¥{budget.approvedAmount.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProjectProcurementBudgetPage;
