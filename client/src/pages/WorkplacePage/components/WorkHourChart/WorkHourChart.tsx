/**
 * 工时图表组件
 */

import React from 'react';
import ReactECharts from 'echarts-for-react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import type { WorkHourChartProps, WorkHourData } from '@/types/workbench';
import Skeleton from '@/components/Skeleton';
import './WorkHourChart.css';

const WorkHourChart: React.FC<WorkHourChartProps> = ({ data, loading, chartType = 'monthly' }) => {
  if (loading) {
    return <Skeleton type="chart" />;
  }

  if (!data) {
    return <div className="empty-state">暂无工时数据</div>;
  }

  // 准备图表数据
  const getChartOption = () => {
    let xAxisData: string[] = [];
    let projectHours: number[] = [];
    let manageHours: number[] = [];

    if (data.monthlyData && chartType === 'monthly') {
      xAxisData = data.monthlyData.map(d => d.month);
      projectHours = data.monthlyData.map(d => d.projectHours);
      manageHours = data.monthlyData.map(d => d.manageHours);
    } else if (data.personnelData && chartType === 'personnel') {
      xAxisData = data.personnelData.map(d => d.name);
      projectHours = data.personnelData.map(d => d.projectHours);
      manageHours = data.personnelData.map(d => d.manageHours);
    } else if (data.projectData && chartType === 'project') {
      xAxisData = data.projectData.map(d => d.projectName);
      projectHours = data.projectData.map(d => d.projectHours);
      manageHours = data.projectData.map(d => d.manageHours);
    }

    return {
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' }
      },
      legend: {
        data: ['项目工时', '管理工时'],
        bottom: 0
      },
      grid: {
        left: '3%',
        right: '4%',
        bottom: '15%',
        top: '3%',
        containLabel: true
      },
      xAxis: {
        type: 'category',
        data: xAxisData,
        axisLabel: {
          rotate: xAxisData.length > 6 ? 45 : 0
        }
      },
      yAxis: {
        type: 'value',
        name: '人天'
      },
      series: [
        {
          name: '项目工时',
          type: 'bar',
          stack: 'total',
          data: projectHours,
          itemStyle: { color: '#2970FF' }
        },
        {
          name: '管理工时',
          type: 'bar',
          stack: 'total',
          data: manageHours,
          itemStyle: { color: '#FA8C16' }
        }
      ]
    };
  };

  return (
    <div className="work-hour-chart">
      <div className="work-hour-layout">
        {/* 左侧：数据卡片 */}
        <div className="hour-stats">
          <div className="stat-card stat-blue">
            <p className="stat-label">年度项目工时</p>
            <div className="stat-value">
              <span className="stat-number">{data.yearProjectHours}</span>
              <span className="stat-unit">人天</span>
            </div>
          </div>
          <div className="stat-card stat-orange">
            <p className="stat-label">年度管理工时</p>
            <div className="stat-value">
              <span className="stat-number">{data.yearManageHours}</span>
              <span className="stat-unit">人天</span>
            </div>
          </div>
          <div className="stat-card stat-green">
            <p className="stat-label">有效工时比</p>
            <div className="stat-value">
              <span className="stat-number">{data.effectiveRatio}</span>
              <span className="stat-unit">%</span>
            </div>
          </div>
        </div>

        {/* 右侧：图表 */}
        <div className="chart-container">
          <ReactECharts option={getChartOption()} style={{ height: '300px', width: '100%' }} />
        </div>
      </div>
    </div>
  );
};

export default WorkHourChart;
