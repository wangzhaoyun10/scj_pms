/**
 * 项目管理相关类型定义
 */

/**
 * 项目状态枚举
 */
export enum ProjectStatus {
  PLANNING = 'planning', // 策划中
  IN_PROGRESS = 'in_progress', // 进行中
  PAUSED = 'paused', // 暂停
  COMPLETED = 'completed', // 已完成
  CANCELLED = 'cancelled', // 已取消
}

/**
 * 项目类型枚举
 */
export enum ProjectType {
  SOFTWARE = 'software', // 软件项目
  PLANNING = 'planning', // 规划项目
  DESIGN = 'design', // 设计项目
  CONSTRUCTION = 'construction', // 建设项目
  CONSULTING = 'consulting', // 咨询项目
}

/**
 * 项目优先级枚举
 */
export enum ProjectPriority {
  LOW = 'low', // 低
  MEDIUM = 'medium', // 中
  HIGH = 'high', // 高
  URGENT = 'urgent', // 紧急
}

/**
 * 项目接口
 */
export interface Project {
  id: string;
  projectCode: string; // 项目编号
  projectName: string; // 项目名称
  projectType: ProjectType; // 项目类型
  projectStatus: ProjectStatus; // 项目状态
  priority: ProjectPriority; // 优先级
  managerId: string; // 项目经理ID
  managerName: string; // 项目经理姓名
  customerId?: string; // 客户ID
  customerName?: string; // 客户名称
  contractAmount?: number; // 合同金额
  budgetAmount?: number; // 预算金额
  actualCost?: number; // 实际成本
  actualRevenue?: number; // 实际收入
  startDate?: Date; // 开始日期
  endDate?: Date; // 结束日期
  plannedEndDate?: Date; // 计划结束日期
  actualProgress: number; // 实际进度百分比
  plannedProgress: number; // 计划进度百分比
  description?: string; // 项目描述
  tags?: string[]; // 项目标签
  attachments?: string[]; // 附件列表
  createdAt: Date; // 创建时间
  updatedAt: Date; // 更新时间
  createdBy: string; // 创建人ID
  updatedBy: string; // 更新人ID
}

/**
 * 项目列表查询参数
 */
export interface ProjectListParams {
  page?: number; // 页码
  pageSize?: number; // 每页数量
  keyword?: string; // 搜索关键词
  projectType?: ProjectType; // 项目类型
  projectStatus?: ProjectStatus; // 项目状态
  managerId?: string; // 项目经理ID
  customerId?: string; // 客户ID
  startDate?: Date; // 开始日期
  endDate?: Date; // 结束日期
  sortBy?: string; // 排序字段
  sortOrder?: 'asc' | 'desc'; // 排序方向
}

/**
 * 项目列表响应
 */
export interface ProjectListResponse {
  list: Project[];
  total: number;
  page: number;
  pageSize: number;
}

/**
 * 项目详情响应
 */
export interface ProjectDetailResponse extends Project {
  members: ProjectMember[]; // 项目成员
  milestones: Milestone[]; // 里程碑
  budgets: Budget[]; // 预算
  statistics?: ProjectStatistics; // 统计信息
  activities: Activity[]; // 动态记录
}

/**
 * 项目成员
 */
export interface ProjectMember {
  userId: string;
  userName: string;
  avatar?: string;
  role: string; // 角色
  department?: string; // 部门
  joinDate: Date; // 加入时间
}

/**
 * 里程碑
 */
export interface Milestone {
  id: string;
  projectId: string;
  milestoneName: string; // 里程碑名称
  description?: string; // 描述
  plannedDate: Date; // 计划日期
  actualDate?: Date; // 实际日期
  status: 'pending' | 'in_progress' | 'completed' | 'delayed'; // 状态
  progress: number; // 进度百分比
  completedAt?: Date; // 完成时间
}

/**
 * 预算
 */
export interface Budget {
  id: string;
  projectId: string;
  budgetType: 'labor' | 'procurement' | 'expense'; // 预算类型
  budgetName: string; // 预算名称
  budgetAmount: number; // 预算金额
  actualAmount: number; // 实际金额
  remainingAmount: number; // 剩余金额
  description?: string; // 描述
}

/**
 * 项目统计信息
 */
export interface ProjectStatistics {
  totalProgress: number; // 总体进度
  budgetUsage: number; // 预算使用率
  costEfficiency: number; // 成本效率
  timeEfficiency: number; // 时间效率
  memberCount: number; // 成员数量
  completedMilestones: number; // 已完成里程碑
  totalMilestones: number; // 总里程碑数
  riskLevel: 'low' | 'medium' | 'high'; // 风险等级
  healthStatus: 'excellent' | 'good' | 'fair' | 'poor'; // 健康状态
}

/**
 * 动态记录
 */
export interface Activity {
  id: string;
  projectId: string;
  userId: string;
  userName: string;
  action: string; // 操作类型
  description: string; // 描述
  createdAt: Date; // 创建时间
}

/**
 * 创建项目参数
 */
export interface CreateProjectParams {
  projectCode: string;
  projectName: string;
  projectType: ProjectType;
  priority: ProjectPriority;
  managerId: string;
  customerId?: string;
  contractAmount?: number;
  budgetAmount?: number;
  startDate?: Date;
  endDate?: Date;
  description?: string;
  tags?: string[];
}

/**
 * 更新项目参数
 */
export interface UpdateProjectParams {
  projectName?: string;
  projectType?: ProjectType;
  projectStatus?: ProjectStatus;
  priority?: ProjectPriority;
  managerId?: string;
  customerId?: string;
  contractAmount?: number;
  budgetAmount?: number;
  actualCost?: number;
  actualRevenue?: number;
  startDate?: Date;
  endDate?: Date;
  plannedEndDate?: Date;
  actualProgress?: number;
  plannedProgress?: number;
  description?: string;
  tags?: string[];
}