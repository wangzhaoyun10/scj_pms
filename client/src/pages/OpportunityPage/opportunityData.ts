export type FollowStatus = '未分配' | '待跟进' | '跟进中' | '已超期' | '已转策划' | '已关闭';
export type RiskLevel = '低' | '中' | '高';
export type CurrentStatus = '待分配' | '待跟进' | '跟进中' | '已转策划' | '已关闭';

export interface IAssignmentRecord {
  id: string;
  time: string;
  manager: string;
  reason: string;
  firstFollowTime: string;
  remark: string;
  operator: string;
  fromManager: string;
}

export interface IFollowRecord {
  id: string;
  followTime: string;
  method: string;
  content: string;
  riskLevel: RiskLevel;
  nextFollowTime: string;
  operator: string;
  promotedStage: boolean;
  stageAfterFollow: string;
}

export interface IOperationRecord {
  id: string;
  time: string;
  operator: string;
  action: string;
  detail: string;
}

export interface IOpportunity {
  id: string;
  code: string;
  name: string;
  customerName: string;
  amountWan: number;
  probability: number;
  stage: string;
  expectedCloseDate: string;
  currentManager: string;
  assignmentTime: string;
  lastFollowTime: string;
  nextFollowTime: string;
  followStatus: FollowStatus;
  riskLevel: RiskLevel;
  currentStatus: CurrentStatus;
  planningProjectCode?: string;
  lastAssignmentAdjustment?: string;
  description?: string;
  department?: string;
  customerType?: string;
  industry?: string;
  customerAddress?: string;
  contacts?: Array<{
    name: string;
    gender?: string;
    title: string;
    department?: string;
    phone: string;
    mobile?: string;
    email: string;
    fax?: string;
    address?: string;
    isPrimary?: boolean;
    remark?: string;
  }>;
  assignmentRecords: IAssignmentRecord[];
  followRecords: IFollowRecord[];
  operationLogs: IOperationRecord[];
}

const createId = (): string => `${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;

const toDateOnly = (value: string): Date | null => {
  if (!value) {
    return null;
  }
  const parsed = new Date(`${value}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) {
    return null;
  }
  return parsed;
};

const isDateBeforeToday = (value: string): boolean => {
  const compareDate = toDateOnly(value);
  if (!compareDate) {
    return false;
  }
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return compareDate < today;
};

export const stageOptions = [
  '初步接触',
  '需求沟通',
  '方案交流',
  '商务谈判',
  '立项准备',
  '转化评审',
  '终止评审',
];

export const managerPool = ['张伟', '李玲', '赵宁', '陈杰', '吴鹏', '刘澄', '谢婷', '王琴'];

export const getDisplayFollowStatus = (item: IOpportunity): FollowStatus => {
  if (item.followStatus === '未分配' || item.followStatus === '已转策划' || item.followStatus === '已关闭') {
    return item.followStatus;
  }
  if (item.nextFollowTime && isDateBeforeToday(item.nextFollowTime)) {
    return '已超期';
  }
  return item.followStatus;
};

