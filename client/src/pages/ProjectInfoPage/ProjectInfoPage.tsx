/**
 * 项目信息页面
 * 包含多个Tab页签：基本信息、里程碑计划、生产预算汇总、人工预算、采购预算、费用预算、产值划分、项目成员、项目风险
 */

import React, { useState, useEffect } from 'react';
import {
  SaveIcon,
  SendIcon,
  UndoIcon,
  PauseIcon,
  SquareIcon,
  PlayIcon,
  XCircleIcon,
  ChevronDownIcon,
  RefreshCwIcon,
  PlusIcon,
} from 'lucide-react';
import { readCurrentProject } from '@/utils/storage';
import './ProjectInfoPage.css';

// Tab页签配置
const tabs = [
  { id: 'basic-info', label: '基本信息' },
  { id: 'milestone', label: '里程碑计划' },
  { id: 'profit-loss', label: '预算汇总' },
  { id: 'labor-budget', label: '人工预算' },
  { id: 'procurement-budget', label: '采购预算' },
  { id: 'expense-budget', label: '费用预算' },
  { id: 'value-departments', label: '产值划分' },
  { id: 'members', label: '项目成员' },
  { id: 'risks', label: '项目风险' },
];

const ProjectInfoPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('basic-info');
  const [showSubmitMenu, setShowSubmitMenu] = useState(false);
  const [showExceptionMenu, setShowExceptionMenu] = useState(false);

  // 获取当前项目ID
  const currentProject = readCurrentProject();
  const projectId = currentProject.id || 'proj-001';

  // 处理保存
  const handleSave = () => {
    console.log('保存项目信息');
    // TODO: 实现保存逻辑
  };

  // 处理提交
  const handleSubmit = () => {
    console.log('提交项目');
    setShowSubmitMenu(false);
    // TODO: 实现提交逻辑
  };

  // 处理撤销
  const handleUndo = () => {
    console.log('撤销提交');
    setShowSubmitMenu(false);
    // TODO: 实现撤销逻辑
  };

  // 处理变更
  const handleChange = () => {
    console.log('项目变更');
    // TODO: 实现变更逻辑
  };

  // 处理暂停
  const handlePause = () => {
    console.log('暂停项目');
    setShowExceptionMenu(false);
    // TODO: 实现暂停逻辑
  };

  // 处理终止
  const handleTerminate = () => {
    console.log('终止项目');
    setShowExceptionMenu(false);
    // TODO: 实现终止逻辑
  };

  // 处理恢复
  const handleResume = () => {
    console.log('恢复项目');
    setShowExceptionMenu(false);
    // TODO: 实现恢复逻辑
  };

  // 处理关闭
  const handleClose = () => {
    console.log('关闭项目');
    setShowExceptionMenu(false);
    // TODO: 实现关闭逻辑
  };

  // 渲染Tab内容
  const renderTabContent = () => {
    switch (activeTab) {
      case 'basic-info':
        return <BasicInfoTab projectId={projectId} />;
      case 'milestone':
        return <MilestoneTab projectId={projectId} />;
      case 'profit-loss':
        return <ProfitLossTab projectId={projectId} />;
      case 'labor-budget':
        return <LaborBudgetTab projectId={projectId} />;
      case 'procurement-budget':
        return <ProcurementBudgetTab projectId={projectId} />;
      case 'expense-budget':
        return <ExpenseBudgetTab projectId={projectId} />;
      case 'value-departments':
        return <ValueDepartmentsTab projectId={projectId} />;
      case 'members':
        return <MembersTab projectId={projectId} />;
      case 'risks':
        return <RisksTab projectId={projectId} />;
      default:
        return null;
    }
  };

  return (
    <div className="project-info-page">
      {/* 顶部菜单栏 */}
      <div className="top-menu-bar">
        <div className="menu-left">
          {/* 保存按钮 */}
          <button className="menu-button primary" onClick={handleSave}>
            <SaveIcon className="w-4 h-4" />
            <span>保存</span>
          </button>

          {/* 提交菜单组 */}
          <div className="menu-group">
            <button
              className="menu-button"
              onClick={() => setShowSubmitMenu(!showSubmitMenu)}
            >
              <SendIcon className="w-4 h-4" />
              <span>提交</span>
              <ChevronDownIcon className="w-3 h-3" />
            </button>
            {showSubmitMenu && (
              <div className="dropdown-menu">
                <button onClick={handleSubmit}>
                  <SendIcon className="w-4 h-4" />
                  <span>提交</span>
                </button>
                <button onClick={handleUndo}>
                  <UndoIcon className="w-4 h-4" />
                  <span>撤销</span>
                </button>
              </div>
            )}
          </div>

          {/* 变更按钮 */}
          <button className="menu-button" onClick={handleChange}>
            <RefreshCwIcon className="w-4 h-4" />
            <span>变更</span>
          </button>

          {/* 异常处理菜单组 */}
          <div className="menu-group">
            <button
              className="menu-button"
              onClick={() => setShowExceptionMenu(!showExceptionMenu)}
            >
              <XCircleIcon className="w-4 h-4" />
              <span>异常处理</span>
              <ChevronDownIcon className="w-3 h-3" />
            </button>
            {showExceptionMenu && (
              <div className="dropdown-menu">
                <button onClick={handlePause}>
                  <PauseIcon className="w-4 h-4" />
                  <span>暂停</span>
                </button>
                <button onClick={handleTerminate}>
                  <SquareIcon className="w-4 h-4" />
                  <span>终止</span>
                </button>
                <button onClick={handleResume}>
                  <PlayIcon className="w-4 h-4" />
                  <span>恢复</span>
                </button>
                <button onClick={handleClose}>
                  <XCircleIcon className="w-4 h-4" />
                  <span>关闭</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Tab页签栏 */}
      <div className="tabs-bar">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`tab-item ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab内容区域 */}
      <div className="tab-content">
        {renderTabContent()}
      </div>
    </div>
  );
};

// 基本信息Tab组件
const BasicInfoTab: React.FC<{ projectId: string }> = ({ projectId }) => {
  const [basicInfo, setBasicInfo] = useState<any>(null);
  const [subProjects, setSubProjects] = useState<any[]>([]);

  useEffect(() => {
    // TODO: 从API获取数据
    // 模拟数据
    setBasicInfo({
      projectCode: 'PRJ-2024-001',
      projectName: '深圳市智慧园区综合集成项目',
      categoryMajorName: '智慧基建',
      categoryMinorName: '智慧集成',
      customerName: '深圳市智慧城市管理局',
      projectManagerName: '张建国',
      projectLeaderName: '李明华',
      totalBudget: 1476330.28,
      expectedProfitRate: 19.75,
      minProfitRate: 20,
      workObjective: '建设智慧园区综合管理平台，实现园区运营的数字化、智能化',
      workContent: '包括园区管理平台软件开发、安防监控硬件部署、基础设施建设等',
      productionBasis: '根据客户需求及合同约定',
    });
    setSubProjects([
      { id: '1', name: '园区管理平台软件开发', manager: '李明华', type: '软件开发', status: '进行中', budget: 3500000, progress: 45 },
      { id: '2', name: '安防监控硬件部署', manager: '王强', type: '硬件部署', status: '进行中', budget: 1500000, progress: 30 },
      { id: '3', name: '园区基础设施建设', manager: '赵刚', type: '基础设施建设', status: '已完成', budget: 800000, progress: 100 },
    ]);
  }, [projectId]);

  if (!basicInfo) return <div className="loading">加载中...</div>;

  return (
    <div className="basic-info-tab">
      {/* 基本信息表单 */}
      <div className="info-section">
        <div className="info-row">
          <div className="info-item">
            <label>项目编号</label>
            <span>{basicInfo.projectCode}</span>
          </div>
          <div className="info-item">
            <label>项目名称</label>
            <span>{basicInfo.projectName}</span>
          </div>
        </div>
        <div className="info-row">
          <div className="info-item">
            <label>项目大类</label>
            <span>{basicInfo.categoryMajorName}</span>
          </div>
          <div className="info-item">
            <label>项目小类</label>
            <span>{basicInfo.categoryMinorName}</span>
          </div>
        </div>
        <div className="info-row">
          <div className="info-item">
            <label>客户</label>
            <span>{basicInfo.customerName}</span>
          </div>
          <div className="info-item">
            <label>项目经理</label>
            <span>{basicInfo.projectManagerName}</span>
          </div>
        </div>
        <div className="info-row">
          <div className="info-item">
            <label>项目总预算</label>
            <span>{basicInfo.totalBudget?.toLocaleString()} 元</span>
          </div>
          <div className="info-item">
            <label>预期利润率</label>
            <span>{basicInfo.expectedProfitRate}%</span>
          </div>
        </div>
        <div className="info-row">
          <div className="info-item full-width">
            <label>工作目标</label>
            <span>{basicInfo.workObjective}</span>
          </div>
        </div>
        <div className="info-row">
          <div className="info-item full-width">
            <label>工作内容及要点</label>
            <span>{basicInfo.workContent}</span>
          </div>
        </div>
        <div className="info-row">
          <div className="info-item full-width">
            <label>生产依据</label>
            <span>{basicInfo.productionBasis}</span>
          </div>
        </div>
        <div className="info-row">
          <div className="info-item full-width">
            <label>附件</label>
            <div className="attachment-list">
              <a href="#" className="attachment-link">项目立项书.pdf</a>
              <a href="#" className="attachment-link">合同扫描件.pdf</a>
            </div>
          </div>
        </div>
      </div>

      {/* 子项目列表 */}
      <div className="subproject-section">
        <div className="subproject-header">
          <h3>子项目列表</h3>
          <button className="add-btn">
            <PlusIcon className="w-4 h-4" />
            <span>新增</span>
          </button>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>子项目名称</th>
              <th>负责人</th>
              <th>类型</th>
              <th>状态</th>
              <th>预算(元)</th>
              <th>进度</th>
            </tr>
          </thead>
          <tbody>
            {subProjects.map(sp => (
              <tr key={sp.id}>
                <td>{sp.name}</td>
                <td>{sp.manager}</td>
                <td>{sp.type}</td>
                <td>{sp.status}</td>
                <td>{sp.budget.toLocaleString()}</td>
                <td>{sp.progress}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// 里程碑计划Tab组件
const MilestoneTab: React.FC<{ projectId: string }> = ({ projectId }) => {
  const [milestones, setMilestones] = useState<any[]>([]);

  useEffect(() => {
    // TODO: 从API获取数据
    setMilestones([
      {
        id: '1',
        wbsCode: '1.1',
        name: '项目启动',
        deliverables: '项目启动会会议纪要、项目计划书',
        planStartDate: '2024-01-15',
        planEndDate: '2024-01-20',
        planBudget: 50000,
        responsible: '徐明',
        needConfirmation: true,
        needExternalReview: false,
        status: '已完成',
        actualEndDate: '2024-01-20',
        actualCost: 40000
      },
      {
        id: '2',
        wbsCode: '1.2',
        name: '业务规划',
        deliverables: '业务蓝图、详细设计文档',
        planStartDate: '2024-01-21',
        planEndDate: '2024-02-10',
        planBudget: 150000,
        responsible: '李华',
        needConfirmation: true,
        needExternalReview: false,
        status: '已完成',
        actualEndDate: '2024-02-08',
        actualCost: 140000
      },
      {
        id: '3',
        wbsCode: '1.3',
        name: '系统开发',
        deliverables: '源代码、开发文档',
        planStartDate: '2024-02-11',
        planEndDate: '2024-02-28',
        planBudget: 120000,
        responsible: '李华',
        needConfirmation: true,
        needExternalReview: true,
        status: '已完成',
        actualEndDate: '2024-02-28',
        actualCost: 130000
      },
      {
        id: '4',
        wbsCode: '1.4',
        name: '系统测试',
        deliverables: '测试计划、测试用例、UAT测试报告',
        planStartDate: '2024-03-01',
        planEndDate: '2024-03-20',
        planBudget: 100000,
        responsible: '李华',
        needConfirmation: true,
        needExternalReview: false,
        status: '已完成',
        actualEndDate: '2024-03-18',
        actualCost: 110000
      },
      {
        id: '5',
        wbsCode: '1.5',
        name: '系统上线',
        deliverables: '上线切换方案、数据初始化方案、问题清单',
        planStartDate: '2024-03-21',
        planEndDate: '2024-05-31',
        planBudget: 800000,
        responsible: '李华',
        needConfirmation: false,
        needExternalReview: false,
        status: '进行中',
        actualEndDate: '',
        actualCost: 450000
      },
      {
        id: '6',
        wbsCode: '1.6',
        name: '项目结项',
        deliverables: '项目结项会议纪要、结项确认单',
        planStartDate: '2024-06-01',
        planEndDate: '2024-06-10',
        planBudget: 30000,
        responsible: '徐明',
        needConfirmation: true,
        needExternalReview: false,
        status: '未开始',
        actualEndDate: '',
        actualCost: 0
      },
    ]);
  }, [projectId]);

  return (
    <div className="milestone-tab">
      <table className="data-table">
        <thead>
          <tr>
            <th>WBS编号</th>
            <th>里程碑</th>
            <th>标的物要求</th>
            <th>计划开始</th>
            <th>计划完成</th>
            <th>预算(元)</th>
            <th>负责人</th>
            <th>项目评审</th>
            <th>外部会议</th>
            <th>状态</th>
            <th>实际完成</th>
            <th>实际成本(元)</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          {milestones.map(m => (
            <tr key={m.id}>
              <td>{m.wbsCode}</td>
              <td>{m.name}</td>
              <td>{m.deliverables}</td>
              <td>{m.planStartDate}</td>
              <td>{m.planEndDate}</td>
              <td>{m.planBudget.toLocaleString()}</td>
              <td>{m.responsible}</td>
              <td>
                <input type="checkbox" checked={m.needConfirmation} readOnly />
              </td>
              <td>
                <input type="checkbox" checked={m.needExternalReview} readOnly />
              </td>
              <td>{m.status}</td>
              <td>{m.actualEndDate}</td>
              <td>{m.actualCost.toLocaleString()}</td>
              <td>
                {(m.needConfirmation || m.needExternalReview) && (
                  <button className="confirm-btn">发起确认</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="milestone-note">项目集里程碑自动由子项目里程碑汇总，无需编制项目集里程碑。</p>
    </div>
  );
};

// 预算汇总Tab组件
const ProfitLossTab: React.FC<{ projectId: string }> = ({ projectId }) => {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    // TODO: 从API获取数据
    setData([
      { id: '1', code: '1', project: '项目合同额', amount: 1950000.00, basis: '如有联合体，需要剔除联合体部分合同金额' },
      { id: '2', code: '2', project: '项目收入', amount: 1839622.64, basis: '项目合同金额/（1+增值税税率）' },
      { id: '3', code: '3', project: '项目成本', amount: 1476330.28, basis: '公式：策划立项成本+生产交付成本+税金及附加' },
      { id: '3.1', code: '3.1', project: '策划立项成本', amount: 62500.00, basis: '策划立项阶段的成本，策划项目转生产后将不能发生策划立项成本包含实际发生的人工成本、接待费、差旅费等' },
      { id: '3.1.1', code: '3.1.1', project: '人工成本', amount: 30000.00, basis: '系统策划阶段实际已汇报人工成本' },
      { id: '3.1.2', code: '3.1.2', project: '采购成本', amount: 0.00, basis: '系统策划阶段实际已采购成本' },
      { id: '3.1.3', code: '3.1.3', project: '费用报销', amount: 32500.00, basis: '系统策划阶段实际已报销费用' },
      { id: '3.2', code: '3.2', project: '生产交付成本', amount: 1400000.00, basis: '公式：人工成本+采购成本+费用报销' },
      { id: '3.2.1', code: '3.2.1', project: '人工成本', amount: 1000000.00, basis: '根据项目投入级别、人天和人天标准成本预估，详细见人天预算页签' },
      { id: '3.2.2', code: '3.2.2', project: '采购成本', amount: 300000.00, basis: '根据预计采购指导价，详细见采购成本页签' },
      { id: '3.2.3', code: '3.2.3', project: '费用报销', amount: 100000.00, basis: '根据预计费用填写，详细见费用报销页签' },
      { id: '3.3', code: '3.3', project: '税金及附加', amount: 13830.28, basis: '公式：按（销项税额（收入税率）-进项税额）12%+合同金额*0.03%计算' },
      { id: '4', code: '4', project: '预计毛利额', amount: 363292.36, basis: '公式：项目收入-项目成本' },
      { id: '5', code: '5', project: '预计毛利率', amount: 19.75, basis: '公式：预计项目毛利额/项目收入', isPercent: true },
      { id: '6', code: '6', project: '毛利率标准要求', amount: 18.00, basis: '由公司按项目类型统一定义标准', isPercent: true },
    ]);
  }, [projectId]);

  // 判断层级深度
  const getLevel = (code: string) => {
    return code.split('.').length;
  };

  // 判断是否为父级
  const isParent = (code: string) => {
    return data.some(item => item.code.startsWith(code + '.'));
  };

  return (
    <div className="profit-loss-tab">
      <table className="data-table hierarchical-table">
        <thead>
          <tr>
            <th>序号</th>
            <th>编码</th>
            <th>预算项目</th>
            <th>预算金额(元)</th>
            <th>编制依据</th>
          </tr>
        </thead>
        <tbody>
          {data.map((d, index) => {
            const level = getLevel(d.code);
            const hasChildren = isParent(d.code);

            return (
              <tr key={d.id} className={`level-${level} ${hasChildren ? 'parent-row' : ''}`}>
                <td>{index + 1}</td>
                <td>{d.code}</td>
                <td style={{ paddingLeft: `${(level - 1) * 20}px`, fontWeight: level === 1 ? 'bold' : 'normal' }}>
                  {d.project}
                </td>
                <td style={{ textAlign: 'right', fontWeight: level === 1 ? 'bold' : 'normal' }}>
                  {d.isPercent ? `${d.amount}%` : d.amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </td>
                <td>{d.basis}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

// 人工预算Tab组件
const LaborBudgetTab: React.FC<{ projectId: string }> = ({ projectId }) => {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    // TODO: 从API获取数据
    setData([
      {
        id: '1',
        level: 'P5',
        source: '内部',
        planDays: 100,
        planAmount: 200000,
        actualDays: 45,
        actualAmount: 90000,
        monthlyDays: { '1月': 10, '2月': 15, '3月': 20, '4月': 25, '5月': 30 }
      },
      {
        id: '2',
        level: 'P6',
        source: '内部',
        planDays: 150,
        planAmount: 450000,
        actualDays: 60,
        actualAmount: 180000,
        monthlyDays: { '1月': 20, '2月': 25, '3月': 30, '4月': 35, '5月': 40 }
      },
      {
        id: '3',
        level: 'P7',
        source: '内部',
        planDays: 80,
        planAmount: 320000,
        actualDays: 30,
        actualAmount: 120000,
        monthlyDays: { '1月': 10, '2月': 15, '3月': 20, '4月': 20, '5月': 15 }
      },
      {
        id: '4',
        level: 'P5',
        source: '外包',
        planDays: 50,
        planAmount: 100000,
        actualDays: 20,
        actualAmount: 40000,
        monthlyDays: { '1月': 5, '2月': 8, '3月': 12, '4月': 15, '5月': 10 }
      },
    ]);
  }, [projectId]);

  // 获取所有月份
  const months = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];

  return (
    <div className="labor-budget-tab">
      <table className="data-table">
        <thead>
          <tr>
            <th>级别</th>
            <th>来源</th>
            <th>计划人天</th>
            <th>计划金额(元)</th>
            {months.map(month => (
              <th key={month}>{month}</th>
            ))}
            <th>实际人天</th>
            <th>实际成本(元)</th>
          </tr>
        </thead>
        <tbody>
          {data.map(d => (
            <tr key={d.id}>
              <td>{d.level}</td>
              <td>{d.source}</td>
              <td>{d.planDays}</td>
              <td>{d.planAmount.toLocaleString()}</td>
              {months.map(month => (
                <td key={month}>{d.monthlyDays[month] || 0}</td>
              ))}
              <td>{d.actualDays}</td>
              <td>{d.actualAmount.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// 采购预算Tab组件
const ProcurementBudgetTab: React.FC<{ projectId: string }> = ({ projectId }) => {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    // TODO: 从API获取数据
    setData([
      { id: '1', material: '服务器', type: '硬件', unit: '台', planQty: 10, planAmount: 500000, appliedQty: 8, approvedQty: 5, approvedAmount: 250000 },
      { id: '2', material: '网络设备', type: '硬件', unit: '套', planQty: 20, planAmount: 300000, appliedQty: 15, approvedQty: 10, approvedAmount: 150000 },
      { id: '3', material: '软件许可', type: '软件', unit: '套', planQty: 50, planAmount: 200000, appliedQty: 30, approvedQty: 25, approvedAmount: 100000 },
    ]);
  }, [projectId]);

  return (
    <div className="procurement-budget-tab">
      <table className="data-table">
        <thead>
          <tr>
            <th>物料</th>
            <th>物料类型</th>
            <th>单位</th>
            <th>计划数量</th>
            <th>计划金额(元)</th>
            <th>已申请数量</th>
            <th>已审批数量</th>
            <th>已审批金额(元)</th>
          </tr>
        </thead>
        <tbody>
          {data.map(d => (
            <tr key={d.id}>
              <td>{d.material}</td>
              <td>{d.type}</td>
              <td>{d.unit}</td>
              <td>{d.planQty}</td>
              <td>{d.planAmount.toLocaleString()}</td>
              <td>{d.appliedQty}</td>
              <td>{d.approvedQty}</td>
              <td>{d.approvedAmount.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// 费用预算Tab组件
const ExpenseBudgetTab: React.FC<{ projectId: string }> = ({ projectId }) => {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    // TODO: 从API获取数据
    setData([
      { id: '1', code: 'EXP-001', type: '差旅费', planBudget: 150000, actualCost: 60000 },
      { id: '2', code: 'EXP-002', type: '招待费', planBudget: 50000, actualCost: 20000 },
      { id: '3', code: 'EXP-003', type: '培训费', planBudget: 80000, actualCost: 30000 },
      { id: '4', code: 'EXP-004', type: '办公费', planBudget: 20000, actualCost: 8000 },
    ]);
  }, [projectId]);

  return (
    <div className="expense-budget-tab">
      <table className="data-table">
        <thead>
          <tr>
            <th>成本编码</th>
            <th>成本类型</th>
            <th>计划预算(元)</th>
            <th>实际成本(元)</th>
          </tr>
        </thead>
        <tbody>
          {data.map(d => (
            <tr key={d.id}>
              <td>{d.code}</td>
              <td>{d.type}</td>
              <td>{d.planBudget.toLocaleString()}</td>
              <td>{d.actualCost.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// 产值划分Tab组件
const ValueDepartmentsTab: React.FC<{ projectId: string }> = ({ projectId }) => {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    // TODO: 从API获取数据
    setData([
      { id: '1', department: '软件开发部', ratio: 60, allocatedValue: 1740000 },
      { id: '2', department: '硬件部署部', ratio: 25, allocatedValue: 725000 },
      { id: '3', department: '基础设施部', ratio: 15, allocatedValue: 435000 },
    ]);
  }, [projectId]);

  return (
    <div className="value-departments-tab">
      <table className="data-table">
        <thead>
          <tr>
            <th>部门名称</th>
            <th>分配比例</th>
            <th>已分配产值(元)</th>
          </tr>
        </thead>
        <tbody>
          {data.map(d => (
            <tr key={d.id}>
              <td>{d.department}</td>
              <td>{d.ratio}%</td>
              <td>{d.allocatedValue.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// 项目成员Tab组件
const MembersTab: React.FC<{ projectId: string }> = ({ projectId }) => {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    // TODO: 从API获取数据
    setData([
      { id: '1', name: '张建国', role: '项目经理', department: '项目管理部', level: 'P7', source: '内部' },
      { id: '2', name: '李明华', role: '技术负责人', department: '软件开发部', level: 'P7', source: '内部' },
      { id: '3', name: '王强', role: '硬件工程师', department: '硬件部署部', level: 'P6', source: '内部' },
      { id: '4', name: '赵刚', role: '实施工程师', department: '基础设施部', level: 'P5', source: '内部' },
      { id: '5', name: '刘伟', role: '开发工程师', department: '软件开发部', level: 'P5', source: '外包' },
    ]);
  }, [projectId]);

  return (
    <div className="members-tab">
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
          {data.map(d => (
            <tr key={d.id}>
              <td>{d.name}</td>
              <td>{d.role}</td>
              <td>{d.department}</td>
              <td>{d.level}</td>
              <td>{d.source}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// 项目风险Tab组件
const RisksTab: React.FC<{ projectId: string }> = ({ projectId }) => {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    // TODO: 从API获取数据
    setData([
      { id: '1', description: '需求变更频繁', impact: '高', probability: '中', measure: '建立变更控制流程', responsible: '张建国' },
      { id: '2', description: '技术难点攻关', impact: '中', probability: '高', measure: '提前技术预研', responsible: '李明华' },
      { id: '3', description: '人员流动风险', impact: '高', probability: '低', measure: '建立知识库和文档体系', responsible: '张建国' },
    ]);
  }, [projectId]);

  return (
    <div className="risks-tab">
      <table className="data-table">
        <thead>
          <tr>
            <th>风险描述</th>
            <th>影响程度</th>
            <th>发生概率</th>
            <th>应对措施</th>
            <th>负责人</th>
          </tr>
        </thead>
        <tbody>
          {data.map(d => (
            <tr key={d.id}>
              <td>{d.description}</td>
              <td>{d.impact}</td>
              <td>{d.probability}</td>
              <td>{d.measure}</td>
              <td>{d.responsible}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProjectInfoPage;
