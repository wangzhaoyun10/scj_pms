/**
 * 生产立项单页面
 * 列表页面，双击查看详情
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  TrendingUpIcon,
  TrendingDownIcon,
  FileTextIcon,
  CheckCircleIcon,
  ClockIcon,
  RefreshCwIcon,
  DownloadIcon,
  PlusIcon,
} from 'lucide-react';
import { readCurrentProject } from '@/utils/storage';
import './ProductionSetupFormPage.css';

interface ProductionSetupForm {
  id: string;
  projectId: string;
  formCode: string;
  projectName: string;
  projectManager: string;
  totalBudget: number;
  milestoneCount: number;
  status: string;
  createdAt: string;
  createdBy: string;
}

const ProductionSetupFormPage: React.FC = () => {
  const [forms, setForms] = useState<ProductionSetupForm[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // 获取当前项目ID
  const currentProject = readCurrentProject();
  const projectId = currentProject.id || 'proj-001';

  useEffect(() => {
    fetchForms();
  }, [projectId]);

  const fetchForms = async () => {
    try {
      setLoading(true);
      // TODO: 调用后端API获取数据
      // const response = await fetch(`/api/projects/${projectId}/production-setup-forms`);
      // const data = await response.json();
      // setForms(data);

      // 模拟数据
      const mockData: ProductionSetupForm[] = [
        {
          id: 'psf-001',
          projectId: projectId,
          formCode: 'PSF-2024-001',
          projectName: '深圳市智慧园区综合集成项目',
          projectManager: '张建国',
          totalBudget: 5800000,
          milestoneCount: 6,
          status: '已审批',
          createdAt: '2024-01-15',
          createdBy: '张建国',
        },
        {
          id: 'psf-002',
          projectId: projectId,
          formCode: 'PSF-2024-002',
          projectName: '深圳市智慧园区综合集成项目',
          projectManager: '张建国',
          totalBudget: 6200000,
          milestoneCount: 7,
          status: '已提交',
          createdAt: '2024-03-01',
          createdBy: '李华',
        },
        {
          id: 'psf-003',
          projectId: projectId,
          formCode: 'PSF-2024-003',
          projectName: '深圳市智慧园区综合集成项目',
          projectManager: '张建国',
          totalBudget: 5500000,
          milestoneCount: 5,
          status: '草稿',
          createdAt: '2024-03-20',
          createdBy: '王明',
        },
      ];
      setForms(mockData);
    } catch (error) {
      console.error('获取生产立项单失败:', error);
    } finally {
      setLoading(false);
    }
  };

  // 计算指标卡数据
  const calculateMetrics = () => {
    const total = forms.length;
    const approved = forms.filter(f => f.status === '已审批').length;
    const submitted = forms.filter(f => f.status === '已提交').length;
    const draft = forms.filter(f => f.status === '草稿').length;

    return [
      {
        label: '立项单总数',
        value: total,
        icon: FileTextIcon,
        trend: '本年度',
        trendUp: true,
      },
      {
        label: '已审批',
        value: approved,
        icon: CheckCircleIcon,
        trend: `${Math.round((approved / total) * 100)}%`,
        trendUp: true,
      },
      {
        label: '待审批',
        value: submitted,
        icon: ClockIcon,
        trend: '审批中',
        trendUp: false,
      },
      {
        label: '草稿',
        value: draft,
        icon: FileTextIcon,
        trend: '待提交',
        trendUp: false,
      },
    ];
  };

  const metrics = calculateMetrics();

  // 操作按钮
  const handleCreate = () => {
    console.log('创建生产立项单');
    // TODO: 实现创建逻辑
  };

  const handleRefresh = () => {
    fetchForms();
  };

  const handleExport = () => {
    console.log('导出数据');
    // TODO: 实现导出逻辑
  };

  // 双击查看详情
  const handleRowDoubleClick = (form: ProductionSetupForm) => {
    navigate(`/delivery/projects/${projectId}/production/setup-forms/${form.id}`);
  };

  // 获取状态样式
  const getStatusClass = (status: string) => {
    switch (status) {
      case '已审批':
        return 'status-completed';
      case '已提交':
        return 'status-in-progress';
      case '草稿':
        return 'status-pending';
      default:
        return '';
    }
  };

  if (loading) {
    return <div className="loading">加载中...</div>;
  }

  return (
    <div className="production-setup-form-page">
      {/* 页面标题 */}
      <div className="page-header">
        <h1 className="page-title">生产立项单</h1>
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
          <button className="action-button primary" onClick={handleCreate}>
            <PlusIcon className="w-4 h-4" />
            新建立项单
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
                <th>单据编号</th>
                <th>项目名称</th>
                <th>项目经理</th>
                <th>项目总预算</th>
                <th>里程碑数量</th>
                <th>状态</th>
                <th>创建时间</th>
                <th>创建人</th>
              </tr>
            </thead>
            <tbody>
              {forms.map((form) => (
                <tr 
                  key={form.id} 
                  onDoubleClick={() => handleRowDoubleClick(form)}
                  className="clickable-row"
                >
                  <td>{form.formCode}</td>
                  <td>{form.projectName}</td>
                  <td>{form.projectManager}</td>
                  <td>¥{form.totalBudget.toLocaleString()}</td>
                  <td>{form.milestoneCount}</td>
                  <td>
                    <span className={`status-badge ${getStatusClass(form.status)}`}>
                      {form.status}
                    </span>
                  </td>
                  <td>{form.createdAt}</td>
                  <td>{form.createdBy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProductionSetupFormPage;
