/**
 * 工作台模块类型定义
 * 基于需求规格文档（spec.md）中的数据约束
 */

// ==================== 基础类型 ====================

/**
 * 用户角色类型
 */
export type UserRole = 'leader' | 'pm' | 'dept' | 'employee';

/**
 * 紧急程度
 */
export type UrgencyLevel = 'high' | 'medium' | 'low';

/**
 * 待办状态
 */
export type TodoStatus = 'pending' | 'processed';

/**
 * 项目状态
 */
export type ProjectStatus = 'normal' | 'warning' | 'risk';

/**
 * 趋势方向
 */
export type TrendDirection = 'up' | 'down';

// ==================== 待办事项 ====================

/**
 * 待办事项接口
 */
export interface TodoItem {
  id: string;                    // 待办唯一标识
  initiator: string;             // 发起人姓名
  type: string;                  // 事项类型（工时审批、合同审批、会议通知等）
  projectName?: string;          // 关联项目名称
  description: string;           // 事项描述
  urgency: UrgencyLevel;         // 紧急程度
  time: string;                  // 时间戳（格式化后的字符串）
  timestamp: Date;               // 原始时间戳
  amount?: number;               // 涉及金额（万元）
  status: TodoStatus;            // 状态
}

/**
 * 待办列表响应
 */
export interface TodoListResponse {
  total: number;
  list: TodoItem[];
}

// ==================== 项目信息 ====================

/**
 * 项目卡片数据接口
 */
export interface ProjectCardData {
  projectId: string;             // 项目唯一标识
  projectName: string;           // 项目名称
  projectManager?: string;       // 项目经理姓名
  contractAmount?: number;       // 合同额（万元）
  budget?: number;               // 预算（万元）
  currentStage?: string;         // 当前阶段
  actualProgress: number;        // 实际进度 0-100
  plannedProgress: number;       // 计划进度 0-100
  remainingDays: number;         // 剩余天数
  receivedAmount?: number;       // 已收金额（万元）
  actualCost?: number;           // 已发生成本（万元）
  status: ProjectStatus;         // 状态
  myRole?: string;               // 我的角色（员工视图）
  leadingDept?: string;          // 主导部门（协作项目）
  myModule?: string;             // 负责模块（协作项目）
}

// ==================== 工时数据 ====================

/**
 * 月度工时数据
 */
export interface MonthlyWorkHour {
  month: string;                 // 月份（01-12）
  projectHours: number;          // 项目工时（人天）
  manageHours: number;           // 管理工时（人天）
}

/**
 * 人员工时数据（部门负责人视图）
 */
export interface PersonnelWorkHour {
  name: string;                  // 人员姓名
  projectHours: number;          // 项目工时（人天）
  manageHours: number;           // 管理工时（人天）
}

/**
 * 项目工时数据（员工视图）
 */
export interface ProjectWorkHour {
  projectName: string;           // 项目名称
  projectHours: number;          // 项目工时（人天）
  manageHours: number;           // 管理工时（人天）
}

/**
 * 工时数据接口
 */
export interface WorkHourData {
  yearProjectHours: number;      // 年度项目工时（人天）
  yearManageHours: number;       // 年度管理工时（人天）
  effectiveRatio: number;        // 有效工时比（百分比）
  monthlyData?: MonthlyWorkHour[];      // 月度数据（决策领导视图）
  personnelData?: PersonnelWorkHour[];  // 人员数据（部门负责人视图）
  projectData?: ProjectWorkHour[];      // 项目数据（员工视图）
}

// ==================== 业绩指标 ====================

/**
 * 业绩指标接口
 */
export interface PerformanceMetric {
  name: string;                  // 指标名称
  value: number;                 // 数值
  unit: string;                  // 单位
  trend: TrendDirection;         // 趋势
  changeRate: number;            // 变化率（百分比）
  isAbnormal?: boolean;          // 是否异常
  note?: string;                 // 备注
}

/**
 * 业绩概览数据接口
 */
export interface PerformanceData {
  metrics: PerformanceMetric[];
}

// ==================== 用户角色 ====================

/**
 * 用户角色信息接口
 */
export interface UserRoleInfo {
  userId: string;                // 用户唯一标识
  userName: string;              // 用户姓名
  currentRole: UserRole;         // 当前激活角色
  availableRoles: UserRole[];    // 可用角色列表
  department?: string;           // 所属部门
  position?: string;             // 职位名称
}

// ==================== API响应 ====================

/**
 * 统一API响应接口
 */
export interface ApiResponse<T = any> {
  code: number;                  // 状态码
  message: string;               // 提示信息
  data: T;                       // 业务数据
  timestamp: number;             // 时间戳
}

/**
 * 分页请求参数
 */
export interface PageParams {
  page?: number;                 // 页码，默认1
  pageSize?: number;             // 每页数量，默认10
}

/**
 * 角色切换请求
 */
export interface SwitchRoleRequest {
  targetRole: UserRole;          // 目标角色
}

/**
 * 角色切换响应
 */
export interface SwitchRoleResponse {
  success: boolean;
  message: string;
}

// ==================== 组件Props ====================

/**
 * 待办列表组件Props
 */
export interface TodoListProps {
  data: TodoItem[];
  loading?: boolean;
  onProcess?: (item: TodoItem) => void;
}

/**
 * 项目卡片组件Props
 */
export interface ProjectCardProps {
  data: ProjectCardData;
  viewType?: 'pm' | 'employee' | 'collab';
}

/**
 * 工时图表组件Props
 */
export interface WorkHourChartProps {
  data: WorkHourData;
  loading?: boolean;
  chartType?: 'monthly' | 'personnel' | 'project';
}

/**
 * 业绩概览组件Props
 */
export interface PerformanceOverviewProps {
  data: PerformanceData;
  loading?: boolean;
}

/**
 * 角色切换组件Props
 */
export interface RoleSwitcherProps {
  currentRole: UserRole;
  availableRoles: UserRole[];
  onRoleChange: (role: UserRole) => void;
}
