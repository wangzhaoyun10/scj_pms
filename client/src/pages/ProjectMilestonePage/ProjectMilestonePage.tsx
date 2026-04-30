/**
 * 项目里程碑计划页面
 * 统一的项目空间页面模板：指标卡 + 表格 + 操作按钮
 */

import React, { useState, useEffect } from 'react';
import {
  TrendingUpIcon,
  TrendingDownIcon,
  CalendarIcon,
  DollarSignIcon,
  UsersIcon,
  RefreshCwIcon,
  DownloadIcon,
  FileTextIcon,
  CheckCircleIcon,
} from 'lucide-react';
import { readCurrentProject } from '@/utils/storage';
import './ProjectMilestonePage.css';

interface Milestone {
  id: string;
  wbsCode: string;
  milestoneName: string;
  deliverables: string[];
  planStartDate: string;
  planEndDate: string;
  planDuration: number;
  planBudget: number;
  responsibleName: string;
  needConfirmation: boolean;
  needExternalReview: boolean;
  status: string;
  actualEndDate: string;
  actualManDays: number;
  actualCost: number;
}

const ProjectMilestonePage: React.FC = () => {
  const [milestones, setMilestones] = useState<Milestone[]>([]);
  const [loading, setLoading] = useState(true);

  // 获取当前项目ID
  const currentProject = readCurrentProject();
  const projectId = currentProject.id || 'proj-001';

  useEffect(() => {
    fetchMilestones();
  }, [projectId]);

  const fetchMilestones = async () => {
    try {
      setLoading(true);
      // TODO: 调用后端API获取数据
      // const response = await fetch(`/api/projects/${projectId}/milestones`);
      // const data = await response.json();
      // setMilestones(data);

      // 模拟数据
      const mockData: Milestone[] = [
        {
          id: 'pm-001',
          wbsCode: '1.1',
          milestoneName: '项目启动',
          deliverables: ['项目启动会会议纪要', '项目计划书'],
          planStartDate: '2024-01-15',
          planEndDate: '2024-01-20',
          planDuration: 5,
          planBudget: 50000,
          responsibleName: '徐明',
          needConfirmation: true,
          needExternalReview: false,
          status: '已完成',
          actualEndDate: '2024-01-20',
          actualManDays: 5,
          actualCost: 40000,
        },
        {
          id: 'pm-002',
          wbsCode: '1.2',
          milestoneName: '需求调研',
          deliverables: ['需求调研报告', '需求规格说明书'],
          planStartDate: '2024-01-21',
          planEndDate: '2024-02-10',
          planDuration: 20,
          planBudget: 150000,
          responsibleName: '李华',
          needConfirmation: true,
          needExternalReview: false,
          status: '已完成',
          actualEndDate: '2024-02-08',
          actualManDays: 18,
          actualCost: 140000,
        },
        {
          id: 'pm-003',
          wbsCode: '1.3',
          milestoneName: '总体设计',
          deliverables: ['总体设计方案', '技术架构文档'],
          planStartDate: '2024-02-11',
          planEndDate: '2024-02-28',
          planDuration: 18,
          planBudget: 120000,
          responsibleName: '李华',
          needConfirmation: true,
          needExternalReview: true,
          status: '已完成',
          actualEndDate: '2024-02-28',
          actualManDays: 20,
          actualCost: 130000,
        },
        {
          id: 'pm-004',
          wbsCode: '1.4',
          milestoneName: '详细设计',
          deliverables: ['详细设计文档', '数据库设计文档'],
          planStartDate: '2024-03-01',
          planEndDate: '2024-03-20',
          planDuration: 20,
          planBudget: 100000,
          responsibleName: '李华',
          needConfirmation: true,
          needExternalReview: false,
          status: '已完成',
          actualEndDate: '2024-03-18',
          actualManDays: 22,
          actualCost: 110000,
        },
        {
          id: 'pm-005',
          wbsCode: '1.5',
          milestoneName: '开发实施',
          deliverables: ['源代码', '开发文档'],
          planStartDate: '2024-03-21',
          planEndDate: '2024-05-31',
          planDuration: 72,
          planBudget: 800000,
          responsibleName: '李华',
          needConfirmation: false,
          needExternalReview: false,
          status: '进行中',
          actualEndDate: '',
          actualManDays: 45,
          actualCost: 450000,
        },
        {
          id: 'pm-006',
          wbsCode: '1.6',
          milestoneName: '集成联调',
          deliverables: ['集成测试报告', '联调记录'],
          planStartDate: '2024-06-01',
          planEndDate: '2024-06-30',
          planDuration: 30,
          planBudget: 200000,
          responsibleName: '李华',
          needConfirmation: true,
          needExternalReview: true,
          status: '未开始',
          actualEndDate: '',
          actualManDays: 0,
          actualCost: 0,
        },
      ];
      setMilestones(mockData);
    } catch (error) {
      console.error('获取里程碑数据失败:', error);
    } finally {
      setLoading(false);
    }
  };

  // 计算指标卡数据
  const calculateMetrics = () => {
    const total = milestones.length;
    const completed = milestones.filter(m => m.status === '已完成').length;
    const inProgress = milestones.filter(m => m.status === '进行中').length;
    const totalBudget = milestones.reduce((sum, m) => sum + m.planBudget, 0);
    const totalCost = milestones.reduce((sum, m) => sum + m.actualCost, 0);

    return [
      {
        label: '里程碑总数',
        value: total,
        icon: CalendarIcon,
        trend: '+2',
        trendUp: true,
      },
      {
        label: '已完成',
        value: completed,
        icon: CheckCircleIcon,
        trend: `${Math.round((completed / total) * 100)}%`,
        trendUp: true,
      },
      {
        label: '进行中',
        value: inProgress,
        icon: TrendingUpIcon,
        trend: '正常',
        trendUp: true,
      },
      {
        label: '预算执行率',
        value: `${Math.round((totalCost / totalBudget) * 100)}%`,
        icon: DollarSignIcon,
        trend: totalCost > totalBudget * 0.8 ? '偏高' : '正常',
        trendUp: totalCost <= totalBudget * 0.8,
      },
    ];
  };

  const metrics = calculateMetrics();

  // 操作按钮
  const handleInitiateReview = () => {
    console.log('发起评审');
    // TODO: 实现发起评审逻辑
  };

  const handleInitiateChange = () => {
    console.log('发起变更');
    // TODO: 实现发起变更逻辑
  };

  const handleRefresh = () => {
    fetchMilestones();
  };

  const handleExport = () => {
    console.log('导出数据');
    // TODO: 实现导出逻辑
  };

  // 获取状态样式
  const getStatusClass = (status: string) => {
    switch (status) {
      case '已完成':
        return 'status-completed';
      case '进行中':
        return 'status-in-progress';
      case '未开始':
        return 'status-pending';
      default:
        return '';
    }
  };

  if (loading) {
    return <div className="loading">加载中...</div>;
  }

  return (
    <div className="project-milestone-page">
      {/* 页面标题 */}
      <div className="page-header">
        <h1 className="page-title">里程碑计划</h1>
      </div>

      {/* 指标卡 */}
      <div className="metrics-grid">
        {metrics.map((metric, index) => (
          <div key={index} className="metric-card">
            <div className="metric-header">
              <span className="metric-label">{metric.label}</span>
              <div className="metric-icon">
                <metric.icon className="w-5 h-5" />
              </div>
            </div>
            <div className="metric-value">{metric.value}</div>
            <div className={`metric-trend ${metric.trendUp ? 'trend-up' : 'trend-down'}`}>
              {metric.trendUp ? (
                <TrendingUpIcon className="w-4 h-4" />
              ) : (
                <TrendingDownIcon className="w-4 h-4" />
              )}
              <span>{metric.trend}</span>
            </div>
          </div>
        ))}
      </div>

      {/* 操作按钮 */}
      <div className="action-bar">
        <div className="action-buttons">
          <button className="action-button primary" onClick={handleInitiateReview}>
            <FileTextIcon className="w-4 h-4" />
            发起评审
          </button>
          <button className="action-button" onClick={handleInitiateChange}>
            <FileTextIcon className="w-4 h-4" />
            发起变更
          </button>
          <button className="action-button" onClick={handleRefresh}>
            <RefreshCwIcon className="w-4 h-4" />
            刷新
          </button>
          <button className="action-button" onClick={handleExport}>
            <DownloadIcon className="w-4 h-4" />
            导出
          </button>
        </div>
      </div>

      {/* 数据表格 */}
      <div className="data-section">
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>WBS编号</th>
                <th>里程碑</th>
                <th>标的物要求</th>
                <th>计划开始</th>
                <th>计划结束</th>
                <th>工期(天)</th>
                <th>阶段预算</th>
                <th>负责人</th>
                <th>阶段确认单</th>
                <th>外部会议评审</th>
                <th>状态</th>
                <th>实际结束</th>
                <th>实际人天</th>
                <th>实际成本</th>
              </tr>
            </thead>
            <tbody>
              {milestones.map((milestone) => (
                <tr key={milestone.id}>
                  <td>{milestone.wbsCode}</td>
                  <td>{milestone.milestoneName}</td>
                  <td>
                    <div className="deliverables-list">
                      {milestone.deliverables.map((d, i) => (
                        <span key={i} className="deliverable-tag">
                          {d}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td>{milestone.planStartDate}</td>
                  <td>{milestone.planEndDate}</td>
                  <td>{milestone.planDuration}</td>
                  <td>¥{milestone.planBudget.toLocaleString()}</td>
                  <td>{milestone.responsibleName}</td>
                  <td>{milestone.needConfirmation ? '✓' : '-'}</td>
                  <td>{milestone.needExternalReview ? '✓' : '-'}</td>
                  <td>
                    <span className={`status-badge ${getStatusClass(milestone.status)}`}>
                      {milestone.status}
                    </span>
                  </td>
                  <td>{milestone.actualEndDate || '-'}</td>
                  <td>{milestone.actualManDays || '-'}</td>
                  <td>¥{milestone.actualCost.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProjectMilestonePage;
