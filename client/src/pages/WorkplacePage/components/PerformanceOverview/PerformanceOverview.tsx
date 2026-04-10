/**
 * 业绩概览组件
 */

import React from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';
import type { PerformanceOverviewProps, PerformanceMetric } from '@/types/workbench';
import Skeleton from '@/components/Skeleton';
import './PerformanceOverview.css';

/**
 * 指标卡片组件
 */
const MetricCard: React.FC<{ metric: PerformanceMetric }> = ({ metric }) => {
  return (
    <div className="metric-card">
      <p className="metric-label">{metric.name}</p>
      <div className="metric-value">
        <span className={`metric-number ${metric.isAbnormal ? 'metric-number-warning' : ''}`}>
          {Math.floor(metric.value)}
        </span>
        <span className="metric-unit">{metric.unit}</span>
      </div>
      <div className={`metric-trend ${metric.trend}`}>
        {metric.trend === 'up' ? (
          <ArrowUp className="w-4 h-4" />
        ) : (
          <ArrowDown className="w-4 h-4" />
        )}
        <span>{Math.abs(metric.changeRate)}%</span>
      </div>
      {metric.note && <p className="metric-note">{metric.note}</p>}
    </div>
  );
};

const PerformanceOverview: React.FC<PerformanceOverviewProps> = ({ data, loading }) => {
  if (loading) {
    return <Skeleton type="card" count={8} />;
  }

  if (!data || !data.metrics || data.metrics.length === 0) {
    return <div className="empty-state">暂无业绩数据</div>;
  }

  return (
    <div className="performance-overview">
      <div className="metrics-grid">
        {data.metrics.map((metric, index) => (
          <MetricCard key={index} metric={metric} />
        ))}
      </div>
    </div>
  );
};

export default PerformanceOverview;
