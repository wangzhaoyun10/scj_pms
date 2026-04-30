import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DownloadIcon, FilterIcon, PlusIcon, RefreshCwIcon } from 'lucide-react';
import './PlanningStageProjectListPage.css';

const projects = [
  {
    id: 'ps-001',
    code: 'CH-2026-001',
    name: '龙岗区道路交通安全改善提升咨询服务',
    sourceType: '商机转入',
    customer: '深圳市公安局交通警察支队龙岗大队',
    opportunityCode: 'OPP-2026-001',
    amount: '30.0 万元',
    phase: '方案策划',
    approvalStatus: '方案审批待提交',
    status: '策划中',
    solutionManager: '孙梦韵',
    nextAction: '补充预算测算口径并提交方案审批',
    contractStatus: '未到合同',
  },
  {
    id: 'ps-002',
    code: 'CH-2026-002',
    name: '深圳市智慧交通平台二期策划项目',
    sourceType: '商机转入',
    customer: '深圳市交通运输局',
    opportunityCode: 'OPP-2026-003',
    amount: '520.0 万元',
    phase: '投标管理',
    approvalStatus: '投标呈批中',
    status: '投标中',
    solutionManager: '吴嘉豪',
    nextAction: '中标后转合同',
    contractStatus: '待中标确认',
  },
  {
    id: 'ps-003',
    code: 'CH-2026-003',
    name: '湾区低空交通运行监管平台方案策划',
    sourceType: '无商机新增',
    customer: '深圳市低空经济专班',
    opportunityCode: '-',
    amount: '640.0 万元',
    phase: '策划立项',
    approvalStatus: '立项审批待发起',
    status: '待立项',
    solutionManager: '待分配',
    nextAction: '发起策划立项审批',
    contractStatus: '未到合同',
  },
];

const PlanningStageProjectListPage: React.FC = () => {
  const navigate = useNavigate();
  const [keyword] = useState('');
  const [showFilter, setShowFilter] = useState(false);

  const filteredProjects = useMemo(() => {
    const value = keyword.trim().toLowerCase();
    if (!value) return projects;
    return projects.filter((item) =>
      [item.code, item.name, item.customer, item.opportunityCode, item.sourceType, item.phase, item.status].some((text) =>
        text.toLowerCase().includes(value),
      ),
    );
  }, [keyword]);

  return (
    <div className="planning-stage-list-page">
      <div className="planning-stage-page-title">
        <div>
          <h1>策划空间</h1>
        </div>
      </div>

      <div className="planning-stage-toolbar">
        <div className="planning-stage-toolbar-left">
          <button className="planning-stage-primary-btn" onClick={() => navigate('/planning-stage/projects/create')}>
            <PlusIcon className="w-4 h-4" />
            新增策划项目
          </button>
          <button className="planning-stage-btn">从商机生成</button>
          <button className="planning-stage-btn">提交</button>
          <button className="planning-stage-btn">审核</button>
          <button className="planning-stage-btn">发起立项审批</button>
          <button className="planning-stage-btn">中标转合同</button>
          <button className="planning-stage-btn">
            <RefreshCwIcon className="w-4 h-4" />
            刷新
          </button>
          <button className="planning-stage-btn">
            <DownloadIcon className="w-4 h-4" />
            导出
          </button>
          <button className="planning-stage-btn">关闭</button>
        </div>
      </div>

      <div className="planning-stage-filter planning-stage-filter-actions">
        <button className={`planning-stage-btn ${showFilter ? 'active' : ''}`} onClick={() => setShowFilter((value) => !value)}>
          <FilterIcon className="w-4 h-4" />
          筛选
        </button>
      </div>

      {showFilter && (
        <div className="planning-stage-query-panel">
          <div className="planning-stage-query-item">
            <label>来源类型</label>
            <select>
              <option>全部</option>
              <option>商机转入</option>
              <option>无商机新增</option>
            </select>
          </div>
          <div className="planning-stage-query-item">
            <label>策划阶段</label>
            <select>
              <option>全部</option>
              <option>策划立项</option>
              <option>方案策划</option>
              <option>策划跟踪</option>
              <option>投标管理</option>
              <option>合同转入</option>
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
              <th>来源类型</th>
              <th>来源商机编号</th>
              <th>客户名称</th>
              <th>预计金额</th>
              <th>策划阶段</th>
              <th>审批状态</th>
              <th>策划状态</th>
              <th>方案经理</th>
              <th>下一步动作</th>
              <th>合同状态</th>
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
                <td>{project.sourceType}</td>
                <td>{project.opportunityCode}</td>
                <td>{project.customer}</td>
                <td>{project.amount}</td>
                <td>{project.phase}</td>
                <td>
                  <span className="planning-stage-status">{project.approvalStatus}</span>
                </td>
                <td>{project.status}</td>
                <td>{project.solutionManager}</td>
                <td>{project.nextAction}</td>
                <td>{project.contractStatus}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PlanningStageProjectListPage;
