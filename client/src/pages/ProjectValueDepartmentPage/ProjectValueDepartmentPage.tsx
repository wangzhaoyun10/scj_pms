/**
 * 产值参与部门页面
 * 指标卡 + 表格，无详情页
 */

import React, { useState, useEffect } from 'react';
import {
  TrendingUpIcon,
  TrendingDownIcon,
  UsersIcon,
  PercentIcon,
  RefreshCwIcon,
  DownloadIcon,
  FileTextIcon,
} from 'lucide-react';
import { readCurrentProject } from '@/utils/storage';
import './ProjectValueDepartmentPage.css';

interface ValueDepartment {
  id: string;
  departmentName: string;
  allocationRate: number;
  allocatedValue: number;
}

const ProjectValueDepartmentPage: React.FC = () => {
  const [departments, setDepartments] = useState<ValueDepartment[]>([]);
  const [loading, setLoading] = useState(true);

  const currentProject = readCurrentProject();
  const projectId = currentProject.id || 'proj-001';

  useEffect(() => {
    fetchDepartments();
  }, [projectId]);

  const fetchDepartments = async () => {
    try {
      setLoading(true);
      const mockData: ValueDepartment[] = [
        { id: 'vd-001', departmentName: '智慧城市事业部', allocationRate: 40, allocatedValue: 1052000 },
        { id: 'vd-002', departmentName: '软件开发部', allocationRate: 30, allocatedValue: 789000 },
        { id: 'vd-003', departmentName: '系统集成部', allocationRate: 20, allocatedValue: 526000 },
        { id: 'vd-004', departmentName: '测试部', allocationRate: 10, allocatedValue: 263000 },
      ];
      setDepartments(mockData);
    } catch (error) {
      console.error('获取产值参与部门失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const totalRate = departments.reduce((sum, d) => sum + d.allocationRate, 0);
  const totalValue = departments.reduce((sum, d) => sum + d.allocatedValue, 0);
  const metrics = [
    { label: '参与部门数', value: departments.length, icon: UsersIcon, trend: '个部门', trendUp: true },
    { label: '总分配比例', value: `${totalRate}%`, icon: PercentIcon, trend: totalRate === 100 ? '正常' : '异常', trendUp: totalRate === 100 },
    { label: '已分配产值', value: `¥${(totalValue / 10000).toFixed(0)}万`, icon: TrendingUpIcon, trend: '累计', trendUp: true },
    { label: '平均分配率', value: `${(totalRate / departments.length).toFixed(1)}%`, icon: PercentIcon, trend: '平均', trendUp: true },
  ];

  const handleInitiateChange = () => console.log('发起变更');
  const handleRefresh = () => fetchDepartments();
  const handleExport = () => console.log('导出');

  if (loading) return <div className="loading">加载中...</div>;

  return (
    <div className="project-value-department-page">
      <div className="page-header">
        <h1 className="page-title">产值参与部门</h1>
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
                <th>部门名称</th>
                <th>分配比例</th>
                <th>已分配产值</th>
              </tr>
            </thead>
            <tbody>
              {departments.map((dept) => (
                <tr key={dept.id}>
                  <td>{dept.departmentName}</td>
                  <td>{dept.allocationRate}%</td>
                  <td>¥{dept.allocatedValue.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProjectValueDepartmentPage;
