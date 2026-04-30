export type MonthlyReportStatus = '草稿' | '已提交' | '已退回' | '已确认';

export interface MonthlyReportDetailLine {
  opportunityId: string;
  opportunityCode: string;
  opportunityName: string;
  customerName: string;
  currentStage: string;
  currentStatus: string;
  followCount: number;
  lastFollowTime: string;
  monthlyProgress: string;
  currentIssue: string;
  riskLevel: string;
  nextMonthPlan: string;
  suggestPlanning: string;
  expectedConversionDate: string;
  remark: string;
}

export interface MonthlyReport {
  id: string;
  code: string;
  reportMonth: string;
  manager: string;
  department: string;
  status: MonthlyReportStatus;
  submitTime: string;
  reportDate: string;
  riskSummary: string;
  monthlySummary: string;
  nextMonthSummary: string;
  confirmBy?: string;
  confirmTime?: string;
  detailLines: MonthlyReportDetailLine[];
}

const createLines = (
  lines: Array<
    Omit<MonthlyReportDetailLine, 'followCount' | 'suggestPlanning' | 'expectedConversionDate' | 'remark'> & {
      followCount?: number;
      suggestPlanning?: string;
      expectedConversionDate?: string;
      remark?: string;
    }
  >,
): MonthlyReportDetailLine[] =>
  lines.map((line) => ({
    followCount: 1,
    suggestPlanning: '否',
    expectedConversionDate: '-',
    remark: '',
    ...line,
  }));

