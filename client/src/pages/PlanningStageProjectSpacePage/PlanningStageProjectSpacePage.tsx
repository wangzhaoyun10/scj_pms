import React, { useMemo } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeftIcon,
  ClipboardCheckIcon,
  ClipboardListIcon,
  FileTextIcon,
  FolderOpenIcon,
  LayoutDashboardIcon,
  MessageSquareIcon,
} from 'lucide-react';
import './PlanningStageProjectSpacePage.css';

type MenuKey =
  | 'overview'
  | 'opportunity'
  | 'initiation'
  | 'solution'
  | 'tracking'
  | 'bid-planning'
  | 'bid-approval'
  | 'bid-file-approval'
  | 'workflow'
  | 'documents';

const projects = [
  {
    id: 'ps-001',
    code: 'CH-2026-001',
    name: '龙岗区道路交通安全改善提升咨询服务',
    customer: '深圳市公安局交通警察支队龙岗大队',
    opportunityCode: 'OPP-2026-001',
    opportunityName: '龙岗区道路交通安全改善提升咨询服务商机',
    customerManager: '郭莹',
    solutionManager: '孙梦韵',
    stage: '方案策划',
    status: '策划中',
    approvalStatus: '立项审批已通过，方案审批待提交',
  },
  {
    id: 'ps-002',
    code: 'CH-2026-002',
    name: '深圳市智慧交通平台二期策划项目',
    customer: '深圳市交通运输局',
    opportunityCode: 'OPP-2026-003',
    opportunityName: '深圳市智慧交通平台二期建设商机',
    customerManager: '李玮',
    solutionManager: '吴嘉豪',
    stage: '投标策划',
    status: '待投标呈批',
    approvalStatus: '方案审批已通过',
  },
];

const menus: Array<{ key: MenuKey; label: string; icon: React.ElementType }> = [
  { key: 'overview', label: '全过程总览', icon: LayoutDashboardIcon },
  { key: 'opportunity', label: '来源商机', icon: BriefcasePlaceholder },
  { key: 'initiation', label: '策划立项', icon: ClipboardCheckIcon },
  { key: 'solution', label: '方案策划', icon: ClipboardListIcon },
  { key: 'tracking', label: '策划跟踪', icon: MessageSquareIcon },
  { key: 'bid-planning', label: '投标策划', icon: ClipboardListIcon },
  { key: 'bid-approval', label: '投标呈批', icon: ClipboardCheckIcon },
  { key: 'bid-file-approval', label: '投标文件审批', icon: FileTextIcon },
  { key: 'workflow', label: '审批流程', icon: ClipboardCheckIcon },
  { key: 'documents', label: '资料文档', icon: FolderOpenIcon },
];

function BriefcasePlaceholder(props: React.SVGProps<SVGSVGElement>) {
  return <FileTextIcon {...props} />;
}

const processStages = [
  { title: '商机跟进完成', state: '已完成', status: 'done', desc: '前置商机模块完成跟进闭环' },
  { title: '生成策划项目', state: '已完成', status: 'done', desc: '一商机一策划项目，建立来源引用' },
  { title: '策划立项审批', state: '已通过', status: 'done', desc: '通过后进入方案策划' },
  { title: '方案策划', state: '进行中', status: 'doing', desc: '编制工可、技术路线、预算口径' },
  { title: '方案审批', state: '待提交', status: 'todo', desc: '通过后允许进入投标策划' },
  { title: '投标策划', state: '未开始', status: 'todo', desc: '明确投标策略、分工、风险' },
  { title: '投标呈批', state: '未开始', status: 'todo', desc: '领导审批通过后进入文件审批' },
  { title: '投标文件审批', state: '未开始', status: 'todo', desc: '完成投标文件内部审核' },
  { title: '转合同前置/关闭归档', state: '未开始', status: 'todo', desc: '中标转合同，未中标关闭归档' },
];

