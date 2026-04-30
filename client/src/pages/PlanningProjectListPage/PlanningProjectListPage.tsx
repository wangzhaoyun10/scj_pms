import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Download, Filter, Plus, RefreshCw, Search, Send } from 'lucide-react';
import './PlanningProjectListPage.css';

interface IFrontProject {
  id: string;
  code: string;
  name: string;
  sourceOpportunity: string;
  customerName: string;
  ownerUnit: string;
  category: string;
  customerManager: string;
  solutionManager: string;
  projectLeader: string;
  estimatedContractAmount: number;
  budgetGrossMargin: number;
  currentStage: string;
  status: string;
  bidReady: boolean;
  contractStatus: string;
}

const projects: IFrontProject[] = [
  {
    id: '1',
    code: 'FP202604001',
    name: '深圳市智慧城市大脑升级前端经营项目',
    sourceOpportunity: 'OP202603015',
    customerName: '深圳市政务服务和数据管理局',
    ownerUnit: '深圳市智慧城市运行中心',
    category: '数字城市 / 平台建设',
    customerManager: '张三',
    solutionManager: '赵六',
    projectLeader: '王五',
    estimatedContractAmount: 8600000,
    budgetGrossMargin: 68.4,
    currentStage: '投标策划',
    status: '投标策划中',
    bidReady: true,
    contractStatus: '合同签订中',
  },
  {
    id: '2',
    code: 'FP202604002',
    name: '深圳市智慧交通平台二期前端经营项目',
    sourceOpportunity: 'OP202603018',
    customerName: '深圳市交通运输局',
    ownerUnit: '深圳市交通运行指挥中心',
    category: '智慧交通 / 平台扩容',
    customerManager: '孙七',
    solutionManager: '周八',
    projectLeader: '李四',
    estimatedContractAmount: 5200000,
    budgetGrossMargin: 53.2,
    currentStage: '策划跟踪',
    status: '待客户经理发起投标策划',
    bidReady: true,
    contractStatus: '未进入',
  },
  {
    id: '3',
    code: 'FP202603015',
    name: '智慧社区综合治理平台前端经营项目',
    sourceOpportunity: '-',
    customerName: '深圳市住建局',
    ownerUnit: '深圳市住房建设事务中心',
    category: '城市治理 / 咨询规划',
    customerManager: '刘敏',
    solutionManager: '陈强',
    projectLeader: '何涛',
    estimatedContractAmount: 3100000,
    budgetGrossMargin: 47.8,
    currentStage: '合同管理',
    status: '已签约',
    bidReady: true,
    contractStatus: '已归档',
  },
  {
    id: '4',
    code: 'FP202604009',
    name: '湾区低空交通运行监管平台方案策划',
    sourceOpportunity: 'OP202604006',
    customerName: '深圳市低空经济专班',
    ownerUnit: '深圳市发展改革委',
    category: '低空交通 / 方案策划',
    customerManager: '杨洋',
    solutionManager: '高峰',
    projectLeader: '黄琳',
    estimatedContractAmount: 6400000,
    budgetGrossMargin: 0,
    currentStage: '方案策划',
    status: '方案策划中',
    bidReady: false,
    contractStatus: '未进入',
  },
];

const statusClassMap: Record<string, string> = {
  方案策划中: 'badge-blue',
  策划跟踪中: 'badge-orange',
  待客户经理发起投标策划: 'badge-orange',
  投标策划中: 'badge-purple',
  投标呈批中: 'badge-purple',
  投标文件审批中: 'badge-blue',
  合同签订中: 'badge-orange',
  已签约: 'badge-green',
  已中止: 'badge-red',
};

