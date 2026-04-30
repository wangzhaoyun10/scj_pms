export interface IPlanningTrackingItem {
  id: string;
  code: string;
  title: string;
  projectName: string;
  projectCode: string;
  customerName: string;
  planningStage: string;
  customerManager: string;
  solutionManager: string;
  projectLeader: string;
  department: string;
  latestProgress: string;
  nextPlan: string;
  status: '草稿' | '已提交' | '审核中' | '已审核';
  createdAt: string;
  updatedAt: string;
  contractAmount: string;
  grossMargin: string;
  smartStage: string;
  planningCostRate: string;
  nonLaborCost: string;
  laborCost: string;
  totalHours: string;
  laborCostRate: string;
  seniorDecisionMaker: string;
  middleDecisionMaker: string;
  juniorDecisionMaker: string;
  projectBackground: string;
  projectBudget: string;
  projectSituation: string;
  winRateAnalysis: string;
  competitionRelationship: string;
  marketStrategy: string;
  latestSituation: string;
  risks: string;
  supportNeeded: string;
  participantDepartments: Array<{
    id: string;
    departmentName: string;
    departmentType: string;
    owner: string;
    outputRate: string;
    amount: string;
    costRate: string;
    workContent: string;
  }>;
}

export const planningTrackingList: IPlanningTrackingItem[] = [
  {
    id: 'track-001',
    code: 'CHGZ-2023-001',
    title: '2023年龙岗区道路交通安全改善提升咨询服务-策划项目跟踪',
    projectName: '2023年龙岗区道路交通安全改善提升咨询服务',
    projectCode: 'S230025',
    customerName: '深圳市公安局交通警察支队龙岗大队',
    planningStage: '方案策划阶段',
    customerManager: '郭莹',
    solutionManager: '李文浩',
    projectLeader: '陈嘉怡',
    department: '运维中心/智能公司（封存）',
    latestProgress: '已完成客户需求澄清与初版方案汇报，待确认预算口径。',
    nextPlan: '组织客户专题沟通会，完善实施边界并同步成本测算。',
    status: '审核中',
    createdAt: '2026-04-03',
    updatedAt: '2026-04-24',
    contractAmount: '300,000.00',
    grossMargin: '0.0',
    smartStage: '需求沟通',
    planningCostRate: '57.0',
    nonLaborCost: '25.00',
    laborCost: '170,700.00',
    totalHours: '552.00',
    laborCostRate: '56.9',
    seniorDecisionMaker: '张伟 / 分管领导',
    middleDecisionMaker: '刘敏 / 业务科室负责人',
    juniorDecisionMaker: '王涛 / 项目经办',
    projectBackground:
      '项目聚焦龙岗区道路交通安全改善提升，围绕重点路口、重点路段开展交通运行诊断、方案优化与实施建议编制。',
    projectBudget:
      '客户当前预算控制在 30 万元以内，后续可根据建设内容分阶段扩展，存在追加需求可能。',
    projectSituation:
      '客户已完成内部需求征集，当前重点关注信号优化、秩序治理与安全设施改善的一体化咨询服务方案。',
    winRateAnalysis:
      '我方在同类交通治理咨询项目上经验较强，与客户已有合作基础，综合赢率判断较高。',
    competitionRelationship:
      '主要竞争单位为本地交通设计院及咨询公司，当前客户更关注方案深度、响应效率与后续实施支撑能力。',
    marketStrategy:
      '以快速响应、案例沉淀、可落地方案为主线推进，强化方案可执行性与与交警业务场景的贴合度。',
    latestSituation:
      '客户已反馈总体思路认可，需补充预算拆分逻辑、阶段成果清单及交付计划。',
    risks:
      '预算边界尚未完全确认；客户内部审批时间不确定；部分数据资料仍待客户补齐。',
    supportNeeded:
      '需要公司内交通组织优化专家参与下轮汇报，并协助完成预算复核与案例材料补充。',
    participantDepartments: [
      {
        id: 'dept-1',
        departmentName: '运维中心/智能公司（封存）',
        departmentType: '主导',
        owner: '郭莹',
        outputRate: '100%',
        amount: '0.00',
        costRate: '0%',
        workContent: '项目总体统筹、客户沟通、方案组织与材料汇报',
      },
    ],
  },
  {
    id: 'track-002',
    code: 'CHGZ-2023-002',
    title: '深圳市智慧园区综合治理平台-策划项目跟踪',
    projectName: '深圳市智慧园区综合治理平台',
    projectCode: 'S230031',
    customerName: '深圳市某产业园运营管理有限公司',
    planningStage: '商机培育阶段',
    customerManager: '刘晶',
    solutionManager: '吴嘉豪',
    projectLeader: '曾琪',
    department: '智慧城市事业部',
    latestProgress: '完成客户调研与场景梳理，正在汇总平台建设范围。',
    nextPlan: '输出第一版总体方案框架并预约客户交流。',
    status: '已提交',
    createdAt: '2026-04-08',
    updatedAt: '2026-04-22',
    contractAmount: '1,200,000.00',
    grossMargin: '18.0',
    smartStage: '方案沟通',
    planningCostRate: '35.0',
    nonLaborCost: '6,800.00',
    laborCost: '210,000.00',
    totalHours: '426.00',
    laborCostRate: '17.5',
    seniorDecisionMaker: '陈总 / 园区总经理',
    middleDecisionMaker: '黄经理 / 信息化负责人',
    juniorDecisionMaker: '李工 / 平台管理员',
    projectBackground: '项目拟面向园区安防、设备、车辆与能耗场景构建综合治理平台。',
    projectBudget: '客户年度信息化预算已初步锁定，预计分两期投入。',
    projectSituation: '客户希望优先落地看得见的场景，要求方案兼顾展示效果与实施可行性。',
    winRateAnalysis: '我方在园区治理平台上有一定案例沉淀，但需继续强化与客户高层沟通。',
    competitionRelationship: '存在两家平台厂商同步接触客户，竞争压力中等。',
    marketStrategy: '先以试点场景切入，再逐步扩展平台能力，突出整体交付与运维服务优势。',
    latestSituation: '客户对试点思路认可，需补充实施节奏和投资回报说明。',
    risks: '客户预算分配节奏未定，需求边界仍可能调整。',
    supportNeeded: '需要产品团队协助补充演示材料与报价口径。',
    participantDepartments: [
      {
        id: 'dept-2',
        departmentName: '智慧城市事业部',
        departmentType: '主导',
        owner: '刘晶',
        outputRate: '70%',
        amount: '840000.00',
        costRate: '65%',
        workContent: '总体方案与客户沟通',
      },
      {
        id: 'dept-3',
        departmentName: '产品研发中心',
        departmentType: '协同',
        owner: '吴嘉豪',
        outputRate: '30%',
        amount: '360000.00',
        costRate: '35%',
        workContent: '平台能力映射、演示支持',
      },
    ],
  },
  {
    id: 'track-003',
    code: 'CHGZ-2023-003',
    title: '前海低空飞行服务平台-策划项目跟踪',
    projectName: '前海低空飞行服务平台',
    projectCode: 'S230036',
    customerName: '深圳市前海管理局',
    planningStage: '立项策划阶段',
    customerManager: '周舟',
    solutionManager: '高峰',
    projectLeader: '张琳',
    department: '低空经济事业部',
    latestProgress: '已形成场景路线图，待政府主管部门确认实施范围。',
    nextPlan: '补充阶段化投资建议并推进内部评审。',
    status: '草稿',
    createdAt: '2026-04-10',
    updatedAt: '2026-04-18',
    contractAmount: '2,800,000.00',
    grossMargin: '22.0',
    smartStage: '立项策划',
    planningCostRate: '42.0',
    nonLaborCost: '18,000.00',
    laborCost: '480,000.00',
    totalHours: '690.00',
    laborCostRate: '17.1',
    seniorDecisionMaker: '林局 / 分管领导',
    middleDecisionMaker: '何处长 / 业务主管',
    juniorDecisionMaker: '赵工 / 项目专员',
    projectBackground: '围绕低空运行监测、飞行服务、安全监管等场景进行总体策划与路径设计。',
    projectBudget: '初步预算区间 280-350 万元，需按阶段分批报批。',
    projectSituation: '方案重点在统筹多部门协同与示范区先行试点。',
    winRateAnalysis: '我方具备行业前瞻优势，但客户决策链较长，需持续推动。',
    competitionRelationship: '竞争对手多为具备空管背景的专业单位，竞争压力较高。',
    marketStrategy: '突出城市级协同治理经验，强化可运营、可复制的顶层设计价值。',
    latestSituation: '客户关注政策适配与阶段成果可考核性。',
    risks: '外部政策变化快，客户审批周期存在不确定性。',
    supportNeeded: '需要政策研究专家与低空行业顾问参与方案评审。',
    participantDepartments: [
      {
        id: 'dept-4',
        departmentName: '低空经济事业部',
        departmentType: '主导',
        owner: '周舟',
        outputRate: '80%',
        amount: '2240000.00',
        costRate: '75%',
        workContent: '总体策划、政策对接、阶段成果编制',
      },
      {
        id: 'dept-5',
        departmentName: '咨询研究中心',
        departmentType: '支撑',
        owner: '高峰',
        outputRate: '20%',
        amount: '560000.00',
        costRate: '25%',
        workContent: '政策研究、行业咨询支撑',
      },
    ],
  },
];

export const getPlanningTrackingById = (id: string) =>
  planningTrackingList.find((item) => item.id === id);
