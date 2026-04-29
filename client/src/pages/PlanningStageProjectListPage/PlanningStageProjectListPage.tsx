import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DownloadIcon, FilterIcon, PlusIcon, RefreshCwIcon, SearchIcon } from 'lucide-react';
import './PlanningStageProjectListPage.css';

const projects = [
  {
    id: 'ps-001',
    code: 'CH-2026-001',
    name: '龙岗区道路交通安全改善提升咨询服务',
    customer: '深圳市公安局交通警察支队龙岗大队',
    opportunityCode: 'OPP-2026-001',
    opportunityStatus: '商机跟进完成',
    amount: '30.0 万元',
    phase: '方案策划',
    approvalStatus: '方案审批待提交',
    status: '策划中',
    customerManager: '郭莹',
    solutionManager: '孙梦韵',
    nextAction: '补充预算测算口径并提交方案审批',
    dueDate: '2026-05-06',
  },
  {
    id: 'ps-002',
    code: 'CH-2026-002',
    name: '深圳市智慧交通平台二期策划项目',
    customer: '深圳市交通运输局',
    opportunityCode: 'OPP-2026-003',
    opportunityStatus: '商机跟进完成',
    amount: '520.0 万元',
    phase: '投标策划',
    approvalStatus: '方案审批已通过',
    status: '待投标呈批',
    customerManager: '李玮',
    solutionManager: '吴嘉豪',
    nextAction: '完善投标策略并发起投标呈批',
    dueDate: '2026-05-09',
  },
  {
    id: 'ps-003',
    code: 'CH-2026-003',
    name: '湾区低空交通运行监管平台方案策划',
    customer: '深圳市低空经济专班',
    opportunityCode: 'OPP-2026-004',
    opportunityStatus: '商机跟进完成',
    amount: '640.0 万元',
    phase: '策划立项',
    approvalStatus: '立项审批待发起',
    status: '待发起立项',
    customerManager: '陈杰',
    solutionManager: '待分配',
    nextAction: '确认策划负责人并发起立项审批',
    dueDate: '2026-05-12',
  },
];

const summaryItems = [
  ['策划项目', '18'],
  ['已关联商机', '18'],
  ['待审批', '4'],
  ['本周到期任务', '6'],
];

const PlanningStageProjectListPage: React.FC = () => {
  const navigate = useNavigate();
  const [keyword, setKeyword] = useState('');
  const [showFilter, setShowFilter] = useState(false);

  const filteredProjects = useMemo(() => {
    const value = keyword.trim().toLowerCase();
    if (!value) return projects;
    return projects.filter((item) =>
      [
        item.code,
        item.name,
        item.customer,
        item.opportunityCode,
        item.opportunityStatus,
        item.phase,
        item.approvalStatus,
        item.status,
        item.solutionManager,
      ].some((text) => text.toLowerCase().includes(value)),
    );
  }, [keyword]);

  return (
    <div className="planning-stage-list-page">
      <div className="planning-stage-page-title">
        <div>
          <h1>策划项目列表</h1>
          <p>策划项目与来源商机一对一关联；策划阶段统一承载立项、方案策划、投标管理、审批流和资料沉淀。</p>
        </div>
      </div>

      <div className="planning-stage-summary-bar">
        {summaryItems.map(([label, value]) => (
          <div key={label} className="planning-stage-summary-card">
            <span>{label}</span>
            <strong>{value}</strong>
          </div>
        ))}
      </div>

      <div className="planning-stage-toolbar">
        <div className="planning-stage-toolbar-left">
          <button className="planning-stage-primary-btn" onClick={() => navigate('/planning-stage/projects/create')}>
            <PlusIcon className="w-4 h-4" />
            新增策划项目
          </button>
          <button className="planning-stage-btn">发起审批</button>
          <button className="planning-stage-btn">进入投标</button>
          <button className="planning-stage-btn">关闭</button>
        </div>
        <div className="planning-stage-toolbar-right">
          <button className="planning-stage-btn">
            <DownloadIcon className="w-4 h-4" />
            导出
          </button>
          <button className="planning-stage-btn">
            <RefreshCwIcon className="w-4 h-4" />
            刷新
          </button>
        </div>
      </div>

      <div className="planning-stage-filter">
        <div className="planning-stage-search">
          <SearchIcon className="w-4 h-4" />
          <input
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
            placeholder="搜索策划编号/项目名称/客户/来源商机/审批状态"
          />
        </div>
        <button className={`planning-stage-btn ${showFilter ? 'active' : ''}`} onClick={() => setShowFilter((value) => !value)}>
          <FilterIcon className="w-4 h-4" />
          过滤
        </button>
      </div>

      {showFilter && (
        <div className="planning-stage-query-panel">
          <div className="planning-stage-query-item">
            <label>策划阶段</label>
            <select>
              <option>全部</option>
              <option>策划立项</option>
              <option>方案策划</option>
              <option>方案审批</option>
              <option>投标策划</option>
              <option>投标呈批</option>
              <option>投标文件审批</option>
            </select>
          </div>
          <div className="planning-stage-query-item">
            <label>审批状态</label>
            <select>
              <option>全部</option>
              <option>立项审批待发起</option>
              <option>方案审批待提交</option>
              <option>方案审批已通过</option>
              <option>投标呈批待提交</option>
              <option>审批退回</option>
            </select>
          </div>
          <div className="planning-stage-query-item">
            <label>方案经理</label>
            <input placeholder="请输入方案经理" />
          </div>
          <button className="planning-stage-primary-btn">查询</button>
        </div>
      )}

      <div className="planning-stage-table-card">
        <table className="planning-stage-table">
          <thead>
            <tr>
              <th style={{ width: '44px' }}>
                <input type="checkbox" />
              </th>
              <th>策划编号</th>
              <th>策划项目名称</th>
              <th>客户名称</th>
              <th>来源商机编号</th>
              <th>商机状态</th>
              <th>预计金额</th>
              <th>策划阶段</th>
              <th>审批状态</th>
              <th>策划状态</th>
              <th>客户经理</th>
              <th>方案经理</th>
              <th>下一步动作</th>
              <th>计划完成</th>
            </tr>
          </thead>
          <tbody>
            {filteredProjects.map((project) => (
              <tr key={project.id}>
                <td>
                  <input type="checkbox" />
                </td>
                <td>
                  <button className="planning-stage-link" onClick={() => navigate(`/planning-stage/projects/${project.id}/overview`)}>
                    {project.code}
                  </button>
                </td>
                <td>{project.name}</td>
                <td>{project.customer}</td>
                <td>{project.opportunityCode}</td>
                <td>{project.opportunityStatus}</td>
                <td>{project.amount}</td>
                <td>{project.phase}</td>
                <td>
                  <span className="planning-stage-status">{project.approvalStatus}</span>
                </td>
                <td>{project.status}</td>
                <td>{project.customerManager}</td>
                <td>{project.solutionManager}</td>
                <td>{project.nextAction}</td>
                <td>{project.dueDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PlanningStageProjectListPage;
