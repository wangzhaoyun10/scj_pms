/**
 * 统一的ID生成工具
 * 用于所有基础资料模块的ID生成
 */

/**
 * 生成唯一ID
 * @param prefix ID前缀，如 'milestone', 'employee', 'cost' 等
 * @returns 唯一ID字符串，格式: {prefix}-{timestamp}-{random}
 * @example
 * generateId('milestone') // 'milestone-1648579200000-k5j2m9n3p'
 * generateId('employee') // 'employee-1648579200001-a8b3c7d2e'
 */
export const generateId = (prefix: string): string => {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substr(2, 9);
  return `${prefix}-${timestamp}-${random}`;
};

/**
 * 预定义的ID生成函数
 */
export const IDGenerators = {
  // 基础资料相关
  milestone: () => generateId('milestone'),
  employeeLevel: () => generateId('level'),
  costProject: () => generateId('cost'),
  profitRate: () => generateId('profit'),
  projectCategory: () => generateId('cat'),
  
  // 组织架构相关
  department: () => generateId('dept'),
  employee: () => generateId('emp'),
  
  // 业务数据相关
  material: () => generateId('mat'),
  customer: () => generateId('cust'),
  contract: () => generateId('contract'),
  
  // 系统管理相关
  user: () => generateId('user'),
  role: () => generateId('role'),
};

/**
 * 默认导出
 */
export default generateId;
