/**
 * 项目损益页面
 */

import React from 'react';
import { useParams } from 'react-router-dom';
import {
  TrendingUpIcon,
  DollarSignIcon,
  PieChartIcon,
} from 'lucide-react';
import './ProjectProfitLossPage.css';

const ProjectProfitLossPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  // 损益数据
  const profitLossData = [
    { subject: '项目收入', budget: 580.00, actual: 324.50, variance: -255.50 },
    { subject: '人工成本', budget: 200.00, actual: 120.50, variance: -79.50 },
    { subject: '采购成本', budget: 150.00, actual: 98.20, variance: -51.80 },
    { subject: '费用成本', budget: 30.00, actual: 18.60, variance: -11.40 },
    { subject: '项目利润', budget: 200.00, actual: 87.20, variance: -112.80 },
  ];

  // 计算指标
  const totalRevenue = profitLossData[0].actual;
  const totalCost = profitLossData[1].actual + profitLossData[2].actual + profitLossData[3].actual;
  const totalProfit = profitLossData[4].actual;
  const profitRate = (totalProfit / totalRevenue * 100).toFixed(1);

  return (
    <div className="project-profit-loss-page">
      {/* 页面标题 */}
      <div className="page-header">
        <h1 className="page-title">项目损益</h1>
      </div>

      {/* 指标卡 */}
      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-header">
            <span className="metric-label">项目收入</span>
            <div className="metric-icon"><DollarSignIcon className="w-5 h-5" /></div>
          </div>
          <div className="metric-value">¥{totalRevenue.toFixed(2)}万</div>
          <div className="metric-trend trend-up">
            <TrendingUpIcon className="w-4 h-4" />
            <span>实际收入</span>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <span className="metric-label">项目成本</span>
            <div className="metric-icon"><DollarSignIcon className="w-5 h-5" /></div>
          </div>
          <div className="metric-value">¥{totalCost.toFixed(2)}万</div>
          <div className="metric-trend trend-up">
            <TrendingUpIcon className="w-4 h-4" />
            <span>已发生成本</span>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <span className="metric-label">项目利润</span>
            <div className="metric-icon"><TrendingUpIcon className="w-5 h-5" /></div>
          </div>
          <div className="metric-value">¥{totalProfit.toFixed(2)}万</div>
          <div className="metric-trend trend-up">
            <TrendingUpIcon className="w-4 h-4" />
            <span>当前利润</span>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <span className="metric-label">利润率</span>
            <div className="metric-icon"><PieChartIcon className="w-5 h-5" /></div>
          </div>
          <div className="metric-value">{profitRate}%</div>
          <div className="metric-trend trend-up">
            <TrendingUpIcon className="w-4 h-4" />
            <span>利润率</span>
          </div>
        </div>
      </div>

      {/* 损益表 */}
      <div className="data-section">
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>科目</th>
                <th>预算(万元)</th>
                <th>实际(万元)</th>
                <th>差异(万元)</th>
              </tr>
            </thead>
            <tbody>
              {profitLossData.map((item, index) => (
                <tr key={index} className={item.subject === '项目利润' ? 'profit-row' : ''}>
                  <td>{item.subject}</td>
                  <td>¥{item.budget.toFixed(2)}</td>
                  <td>¥{item.actual.toFixed(2)}</td>
                  <td className={item.variance < 0 ? 'negative' : 'positive'}>
                    ¥{item.variance.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProjectProfitLossPage;
