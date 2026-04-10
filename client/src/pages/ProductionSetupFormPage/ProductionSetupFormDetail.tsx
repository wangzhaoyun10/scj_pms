/**
 * 生产立项单详情页面
 */

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeftIcon,
  FileTextIcon,
  CalendarIcon,
  DollarSignIcon,
  UsersIcon,
  CheckCircleIcon,
  DownloadIcon,
} from 'lucide-react';
import './ProductionSetupFormPage.css';

interface ProductionSetupFormDetail {
  id: string;
  formCode: string;
  projectName: string;
  projectManager: string;
  projectLeader: string;
  customerName: string;
  totalBudget: number;
  expectedProfitRate: number;
  status: string;
  createdAt: string;
  createdBy: string;
  milestones: any[];
  laborBudgets: any[];
  procurementBudgets: any[];
  expenseBudgets: any[];
}

const ProductionSetupFormDetail: React.FC = () => {
  const { id: formId } = useParams<{ id: string }>();
  const [detail, setDetail] = useState<ProductionSetupFormDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDetail();
  }, [formId]);

  const fetchDetail = async () => {
    try {
      setLoading(true);
      // TODO: 调用后端API获取数据
      // const response = await fetch(`/api/production-setup-forms/${formId}`);
      // const data = await response.json();
      // setDetail(data);

      // 模拟数据
      const mockData: ProductionSetupFormDetail = {
        id: formId || 'psf-001',
        formCode: 'PSF-2024-001',
        projectName: '深圳市智慧园区综合集成项目',
        projectManager: '张建国',
        projectLeader: '李明华',
        customerName: '深圳市智慧城市管理局',
        totalBudget: 5800000,
        expectedProfitRate: 25.5,
        status: '已审批',
        createdAt: '2024-01-15',
        createdBy: '张建国',
        milestones: [
          { name: '项目启动', budget: 50000, status: '已完成' },
          { name: '需求调研', budget: 150000, status: '已完成' },
          { name: '总体设计', budget: 120000, status: '已完成' },
          { name: '详细设计', budget: 100000, status: '已完成' },
          { name: '开发实施', budget: 800000, status: '进行中' },
          { name: '集成联调', budget: 200000, status: '未开始' },
        ],
        laborBudgets: [
          { level: 'G7', manDays: 100, amount: 200000 },
          { level: 'G6', manDays: 200, amount: 300000 },
          { level: 'G5', manDays: 300, amount: 360000 },
        ],
        procurementBudgets: [
          { name: '服务器', amount: 500000 },
          { name: '网络设备', amount: 300000 },
        ],
        expenseBudgets: [
          { name: '差旅费', amount: 100000 },
          { name: '培训费', amount: 50000 },
        ],
      };
      setDetail(mockData);
    } catch (error) {
      console.error('获取详情失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    navigate(-1);
  };

  const handleExport = () => {
    console.log('导出立项单');
    // TODO: 实现导出逻辑
  };

  const handleApprove = () => {
    console.log('审批立项单');
    // TODO: 实现审批逻辑
  };

  if (loading) {
    return <div className="loading">加载中...</div>;
  }

  if (!detail) {
    return <div className="loading">暂无数据</div>;
  }

  return (
    <div className="production-setup-form-page">
      {/* 页面标题 */}
      <div className="page-header">
        <div className="header-left">
          <button className="back-button" onClick={handleBack}>
            <ArrowLeftIcon className="w-5 h-5" />
          </button>
          <h1 className="page-title">生产立项单详情</h1>
        </div>
        <div className="header-right">
          <button className="action-button" onClick={handleExport}>
            <DownloadIcon className="w-4 h-4" />
            导出
          </button>
          {detail.status === '已提交' && (
            <button className="action-button primary" onClick={handleApprove}>
              <CheckCircleIcon className="w-4 h-4" />
              审批
            </button>
          )}
        </div>
      </div>

      {/* 基本信息 */}
      <div className="form-card">
        <div className="card-header">
          <FileTextIcon className="w-5 h-5" />
          <h2>基本信息</h2>
        </div>
        <div className="card-content">
          <div className="form-grid">
            <div className="form-item">
              <label>单据编号</label>
              <span>{detail.formCode}</span>
            </div>
            <div className="form-item">
              <label>项目名称</label>
              <span>{detail.projectName}</span>
            </div>
            <div className="form-item">
              <label>客户名称</label>
              <span>{detail.customerName}</span>
            </div>
            <div className="form-item">
              <label>项目经理</label>
              <span>{detail.projectManager}</span>
            </div>
            <div className="form-item">
              <label>项目分管领导</label>
              <span>{detail.projectLeader}</span>
            </div>
            <div className="form-item">
              <label>项目总预算</label>
              <span className="amount">¥{detail.totalBudget.toLocaleString()}</span>
            </div>
            <div className="form-item">
              <label>预计毛利率</label>
              <span>{detail.expectedProfitRate}%</span>
            </div>
            <div className="form-item">
              <label>状态</label>
              <span className={`status-badge status-completed`}>{detail.status}</span>
            </div>
            <div className="form-item">
              <label>创建时间</label>
              <span>{detail.createdAt}</span>
            </div>
            <div className="form-item">
              <label>创建人</label>
              <span>{detail.createdBy}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 里程碑计划 */}
      <div className="form-card">
        <div className="card-header">
          <CalendarIcon className="w-5 h-5" />
          <h2>里程碑计划</h2>
        </div>
        <div className="card-content">
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>里程碑名称</th>
                  <th>阶段预算</th>
                  <th>状态</th>
                </tr>
              </thead>
              <tbody>
                {detail.milestones.map((m, index) => (
                  <tr key={index}>
                    <td>{m.name}</td>
                    <td>¥{m.budget.toLocaleString()}</td>
                    <td>
                      <span className={`status-badge ${m.status === '已完成' ? 'status-completed' : m.status === '进行中' ? 'status-in-progress' : 'status-pending'}`}>
                        {m.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* 人工预算 */}
      <div className="form-card">
        <div className="card-header">
          <UsersIcon className="w-5 h-5" />
          <h2>人工预算</h2>
        </div>
        <div className="card-content">
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>级别</th>
                  <th>计划人天</th>
                  <th>计划金额</th>
                </tr>
              </thead>
              <tbody>
                {detail.laborBudgets.map((l, index) => (
                  <tr key={index}>
                    <td>{l.level}</td>
                    <td>{l.manDays}</td>
                    <td>¥{l.amount.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* 采购预算 */}
      <div className="form-card">
        <div className="card-header">
          <DollarSignIcon className="w-5 h-5" />
          <h2>采购预算</h2>
        </div>
        <div className="card-content">
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>物料名称</th>
                  <th>计划金额</th>
                </tr>
              </thead>
              <tbody>
                {detail.procurementBudgets.map((p, index) => (
                  <tr key={index}>
                    <td>{p.name}</td>
                    <td>¥{p.amount.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* 费用预算 */}
      <div className="form-card">
        <div className="card-header">
          <DollarSignIcon className="w-5 h-5" />
          <h2>费用预算</h2>
        </div>
        <div className="card-content">
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>成本项目</th>
                  <th>计划预算</th>
                </tr>
              </thead>
              <tbody>
                {detail.expenseBudgets.map((e, index) => (
                  <tr key={index}>
                    <td>{e.name}</td>
                    <td>¥{e.amount.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductionSetupFormDetail;
