/**
 * 生产立项单详情视图页面
 * 直接显示详情,包含基本信息、里程碑计划、预算、成员、风险等所有内容
 */

import React, { useState, useEffect } from 'react';
import {
  RefreshCwIcon,
  DownloadIcon,
  FileTextIcon,
  BriefcaseIcon,
  CalendarIcon,
  DollarSignIcon,
  UsersIcon,
} from 'lucide-react';
import { readCurrentProject } from '@/utils/storage';
import './ProductionSetupFormPage.css';

const ProductionSetupFormView: React.FC = () => {
  const [loading, setLoading] = useState(true);

  const currentProject = readCurrentProject();
  const projectId = currentProject.id || 'proj-001';

  useEffect(() => {
    fetchData();
  }, [projectId]);

  const fetchData = async () => {
    try {
      setLoading(true);
      // TODO: 调用后端API获取数据
    } catch (error) {
      console.error('获取数据失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => fetchData();
  const handleExport = () => console.log('导出');

  if (loading) {
    return <div className="loading">加载中...</div>;
  }

  return (
    <div className="production-setup-form-page">
      {/* 页面标题 */}
      <div className="page-header">
        <h1 className="page-title">生产立项单</h1>
        <div className="action-buttons">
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

      {/* 基本信息 */}
      <div className="form-card">
        <div className="card-header">
          <BriefcaseIcon className="w-5 h-5" />
          <h2>基本信息</h2>
        </div>
        <div className="card-content">
          <div className="form-grid">
            <div className="form-item">
              <label>单据编号</label>
              <span>PSF-2024-001</span>
            </div>
            <div className="form-item">
              <label>项目名称</label>
              <span>深圳市智慧园区综合集成项目</span>
            </div>
            <div className="form-item">
              <label>客户名称</label>
              <span>深圳市智慧城市管理局</span>
            </div>
            <div className="form-item">
              <label>项目经理</label>
              <span>徐明</span>
            </div>
            <div className="form-item">
              <label>项目分管领导</label>
              <span>李明华</span>
            </div>
            <div className="form-item">
              <label>项目总预算</label>
              <span className="amount">¥5,800,000</span>
            </div>
            <div className="form-item">
              <label>预计毛利率</label>
              <span>25.5%</span>
            </div>
            <div className="form-item">
              <label>状态</label>
              <span className="status-badge status-completed">已审批</span>
            </div>
            <div className="form-item">
              <label>创建时间</label>
              <span>2024-01-15</span>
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
                  <th>WBS编号</th>
                  <th>里程碑</th>
                  <th>计划开始</th>
                  <th>计划结束</th>
                  <th>工期(天)</th>
                  <th>阶段预算</th>
                  <th>负责人</th>
                  <th>状态</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1.1</td>
                  <td>项目启动</td>
                  <td>2024-01-15</td>
                  <td>2024-01-20</td>
                  <td>5</td>
                  <td>¥50,000</td>
                  <td>徐明</td>
                  <td><span className="status-badge status-completed">已完成</span></td>
                </tr>
                <tr>
                  <td>1.2</td>
                  <td>需求调研</td>
                  <td>2024-01-21</td>
                  <td>2024-02-10</td>
                  <td>20</td>
                  <td>¥150,000</td>
                  <td>李华</td>
                  <td><span className="status-badge status-completed">已完成</span></td>
                </tr>
                <tr>
                  <td>1.3</td>
                  <td>总体设计</td>
                  <td>2024-02-11</td>
                  <td>2024-02-28</td>
                  <td>18</td>
                  <td>¥120,000</td>
                  <td>李华</td>
                  <td><span className="status-badge status-completed">已完成</span></td>
                </tr>
                <tr>
                  <td>1.4</td>
                  <td>详细设计</td>
                  <td>2024-03-01</td>
                  <td>2024-03-20</td>
                  <td>20</td>
                  <td>¥100,000</td>
                  <td>李华</td>
                  <td><span className="status-badge status-completed">已完成</span></td>
                </tr>
                <tr>
                  <td>1.5</td>
                  <td>开发实施</td>
                  <td>2024-03-21</td>
                  <td>2024-05-31</td>
                  <td>72</td>
                  <td>¥800,000</td>
                  <td>李华</td>
                  <td><span className="status-badge status-in-progress">进行中</span></td>
                </tr>
                <tr>
                  <td>1.6</td>
                  <td>集成联调</td>
                  <td>2024-06-01</td>
                  <td>2024-06-30</td>
                  <td>30</td>
                  <td>¥200,000</td>
                  <td>李华</td>
                  <td><span className="status-badge status-pending">未开始</span></td>
                </tr>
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
                  <th>来源</th>
                  <th>计划人天</th>
                  <th>计划金额</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>G7</td>
                  <td>内部</td>
                  <td>100</td>
                  <td>¥200,000</td>
                </tr>
                <tr>
                  <td>G6</td>
                  <td>内部</td>
                  <td>200</td>
                  <td>¥300,000</td>
                </tr>
                <tr>
                  <td>G5</td>
                  <td>内部</td>
                  <td>300</td>
                  <td>¥360,000</td>
                </tr>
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
                  <th>物料类型</th>
                  <th>单位</th>
                  <th>计划数量</th>
                  <th>计划含税金额</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>服务器-Dell R750</td>
                  <td>硬件</td>
                  <td>台</td>
                  <td>10</td>
                  <td>¥500,000</td>
                </tr>
                <tr>
                  <td>交换机-华为S5735</td>
                  <td>硬件</td>
                  <td>台</td>
                  <td>20</td>
                  <td>¥300,000</td>
                </tr>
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
                  <th>成本类型</th>
                  <th>计划预算</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>差旅费</td>
                  <td>费用</td>
                  <td>¥100,000</td>
                </tr>
                <tr>
                  <td>培训费</td>
                  <td>费用</td>
                  <td>¥50,000</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* 项目成员 */}
      <div className="form-card">
        <div className="card-header">
          <UsersIcon className="w-5 h-5" />
          <h2>项目成员</h2>
        </div>
        <div className="card-content">
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>成员姓名</th>
                  <th>角色</th>
                  <th>部门</th>
                  <th>级别</th>
                  <th>来源</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>徐明</td>
                  <td>项目经理</td>
                  <td>项目管理部</td>
                  <td>G7</td>
                  <td>内部</td>
                </tr>
                <tr>
                  <td>李华</td>
                  <td>技术负责人</td>
                  <td>研发部</td>
                  <td>G6</td>
                  <td>内部</td>
                </tr>
                <tr>
                  <td>张伟</td>
                  <td>前端开发</td>
                  <td>前端开发组</td>
                  <td>G5</td>
                  <td>内部</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* 项目风险 */}
      <div className="form-card">
        <div className="card-header">
          <FileTextIcon className="w-5 h-5" />
          <h2>项目风险</h2>
        </div>
        <div className="card-content">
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
                <tr>
                  <td>需求变更频繁</td>
                  <td>高</td>
                  <td>中</td>
                  <td>建立需求变更控制流程</td>
                  <td>徐明</td>
                </tr>
                <tr>
                  <td>技术难点攻关</td>
                  <td>中</td>
                  <td>高</td>
                  <td>提前进行技术预研</td>
                  <td>李华</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductionSetupFormView;