const PlanningProjectListPage: React.FC = () => {
  const navigate = useNavigate();
  const [keyword, setKeyword] = useState('');
  const [showFilter, setShowFilter] = useState(false);

  const filteredProjects = useMemo(() => {
    if (!keyword.trim()) return projects;
    return projects.filter((project) =>
      [project.name, project.customerName, project.ownerUnit, project.code].some((text) => text.includes(keyword.trim())),
    );
  }, [keyword]);

  const handleViewProject = (id: string) => {
    navigate(`/planning/projects/${id}/overview`);
  };

  return (
    <div className="planning-project-list-page">
      <div className="toolbar">
        <div className="toolbar-left">
          <button className="primary-create-btn" onClick={() => navigate('/planning/projects/create')}>
            <Plus className="w-4 h-4" />
            新建
          </button>
          <button className="toolbar-btn">
            <Send className="w-4 h-4" />
            提交
          </button>
          <button className="toolbar-btn">审核</button>
          <button className="toolbar-btn">转生产</button>
          <button className="toolbar-btn">删除</button>
          <button className="toolbar-btn">
            <RefreshCw className="w-4 h-4" />
            刷新
          </button>
          <button className="toolbar-btn">
            <Download className="w-4 h-4" />
            导出
          </button>
        </div>
        <div className="toolbar-right">
          <div className="search-box">
            <Search className="w-4 h-4" />
            <input placeholder="搜索项目名称/客户/业主/编码" value={keyword} onChange={(event) => setKeyword(event.target.value)} />
          </div>
          <button className={`toolbar-btn ${showFilter ? 'active' : ''}`} onClick={() => setShowFilter(!showFilter)}>
            <Filter className="w-4 h-4" />
            过滤
          </button>
        </div>
      </div>

      {showFilter && (
        <div className="filter-panel">
          <div className="filter-row">
            <div className="filter-item">
              <label>当前状态</label>
              <select>
                <option>全部</option>
                <option>方案策划中</option>
                <option>策划跟踪中</option>
                <option>投标策划中</option>
                <option>合同签订中</option>
                <option>已签约</option>
              </select>
            </div>
            <div className="filter-item">
              <label>项目大类/小类</label>
              <select>
                <option>全部</option>
                <option>数字城市 / 平台建设</option>
                <option>智慧交通 / 平台扩容</option>
              </select>
            </div>
            <div className="filter-item">
              <label>客户经理</label>
              <input placeholder="请输入客户经理" />
            </div>
            <div className="filter-item">
              <label>是否具备投标条件</label>
              <select>
                <option>全部</option>
                <option>是</option>
                <option>否</option>
              </select>
            </div>
          </div>
          <div className="filter-actions">
            <button className="filter-btn-primary">查询</button>
            <button className="filter-btn-secondary" onClick={() => setKeyword('')}>
              重置
            </button>
          </div>
        </div>
      )}

      <div className="list-table-header">
        <div className="list-table-header-spacer" />
        <div className="list-table-header-right">
          <div className="pagination-info">显示 1-{filteredProjects.length} 条，共 {filteredProjects.length} 条</div>
          <div className="pagination-controls">
            <button className="page-btn" disabled>
              &lt;
            </button>
            <button className="page-btn active">1</button>
            <button className="page-btn" disabled>
              &gt;
            </button>
          </div>
        </div>
      </div>

      <div className="data-card">
        <div className="table-container">
          <table className="data-table front-project-table">
            <thead>
              <tr>
                <th style={{ width: '46px' }}>
                  <input type="checkbox" />
                </th>
                <th style={{ width: '120px' }}>项目编码</th>
                <th style={{ width: '240px' }}>项目名称</th>
                <th style={{ width: '130px' }}>客户/业主</th>
                <th style={{ width: '150px' }}>项目大类/小类</th>
                <th style={{ width: '90px' }}>客户经理</th>
                <th style={{ width: '90px' }}>解方</th>
                <th style={{ width: '90px' }}>项目负责人</th>
                <th style={{ width: '110px' }}>预计合同额</th>
                <th style={{ width: '90px' }}>毛利率</th>
                <th style={{ width: '150px' }}>当前状态</th>
                <th style={{ width: '110px' }}>投标条件</th>
                <th style={{ width: '110px' }}>合同状态</th>
              </tr>
            </thead>
            <tbody>
              {filteredProjects.map((project) => (
                <tr key={project.id}>
                  <td>
                    <input type="checkbox" />
                  </td>
                  <td>
                    <span className="project-no-link" onClick={() => handleViewProject(project.id)}>
                      {project.code}
                    </span>
                  </td>
                  <td>
                    <span className="project-name-link" onClick={() => handleViewProject(project.id)}>
                      {project.name}
                    </span>
                    <div className="sub-line">来源商机：{project.sourceOpportunity}</div>
                  </td>
                  <td>
                    <strong>{project.customerName}</strong>
                    <div className="sub-line">{project.ownerUnit}</div>
                  </td>
                  <td>{project.category}</td>
                  <td>{project.customerManager}</td>
                  <td>{project.solutionManager}</td>
                  <td>{project.projectLeader}</td>
                  <td>{formatMoney(project.estimatedContractAmount)}</td>
                  <td>{project.budgetGrossMargin ? `${project.budgetGrossMargin}%` : '待测算'}</td>
                  <td>
                    <span className={`status-badge ${statusClassMap[project.status] || 'badge-gray'}`}>{project.status}</span>
                  </td>
                  <td>
                    <span className={project.bidReady ? 'converted-badge' : 'text-gray'}>{project.bidReady ? '已具备' : '未具备'}</span>
                  </td>
                  <td>{project.contractStatus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

function formatMoney(value: number) {
  return `${(value / 10000).toLocaleString('zh-CN', { maximumFractionDigits: 1 })} 万元`;
}

export default PlanningProjectListPage;