const tableRows: Record<MenuKey, { headers: string[]; rows: string[][] }> = {
  overview: { headers: [], rows: [] },
  opportunity: {
    headers: ['商机编号', '商机名称', '客户名称', '客户经理', '关联状态'],
    rows: [['OPP-2026-001', '龙岗区道路交通安全改善提升咨询服务商机', '深圳市公安局交通警察支队龙岗大队', '郭莹', '已关联当前策划项目']],
  },
  initiation: {
    headers: ['立项单号', '审批事项', '发起人', '当前节点', '审批状态', '准入结果'],
    rows: [['LX-2026-001', '策划项目立项审批', '孙梦韵', '已归档', '审批通过', '允许进入方案策划']],
  },
  solution: {
    headers: ['方案版本', '编制内容', '负责人', '计划完成', '审批状态', '下一步动作'],
    rows: [['V0.8', '工可方案、技术路线、预算测算', '孙梦韵', '2026-05-18', '待提交方案审批', '补充预算口径后提交']],
  },
  tracking: {
    headers: ['跟踪编号', '跟踪事项', '责任人', '最新进展', '下一步动作', '计划时间'],
    rows: [
      ['GZ-2026-001', '客户确认总体方案方向', '孙梦韵', '已完成初步沟通', '补充预算测算说明', '2026-05-08'],
      ['GZ-2026-002', '内部方案评审准备', '郭莹', '资料整理中', '预约部门负责人评审', '2026-05-10'],
    ],
  },
  'bid-planning': {
    headers: ['投标策划单号', '投标策略', '主责部门', '投标负责人', '准入条件', '状态'],
    rows: [['TB-PLAN-001', '方案优势与本地实施经验组合响应', '运营中心', '吴嘉豪', '方案审批通过后可编辑', '闸口未打开']],
  },
  'bid-approval': {
    headers: ['呈批单号', '呈批事项', '发起人', '审批节点', '审批状态', '通过后动作'],
    rows: [['TB-CP-001', '投标立项及报价策略呈批', '吴嘉豪', '经营负责人', '未发起', '进入投标文件审批']],
  },
  'bid-file-approval': {
    headers: ['文件审批单号', '文件名称', '版本', '责任人', '审批状态', '归档要求'],
    rows: [['TB-FILE-001', '投标文件内部审批稿', 'V1.0', '吴嘉豪', '未发起', '审批通过后归档到资料文档']],
  },
  workflow: {
    headers: ['流程编号', '流程名称', '所属阶段', '发起人', '当前节点', '审批结论'],
    rows: [
      ['WF-PS-001', '策划立项审批', '策划立项', '孙梦韵', '已归档', '通过'],
      ['WF-PS-002', '方案审批', '方案策划', '孙梦韵', '待提交', '-'],
      ['WF-PS-003', '投标呈批', '投标管理', '吴嘉豪', '未发起', '-'],
    ],
  },
  documents: {
    headers: ['文档编号', '文档名称', '资料分类', '版本', '责任人', '状态'],
    rows: [
      ['DOC-001', '总体方案框架', '方案资料', 'V0.8', '孙梦韵', '编制中'],
      ['DOC-002', '预算测算表', '预算资料', 'V0.6', '郭莹', '待复核'],
      ['DOC-003', '审批流程纪要', '审批资料', 'V1.0', '孙梦韵', '已归档'],
    ],
  },
};

const summary = [
  ['来源商机', '一对一已关联'],
  ['当前阶段', '方案策划'],
  ['审批状态', '方案审批待提交'],
  ['下一步动作', '提交方案审批'],
];

const gates = [
  {
    title: '立项审批闸口',
    desc: '策划项目生成后先发起立项审批，领导审批通过后，方案策划页签进入可编辑状态。',
    tags: ['已通过', '允许方案策划'],
  },
  {
    title: '方案审批闸口',
    desc: '方案策划完成后提交方案审批，审批通过后才能进入投标策划。',
    tags: ['待提交', '限制投标策划'],
  },
  {
    title: '投标呈批闸口',
    desc: '投标策划完成后发起投标呈批，通过后才能进入投标文件审批。',
    tags: ['未发起', '限制文件审批'],
  },
];

const workflowSteps = ['发起人提交', '部门负责人审核', '经营负责人审核', '分管领导审批', '归档'];

