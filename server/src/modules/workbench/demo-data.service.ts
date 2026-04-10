/**
 * Demo数据服务
 * 提供深城交行业领域的演示数据
 */

import { Injectable } from '@nestjs/common';

@Injectable()
export class DemoDataService {
  /**
   * 获取待办列表
   */
  getTodoList(role: string) {
    const baseTodos = [
      {
        id: '1',
        initiator: '张三',
        type: '工时审批',
        projectName: '深圳地铁12号线智慧站点项目',
        description: '本周工时填报：项目工时32小时，管理工时8小时',
        urgency: 'high',
        time: '10分钟前',
        timestamp: new Date(),
        amount: null,
        status: 'pending',
      },
      {
        id: '2',
        initiator: '李四',
        type: '合同审批',
        projectName: '前海自贸区交通规划咨询',
        description: '合同金额：280万元，工期：6个月',
        urgency: 'high',
        time: '30分钟前',
        timestamp: new Date(),
        amount: 280,
        status: 'pending',
      },
      {
        id: '3',
        initiator: '王五',
        type: '投标审批',
        projectName: '龙岗大道改造工程设计',
        description: '投标金额：450万元，竞争对手：3家',
        urgency: 'medium',
        time: '2小时前',
        timestamp: new Date(),
        amount: 450,
        status: 'pending',
      },
      {
        id: '4',
        initiator: '赵六',
        type: '会议通知',
        projectName: '智慧城市大脑项目',
        description: '项目周例会 - 会议室301，讨论里程碑节点',
        urgency: 'low',
        time: '今天14:00',
        timestamp: new Date(),
        amount: null,
        status: 'pending',
      },
      {
        id: '5',
        initiator: '孙七',
        type: '里程碑审批',
        projectName: '深南大道智慧交通系统',
        description: '第一阶段验收申请：完成率85%',
        urgency: 'medium',
        time: '昨天',
        timestamp: new Date(),
        amount: null,
        status: 'pending',
      },
    ];

    // 根据角色返回不同的待办
    if (role === 'leader') {
      return baseTodos.filter(t => ['投标审批', '合同审批'].includes(t.type));
    } else if (role === 'pm') {
      return baseTodos.filter(t => ['工时审批', '里程碑审批', '会议通知'].includes(t.type));
    } else if (role === 'dept') {
      return baseTodos;
    } else {
      return baseTodos.filter(t => t.type === '会议通知');
    }
  }

  /**
   * 获取关注项目（决策领导）
   */
  getFollowedProjects() {
    return [
      {
        projectId: '1',
        projectName: '深圳地铁12号线智慧站点项目',
        projectManager: '张明华',
        contractAmount: 1200,
        budget: 980,
        currentStage: '系统开发',
        actualProgress: 68,
        plannedProgress: 70,
        remainingDays: 45,
        receivedAmount: 816,
        actualCost: 666,
        status: 'normal',
      },
      {
        projectId: '2',
        projectName: '前海自贸区交通规划咨询',
        projectManager: '李晓东',
        contractAmount: 280,
        budget: 220,
        currentStage: '方案设计',
        actualProgress: 45,
        plannedProgress: 50,
        remainingDays: 60,
        receivedAmount: 126,
        actualCost: 99,
        status: 'warning',
      },
      {
        projectId: '3',
        projectName: '智慧城市大脑项目',
        projectManager: '王建国',
        contractAmount: 850,
        budget: 720,
        currentStage: '数据集成',
        actualProgress: 32,
        plannedProgress: 35,
        remainingDays: 90,
        receivedAmount: 272,
        actualCost: 230,
        status: 'normal',
      },
    ];
  }

  /**
   * 获取我的项目（项目经理/员工）
   */
  getMyProjects(role: string) {
    const pmProjects = [
      {
        projectId: '1',
        projectName: '深圳地铁12号线智慧站点项目',
        actualProgress: 68,
        plannedProgress: 70,
        remainingDays: 45,
        receivedAmount: 816,
        contractAmount: 1200,
        actualCost: 666,
        budget: 980,
        status: 'normal',
        currentStage: '系统开发',
        myRole: '项目经理',
      },
      {
        projectId: '4',
        projectName: '深南大道智慧交通系统',
        actualProgress: 85,
        plannedProgress: 80,
        remainingDays: 15,
        receivedAmount: 510,
        contractAmount: 600,
        actualCost: 480,
        budget: 500,
        status: 'risk',
        currentStage: '验收阶段',
        myRole: '项目经理',
      },
    ];

    const employeeProjects = [
      {
        projectId: '1',
        projectName: '深圳地铁12号线智慧站点项目',
        currentStage: '系统开发',
        myRole: '前端开发工程师',
        actualProgress: 68,
        plannedProgress: 70,
        remainingDays: 45,
        status: 'normal',
      },
      {
        projectId: '2',
        projectName: '前海自贸区交通规划咨询',
        currentStage: '方案设计',
        myRole: '数据分析师',
        actualProgress: 45,
        plannedProgress: 50,
        remainingDays: 60,
        status: 'warning',
      },
      {
        projectId: '3',
        projectName: '智慧城市大脑项目',
        currentStage: '数据集成',
        myRole: '后端开发工程师',
        actualProgress: 32,
        plannedProgress: 35,
        remainingDays: 90,
        status: 'normal',
      },
    ];

    return role === 'pm' ? pmProjects : employeeProjects;
  }

