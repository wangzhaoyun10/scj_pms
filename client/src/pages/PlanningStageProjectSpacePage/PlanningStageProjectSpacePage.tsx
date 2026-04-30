import React, { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeftIcon,
  CalendarIcon,
  ChevronDownIcon,
  ClipboardCheckIcon,
  ClipboardListIcon,
  FileTextIcon,
  LayoutDashboardIcon,
  ListIcon,
  LogOutIcon,
  MessageSquareIcon,
  RefreshCwIcon,
  SaveIcon,
  SendIcon,
  ShieldCheckIcon,
  UploadIcon,
  UserIcon,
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
  | 'bid-file-approval';

const projects = [
  {
    id: 'ps-001',
    code: 'CH-2026-001',
    name: '龙岗区道路交通安全改善提升咨询服务',
    customer: '深圳市公安局交通警察支队龙岗大队',
    sourceType: '商机转入',
    opportunityCode: 'OPP-2026-001',
    opportunityName: '龙岗区道路交通安全改善提升咨询服务商机',
    solutionManager: '孙梦韵',
    approvalStatus: '立项审批已通过，方案审批待提交',
  },
  {
    id: 'ps-003',
    code: 'CH-2026-003',
    name: '湾区低空交通运行监管平台方案策划',
    customer: '深圳市低空经济专班',
    sourceType: '无商机新增',
    opportunityCode: '-',
    opportunityName: '-',
    solutionManager: '待分配',
    approvalStatus: '立项审批待发起',
  },
];

const menus: Array<{ key: MenuKey; label: string; icon: React.ElementType }> = [
  { key: 'overview', label: '全过程总览', icon: LayoutDashboardIcon },
  { key: 'initiation', label: '策划立项', icon: ClipboardCheckIcon },
  { key: 'solution', label: '方案策划', icon: ClipboardListIcon },
  { key: 'tracking', label: '策划跟踪', icon: MessageSquareIcon },
  { key: 'bid-planning', label: '投标策划', icon: ClipboardListIcon },
  { key: 'bid-approval', label: '投标呈批', icon: ClipboardCheckIcon },
  { key: 'bid-file-approval', label: '投标文件审批', icon: FileTextIcon },
];

const processStages = [
  { title: '商机转策划/手工新增', state: '已完成', status: 'done', desc: '商机可转策划立项，也支持无商机新增' },
  { title: '策划立项审批', state: '已通过', status: 'done', desc: '审批通过后进入策划管理' },
  { title: '方案策划', state: '进行中', status: 'doing', desc: '编制方案、工可、预算口径' },
  { title: '策划跟踪', state: '进行中', status: 'doing', desc: '记录客户沟通和推进事项' },
  { title: '投标策划', state: '待进入', status: 'todo', desc: '形成投标信息、概算和损益测算' },
  { title: '投标呈批', state: '待发起', status: 'todo', desc: '完成报价策略和阶段报告审批' },
  { title: '投标文件审批', state: '待发起', status: 'todo', desc: '完成商务文件和投标文件审批' },
  { title: '投标结果', state: '待确认', status: 'todo', desc: '记录中标、未中标或后续处理结果' },
];

const tableRows: Record<MenuKey, { headers: string[]; rows: string[][] }> = {
  overview: { headers: [], rows: [] },
  opportunity: {
    headers: ['来源类型', '来源商机编号', '来源商机名称', '客户名称', '关联状态'],
    rows: [['商机转入', 'OPP-2026-001', '龙岗区道路交通安全改善提升咨询服务商机', '深圳市公安局交通警察支队龙岗大队', '已关联当前策划管理']],
  },
  initiation: {
    headers: ['立项单号', '审批事项', '发起人', '当前节点', '审批状态', '准入结果'],
    rows: [['LX-2026-001', '策划立项审批', '孙梦韵', '已归档', '审批通过', '允许进入方案策划']],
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
    rows: [['TB-FILE-001', '投标文件内部审批稿', 'V1.0', '吴嘉豪', '未发起', '审批通过后归档']],
  },
};

const summary = [
  ['来源方式', '商机转入/无商机新增'],
  ['当前阶段', '方案策划'],
  ['空间内能力', '方案策划、策划跟踪、投标策划、投标呈批、投标文件审批'],
  ['出口动作', '投标结果确认'],
];

const opportunityDetailIds: Record<string, string> = {
  'OPP-2026-001': 'opp-001',
  'OPP-2026-002': 'opp-002',
  'OPP-2026-003': 'opp-003',
  'OPP-2026-004': 'opp-004',
};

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

  useEffect(() => {
    if (location.pathname.endsWith('/opportunity')) {
      navigate(`/planning-stage/projects/${project.id}/initiation`, { replace: true });
    }
  }, [location.pathname, navigate, project.id]);

  const renderContent = () => {
    if (activeKey === 'overview') return <Overview project={project} />;
    if (activeKey === 'initiation') return <Initiation project={project} />;
    if (activeKey === 'solution') return <Solution project={project} />;
    if (activeKey === 'tracking') return <Tracking project={project} />;
    if (activeKey === 'bid-planning') return <BidPlanning project={project} />;
    if (activeKey === 'bid-approval') return <BidApproval project={project} />;
    if (activeKey === 'bid-file-approval') return <BidFileApproval project={project} />;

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
          返回策划管理列表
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
      <div className="planning-stage-panel-title">策划管理全过程</div>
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

    <section className="planning-stage-panel planning-stage-dashboard-panel">
      <div className="planning-stage-panel-title">项目驾驶舱</div>
      <div className="planning-stage-dashboard">
        <div className="planning-stage-dashboard-main">
          <div className="planning-stage-dashboard-metric accent-blue">
            <span>预计合同额</span>
            <strong>{project.id === 'ps-003' ? '640.0 万元' : project.id === 'ps-002' ? '520.0 万元' : '30.0 万元'}</strong>
            <em>当前预算口径已锁定</em>
          </div>
          <div className="planning-stage-dashboard-metric accent-green">
            <span>目标毛利率</span>
            <strong>{project.id === 'ps-003' ? '30.0%' : '40.0%'}</strong>
            <em>需持续校验成本测算</em>
          </div>
          <div className="planning-stage-dashboard-metric accent-amber">
            <span>当前阶段</span>
            <strong>方案策划</strong>
            <em>方案、跟踪、投标准备并行推进</em>
          </div>
        </div>

        <div className="planning-stage-dashboard-side">
          <div className="planning-stage-dashboard-block">
            <div className="planning-stage-dashboard-block-title">
              <span>进度健康</span>
              <strong>正常推进</strong>
            </div>
            <div className="planning-stage-progress-line">
              <span style={{ width: '58%' }} />
            </div>
            <p>方案策划已进入编制阶段，投标节点尚未打开，需在预算口径确认后推进呈批。</p>
          </div>
          <div className="planning-stage-dashboard-block">
            <div className="planning-stage-dashboard-block-title">
              <span>责任矩阵</span>
            </div>
            <div className="planning-stage-owner-list">
              <span>方案经理 <strong>{project.solutionManager}</strong></span>
              <span>客户经理 <strong>{project.id === 'ps-003' ? '刘工' : '郭莹'}</strong></span>
              <span>投标负责人 <strong>{project.id === 'ps-003' ? '吴嘉豪' : '吴嘉豪'}</strong></span>
            </div>
          </div>
        </div>

        <div className="planning-stage-dashboard-block planning-stage-dashboard-wide">
          <div className="planning-stage-dashboard-block-title">
            <span>风险与待办</span>
            <strong>3项关注</strong>
          </div>
          <div className="planning-stage-task-strip">
            <span>确认客户预算来源</span>
            <span>补充采购方式边界</span>
            <span>完善投标报价测算</span>
          </div>
        </div>
        <div className="planning-stage-dashboard-block planning-stage-dashboard-wide">
          <div className="planning-stage-dashboard-block-title">
            <span>下一步动作</span>
            <strong>方案审批前置</strong>
          </div>
          <div className="planning-stage-action-timeline">
            <span>完成方案内容</span>
            <span>复核概算与损益</span>
            <span>发起投标呈批</span>
          </div>
        </div>
      </div>
    </section>

    <section className="planning-stage-panel">
      <div className="planning-stage-panel-title">空间基础信息</div>
      <div className="planning-stage-info-grid">
        <div>
          <span>策划编号</span>
          <strong>{project.code}</strong>
        </div>
        <div>
          <span>来源类型</span>
          <strong>{project.sourceType}</strong>
        </div>
        <div>
          <span>来源商机</span>
          <strong>{project.opportunityCode}</strong>
        </div>
        <div>
          <span>方案经理</span>
          <strong>{project.solutionManager}</strong>
        </div>
      </div>
    </section>

  </>
);

const Initiation: React.FC<{ project: (typeof projects)[number] }> = ({ project }) => {
  const navigate = useNavigate();
  const expectedAmount = project.id === 'ps-003' ? '640.0 万元' : '30.0 万元';
  const customerManager = project.id === 'ps-003' ? '测试环境管理员' : '郭莹';
  const owner = project.solutionManager === '待分配' ? '待分配' : '孙梦韵';
  const warZone = project.id === 'ps-003' ? '湾区战区' : '口岸办/工务署';
  const isOpportunityPushed = project.sourceType === '商机转入' && project.opportunityCode !== '-';
  const opportunityDetailId = isOpportunityPushed ? opportunityDetailIds[project.opportunityCode] : undefined;
  const sourceInfo = isOpportunityPushed ? '商机转入' : '';
  const sourceOpportunityCode = opportunityDetailId ? (
    <button
      type="button"
      className="planning-stage-kd-link"
      onClick={() => navigate(`/planning/opportunity/${opportunityDetailId}`)}
    >
      {project.opportunityCode}
    </button>
  ) : (
    ''
  );
  const toolbarActions: Array<{
    label: string;
    icon: React.ElementType;
    onClick?: () => void;
    subActions?: Array<{ label: string; onClick?: () => void }>;
  }> = [
    { label: '保存', icon: SaveIcon },
    { label: '提交', icon: SendIcon, subActions: [{ label: '撤销提交' }] },
    { label: '审核', icon: ShieldCheckIcon, subActions: [{ label: '反审核' }] },
    { label: '刷新', icon: RefreshCwIcon, onClick: () => window.location.reload() },
    { label: '列表', icon: ListIcon, onClick: () => navigate('/planning-stage/projects') },
    { label: '退出', icon: LogOutIcon, onClick: () => navigate('/planning-stage/projects') },
  ];

  const baseFields = [
    { label: '项目名称', value: project.name, required: true },
    { label: '项目编号', value: project.code },
    { label: '来源信息', value: sourceInfo },
    { label: '来源商机编码', value: sourceOpportunityCode },
    { label: '客户', value: project.customer, required: true },
    { label: '预计合同金额(元)', value: expectedAmount, required: true },
    { label: '目标毛利率（%）', value: '0.00', required: true },
    { label: '我方合同金额(元)', value: expectedAmount },
    { label: '毛利率要求（%）', value: '30.0' },
    { label: '项目预算金额限制', value: '500,000.00' },
    { label: '是否有合作单位', value: '否', required: true },
    { label: '合作单位', value: '-' },
    { label: '业务类型(大类)', value: '智慧交通开发应用' },
    { label: '业务类型(小类)', value: '交通咨询项目' },
    { label: '客户关键决策人', value: '刘工', required: true },
    { label: '高层决策人', value: '张局', required: true },
    { label: '中层决策人', value: '王主任', required: true },
    { label: '基层决策人', value: '李工', required: true },
  ];

  const longFields = [
    { label: '项目背景', value: '围绕道路交通安全改善提升需求，开展现状诊断、治理策略、实施路径和重点项目策划。', required: true },
    { label: '甲方预算来源', value: '客户年度专项预算，后续以甲方正式预算批复为准。', required: true },
    { label: '项目内容', value: '完成交通安全问题识别、改善方案设计、投资测算、实施计划及成果汇报材料。', required: true },
    { label: '赢率分析', value: '已具备客户沟通基础和同类项目经验，需继续确认预算、采购方式及关键决策链。', required: true },
    { label: '竞争合作关系', value: '关注本地交通咨询单位及平台建设单位参与情况，必要时形成联合响应方案。', required: true },
    { label: '市场竞争策略', value: '突出深城交交通治理经验、数据能力和属地服务能力，强化方案落地性和交付保障。', required: true },
    { label: '当前里程碑', value: '立项审批已通过，进入方案策划准备。' },
  ];

  const detailFields = [
    { label: '期望开始日期', value: '2026-04-30', required: true },
    { label: '期望完成日期', value: '2026-04-30', required: true },
    { label: '状态', value: '未开始' },
    { label: '所属战区', value: warZone, required: true },
    { label: '合同甲方', value: project.customer, required: true },
    { label: '主导部门', value: '工程数字设计院', required: true },
    { label: '项目负责人', value: owner },
    { label: '项目等级', value: 'B类', required: true },
    { label: '预计合同时间', value: '2026-05-30', required: true },
    { label: '智慧类项目阶段', value: '方案策划' },
    { label: '项目来源', value: project.sourceType, required: true },
    { label: '项目赢率', value: '60%', required: true },
    { label: '竞争对手', value: '待确认' },
    { label: '所在国家', value: '中国' },
    { label: '省份', value: '广东省', required: true },
    { label: '城市', value: '深圳市' },
    { label: '行政区域', value: '龙岗区' },
    { label: '客户经理', value: customerManager },
    { label: '方案牵头负责人', value: owner, required: true },
    { label: '交付牵头负责人', value: '待确认', required: true },
  ];

  return (
    <>
      <div className="planning-stage-kd-toolbar" aria-label="策划立项操作">
        {toolbarActions.map((action) => {
          const Icon = action.icon;
          const hasSubActions = Boolean(action.subActions?.length);
          return (
            <div key={action.label} className={`planning-stage-kd-toolbar-item ${hasSubActions ? 'has-menu' : ''}`}>
              <button type="button" className="planning-stage-kd-toolbar-btn" onClick={action.onClick}>
                <Icon className="w-4 h-4" />
                <span>{action.label}</span>
              </button>
              {hasSubActions && (
                <>
                  <button type="button" className="planning-stage-kd-toolbar-caret" aria-label={`${action.label}更多操作`}>
                    <ChevronDownIcon className="w-3 h-3" />
                  </button>
                  <div className="planning-stage-kd-toolbar-menu">
                    {action.subActions?.map((subAction) => (
                      <button key={subAction.label} type="button" onClick={subAction.onClick}>
                        {subAction.label}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>

      <KdSection title="基本信息">
        <div className="planning-stage-kd-fields planning-stage-kd-fields-two">
          {baseFields.map((field) => (
            <FormDisplay key={field.label} {...field} />
          ))}
        </div>
        <div className="planning-stage-kd-long-fields">
          {longFields.map((field) => (
            <FormDisplay key={field.label} {...field} wide />
          ))}
        </div>
      </KdSection>

      <KdSection title="详细信息">
        <div className="planning-stage-kd-fields planning-stage-kd-fields-two">
          {detailFields.map((field) => (
            <FormDisplay key={field.label} {...field} />
          ))}
        </div>
      </KdSection>

      <KdSection title="附件">
        <div className="planning-stage-kd-attachment">
          <div className="planning-stage-kd-attachment-toolbar">
            <button type="button" className="planning-stage-kd-upload-btn">
              <UploadIcon className="w-4 h-4" />
              <span>上传文件</span>
            </button>
            <span>支持ctrl+v粘贴截图</span>
          </div>
          <div className="planning-stage-kd-upload-area">
            <div className="planning-stage-kd-upload-placeholder">
              <span className="planning-stage-kd-upload-plus">+</span>
              <span>点击或拖拽上传</span>
            </div>
          </div>
        </div>
      </KdSection>
    </>
  );
};

const FormDisplay: React.FC<{ label: string; value: React.ReactNode; required?: boolean; wide?: boolean }> = ({
  label,
  value,
  required,
  wide,
}) => (
  <div className={`planning-stage-kd-field ${wide ? 'wide' : ''}`}>
    <span className={required ? 'required' : ''}>{label}</span>
    <strong>{value}</strong>
  </div>
);

const KdSection: React.FC<{
  title: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
  defaultOpen?: boolean;
}> = ({ title, children, actions, defaultOpen = true }) => {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <section className="planning-stage-kd-card">
      {actions ? (
        <div className="planning-stage-kd-title-row">
          <button type="button" className="planning-stage-kd-title-button" onClick={() => setOpen((value) => !value)}>
            <ChevronDownIcon className={`w-4 h-4 ${open ? '' : 'collapsed'}`} />
            <span className="planning-stage-kd-title-text">{title}</span>
          </button>
          <div className="planning-stage-kd-actions">{actions}</div>
        </div>
      ) : (
        <button type="button" className="planning-stage-kd-title-button" onClick={() => setOpen((value) => !value)}>
          <ChevronDownIcon className={`w-4 h-4 ${open ? '' : 'collapsed'}`} />
          <span className="planning-stage-kd-title-text">{title}</span>
        </button>
      )}
      {open && children}
    </section>
  );
};

const AttachmentSection: React.FC = () => (
  <KdSection title="附件">
    <div className="planning-stage-kd-attachment">
      <div className="planning-stage-kd-attachment-toolbar">
        <button type="button" className="planning-stage-kd-upload-btn">
          <UploadIcon className="w-4 h-4" />
          <span>上传文件</span>
        </button>
        <span>支持ctrl+v粘贴截图</span>
      </div>
      <div className="planning-stage-kd-upload-area">
        <div className="planning-stage-kd-upload-placeholder">
          <span className="planning-stage-kd-upload-plus">+</span>
          <span>点击或拖拽上传</span>
        </div>
      </div>
    </div>
  </KdSection>
);

const Solution: React.FC<{ project: (typeof projects)[number] }> = ({ project }) => {
  const navigate = useNavigate();
  const customerManager = project.id === 'ps-003' ? '陈杰' : '郭莹';
  const solutionManager = project.solutionManager === '待分配' ? '孙梦韵' : project.solutionManager;
  const deliveryManager = project.id === 'ps-003' ? '刘工' : '王工';
  const expectedAmount = project.id === 'ps-003' ? '640.0 万元' : '30.0 万元';
  const toolbarActions: Array<{
    label: string;
    icon: React.ElementType;
    onClick?: () => void;
    subActions?: Array<{ label: string; onClick?: () => void }>;
  }> = [
    { label: '保存', icon: SaveIcon },
    { label: '提交', icon: SendIcon, subActions: [{ label: '撤销提交' }] },
    { label: '审核', icon: ShieldCheckIcon, subActions: [{ label: '反审核' }] },
    { label: '刷新', icon: RefreshCwIcon, onClick: () => window.location.reload() },
    { label: '列表', icon: ListIcon, onClick: () => navigate('/planning-stage/projects') },
    { label: '退出', icon: LogOutIcon, onClick: () => navigate('/planning-stage/projects') },
  ];

  const baseFields = [
    { label: '策划项目编号', value: project.code },
    { label: '策划项目名称', value: project.name, required: true },
    { label: '业主', value: project.customer, required: true },
    { label: '方案名称', value: `${project.name}总体方案`, required: true },
    { label: '方案版本', value: 'V0.8' },
    { label: '方案阶段', value: '方案策划' },
    { label: '方案状态', value: '编制中' },
    { label: '审批状态', value: '待提交方案审批' },
  ];

  const teamRows = [
    ['1', '客户经理', customerManager, '经营策划部', '12%', '36,000.00', '10%', '负责客户关系、需求确认、商务推进', '主要成员'],
    ['2', '解决方案经理', solutionManager, '经营策划部', '28%', '84,000.00', '26%', '负责总体方案、技术路线、匡算统筹', '主要成员'],
    ['3', '交付经理', deliveryManager, '交付中心', '20%', '60,000.00', '22%', '负责交付边界、实施计划、资源评估', '主要成员'],
    ['4', '团队成员', '李玮', '经营策划部', '18%', '54,000.00', '16%', '协助报价口径、合同条件、投标输入', '参与成员'],
    ['5', '团队成员', '吴嘉豪', '工程数字设计院', '22%', '66,000.00', '26%', '负责方案质量复核和成果一致性检查', '参与成员'],
  ];

  const longFields = [
    { label: '客户需求', value: '业主关注道路交通安全治理成效、实施可行性、投资口径及后续落地路径。', required: true },
    { label: '方案范围', value: '覆盖现状诊断、问题识别、治理策略、重点项目策划、投资匡算和实施计划。', required: true },
    { label: '技术路线', value: '采用数据分析、现场调研、问题清单、方案比选、投资测算和实施路径联动的方法形成方案。', required: true },
    { label: '交付边界', value: '输出总体方案文本、汇报材料、项目清单、匡算表及后续投标输入资料。', required: true },
    { label: '风险提示', value: '需持续确认甲方预算、采购方式、决策链和合作单位边界，避免方案审批后投标条件不清。' },
  ];

  const estimateRows = [
    { code: '一', item: '策划立项成本', amount: '-', mode: 'system', guide: '策划立项阶段的成本，包含人工成本、接待费、差旅费、招投标相关费用等，不可超过商机阶段预计合同额的 3%。' },
    { code: '二', item: '生产交付成本', amount: '-', mode: 'system', guide: '公式：工程建设费 + 工程建设其他费用。' },
    { code: '1', item: '工程建设费', amount: '-', mode: 'system', guide: '公式：Σ（1.1 - 1.9）。' },
    { code: '1.1', item: '应用软件开发费', amount: '-', mode: 'system', guide: '指定制开发的成本，其中人工费用按阶段、工日和标准价估算。' },
    { code: '1.1.1', item: '自有', amount: '80,000.00', mode: 'manual', guide: '指公司内部人员投入成本，人工费用按不同级别工日和标准价填写。' },
    { code: '1.1.2', item: '外包', amount: '20,000.00', mode: 'manual', guide: '指工作量外包成本，由方案团队按供应商报价填写。' },
    { code: '1.2', item: '大数据工程服务费（外购）', amount: '30,000.00', mode: 'manual', guide: '指为满足空间分析、数据采集、加工、处理、分析及管理等数据服务费用。' },
    { code: '1.3', item: '系统集成费（自有）', amount: '40,000.00', mode: 'manual', guide: '指软件系统集成、安装部署、系统联调测试等工作费用。' },
    { code: '1.4', item: 'IT基础设施建设费（外购）', amount: '60,000.00', mode: 'manual', guide: '指软硬件、网络、云资源等基础设施采购建设费用。' },
    { code: '1.5', item: '信息系统运维服务费', amount: '-', mode: 'system', guide: '运维人工费用与外购运维服务费用合计。' },
    { code: '1.5.1', item: '自有', amount: '10,000.00', mode: 'manual', guide: '指公司内部人员投入成本。' },
    { code: '1.5.2', item: '外包', amount: '8,000.00', mode: 'manual', guide: '指工作量外包成本。' },
    { code: '1.6', item: '网络安全服务费（自有）', amount: '12,000.00', mode: 'manual', guide: '指网络安全专项服务，如安全检查、风险评估、漏洞扫描等。' },
    { code: '1.7', item: '云计算服务费', amount: '-', mode: 'system', guide: '通过云计算方式提供软件、平台、基础设施的服务费用。' },
    { code: '1.7.1', item: '自有', amount: '6,000.00', mode: 'manual', guide: '指公司内部人员投入成本。' },
    { code: '1.7.2', item: '外包', amount: '15,000.00', mode: 'manual', guide: '指云资源外包或采购费用。' },
    { code: '1.8', item: '人工智能服务费', amount: '-', mode: 'system', guide: '指通过开发或购买服务的方式获得的人工智能化服务费用。' },
    { code: '1.8.1', item: '自有', amount: '10,000.00', mode: 'manual', guide: '指公司内部人员投入成本。' },
    { code: '1.8.2', item: '外包', amount: '20,000.00', mode: 'manual', guide: '指工作量外包成本。' },
    { code: '1.9', item: '外场建设费', amount: '-', mode: 'system', guide: '求和项，包含工程施工费、人工、外包、设备设施购置费等。' },
    { code: '1.9.1', item: '工程施工费', amount: '50,000.00', mode: 'manual', guide: '指集成类项目的工程施工成本。' },
    { code: '1.9.1.1', item: '人工', amount: '25,000.00', mode: 'manual', guide: '指公司本项目管理和施工人工投入。' },
    { code: '1.9.1.2', item: '外包', amount: '25,000.00', mode: 'manual', guide: '指专业外包施工费用。' },
    { code: '1.9.2', item: '设备设施购置费（外购）', amount: '80,000.00', mode: 'manual', guide: '指项目所需软硬件、设备、设施采购费用。' },
    { code: '2', item: '工程建设其他费用', amount: '-', mode: 'system', guide: '求和项。参考值可根据项目实际情况及标准进行修改。' },
    { code: '2.1', item: '建设项目前期咨询费', amount: '-', mode: 'system', guide: '按工程设计费费率和项目类型参数估算，可由系统按区间自动计算。' },
    { code: '2.2', item: '工程设计费', amount: '-', mode: 'system', guide: '按计价格〔2002〕10号文件及项目建设费区间测算。' },
    { code: '2.3', item: '工程勘察费', amount: '-', mode: 'system', guide: '按工程设计费 30% 计算。' },
    { code: '2.4', item: '工程造价咨询费', amount: '-', mode: 'system', guide: '指第三方机构进行造价评估咨询服务的费用。' },
    { code: '2.5', item: '竣工图编制费', amount: '-', mode: 'system', guide: '按工程设计费 8% 计算。' },
    { code: '2.6', item: '建设工程交易服务费', amount: '-', mode: 'system', guide: '按深发改相关文件和项目建设规模估算。' },
    { code: '2.7', item: '招标代理服务费', amount: '-', mode: 'system', guide: '按招标代理服务收费标准估算。' },
    { code: '2.8', item: '工程保险费', amount: '-', mode: 'system', guide: '按工程总价 0.3% 计算。' },
    { code: '2.9', item: '工程检测费', amount: '-', mode: 'system', guide: '按工程总价 0.3% 计算。' },
    { code: '2.10', item: '第三方检测费', amount: '-', mode: 'system', guide: '指委托第三方检测机构开展测试、检测、安全审查等费用。' },
    { code: '2.11', item: '安全等级保证费', amount: '-', mode: 'system', guide: '等保测评费用需按系统等级大致填写。' },
    { code: '2.12', item: '其他费用', amount: '5,000.00', mode: 'manual', guide: '预计的其他费用。' },
    { code: '三', item: '项目费用报销', amount: '6,000.00', mode: 'manual', guide: '如业务接待费、交通差旅费、房租及办公费、专家评审费等，根据项目情况自行填写。' },
    { code: '四', item: '税金及附加', amount: '-', mode: 'system', guide: '按下浮前预计合同额的 0.45% 计算。' },
    { code: '五', item: '风险准备金', amount: '-', mode: 'system', guide: '指项目风险、可研性研究阶段、初步设计阶段可能发生的工程费用。' },
    { code: '六', item: '毛利率保底要求', amount: '40%', mode: 'manual', guide: '根据经营及预算结构管理办法要求填写。' },
    { code: '七', item: '预计下浮率', amount: '5%', mode: 'manual', guide: '根据项目情况填写，建议预算项目留有下浮空间。' },
    { code: '八', item: '满足毛利率要求的报价保底额（下浮前）', amount: '-', mode: 'system', guide: '公式：满足毛利率要求的报价保底额 /（1 - 预计下浮率）。' },
    { code: '九', item: '满足毛利率要求的报价保底额（下浮后）', amount: '-', mode: 'system', guide: '公式：满足毛利率要求的报价保底额（下浮前）*（1 - 预计下浮率）。' },
    { code: '十', item: '预计中标价/合同额（下浮前）', amount: '-', mode: 'system', guide: '按照目前项目信息预计下浮前中标价或合同额。' },
    { code: '十一', item: '预计中标价/合同额（下浮后）', amount: '-', mode: 'system', guide: '按照目前项目信息预计下浮后中标价或合同额。' },
    { code: '十二', item: '预计项目净产值', amount: '-', mode: 'system', guide: '公式：预计下浮后中标价 - 外包及外购项。' },
    { code: '十三', item: '预计项目毛利', amount: '-', mode: 'system', guide: '公式：预计合同额（下浮后）- 策划立项成本 - 生产交付成本 - 项目费用报销 - 风险准备金。' },
    { code: '十四', item: '预计项目毛利率', amount: '-', mode: 'system', guide: '公式：预计项目毛利 / 预计合同额（下浮后）。' },
  ];

  return (
    <>
      <div className="planning-stage-kd-toolbar" aria-label="方案策划操作">
        {toolbarActions.map((action) => {
          const Icon = action.icon;
          const hasSubActions = Boolean(action.subActions?.length);
          return (
            <div key={action.label} className={`planning-stage-kd-toolbar-item ${hasSubActions ? 'has-menu' : ''}`}>
              <button type="button" className="planning-stage-kd-toolbar-btn" onClick={action.onClick}>
                <Icon className="w-4 h-4" />
                <span>{action.label}</span>
              </button>
              {hasSubActions && (
                <>
                  <button type="button" className="planning-stage-kd-toolbar-caret" aria-label={`${action.label}更多操作`}>
                    <ChevronDownIcon className="w-3 h-3" />
                  </button>
                  <div className="planning-stage-kd-toolbar-menu">
                    {action.subActions?.map((subAction) => (
                      <button key={subAction.label} type="button" onClick={subAction.onClick}>
                        {subAction.label}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>

      <KdSection title="方案基础信息">
        <div className="planning-stage-kd-fields planning-stage-kd-fields-two">
          {baseFields.map((field) => (
            <FormDisplay key={field.label} {...field} />
          ))}
        </div>
      </KdSection>

      <KdSection
        title="项目主要人员"
        actions={
          <>
            <button className="planning-stage-btn">新增成员</button>
            <button className="planning-stage-btn">删除成员</button>
          </>
        }
      >
        <div className="planning-stage-budget-table-wrap">
          <table className="planning-stage-budget-table planning-stage-team-table">
            <thead>
              <tr>
                <th>序号</th>
                <th>团队角色</th>
                <th>人员</th>
                <th>所属团队/部门</th>
                <th>产值切分比例%</th>
                <th>金额</th>
                <th>成本分配比例%</th>
                <th>职责说明</th>
                <th>成员状态</th>
              </tr>
            </thead>
            <tbody>
              {teamRows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, index) => (
                    <td key={`${row[0]}-${index}`}>{cell}</td>
                  ))}
                </tr>
              ))}
              <tr className="planning-stage-total-row">
                <td colSpan={4}>合计</td>
                <td>100%</td>
                <td>300,000.00</td>
                <td>100%</td>
                <td>-</td>
                <td>-</td>
              </tr>
            </tbody>
          </table>
        </div>
      </KdSection>

      <KdSection title="匡算表信息">
        <div className="planning-stage-budget-table-wrap">
          <table className="planning-stage-budget-table planning-stage-estimate-table">
            <thead>
              <tr>
                <th>序号</th>
                <th>项目内容</th>
                <th>金额（元）</th>
                <th>填写指引</th>
              </tr>
            </thead>
            <tbody>
              {estimateRows.map((row) => (
                <tr key={row.code}>
                  <td>{row.code}</td>
                  <td>{row.item}</td>
                  <td className={`planning-stage-amount-cell ${row.mode}`}>{row.amount}</td>
                  <td>{row.guide}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </KdSection>

      <KdSection title="方案内容说明">
        <div className="planning-stage-kd-long-fields planning-stage-kd-long-fields-top">
          {longFields.map((field) => (
            <FormDisplay key={field.label} {...field} wide />
          ))}
        </div>
      </KdSection>

      <KdSection title="附件">
        <div className="planning-stage-kd-attachment">
          <div className="planning-stage-kd-attachment-toolbar">
            <button type="button" className="planning-stage-kd-upload-btn">
              <UploadIcon className="w-4 h-4" />
              <span>上传文件</span>
            </button>
            <span>支持ctrl+v粘贴截图</span>
          </div>
          <div className="planning-stage-kd-upload-area">
            <div className="planning-stage-kd-upload-placeholder">
              <span className="planning-stage-kd-upload-plus">+</span>
              <span>点击或拖拽上传</span>
            </div>
          </div>
        </div>
      </KdSection>
    </>
  );
};

const Tracking: React.FC<{ project: (typeof projects)[number] }> = ({ project }) => {
  const navigate = useNavigate();
  const expectedAmount = project.id === 'ps-003' ? '640.0 万元' : '30.0 万元';
  const toolbarActions: Array<{
    label: string;
    icon: React.ElementType;
    onClick?: () => void;
    subActions?: Array<{ label: string; onClick?: () => void }>;
  }> = [
    { label: '保存', icon: SaveIcon },
    { label: '提交', icon: SendIcon, subActions: [{ label: '撤销提交' }] },
    { label: '审核', icon: ShieldCheckIcon, subActions: [{ label: '反审核' }] },
    { label: '刷新', icon: RefreshCwIcon, onClick: () => window.location.reload() },
    { label: '列表', icon: ListIcon, onClick: () => navigate('/planning-stage/projects') },
    { label: '退出', icon: LogOutIcon, onClick: () => navigate('/planning-stage/projects') },
  ];

  const baseFields = [
    { label: '标题', value: `${project.name}-策划项目跟踪`, required: true },
    { label: '所属项目', value: `${project.name}（${project.code}）`, required: true },
    { label: '政企客户', value: project.customer },
    { label: '我方合同金额', value: expectedAmount },
    { label: '策划阶段', value: '方案策划' },
    { label: '项目毛利率（%）', value: '0.0' },
    { label: '高层决策人', value: '张局' },
    { label: '智慧类项目阶段', value: '方案策划' },
    { label: '中层决策人', value: '王主任' },
    { label: '基层决策人', value: '李工' },
    { label: '策划总成本占比', value: '0.0' },
    { label: '策划人工成本', value: '0.00' },
    { label: '策划非人工成本', value: '0.00' },
  ];

  const longFields = [
    { label: '项目背景', value: '围绕道路交通安全改善提升咨询服务需求，持续确认客户决策链、预算口径、采购方式和实施边界。' },
    { label: '项目预算', value: '客户年度专项预算，当前重点跟踪预算批复进展、资金安排及后续采购计划。' },
    { label: '项目情况', value: '已完成初步沟通，客户认可总体方案方向，需进一步补充匡算表、实施路径和阶段成果说明。' },
    { label: '赢率分析', value: '具备同类交通治理经验和客户沟通基础，赢率受预算落实、采购方式及竞争单位参与程度影响。' },
    { label: '竞争合作关系', value: '需持续关注本地交通咨询单位、系统集成单位及潜在合作单位的参与情况。' },
    { label: '市场竞争策略', value: '突出深城交在交通治理、数据分析、方案落地和属地响应方面的优势。' },
    { label: '项目最新进展情况', value: '客户已确认总体方案方向，内部正在补充预算测算说明和方案评审材料。', required: true },
    { label: '下一步工作计划', value: '完善匡算表，预约部门负责人评审，确认采购路径和方案审批提交时间。', required: true },
    { label: '风险与问题', value: '预算批复时间、采购方式、合作边界仍需进一步明确。', required: true },
    { label: '求助事项', value: '请经营负责人协助确认客户决策链和预算批复节点，必要时协调方案评审资源。', required: true },
  ];

  const costFields = [
    { label: '累计策划人工时', value: '0.00' },
    { label: '策划人工成本占比（%）', value: '0.0' },
  ];

  const departmentRows = [
    ['-', '没有记录。', '-', '-', '-', '-', '-'],
  ];

  return (
    <>
      <div className="planning-stage-kd-toolbar" aria-label="策划跟踪操作">
        {toolbarActions.map((action) => {
          const Icon = action.icon;
          const hasSubActions = Boolean(action.subActions?.length);
          return (
            <div key={action.label} className={`planning-stage-kd-toolbar-item ${hasSubActions ? 'has-menu' : ''}`}>
              <button type="button" className="planning-stage-kd-toolbar-btn" onClick={action.onClick}>
                <Icon className="w-4 h-4" />
                <span>{action.label}</span>
              </button>
              {hasSubActions && (
                <>
                  <button type="button" className="planning-stage-kd-toolbar-caret" aria-label={`${action.label}更多操作`}>
                    <ChevronDownIcon className="w-3 h-3" />
                  </button>
                  <div className="planning-stage-kd-toolbar-menu">
                    {action.subActions?.map((subAction) => (
                      <button key={subAction.label} type="button" onClick={subAction.onClick}>
                        {subAction.label}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>

      <KdSection title="基本信息">
        <div className="planning-stage-kd-fields planning-stage-kd-fields-two">
          {baseFields.map((field) => (
            <FormDisplay key={field.label} {...field} />
          ))}
        </div>
        <div className="planning-stage-kd-long-fields">
          {longFields.map((field) => (
            <FormDisplay key={field.label} {...field} wide />
          ))}
        </div>
        <div className="planning-stage-kd-fields planning-stage-kd-fields-two">
          {costFields.map((field) => (
            <FormDisplay key={field.label} {...field} />
          ))}
        </div>
      </KdSection>

      <KdSection title="参与部门">
        <div className="planning-stage-budget-table-wrap">
          <table className="planning-stage-budget-table planning-stage-tracking-table">
            <thead>
              <tr>
                <th>序号</th>
                <th>部门</th>
                <th>部门类型</th>
                <th>责任人</th>
                <th>产值划分比例%</th>
                <th>金额</th>
                <th>成本分配比例%</th>
                <th>工作内容</th>
              </tr>
            </thead>
            <tbody>
              {departmentRows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, cellIndex) => (
                    <td key={`${rowIndex}-${cellIndex}`}>{cell}</td>
                  ))}
                  <td>-</td>
                </tr>
              ))}
              <tr className="planning-stage-total-row">
                <td colSpan={4}>总计</td>
                <td>0%</td>
                <td>0.00</td>
                <td>0%</td>
                <td>-</td>
              </tr>
            </tbody>
          </table>
        </div>
      </KdSection>

      <AttachmentSection />
    </>
  );
};

const BidApproval: React.FC<{ project: (typeof projects)[number] }> = ({ project }) => {
  const navigate = useNavigate();
  const expectedAmount = project.id === 'ps-003' ? '640.0 万元' : '30.0 万元';
  const toolbarActions: Array<{
    label: string;
    icon: React.ElementType;
    onClick?: () => void;
    subActions?: Array<{ label: string; onClick?: () => void }>;
  }> = [
    { label: '保存', icon: SaveIcon },
    { label: '提交', icon: SendIcon, subActions: [{ label: '撤销提交' }] },
    { label: '审核', icon: ShieldCheckIcon, subActions: [{ label: '反审核' }] },
    { label: '刷新', icon: RefreshCwIcon, onClick: () => window.location.reload() },
    { label: '列表', icon: ListIcon, onClick: () => navigate('/planning-stage/projects') },
    { label: '退出', icon: LogOutIcon, onClick: () => navigate('/planning-stage/projects') },
  ];

  return (
    <>
      <div className="planning-stage-kd-toolbar" aria-label="投标呈批操作">
        {toolbarActions.map((action) => {
          const Icon = action.icon;
          const hasSubActions = Boolean(action.subActions?.length);
          return (
            <div key={action.label} className={`planning-stage-kd-toolbar-item ${hasSubActions ? 'has-menu' : ''}`}>
              <button type="button" className="planning-stage-kd-toolbar-btn" onClick={action.onClick}>
                <Icon className="w-4 h-4" />
                <span>{action.label}</span>
              </button>
              {hasSubActions && (
                <>
                  <button type="button" className="planning-stage-kd-toolbar-caret" aria-label={`${action.label}更多操作`}>
                    <ChevronDownIcon className="w-3 h-3" />
                  </button>
                  <div className="planning-stage-kd-toolbar-menu">
                    {action.subActions?.map((subAction) => (
                      <button key={subAction.label} type="button" onClick={subAction.onClick}>
                        {subAction.label}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>

      <BidFormSection title="阶段完成报告">
        <BidFormGrid>
          <BidFormField label="标题" value="" required variant="input" wide />
          <BidFormField label="流水号" value="" />
          <BidFormField label="状态" value="未发起" />
          <BidFormField label="所属项目" value={project.name} required variant="person" />
          <BidFormField label="策划负责人" value={project.solutionManager === '待分配' ? '孙梦韵' : project.solutionManager} />
          <BidFormField label="投标项目名称" value={`${project.name}投标信息`} variant="select" />
          <BidFormField label="预计项目销售毛利率（%）" value={project.id === 'ps-003' ? '0.0' : '60%'} />
          <BidFormField label="项目等级" value={project.id === 'ps-003' ? '-' : 'B类'} />
          <BidFormField label="我方合同金额(元)" value={expectedAmount} />
          <BidFormField label="合同是否涉及子公司" value="否" variant="select" />
          <BidFormField label="里程碑名称" value="投标呈批" />
          <BidFormField label="上一里程碑完成日期" value="2026-04-30" />
          <BidFormField label="里程碑计划完成日期" value="2026-05-20" />
          <BidFormField label="实际完成日期" value="当前时间" required variant="date" />
          <BidFormField label="备注" value="" variant="editor" wide />
        </BidFormGrid>
      </BidFormSection>

      <AttachmentSection />
    </>
  );
};

const BidFileApproval: React.FC<{ project: (typeof projects)[number] }> = ({ project }) => {
  const navigate = useNavigate();
  const toolbarActions: Array<{
    label: string;
    icon: React.ElementType;
    onClick?: () => void;
    subActions?: Array<{ label: string; onClick?: () => void }>;
  }> = [
    { label: '保存', icon: SaveIcon },
    { label: '提交', icon: SendIcon, subActions: [{ label: '撤销提交' }] },
    { label: '审核', icon: ShieldCheckIcon, subActions: [{ label: '反审核' }] },
    { label: '刷新', icon: RefreshCwIcon, onClick: () => window.location.reload() },
    { label: '列表', icon: ListIcon, onClick: () => navigate('/planning-stage/projects') },
    { label: '退出', icon: LogOutIcon, onClick: () => navigate('/planning-stage/projects') },
  ];

  return (
    <>
      <div className="planning-stage-kd-toolbar" aria-label="投标文件审批操作">
        {toolbarActions.map((action) => {
          const Icon = action.icon;
          const hasSubActions = Boolean(action.subActions?.length);
          return (
            <div key={action.label} className={`planning-stage-kd-toolbar-item ${hasSubActions ? 'has-menu' : ''}`}>
              <button type="button" className="planning-stage-kd-toolbar-btn" onClick={action.onClick}>
                <Icon className="w-4 h-4" />
                <span>{action.label}</span>
              </button>
              {hasSubActions && (
                <>
                  <button type="button" className="planning-stage-kd-toolbar-caret" aria-label={`${action.label}更多操作`}>
                    <ChevronDownIcon className="w-3 h-3" />
                  </button>
                  <div className="planning-stage-kd-toolbar-menu">
                    {action.subActions?.map((subAction) => (
                      <button key={subAction.label} type="button" onClick={subAction.onClick}>
                        {subAction.label}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>

      <BidFormSection title="投标文件审批">
        <BidFormGrid>
          <BidFormField label="标题" value="" required variant="input" />
          <BidFormField label="流水号" value="" />
          <BidFormField label="项目名称" value={project.name} required variant="person" wide />
          <BidFormField label="策划负责人" value={project.solutionManager === '待分配' ? '孙梦韵' : project.solutionManager} />
          <BidFormField label="其它" value="" />
          <BidFormField label="报价上限（元）" value="" />
          <BidFormField label="投标报价（元）" value="" />
          <BidFormField label="交付人（授权代表）" value="吴嘉豪" />
          <BidFormField label="商务文件审核人" value="待确认" />
          <BidFormField label="项目等级" value={project.id === 'ps-003' ? '-' : 'B类'} />
          <BidFormField label="当前里程碑" value="投标文件审批" />
          <BidFormField label="商务文件审核意见" value="" required variant="editor" wide />
          <BidFormField label="主办部门意见" value="" variant="editor" wide />
          <BidFormField label="内容" value="请输入内容" variant="editor" editorToolbar wide />
        </BidFormGrid>
      </BidFormSection>

      <AttachmentSection />
    </>
  );
};

const BidPlanning: React.FC<{ project: (typeof projects)[number] }> = ({ project }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'basic' | 'estimate' | 'profit'>('basic');
  const [personPlanRows, setPersonPlanRows] = useState(1);
  const [purchasePlanRows, setPurchasePlanRows] = useState(1);
  const [estimateSectionOpen, setEstimateSectionOpen] = useState({
    summary: true,
    people: true,
    purchase: true,
  });
  const toolbarActions: Array<{
    label: string;
    icon: React.ElementType;
    onClick?: () => void;
    subActions?: Array<{ label: string; onClick?: () => void }>;
  }> = [
    { label: '保存', icon: SaveIcon },
    { label: '提交', icon: SendIcon, subActions: [{ label: '撤销提交' }] },
    { label: '审核', icon: ShieldCheckIcon, subActions: [{ label: '反审核' }] },
    { label: '刷新', icon: RefreshCwIcon, onClick: () => window.location.reload() },
    { label: '列表', icon: ListIcon, onClick: () => navigate('/planning-stage/projects') },
    { label: '退出', icon: LogOutIcon, onClick: () => navigate('/planning-stage/projects') },
  ];
  const estimateRows = [
    { code: '一', item: '项目成本', amount: '', guide: '' },
    { code: '1.1', item: '策划立项成本', amount: '', guide: '策划立项阶段的成本，包含人工成本、接待费、差旅费、招投标相关费用等，原则不超过商机阶段预计合同额的 3%。' },
    { code: '1.1.1', item: '业务招待费', amount: '', guide: '结合已发生及预计招待费用填写。' },
    { code: '1.1.2', item: '差旅费', amount: '', guide: '结合已发生及预计差旅费用填写。' },
    { code: '1.1.3', item: '人工成本', amount: '', guide: '根据《项目成本规范人工成本 3》测算投入人员工时及成本。' },
    { code: '1.1.4', item: '其他费用', amount: '', guide: '结合已发生及预计其他费用填写。' },
    { code: '1.2', item: '生产、交付成本', amount: '', guide: '' },
    { code: '1.2.1', item: '人工成本', amount: '', guide: '按项目组投入人员工时、生产交付部门预估投入人工成本汇总。' },
    { code: '1.2.2', item: '设备及材料采购', amount: '', guide: '按采购计划、市场询价及历史采购价格填写，需提供明细。' },
    { code: '1.2.3', item: '软件采购', amount: '', guide: '按采购计划、市场询价及历史采购价格填写，需提供明细。' },
    { code: '1.2.4', item: '外包服务', amount: '', guide: '按外包服务范围及供应商报价填写，需提供明细。' },
    { code: '1.2.5', item: '技术合作/咨询服务采购', amount: '', guide: '按合作服务内容及报价填写，需提供明细。' },
    { code: '1.2.6', item: '项目间接费用', amount: '', guide: '根据项目实际情况估算。' },
    { code: '1.3', item: '项目费用', amount: '', guide: '' },
    { code: '1.3.1', item: '业务招待费', amount: '', guide: '预计费用。' },
    { code: '1.3.2', item: '差旅交通费', amount: '', guide: '预计费用。' },
    { code: '1.3.3', item: '房租及办公费', amount: '', guide: '预计费用。' },
    { code: '1.3.4', item: '专家评审会务', amount: '', guide: '预计费用。' },
    { code: '1.3.5', item: '其他费用', amount: '', guide: '预计费用。' },
    { code: '1.4', item: '税金及附加', amount: '', guide: '公式：预计下浮后中标价 /（1 + 增值税税率）* 增值税税率 * 附加税税率。' },
    { code: '二', item: '风险准备金', amount: '', guide: '如项目实施存在不确定性、付款或采购风险，可按项目情况设置风险准备金。' },
    { code: '三', item: '项目毛利率底线要求', amount: '40%', guide: '按项目类型及经营要求填写。' },
    { code: '四', item: '项目毛利率预估', amount: '', guide: '按预计收入与成本测算。' },
    { code: '五', item: '预计下浮率', amount: '5%', guide: '根据招标信息、历史项目和竞争情况填写。' },
    { code: '六', item: '满足毛利率要求的报价保底额（下浮前）', amount: '', guide: '公式：保底报价 /（1 - 预计下浮率）。' },
    { code: '七', item: '满足毛利率要求的报价保底额（下浮后）', amount: '', guide: '公式：保底报价（下浮前）*（1 - 预计下浮率）。' },
    { code: '八', item: '预计中标价/合同额（下浮前）', amount: '', guide: '按目前掌握的项目信息预计下浮前中标价或合同额。' },
    { code: '九', item: '预计中标价/合同额（下浮后）', amount: '', guide: '公式：预计中标价（下浮前）*（1 - 预计下浮率）。' },
    { code: '十', item: '预计项目净产值（含税）', amount: '', guide: '公式：预计下浮后中标价 - 外包及外购项。' },
    { code: '十一', item: '预计项目毛利', amount: '', guide: '公式：预计合同额（下浮后）- 策划立项成本 - 生产交付成本 - 项目费用 - 风险准备金。' },
    { code: '十二', item: '预计项目毛利率', amount: '', guide: '公式：预计项目毛利 / 预计合同额（下浮后）。' },
    { code: '十三', item: '预计项目利润', amount: '', guide: '按项目税费、管理费用及利润口径综合测算。' },
  ];
  const profitRows = [
    ['1', '项目收入/收款'],
    ['2', '项目成本'],
    ['2.1', '内部公摊成本'],
    ['2.2', '生产项目成本'],
    ['2.2.1', '人力'],
    ['2.2.2', '采购'],
    ['2.2.3', '费用'],
    ['2.3', '策划项目成本'],
    ['2.3.1', '人力'],
    ['2.3.2', '采购'],
    ['2.3.3', '费用'],
    ['2.4', '税金及附加'],
    ['3', '项目毛利'],
    ['4', '项目毛利率(%)'],
    ['5', '毛利率考核要求(%)'],
  ];
  const purchaseCategoryOptions = [
    '设备及材料采购',
    '软件采购',
    '外包服务',
    '技术合作/咨询服务采购',
    '项目间接费用',
    '其他采购',
  ];
  const unitOptions = ['台/套', '套', '人天', '次', '项'];
  const purchaseMethodOptions = [
    '询价采购',
    '单一来源采购',
    '单一来源/询价',
    '比价采购',
    '比价外包',
    '竞争性谈判',
    '咨询采购',
    '框架采购',
    '零星采购',
  ];
  const supplierOptions = ['待确认', '内部资源池', '框架供应商'];
  const departmentOptions = ['工程数字设计院', '运营中心', '交付中心'];

  return (
    <>
      <div className="planning-stage-kd-toolbar" aria-label="投标策划操作">
        {toolbarActions.map((action) => {
          const Icon = action.icon;
          const hasSubActions = Boolean(action.subActions?.length);
          return (
            <div key={action.label} className={`planning-stage-kd-toolbar-item ${hasSubActions ? 'has-menu' : ''}`}>
              <button type="button" className="planning-stage-kd-toolbar-btn" onClick={action.onClick}>
                <Icon className="w-4 h-4" />
                <span>{action.label}</span>
              </button>
              {hasSubActions && (
                <>
                  <button type="button" className="planning-stage-kd-toolbar-caret" aria-label={`${action.label}更多操作`}>
                    <ChevronDownIcon className="w-3 h-3" />
                  </button>
                  <div className="planning-stage-kd-toolbar-menu">
                    {action.subActions?.map((subAction) => (
                      <button key={subAction.label} type="button" onClick={subAction.onClick}>
                        {subAction.label}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>

      <div className="planning-stage-kd-tabs" role="tablist" aria-label="投标策划明细页签">
        <button
          type="button"
          className={activeTab === 'basic' ? 'active' : ''}
          role="tab"
          aria-selected={activeTab === 'basic'}
          onClick={() => setActiveTab('basic')}
        >
          基本信息
        </button>
        <button
          type="button"
          className={activeTab === 'estimate' ? 'active' : ''}
          role="tab"
          aria-selected={activeTab === 'estimate'}
          onClick={() => setActiveTab('estimate')}
        >
          投标概算
        </button>
        <button
          type="button"
          className={activeTab === 'profit' ? 'active' : ''}
          role="tab"
          aria-selected={activeTab === 'profit'}
          onClick={() => setActiveTab('profit')}
        >
          损益表
        </button>
      </div>

      {activeTab === 'basic' ? (
        <>
          <BidFormSection title="基本信息">
            <BidFormGrid>
              <BidFormField label="策划项目名称" value={`${project.name}（S260021）`} required variant="link" />
              <BidFormField label="流水号" value="" />
              <BidFormField label="投标项目名称" value="湾区低空交通运行监管平台投标信息" required variant="input" />
              <BidFormField label="创建人" value="测试环境管理员" />
              <BidFormField label="所属生产部门" value="工程数字设计院" />
              <BidFormField label="我方占比金额" value="100,000.00" />
              <BidFormField label="策划负责人" value="白发川" />
              <BidFormField label="申报日期" value="2026-04-30" variant="date" />
              <BidFormField label="项目等级" value="" />
              <BidFormField label="业务类型(大类)" value="智慧交通开发应用" />
              <BidFormField label="合同是否预评审" value="" required variant="select" />
              <BidFormField label="业务类型(小类)" value="交通咨询项目" />
              <BidFormField label="项目毛利是否会审" value="" required variant="select" />
              <BidFormField label="合同是否涉及子公司" value="" required variant="select" />
            </BidFormGrid>
          </BidFormSection>

          <BidFormSection title="招标信息">
            <BidFormGrid>
              <BidFormField label="甲方名称" value={project.customer} wide />
              <BidFormField label="招标代理名称" value="" required variant="input" wide />
              <BidFormField label="招标编号" value="" required variant="input" />
              <BidFormField label="报价上限（元）" value="" required variant="input" />
              <BidFormField label="报名截止时间" value="" required variant="date" />
              <BidFormField label="投标截止时间" value="" required variant="date" />
              <BidFormField label="是否述标" value="否" required variant="radio" options={['是', '否']} />
              <BidFormField label="述标人" value="" />
              <BidFormField label="交标方式" value="电子" required variant="radio" options={['电子', '纸质']} />
              <BidFormField label="是否需要投标保证金" value="否" required variant="radio" options={['是', '否']} />
              <BidFormField label="金额（元）" value="0.00" />
              <BidFormField label="保证金缴纳账号" value="" />
            </BidFormGrid>
          </BidFormSection>

          <BidFormSection title="投标简要信息">
            <BidFormGrid>
              <BidFormField label="拟投入本标书项目负责人" value="" required variant="person" />
              <BidFormField label="技术文件及报价负责人" value="" required variant="person" />
              <BidFormField label="商务文件编制负责人及标书制作负责人" value="" required variant="person" />
              <BidFormField label="是否需要技术审查小组指导" value="否" required variant="radio" options={['是', '否']} />
            </BidFormGrid>
          </BidFormSection>

          <BidFormSection title="合作单位信息">
            <BidFormGrid>
              <BidFormField label="是否有合作伙伴" value="否" required variant="radio" options={['是', '否']} />
              <BidFormField label="我方占比（%）" value="" variant="input" />
              <BidFormField label="合作伙伴" value="" variant="input" />
            </BidFormGrid>
          </BidFormSection>

          <AttachmentSection />
        </>
      ) : activeTab === 'estimate' ? (
        <>
          <BidEstimateSection
            title="投标策划概算"
            collapsed={!estimateSectionOpen.summary}
            onToggle={() =>
              setEstimateSectionOpen((prev) => ({
                ...prev,
                summary: !prev.summary,
              }))
            }
          >
            <table className="planning-stage-bid-estimate-table">
              <thead>
                <tr>
                  <th>序号</th>
                  <th>项目内容</th>
                  <th>金额（元）</th>
                  <th>填写指引</th>
                </tr>
              </thead>
              <tbody>
                {estimateRows.map((row) => (
                  <tr key={`${row.code}-${row.item}`} className={row.code.length === 1 ? 'group' : ''}>
                    <td>{row.code}</td>
                    <td>{row.item}</td>
                    <td className="amount">{row.amount}</td>
                    <td>{row.guide}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </BidEstimateSection>
          <BidEstimateSection
            title="投标策划概算-人员计划表"
            collapsed={!estimateSectionOpen.people}
            onToggle={() =>
              setEstimateSectionOpen((prev) => ({
                ...prev,
                people: !prev.people,
              }))
            }
          >
            <div className="planning-stage-bid-table-actions">
              <button type="button" onClick={() => setPersonPlanRows((count) => count + 1)}>
                新增行
              </button>
              <button type="button" onClick={() => setPersonPlanRows((count) => Math.max(1, count - 1))}>
                删除行
              </button>
            </div>
            <table className="planning-stage-bid-plan-table">
              <caption>概算人员计划表-策划</caption>
              <thead>
                <tr>
                  <th>序号</th>
                  <th>资源</th>
                  <th>实际投入工日</th>
                  <th>工级标准成本</th>
                  <th>人工成本</th>
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: personPlanRows }, (_, index) => (
                  <tr key={index + 1}>
                    <td>{index + 1}</td>
                    <td className="editable" />
                    <td className="editable" />
                    <td className="editable" />
                    <td className="amount">-</td>
                  </tr>
                ))}
                <tr className="total">
                  <td colSpan={2}>策划人工合计</td>
                  <td>-</td>
                  <td>-</td>
                  <td>-</td>
                </tr>
              </tbody>
            </table>
          </BidEstimateSection>
          <BidEstimateSection
            title="投标策划概算-采购计划表"
            collapsed={!estimateSectionOpen.purchase}
            onToggle={() =>
              setEstimateSectionOpen((prev) => ({
                ...prev,
                purchase: !prev.purchase,
              }))
            }
          >
            <div className="planning-stage-bid-table-actions">
              <button type="button" onClick={() => setPurchasePlanRows((count) => count + 1)}>
                新增行
              </button>
              <button type="button" onClick={() => setPurchasePlanRows((count) => Math.max(1, count - 1))}>
                删除行
              </button>
            </div>
            <div className="planning-stage-bid-purchase-wrap">
              <table className="planning-stage-bid-purchase-table">
                <caption>概算采购计划表-策划</caption>
                <thead>
                  <tr>
                    <th>序号</th>
                    <th>采购分类</th>
                    <th>采购/外包内容</th>
                    <th>用途/说明</th>
                    <th>数量</th>
                    <th>单位</th>
                    <th>预估单价（元）</th>
                    <th>预估总价（元）</th>
                    <th>采购方式</th>
                    <th>建议供应商</th>
                    <th>计划到货/完成时间</th>
                    <th>责任部门</th>
                    <th>备注</th>
                  </tr>
                </thead>
                <tbody>
                  {Array.from({ length: purchasePlanRows }, (_, index) => (
                    <tr key={index + 1}>
                      <td>{index + 1}</td>
                      <td><SelectCell value="" options={purchaseCategoryOptions} /></td>
                      <td className="editable" />
                      <td className="editable" />
                      <td className="editable amount" />
                      <td><SelectCell value="" options={unitOptions} /></td>
                      <td className="editable amount" />
                      <td className="editable amount" />
                      <td><SelectCell value="" options={purchaseMethodOptions} /></td>
                      <td><SelectCell value="" options={supplierOptions} /></td>
                      <td className="editable" />
                      <td><SelectCell value="" options={departmentOptions} /></td>
                      <td className="editable" />
                    </tr>
                  ))}
                  <tr className="total">
                    <td colSpan={7}>合计</td>
                    <td className="amount">-</td>
                    <td colSpan={5}>-</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </BidEstimateSection>
        </>
      ) : (
        <BidEstimateSection title="损益表">
          <table className="planning-stage-bid-estimate-table planning-stage-bid-profit-table">
            <thead>
              <tr>
                <th rowSpan={2}>序号</th>
                <th rowSpan={2}>成本科目</th>
                <th rowSpan={2}>概算</th>
                <th colSpan={2}>权责发生制(不含税)</th>
                <th colSpan={2}>收付实现制(含税)</th>
              </tr>
              <tr>
                <th>项目预算</th>
                <th>项目核算</th>
                <th>项目预算</th>
                <th>项目核算</th>
              </tr>
            </thead>
            <tbody>
              {profitRows.map(([code, item]) => (
                <tr key={`${code}-${item}`} className={code.length === 1 ? 'group' : ''}>
                  <td>{code}</td>
                  <td>{item}</td>
                  <td className="amount" />
                  <td className="amount" />
                  <td className="amount" />
                  <td className="amount" />
                  <td className="amount" />
                </tr>
              ))}
            </tbody>
          </table>
        </BidEstimateSection>
      )}
    </>
  );
};

const SelectCell: React.FC<{ value: string; options: string[] }> = ({ value, options }) => (
  <div className="planning-stage-bid-cell-select">
    <select defaultValue={value}>
      <option value="">请选择</option>
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
    <ChevronDownIcon className="w-4 h-4" />
  </div>
);

const BidEstimateSection: React.FC<{
  title: string;
  children?: React.ReactNode;
  collapsed?: boolean;
  onToggle?: () => void;
}> = ({ title, children, collapsed, onToggle }) => (
  <section className="planning-stage-bid-estimate-section">
    <button type="button" className="planning-stage-bid-section-toggle" onClick={onToggle}>
      <ChevronDownIcon className={`w-4 h-4 ${collapsed ? 'collapsed' : ''}`} />
      <span>{title}</span>
    </button>
    {!collapsed && (children ?? <div className="planning-stage-bid-estimate-empty" />)}
  </section>
);

const BidFormSection: React.FC<{ title: string; children: React.ReactNode; defaultOpen?: boolean }> = ({
  title,
  children,
  defaultOpen = true,
}) => {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <section className="planning-stage-bid-section">
      <button type="button" className="planning-stage-bid-section-toggle" onClick={() => setOpen((value) => !value)}>
        <ChevronDownIcon className={`w-4 h-4 ${open ? '' : 'collapsed'}`} />
        <span>{title}</span>
      </button>
      {open && children}
    </section>
  );
};

const BidFormGrid: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="planning-stage-bid-grid">{children}</div>
);

const BidFormField: React.FC<{
  label: string;
  value: React.ReactNode;
  required?: boolean;
  variant?: 'text' | 'input' | 'select' | 'date' | 'radio' | 'person' | 'editor' | 'link';
  options?: string[];
  wide?: boolean;
  editorToolbar?: boolean;
}> = ({ label, value, required, variant = 'text', options = [], wide, editorToolbar }) => {
  const renderValue = () => {
    if (variant === 'select') {
      return (
        <div className="planning-stage-bid-control">
          <span>{value}</span>
          <ChevronDownIcon className="w-4 h-4" />
        </div>
      );
    }
    if (variant === 'date') {
      return (
        <div className="planning-stage-bid-control">
          <span>{value}</span>
          <CalendarIcon className="w-4 h-4" />
        </div>
      );
    }
    if (variant === 'person') {
      return (
        <div className="planning-stage-bid-control">
          <span>{value}</span>
          <UserIcon className="w-4 h-4" />
        </div>
      );
    }
    if (variant === 'radio') {
      return (
        <div className="planning-stage-bid-radio">
          {options.map((option) => (
            <span key={option} className={value === option ? 'checked' : ''}>
              <i />
              {option}
            </span>
          ))}
        </div>
      );
    }
    if (variant === 'editor') {
      return (
        <div className="planning-stage-bid-editor">
          {editorToolbar && (
            <div className="planning-stage-bid-editor-toolbar">
              <span>段落</span>
              <strong>B</strong>
              <em>I</em>
              <u>U</u>
              <span>链接</span>
              <span>列表</span>
              <span>图片</span>
              <span>表格</span>
              <span>源代码</span>
            </div>
          )}
          <div className="planning-stage-bid-editor-body">{value}</div>
        </div>
      );
    }
    return <span className={variant === 'link' ? 'planning-stage-bid-link' : ''}>{value}</span>;
  };

  return (
    <div className={`planning-stage-bid-field ${wide ? 'wide' : ''} ${variant === 'editor' ? 'editor' : ''}`}>
      <div className={`planning-stage-bid-label ${required ? 'required' : ''}`}>{label}</div>
      <div className={`planning-stage-bid-value ${variant}`}>{renderValue()}</div>
    </div>
  );
};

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
