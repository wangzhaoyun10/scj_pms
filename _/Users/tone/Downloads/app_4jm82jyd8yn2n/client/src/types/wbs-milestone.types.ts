// WBS里程碑类型定义

export interface WBSMilestone {
  id: string;
  business_subcategory_id: string;
  business_subcategory_name?: string;
  sort_order: number;
  wbs_code: string | null;
  name: string;
  has_stage_confirmation: boolean;
  has_external_review: boolean;
  is_active: boolean;
  duration_days?: number; // 历史数据保留,新界面不使用
  created_at: string;
  updated_at: string;
}

export interface WBSMilestoneFormData {
  sort_order: number;
  wbs_code: string;
  name: string;
  has_stage_confirmation: boolean;
  has_external_review: boolean;
  is_active: boolean;
}

export interface WBSMilestoneBatchFormData {
  business_subcategory_id: string;
  milestones: WBSMilestoneFormData[];
}

// 业务小类类型定义

export interface BusinessSubcategory {
  id: string;
  name: string;
  code: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

