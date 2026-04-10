// 数据验证工具函数

import { WBSMilestoneFormData } from '@/types/wbs-milestone.types';

// 必填字段验证
export const validateRequired = (value: any): boolean => {
  if (value === null || value === undefined || value === '') {
    return false;
  }
  if (typeof value === 'string' && !value.trim()) {
    return false;
  }
  return true;
};

// 正整数验证
export const validatePositiveInteger = (value: number): boolean => {
  return Number.isInteger(value) && value > 0;
};

// 邮箱验证
export const validateEmail = (email: string): boolean => {
  if (!email) return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// 手机号验证
export const validatePhone = (phone: string): boolean => {
  if (!phone) return false;
  const phoneRegex = /^1[3-9]\d{9}$/;
  return phoneRegex.test(phone);
};

// 正数验证
export const validatePositiveNumber = (value: number): boolean => {
  return typeof value === 'number' && value > 0;
};

// 非负数验证
export const validateNonNegative = (value: number): boolean => {
  return typeof value === 'number' && value >= 0;
};

// 日期范围验证
export const validateDateRange = (startDate: string | Date, endDate: string | Date): boolean => {
  if (!startDate || !endDate) return false;
  const start = new Date(startDate);
  const end = new Date(endDate);
  return start <= end;
};

// 批量数据验证
export const validateBatchMilestones = (milestones: WBSMilestoneFormData[]): { valid: boolean; errors: string[] } => {
  const errors: string[] = [];

  for (let i = 0; i < milestones.length; i++) {
    const m = milestones[i];

    if (!validateRequired(m.name)) {
      errors.push(`第${i + 1}行: WBS里程碑名称不能为空`);
    }

    if (!validateRequired(m.deliverable)) {
      errors.push(`第${i + 1}行: 交付物不能为空`);
    }

    if (!validatePositiveInteger(m.sort_order)) {
      errors.push(`第${i + 1}行: 排序必须为正整数`);
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};
