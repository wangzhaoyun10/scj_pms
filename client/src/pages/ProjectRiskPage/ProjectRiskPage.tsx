/**
 * 项目风险页面
 */

import React, { useState, useEffect } from 'react';
import {
  TrendingUpIcon,
  TrendingDownIcon,
  AlertTriangleIcon,
  RefreshCwIcon,
  DownloadIcon,
  FileTextIcon,
} from 'lucide-react';
import { readCurrentProject } from '@/utils/storage';
import './ProjectRiskPage.css';

interface ProjectRisk {
  id: string;
  description: string;
  impactLevel: string;
  probability: string;
  mitigationPlan: string;
  responsibleName: string;
}

const ProjectRiskPage: React.FC = () => {
  const [risks, setRisks] = useState<ProjectRisk[]>([]);
  const [loading, setLoading] = useState(true);

  const currentProject = readCurrentProject();
  const projectId = currentProject.id || 'proj-001';

  useEffect(() => {
    fetchRisks();
  }, [projectId]);

  const fetchRisks = async () => {
    try {
      setLoading(true);
      const mockData: ProjectRisk[] = [
        { id: 'pr-001', description: '需求变更频繁，可能导致项目延期', impactLevel: '高', probability: '中', mitigationPlan: '建立需求变更控制流程，所有变更需经过评审和审批', responsibleName: '徐明' },
        { id: 'pr-002', description: '外包人员流动风险', impactLevel: '中', probability: '中', mitigationPlan: '建立知识转移机制，关键文档及时归档', responsibleName: '李华' },
        { id: 'pr-003', description: '硬件设备到货延迟', impactLevel: '中', probability: '低', mitigationPlan: '提前下单，与供应商保持密切沟通', responsibleName: '徐明' },
      ];
      setRisks(mockData);
    } catch (error) {
      console.error('获取项目风险数据失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateMetrics = () => {
    const total = risks.length;
    const high = risks.filter(r => r.impactLevel === '高').length;
    const medium = risks.filter(r => r.impactLevel === '中').length;
    const low = risks.filter(r => r.impactLevel === '低').length;

    return [
      { label: '风险总数', value: total, icon: AlertTriangleIcon, trend: '项', trendUp: true },
      { label: '高风险', value: high, icon: AlertTriangleIcon, trend: '需关注', trendUp: high === 0 },
      { label: '中风险', value: medium, icon: AlertTriangleIcon, trend: '监控中', trendUp: true },
      { label: '低风险', value: low, icon: AlertTriangleIcon, trend: '可控', trendUp: true },
    ];
  };

  const metrics = calculateMetrics();

  const handleRefresh = () => fetchRisks();
  const handleExport = () => console.log('导出数据');
  const handleInitiateChange = () => console.log('发起变更');

  const getImpactClass = (level: string) => {
    switch (level) {
      case '高': return 'impact-high';
      case '中': return 'impact-medium';
      case '低': return 'impact-low';
      default: return '';
    }
  };

  if (loading) return <div className="loading">加载中...</div>;

  return (
    <div className="project-risk-page">
      <div className="page-header">
        <h1 className="page-title">项目风险</h1>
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
                <th>风险描述</th>
                <th>影响程度</th>
                <th>发生概率</th>
                <th>应对措施</th>
                <th>执行负责人</th>
              </tr>
            </thead>
            <tbody>
              {risks.map((risk) => (
                <tr key={risk.id}>
                  <td>{risk.description}</td>
                  <td>
                    <span className={`impact-badge ${getImpactClass(risk.impactLevel)}`}>
                      {risk.impactLevel}
                    </span>
                  </td>
                  <td>
                    <span className={`impact-badge ${getImpactClass(risk.probability)}`}>
                      {risk.probability}
                    </span>
                  </td>
                  <td>{risk.mitigationPlan}</td>
                  <td>{risk.responsibleName}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProjectRiskPage;