export const monthlyReports: MonthlyReport[] = [
  {
    id: 'mr-2026-04-zhangwei',
    code: 'YB-202604-001',
    reportMonth: '2026-04',
    manager: '张伟',
    department: '智慧交通事业部',
    status: '已提交',
    submitTime: '2026-04-28 18:20',
    reportDate: '2026-04-28',
    riskSummary: '整体风险评级中等，重点关注预算边界与转策划时点把握。',
    monthlySummary:
      '本月围绕重点商机完成客户沟通、需求确认和方案衔接，已形成 1 个重点推进项目，整体跟进节奏正常。',
    nextMonthSummary:
      '下月计划重点推进深南大道项目转策划，同时持续跟进坪山智慧停车和其他在谈项目，确保商机持续转化。',
    confirmBy: '王海',
    confirmTime: '2026-04-29 09:10',
    detailLines: createLines([
      {
        opportunityId: 'opp-001',
        opportunityCode: 'OPP-2026-001',
        opportunityName: '深南大道智能信号协同优化项目',
        customerName: '深圳市交通运输局',
        currentStage: '商务谈判',
        currentStatus: '跟进中',
        followCount: 1,
        lastFollowTime: '2026-04-20 16:30',
        monthlyProgress: '确认招标前需求清单与接口范围。',
        currentIssue: '部分接口边界和协同节奏仍需确认。',
        riskLevel: '中',
        nextMonthPlan: '继续推进客户拜访、方案沟通与预算确认，形成可转策划判断。',
        suggestPlanning: '是',
        expectedConversionDate: '2026-05-15',
      },
      {
        opportunityId: 'opp-009',
        opportunityCode: 'OPP-2026-009',
        opportunityName: '坪山智慧停车服务平台',
        customerName: '坪山区发改局',
        currentStage: '初步接触',
        currentStatus: '跟进中',
        followCount: 2,
        lastFollowTime: '2026-04-15 17:45',
        monthlyProgress: '围绕平台服务方案完成客户沟通、需求澄清与内部研判，持续推进商务与方案衔接。',
        currentIssue: '当前无重大阻塞问题。',
        riskLevel: '低',
        nextMonthPlan: '继续推进客户拜访、方案沟通与预算确认，形成可转策划判断。',
        suggestPlanning: '否',
        expectedConversionDate: '2026-10-05',
      },
    ]),
  },
  {
    id: 'mr-2026-04-liling',
    code: 'YB-202604-002',
    reportMonth: '2026-04',
    manager: '李玲',
    department: '智慧交通事业部',
    status: '已退回',
    submitTime: '2026-04-27 17:40',
    reportDate: '2026-04-27',
    riskSummary: '整体风险偏高，预算审批与客户节奏存在不确定性。',
    monthlySummary:
      '本月完成前海项目多轮需求沟通与预算研判，客户意向仍在，但需要继续盯紧审批节奏。',
    nextMonthSummary:
      '下月将继续推动预算边界确认，并结合客户反馈调整方案表达，争取尽快形成可转策划判断。',
    detailLines: createLines([
      {
        opportunityId: 'opp-003',
        opportunityCode: 'OPP-2026-003',
        opportunityName: '前海综合交通数字孪生项目',
        customerName: '前海管理局',
        currentStage: '需求沟通',
        currentStatus: '跟进中',
        followCount: 3,
        lastFollowTime: '2026-04-10 11:00',
        monthlyProgress: '完成客户需求澄清和场景清单梳理。',
        currentIssue: '预算口径与审批路径仍待进一步明确。',
        riskLevel: '高',
        nextMonthPlan: '持续跟进审批进展，补齐预算说明与方案价值证明。',
        suggestPlanning: '否',
        expectedConversionDate: '2026-07-20',
        remark: '需部门负责人复核。',
      },
      {
        opportunityId: 'opp-010',
        opportunityCode: 'OPP-2026-010',
        opportunityName: '轨道客流分析平台升级',
        customerName: '深圳地铁集团',
        currentStage: '方案交流',
        currentStatus: '跟进中',
        followCount: 2,
        lastFollowTime: '2026-04-18 14:20',
        monthlyProgress: '输出平台升级建议与实施边界初稿。',
        currentIssue: '客户对投资回报周期仍有疑问。',
        riskLevel: '中',
        nextMonthPlan: '安排业务演示与案例交流，强化转化信心。',
        suggestPlanning: '否',
        expectedConversionDate: '2026-08-12',
      },
    ]),
  },
  {
    id: 'mr-2026-04-zhaoning',
    code: 'YB-202604-003',
    reportMonth: '2026-04',
    manager: '赵宁',
    department: '公交业务部',
    status: '草稿',
    submitTime: '',
    reportDate: '2026-04-26',
    riskSummary: '整体风险中等，重点关注客户内部立项推进进度。',
    monthlySummary:
      '本月完成公交项目客户需求确认与资料收集，正在推进立项准备与内部协同。',
    nextMonthSummary:
      '下月将围绕立项资料、预算口径和客户决策路径展开跟进，争取进入转化评审。',
    detailLines: createLines([
      {
        opportunityId: 'opp-011',
        opportunityCode: 'OPP-2026-011',
        opportunityName: '宝安智慧公交调度优化',
        customerName: '宝安公交集团',
        currentStage: '初步接触',
        currentStatus: '跟进中',
        followCount: 1,
        lastFollowTime: '2026-04-22 09:30',
        monthlyProgress: '完成客户需求访谈与基础资料收集。',
        currentIssue: '客户内部项目优先级尚未最终确定。',
        riskLevel: '中',
        nextMonthPlan: '推动客户内部立项讨论，补齐项目边界说明。',
        suggestPlanning: '否',
        expectedConversionDate: '2026-09-10',
      },
      {
        opportunityId: 'opp-012',
        opportunityCode: 'OPP-2026-012',
        opportunityName: '公交场站能耗管理平台',
        customerName: '城市公交公司',
        currentStage: '需求确认',
        currentStatus: '已转策划',
        followCount: 2,
        lastFollowTime: '2026-04-24 15:10',
        monthlyProgress: '已完成需求确认，整理转策划立项资料。',
        currentIssue: '等待项目编码和正式立项通知。',
        riskLevel: '低',
        nextMonthPlan: '跟进立项审批与项目移交。',
        suggestPlanning: '是',
        expectedConversionDate: '2026-05-08',
        remark: '已进入策划立项流程。',
      },
    ]),
  },
];

export const getMonthlyReportById = (id?: string) => monthlyReports.find((item) => item.id === id);

export const getMonthlyReportSummary = (report: MonthlyReport) => {
  const activeLines = report.detailLines;
  return {
    opportunityCount: activeLines.length,
    convertedCount: activeLines.filter((item) => item.currentStatus === '已转策划').length,
    newOpportunityCount: activeLines.filter((item) => item.currentStage === '初步接触').length,
    keyOpportunityCount: activeLines.filter((item) => item.riskLevel !== '低' || item.suggestPlanning === '是').length,
    closedCount: activeLines.filter((item) => item.currentStatus === '已关闭').length,
  };
};

export const departmentSubmissionStats = [
  {
    department: '智慧交通事业部',
    shouldSubmit: 5,
    submitted: 4,
    overdueManagers: ['赵宁'],
  },
  {
    department: '公交业务部',
    shouldSubmit: 3,
    submitted: 3,
    overdueManagers: [],
  },
  {
    department: '规划咨询部',
    shouldSubmit: 2,
    submitted: 1,
    overdueManagers: ['刘澄'],
  },
];