  /**
   * 获取部门项目
   */
  getDeptProjects() {
    return [
      {
        projectId: '1',
        projectName: '深圳地铁12号线智慧站点项目',
        actualProgress: 68,
        plannedProgress: 70,
        remainingDays: 45,
        receivedAmount: 816,
        contractAmount: 1200,
        actualCost: 666,
        budget: 980,
        status: 'normal',
      },
      {
        projectId: '5',
        projectName: '龙岗大道改造工程设计',
        actualProgress: 52,
        plannedProgress: 55,
        remainingDays: 30,
        receivedAmount: 234,
        contractAmount: 450,
        actualCost: 198,
        budget: 380,
        status: 'normal',
      },
    ];
  }

  /**
   * 获取协作项目
   */
  getCollabProjects() {
    return [
      {
        projectId: '3',
        projectName: '智慧城市大脑项目',
        leadingDept: '数据平台部',
        myModule: '交通数据接入模块',
        actualProgress: 32,
        plannedProgress: 35,
        remainingDays: 90,
        status: 'normal',
      },
      {
        projectId: '6',
        projectName: '深圳湾口岸智慧通关系统',
        leadingDept: '工程实施部',
        myModule: '前端界面开发',
        actualProgress: 28,
        plannedProgress: 30,
        remainingDays: 75,
        status: 'normal',
      },
    ];
  }

  /**
   * 获取工时分析
   */
  getWorkHourAnalysis(type: string, year: number) {
    const monthlyData = [
      { month: '01', projectHours: 120, manageHours: 30 },
      { month: '02', projectHours: 135, manageHours: 25 },
      { month: '03', projectHours: 148, manageHours: 32 },
      { month: '04', projectHours: 142, manageHours: 28 },
      { month: '05', projectHours: 156, manageHours: 35 },
      { month: '06', projectHours: 168, manageHours: 30 },
      { month: '07', projectHours: 175, manageHours: 32 },
      { month: '08', projectHours: 182, manageHours: 28 },
      { month: '09', projectHours: 190, manageHours: 35 },
      { month: '10', projectHours: 185, manageHours: 30 },
      { month: '11', projectHours: 178, manageHours: 32 },
      { month: '12', projectHours: 165, manageHours: 28 },
    ];

    const personnelData = [
      { name: '张三', projectHours: 185, manageHours: 45 },
      { name: '李四', projectHours: 172, manageHours: 38 },
      { name: '王五', projectHours: 168, manageHours: 42 },
      { name: '赵六', projectHours: 195, manageHours: 35 },
      { name: '孙七', projectHours: 158, manageHours: 48 },
    ];

    const projectData = [
      { projectName: '深圳地铁12号线', projectHours: 120, manageHours: 30 },
      { projectName: '前海交通规划', projectHours: 85, manageHours: 20 },
      { projectName: '龙岗大道改造', projectHours: 95, manageHours: 25 },
      { projectName: '智慧城市大脑', projectHours: 110, manageHours: 28 },
      { projectName: '内部培训', projectHours: 0, manageHours: 40 },
    ];

    const yearProjectHours = type === 'employee' ? 410 : 1496;
    const yearManageHours = type === 'employee' ? 60 : 604;
    const effectiveRatio = Math.round((yearProjectHours / (yearProjectHours + yearManageHours)) * 100);

    return {
      yearProjectHours,
      yearManageHours,
      effectiveRatio,
      monthlyData: type === 'leader' ? monthlyData : undefined,
      personnelData: type === 'dept' ? personnelData : undefined,
      projectData: type === 'employee' ? projectData : undefined,
    };
  }

  /**
   * 获取业绩概览
   */
  getPerformanceOverview(type: string) {
    const leaderMetrics = [
      { name: '收款', value: 2856.8, unit: '万', trend: 'up', changeRate: 12.5, isAbnormal: false },
      { name: '成本', value: 1923.5, unit: '万', trend: 'down', changeRate: 8.3, isAbnormal: false },
      { name: '毛利额', value: 933.3, unit: '万', trend: 'up', changeRate: 18.7, isAbnormal: false },
      { name: '毛利率', value: 32.7, unit: '%', trend: 'up', changeRate: 2.1, isAbnormal: false },
      { name: '新签合同额', value: 1580, unit: '万', trend: 'down', changeRate: 5.2, isAbnormal: false },
      { name: '应回款', value: 2150, unit: '万', trend: 'up', changeRate: 8.9, isAbnormal: false },
      { name: '应回未回款', value: 293.2, unit: '万', trend: 'up', changeRate: 15.3, isAbnormal: false },
      { name: '异常项目', value: 3, unit: '个', trend: 'up', changeRate: 50, isAbnormal: true, note: '成本超出里程碑预算' },
    ];

    const deptMetrics = [
      { name: '收款', value: 856.2, unit: '万', trend: 'up', changeRate: 10.2, isAbnormal: false },
      { name: '成本', value: 612.8, unit: '万', trend: 'down', changeRate: 6.5, isAbnormal: false },
      { name: '毛利额', value: 243.4, unit: '万', trend: 'up', changeRate: 15.8, isAbnormal: false },
      { name: '毛利率', value: 28.4, unit: '%', trend: 'up', changeRate: 1.8, isAbnormal: false },
    ];

    return {
      metrics: type === 'leader' ? leaderMetrics : deptMetrics,
    };
  }
}