export const mockOpportunityData: IOpportunity[] = [
  {
    id: 'opp-001',
    code: 'OPP-2026-001',
    name: '深南大道智能信号协同优化项目',
    customerName: '深圳市交通运输局',
    amountWan: 980,
    probability: 75,
    stage: '商务谈判',
    expectedCloseDate: '2026-05-15',
    currentManager: '张伟',
    assignmentTime: '2026-04-05 10:20',
    lastFollowTime: '2026-04-20 16:30',
    nextFollowTime: '2026-04-24',
    followStatus: '跟进中',
    riskLevel: '中',
    currentStatus: '跟进中',
    description: '围绕重点路口群开展信号协同优化与平台联动提升。',
    department: '智慧交通事业部',
    customerType: '政府机关',
    industry: '交通运输',
    customerAddress: '深圳市福田区',
    contacts: [
      {
        name: '王总',
        gender: '男',
        title: '采购部总监',
        department: '采购部',
        phone: '0755-88888888',
        mobile: '138****8888',
        email: 'wang@customer.com',
        fax: '0755-88888889',
        address: '深圳市福田区市民中心',
        isPrimary: true,
        remark: '关键决策人',
      },
      {
        name: '李经理',
        gender: '男',
        title: '技术部经理',
        department: '技术部',
        phone: '0755-99999999',
        mobile: '139****9999',
        email: 'li@customer.com',
        fax: '0755-99999998',
        address: '深圳市福田区市民中心',
        isPrimary: false,
        remark: '技术对接人',
      },
    ],
    assignmentRecords: [
      {
        id: createId(),
        time: '2026-04-05 10:20',
        manager: '张伟',
        reason: '按区域资源池分配',
        firstFollowTime: '2026-04-06',
        remark: '重点客户，要求周跟进',
        operator: '销售总监',
        fromManager: '未分配',
      },
    ],
    followRecords: [
      {
        id: createId(),
        followTime: '2026-04-20 16:30',
        method: '现场拜访',
        content: '确认招标前需求清单与接口范围。',
        riskLevel: '中',
        nextFollowTime: '2026-04-24',
        operator: '张伟',
        promotedStage: true,
        stageAfterFollow: '商务谈判',
      },
    ],
    operationLogs: [
      {
        id: createId(),
        time: '2026-04-20 16:30',
        operator: '张伟',
        action: '跟进登记',
        detail: '更新下一次跟进时间为 2026-04-24',
      },
    ],
  },
  {
    id: 'opp-002',
    code: 'OPP-2026-002',
    name: '轨道站点智慧客流分析平台',
    customerName: '深圳地铁集团',
    amountWan: 1500,
    probability: 60,
    stage: '方案交流',
    expectedCloseDate: '2026-06-10',
    currentManager: '',
    assignmentTime: '',
    lastFollowTime: '',
    nextFollowTime: '',
    followStatus: '未分配',
    riskLevel: '低',
    currentStatus: '待分配',
    description: '构建站点级客流感知、分析与运营评估平台。',
    department: '',
    customerType: '国有企业',
    industry: '轨道交通',
    customerAddress: '深圳市南山区',
    contacts: [],
    assignmentRecords: [],
    followRecords: [],
    operationLogs: [],
  },
  {
    id: 'opp-003',
    code: 'OPP-2026-003',
    name: '前海综合交通数字孪生项目',
    customerName: '前海管理局',
    amountWan: 2200,
    probability: 40,
    stage: '需求沟通',
    expectedCloseDate: '2026-07-20',
    currentManager: '李玲',
    assignmentTime: '2026-03-28 09:45',
    lastFollowTime: '2026-04-10 11:00',
    nextFollowTime: '2026-04-18',
    followStatus: '跟进中',
    riskLevel: '高',
    currentStatus: '跟进中',
    description: '围绕前海片区开展综合交通数字孪生场景策划。',
    department: '智慧交通事业部',
    customerType: '政府机关',
    industry: '智慧城市',
    customerAddress: '深圳市前海深港合作区',
    contacts: [
      {
        name: '陈处',
        gender: '男',
        title: '项目招商主管',
        department: '招商局',
        phone: '0755-36666666',
        mobile: '136****1234',
        email: 'chen@qh.gov.cn',
        isPrimary: true,
      },
    ],
    assignmentRecords: [
      {
        id: createId(),
        time: '2026-03-10 15:12',
        manager: '王琴',
        reason: '按原行业线分配',
        firstFollowTime: '2026-03-12',
        remark: '',
        operator: '销售总监',
        fromManager: '未分配',
      },
      {
        id: createId(),
        time: '2026-03-28 09:45',
        manager: '李玲',
        reason: '客户要求更换负责人',
        firstFollowTime: '2026-03-29',
        remark: '调整后由华南大客户组承接',
        operator: '销售总监',
        fromManager: '王琴',
      },
    ],
    followRecords: [
      {
        id: createId(),
        followTime: '2026-04-10 11:00',
        method: '电话沟通',
        content: '客户反馈预算审批周期延长。',
        riskLevel: '高',
        nextFollowTime: '2026-04-18',
        operator: '李玲',
        promotedStage: false,
        stageAfterFollow: '需求沟通',
      },
    ],
    operationLogs: [],
  },
  {
    id: 'opp-004',
    code: 'OPP-2026-004',
    name: '宝安智慧公交调度一体化平台',
    customerName: '宝安交通局',
    amountWan: 860,
    probability: 55,
    stage: '立项准备',
    expectedCloseDate: '2026-05-30',
    currentManager: '赵宁',
    assignmentTime: '2026-04-01 14:20',
    lastFollowTime: '2026-04-12 18:00',
    nextFollowTime: '2026-04-16',
    followStatus: '跟进中',
    riskLevel: '中',
    currentStatus: '跟进中',
    description: '面向公交调度场景的一体化管理平台。',
    department: '公交业务部',
    customerType: '政府机关',
    industry: '公共交通',
    customerAddress: '深圳市宝安区',
    contacts: [],
    assignmentRecords: [],
    followRecords: [],
    operationLogs: [],
  },
  {
    id: 'opp-005',
    code: 'OPP-2026-005',
    name: '城市交通视频治理平台升级',
    customerName: '深圳交警支队',
    amountWan: 1260,
    probability: 82,
    stage: '转化评审',
    expectedCloseDate: '2026-05-08',
    currentManager: '陈杰',
    assignmentTime: '2026-03-18 11:10',
    lastFollowTime: '2026-04-18 15:20',
    nextFollowTime: '',
    followStatus: '已转策划',
    riskLevel: '低',
    currentStatus: '已转策划',
    planningProjectCode: 'PLN-2026-045',
    description: '面向交警的视频分析与联动治理升级项目。',
    department: '智慧交通事业部',
    customerType: '政府机关',
    industry: '交通治理',
    customerAddress: '深圳市罗湖区',
    contacts: [],
    assignmentRecords: [],
    followRecords: [],
    operationLogs: [],
  },
  {
    id: 'opp-006',
    code: 'OPP-2026-006',
    name: '南山道路资产可视化管控平台',
    customerName: '南山区城管局',
    amountWan: 540,
    probability: 30,
    stage: '初步接触',
    expectedCloseDate: '2026-08-12',
    currentManager: '吴鹏',
    assignmentTime: '2026-04-09 09:30',
    lastFollowTime: '',
    nextFollowTime: '2026-04-26',
    followStatus: '待跟进',
    riskLevel: '中',
    currentStatus: '待跟进',
    description: '道路资产数字化管理与可视化调度平台。',
    department: '规划咨询部',
    customerType: '政府机关',
    industry: '城市管理',
    customerAddress: '深圳市南山区',
    contacts: [],
    assignmentRecords: [],
    followRecords: [],
    operationLogs: [],
  },
  {
    id: 'opp-007',
    code: 'OPP-2026-007',
    name: '福田慢行交通优化咨询服务',
    customerName: '福田区住建局',
    amountWan: 280,
    probability: 20,
    stage: '需求沟通',
    expectedCloseDate: '2026-09-01',
    currentManager: '刘澄',
    assignmentTime: '2026-03-30 08:50',
    lastFollowTime: '2026-04-05 14:00',
    nextFollowTime: '2026-04-12',
    followStatus: '跟进中',
    riskLevel: '高',
    currentStatus: '跟进中',
    description: '慢行系统优化与咨询服务项目。',
    department: '规划咨询部',
    customerType: '政府机关',
    industry: '交通规划',
    customerAddress: '深圳市福田区',
    contacts: [],
    assignmentRecords: [],
    followRecords: [],
    operationLogs: [],
  },
  {
    id: 'opp-008',
    code: 'OPP-2026-008',
    name: '龙华交通枢纽智慧运营项目',
    customerName: '龙华区交通中心',
    amountWan: 1100,
    probability: 50,
    stage: '商务谈判',
    expectedCloseDate: '2026-06-25',
    currentManager: '谢婷',
    assignmentTime: '2026-04-02 17:00',
    lastFollowTime: '2026-04-11 10:30',
    nextFollowTime: '2026-04-28',
    followStatus: '跟进中',
    riskLevel: '中',
    currentStatus: '跟进中',
    description: '围绕交通枢纽的智慧运营与联动提升项目。',
    department: '智慧交通事业部',
    customerType: '事业单位',
    industry: '交通运营',
    customerAddress: '深圳市龙华区',
    contacts: [],
    assignmentRecords: [],
    followRecords: [],
    operationLogs: [],
  },
  {
    id: 'opp-009',
    code: 'OPP-2026-009',
    name: '坪山智慧停车服务平台',
    customerName: '坪山区发改局',
    amountWan: 640,
    probability: 15,
    stage: '初步接触',
    expectedCloseDate: '2026-10-05',
    currentManager: '张伟',
    assignmentTime: '2026-04-12 10:15',
    lastFollowTime: '2026-04-15 17:45',
    nextFollowTime: '2026-04-30',
    followStatus: '跟进中',
    riskLevel: '低',
    currentStatus: '跟进中',
    description: '智慧停车平台建设与运营服务项目。',
    department: '智慧交通事业部',
    customerType: '政府机关',
    industry: '停车管理',
    customerAddress: '深圳市坪山区',
    contacts: [],
    assignmentRecords: [],
    followRecords: [],
    operationLogs: [],
  },
  {
    id: 'opp-010',
    code: 'OPP-2026-010',
    name: '罗湖智慧路口协同改造项目',
    customerName: '罗湖区交安委',
    amountWan: 730,
    probability: 0,
    stage: '终止评审',
    expectedCloseDate: '2026-04-30',
    currentManager: '王琴',
    assignmentTime: '2026-02-20 13:10',
    lastFollowTime: '2026-03-18 10:10',
    nextFollowTime: '',
    followStatus: '已关闭',
    riskLevel: '高',
    currentStatus: '已关闭',
    description: '智慧路口协同控制改造项目。',
    department: '智慧交通事业部',
    customerType: '政府机关',
    industry: '交通治理',
    customerAddress: '深圳市罗湖区',
    contacts: [],
    assignmentRecords: [],
    followRecords: [],
    operationLogs: [],
  },
];

export const getOpportunityById = (id?: string) => mockOpportunityData.find((item) => item.id === id);