const PlanningStageProjectSpacePage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { id = 'ps-001' } = useParams();
  const project = projects.find((item) => item.id === id) || projects[0];

  const activeKey = useMemo<MenuKey>(() => {
    const last = location.pathname.split('/').filter(Boolean).pop() as MenuKey | undefined;
    return menus.some((item) => item.key === last) ? (last as MenuKey) : 'overview';
  }, [location.pathname]);

  const activeMenu = menus.find((item) => item.key === activeKey) || menus[0];

  const go = (key: MenuKey) => {
    navigate(`/planning-stage/projects/${project.id}/${key}`);
  };

  const renderContent = () => {
    if (activeKey === 'overview') return <Overview project={project} />;
    if (activeKey === 'solution') return <Solution />;
    if (activeKey === 'workflow') return <Workflow />;

    const data = tableRows[activeKey];
    return (
      <section className="planning-stage-panel">
        <div className="planning-stage-panel-title">{activeMenu.label}</div>
        <SimpleTable headers={data.headers} rows={data.rows} />
      </section>
    );
  };

  return (
    <div className="planning-stage-space">
      <aside className="planning-stage-space-sidebar">
        <button className="planning-stage-back" onClick={() => navigate('/planning-stage/projects')}>
          <ArrowLeftIcon className="w-4 h-4" />
          返回策划项目列表
        </button>
        <div className="planning-stage-project-card">
          <strong>{project.name}</strong>
          <span>{project.code}</span>
          <em>{project.customer}</em>
        </div>
        <nav className="planning-stage-space-menu">
          {menus.map((item) => {
            const Icon = item.icon;
            return (
              <button key={item.key} className={activeKey === item.key ? 'active' : ''} onClick={() => go(item.key)}>
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      <main className="planning-stage-space-main">
        <div className="planning-stage-space-head">
          <div>
            <h1>{activeMenu.label}</h1>
            <p>
              {project.code} / {project.name}，来源商机 {project.opportunityCode}，当前审批状态：{project.approvalStatus}
            </p>
          </div>
          <div className="planning-stage-space-actions">
            <button className="planning-stage-btn">保存</button>
            <button className="planning-stage-primary-btn">发起审批</button>
            <button className="planning-stage-btn" onClick={() => go('workflow')}>
              查看流程
            </button>
            <button className="planning-stage-btn" onClick={() => go('bid-planning')}>
              进入投标
            </button>
          </div>
        </div>
        <div className="planning-stage-space-content">{renderContent()}</div>
      </main>
    </div>
  );
};

const Overview: React.FC<{ project: (typeof projects)[number] }> = ({ project }) => (
  <>
    <div className="planning-stage-summary-grid">
      {summary.map(([label, value]) => (
        <div key={label} className="planning-stage-summary-item">
          <span>{label}</span>
          <strong>{value}</strong>
        </div>
      ))}
    </div>

    <section className="planning-stage-panel">
      <div className="planning-stage-panel-title">蓝图式全过程进度</div>
      <div className="planning-stage-process">
        {processStages.map((stage) => (
          <div key={stage.title} className={`planning-stage-process-item ${stage.status}`}>
            <strong>{stage.title}</strong>
            <span>{stage.state}</span>
            <p>{stage.desc}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="planning-stage-panel">
      <div className="planning-stage-panel-title">项目基础信息</div>
      <div className="planning-stage-info-grid">
        <div>
          <span>策划项目编号</span>
          <strong>{project.code}</strong>
        </div>
        <div>
          <span>来源商机编号</span>
          <strong>{project.opportunityCode}</strong>
        </div>
        <div>
          <span>客户经理</span>
          <strong>{project.customerManager}</strong>
        </div>
        <div>
          <span>方案经理</span>
          <strong>{project.solutionManager}</strong>
        </div>
      </div>
    </section>

    <div className="planning-stage-two-column">
      {gates.map((gate) => (
        <section key={gate.title} className="planning-stage-panel planning-stage-gate">
          <div className="planning-stage-panel-title">{gate.title}</div>
          <div className="planning-stage-gate-body">
            <strong>{gate.title}</strong>
            <p>{gate.desc}</p>
            <div>
              {gate.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>
        </section>
      ))}
    </div>
  </>
);

const Solution: React.FC = () => (
  <>
    <section className="planning-stage-panel">
      <div className="planning-stage-panel-title">方案策划单</div>
      <div className="planning-stage-form-grid">
        <div className="planning-stage-form-item">
          <span>方案策划内容</span>
          <strong>工可方案、技术路线、实施边界、预算测算、风险提示</strong>
        </div>
        <div className="planning-stage-form-item">
          <span>方案版本</span>
          <strong>V0.8</strong>
        </div>
        <div className="planning-stage-form-item">
          <span>责任人</span>
          <strong>孙梦韵</strong>
        </div>
        <div className="planning-stage-form-item">
          <span>审批状态</span>
          <strong>待提交方案审批</strong>
        </div>
      </div>
    </section>

    <section className="planning-stage-panel">
      <div className="planning-stage-panel-title">进入投标策划前检查</div>
      <div className="planning-stage-ability-list">
        <div>
          <strong>方案完整性</strong>
          <span>总体方案、技术路线和客户需求响应已形成，但预算测算口径待补充。</span>
        </div>
        <div>
          <strong>审批准入</strong>
          <span>方案审批未通过前，投标策划、投标呈批、投标文件审批保持只读或未开放。</span>
        </div>
      </div>
    </section>
  </>
);

const Workflow: React.FC = () => (
  <>
    <section className="planning-stage-panel">
      <div className="planning-stage-panel-title">审批流节点</div>
      <div className="planning-stage-workflow-line">
        {workflowSteps.map((step, index) => (
          <span key={step} className={index < 2 ? 'done' : ''}>
            {step}
          </span>
        ))}
      </div>
    </section>
    <section className="planning-stage-panel">
      <div className="planning-stage-panel-title">审批流程台账</div>
      <SimpleTable headers={tableRows.workflow.headers} rows={tableRows.workflow.rows} />
    </section>
  </>
);

const SimpleTable: React.FC<{ headers: string[]; rows: string[][] }> = ({ headers, rows }) => (
  <table className="planning-stage-space-table">
    <thead>
      <tr>
        {headers.map((header) => (
          <th key={header}>{header}</th>
        ))}
      </tr>
    </thead>
    <tbody>
      {rows.map((row, rowIndex) => (
        <tr key={rowIndex}>
          {row.map((cell, cellIndex) => (
            <td key={`${rowIndex}-${cellIndex}`}>{cell}</td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
);

export default PlanningStageProjectSpacePage;
