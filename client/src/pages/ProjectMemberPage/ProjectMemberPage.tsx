/**
 * 项目成员页面
 */

import React, { useState, useEffect } from 'react';
import {
  TrendingUpIcon,
  TrendingDownIcon,
  UsersIcon,
  RefreshCwIcon,
  DownloadIcon,
  FileTextIcon,
} from 'lucide-react';
import { readCurrentProject } from '@/utils/storage';
import './ProjectMemberPage.css';

interface ProjectMember {
  id: string;
  employeeName: string;
  role: string;
  departmentName: string;
  levelName: string;
  source: string;
}

const ProjectMemberPage: React.FC = () => {
  const [members, setMembers] = useState<ProjectMember[]>([]);
  const [loading, setLoading] = useState(true);

  const currentProject = readCurrentProject();
  const projectId = currentProject.id || 'proj-001';

  useEffect(() => {
    fetchMembers();
  }, [projectId]);

  const fetchMembers = async () => {
    try {
      setLoading(true);
      const mockData: ProjectMember[] = [
        { id: 'pmb-001', employeeName: '徐明', role: '项目经理', departmentName: '项目管理部', levelName: 'G7', source: '内部' },
        { id: 'pmb-002', employeeName: '李华', role: '技术负责人', departmentName: '研发部', levelName: 'G6', source: '内部' },
        { id: 'pmb-003', employeeName: '张伟', role: '前端开发', departmentName: '前端开发组', levelName: 'G5', source: '内部' },
        { id: 'pmb-004', employeeName: '王芳', role: '后端开发', departmentName: '后端开发组', levelName: 'G5', source: '内部' },
        { id: 'pmb-005', employeeName: '刘强', role: '测试工程师', departmentName: '测试部', levelName: 'G4', source: '内部' },
        { id: 'pmb-006', employeeName: '陈明', role: '产品经理', departmentName: '产品部', levelName: 'G6', source: '内部' },
        { id: 'pmb-007', employeeName: '外包人员A', role: '前端开发', departmentName: '前端开发组', levelName: 'G5', source: '外包' },
      ];
      setMembers(mockData);
    } catch (error) {
      console.error('获取项目成员数据失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateMetrics = () => {
    const total = members.length;
    const internal = members.filter(m => m.source === '内部').length;
    const outsource = members.filter(m => m.source === '外包').length;
    const avgLevel = members.reduce((sum, m) => sum + parseInt(m.levelName.replace('G', '')), 0) / total;

    return [
      { label: '成员总数', value: total, icon: UsersIcon, trend: '人', trendUp: true },
      { label: '内部人员', value: internal, icon: UsersIcon, trend: `${Math.round((internal / total) * 100)}%`, trendUp: true },
      { label: '外包人员', value: outsource, icon: UsersIcon, trend: `${Math.round((outsource / total) * 100)}%`, trendUp: true },
      { label: '平均级别', value: `G${avgLevel.toFixed(1)}`, icon: TrendingUpIcon, trend: '级别', trendUp: true },
    ];
  };

  const metrics = calculateMetrics();

  const handleRefresh = () => fetchMembers();
  const handleExport = () => console.log('导出数据');
  const handleInitiateChange = () => console.log('发起变更');

  if (loading) return <div className="loading">加载中...</div>;

  return (
    <div className="project-member-page">
      <div className="page-header">
        <h1 className="page-title">项目成员</h1>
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
                <th>成员</th>
                <th>角色</th>
                <th>部门</th>
                <th>级别</th>
                <th>来源</th>
              </tr>
            </thead>
            <tbody>
              {members.map((member) => (
                <tr key={member.id}>
                  <td>{member.employeeName}</td>
                  <td>{member.role}</td>
                  <td>{member.departmentName}</td>
                  <td>{member.levelName}</td>
                  <td>
                    <span className={`source-badge ${member.source === '内部' ? 'internal' : 'outsource'}`}>
                      {member.source}
                    </span>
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

export default ProjectMemberPage;
