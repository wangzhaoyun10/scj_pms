-- 项目空间预设数据

-- ============================================
-- 一、基础资料预设数据
-- ============================================

-- 1. 项目分类
INSERT INTO project_categories (id, code, name, parent_id, level) VALUES
('pc-001', 'SOFTWARE', '软件开发', NULL, 1),
('pc-002', 'HARDWARE', '硬件集成', NULL, 1),
('pc-003', 'CONSULTING', '咨询服务', NULL, 1),
('pc-004', 'SOFTWARE-APP', '应用系统开发', 'pc-001', 2),
('pc-005', 'SOFTWARE-PLATFORM', '平台系统开发', 'pc-001', 2),
('pc-006', 'HARDWARE-NETWORK', '网络集成', 'pc-002', 2),
('pc-007', 'HARDWARE-SURVEILLANCE', '安防监控', 'pc-002', 2);

-- 2. 客户
INSERT INTO customers (id, code, name, contact_person, contact_phone, address) VALUES
('cust-001', 'C001', '深圳市城市交通规划设计研究中心', '张经理', '13800138001', '深圳市福田区'),
('cust-002', 'C002', '深圳市智慧城市建设中心', '李主任', '13800138002', '深圳市南山区'),
('cust-003', 'C003', '深圳市交通运输局', '王处长', '13800138003', '深圳市罗湖区');

-- 3. 部门
INSERT INTO departments (id, code, name, parent_id) VALUES
('dept-001', 'D001', '研发部', NULL),
('dept-002', 'D002', '产品部', NULL),
('dept-003', 'D003', '测试部', NULL),
('dept-004', 'D004', '项目管理部', NULL),
('dept-005', 'D005', '前端开发组', 'dept-001'),
('dept-006', 'D006', '后端开发组', 'dept-001');

-- 4. 员工级别
INSERT INTO employee_levels (id, code, name, daily_rate) VALUES
('el-001', 'G4', 'G4级', 800),
('el-002', 'G5', 'G5级', 1200),
('el-003', 'G6', 'G6级', 1800),
('el-004', 'G7', 'G7级', 2500);

-- 5. 员工
INSERT INTO employees (id, code, name, department_id, department_name, level_id, level_name, position, phone, email, source) VALUES
('emp-001', 'E001', '徐明', 'dept-004', '项目管理部', 'el-004', 'G7', '项目经理', '13900139001', 'xuming@company.com', '内部'),
('emp-002', 'E002', '李华', 'dept-001', '研发部', 'el-003', 'G6', '技术负责人', '13900139002', 'lihua@company.com', '内部'),
('emp-003', 'E003', '张伟', 'dept-005', '前端开发组', 'el-002', 'G5', '前端开发', '13900139003', 'zhangwei@company.com', '内部'),
('emp-004', 'E004', '王芳', 'dept-006', '后端开发组', 'el-002', 'G5', '后端开发', '13900139004', 'wangfang@company.com', '内部'),
('emp-005', 'E005', '刘强', 'dept-003', '测试部', 'el-001', 'G4', '测试工程师', '13900139005', 'liuqiang@company.com', '内部'),
('emp-006', 'E006', '陈明', 'dept-002', '产品部', 'el-003', 'G6', '产品经理', '13900139006', 'chenming@company.com', '内部'),
('emp-007', 'E007', '赵刚', 'dept-001', '研发部', 'el-004', 'G7', '研发总监', '13900139007', 'zhaogang@company.com', '内部'),
('emp-008', 'E008', '外包人员A', 'dept-005', '前端开发组', 'el-002', 'G5', '前端开发', '13900139008', 'outsource1@vendor.com', '外包');

-- 6. 合同
INSERT INTO contracts (id, code, name, customer_id, customer_name, amount, sign_date, status) VALUES
('cont-001', 'HT-2024-001', '智慧园区综合集成项目合同', 'cust-001', '深圳市城市交通规划设计研究中心', 5800000, '2024-01-15', '已签订'),
('cont-002', 'HT-2024-002', '城市交通大数据平台合同', 'cust-002', '深圳市智慧城市建设中心', 3200000, '2024-02-20', '已签订'),
('cont-003', 'HT-2024-003', '智能交通管理系统合同', 'cust-003', '深圳市交通运输局', 4500000, '2024-03-10', '已签订');

-- 7. 里程碑模板
INSERT INTO milestone_templates (id, code, name, deliverables, sequence) VALUES
('mt-001', 'M001', '项目启动', '["项目启动会会议纪要", "项目计划书"]', 1),
('mt-002', 'M002', '需求调研', '["需求调研报告", "需求规格说明书"]', 2),
('mt-003', 'M003', '总体设计', '["总体设计方案", "技术架构文档"]', 3),
('mt-004', 'M004', '详细设计', '["详细设计文档", "数据库设计文档"]', 4),
('mt-005', 'M005', '开发实施', '["源代码", "开发文档"]', 5),
('mt-006', 'M006', '集成联调', '["集成测试报告", "联调记录"]', 6),
('mt-007', 'M007', '系统测试', '["测试报告", "缺陷清单"]', 7),
('mt-008', 'M008', '初验', '["初验报告", "用户反馈"]', 8),
('mt-009', 'M009', '试运行', '["试运行报告", "运维手册"]', 9),
('mt-010', 'M010', '终验', '["终验报告", "项目总结"]', 10);

-- 8. 物料
INSERT INTO materials (id, code, name, type, unit) VALUES
('mat-001', 'MAT-001', '服务器-Dell R750', '硬件', '台'),
('mat-002', 'MAT-002', '交换机-华为S5735', '硬件', '台'),
('mat-003', 'MAT-003', '监控摄像头-海康威视', '硬件', '个'),
('mat-004', 'MAT-004', 'Oracle数据库许可', '软件', '套'),
('mat-005', 'MAT-005', '中间件-WebLogic', '软件', '套'),
('mat-006', 'MAT-006', '云服务-阿里云ECS', '服务', '年');

-- 9. 成本项目
INSERT INTO cost_items (id, code, name, type) VALUES
('ci-001', 'COST-001', '人工成本', '人工'),
('ci-002', 'COST-002', '采购成本', '采购'),
('ci-003', 'COST-003', '差旅费', '费用'),
('ci-004', 'COST-004', '培训费', '费用'),
('ci-005', 'COST-005', '会议费', '费用'),
('ci-006', 'COST-006', '其他费用', '费用');

-- ============================================
-- 二、项目空间功能预设数据（以项目proj-001为例）
-- ============================================

-- 1. 项目基本信息
INSERT INTO project_basic_info (
  id, project_id, project_code, project_name,
  category_major_id, category_major_name, category_minor_id, category_minor_name,
  customer_id, customer_name, contract_ids,
  project_manager_id, project_manager_name, project_leader_id, project_leader_name,
  total_budget, expected_profit_rate, min_profit_rate,
  work_objective, work_content, production_basis
) VALUES (
  'pbi-001', 'proj-001', 'PRJ-2024-001', '智慧园区综合集成项目',
  'pc-001', '软件开发', 'pc-005', '平台系统开发',
  'cust-001', '深圳市城市交通规划设计研究中心', '["cont-001"]',
  'emp-001', '徐明', 'emp-007', '赵刚',
  4800000, 18.5, 15.0,
  '完成智慧园区综合集成平台的建设，实现园区管理智能化',
  '包括园区管理平台软件开发、安防监控硬件部署、系统集成联调等工作',
  '根据合同HT-2024-001要求，按照WBS里程碑计划执行'
);

-- 2. 里程碑计划
INSERT INTO project_milestones (
  id, project_id, wbs_code, milestone_id, milestone_name, deliverables,
  plan_start_date, plan_end_date, plan_duration, plan_budget,
  responsible_id, responsible_name, need_confirmation, need_external_review,
  status, actual_end_date, actual_man_days, actual_cost
) VALUES
('pm-001', 'proj-001', '1.1', 'mt-001', '项目启动', '["项目启动会会议纪要", "项目计划书"]',
 '2024-01-15', '2024-01-20', 5, 50000,
 'emp-001', '徐明', true, false,
 '已完成', '2024-01-20', 5, 40000),
('pm-002', 'proj-001', '1.2', 'mt-002', '需求调研', '["需求调研报告", "需求规格说明书"]',
 '2024-01-21', '2024-02-10', 20, 150000,
 'emp-002', '李华', true, false,
 '已完成', '2024-02-08', 18, 140000),
('pm-003', 'proj-001', '1.3', 'mt-003', '总体设计', '["总体设计方案", "技术架构文档"]',
 '2024-02-11', '2024-02-28', 18, 120000,
 'emp-002', '李华', true, true,
 '已完成', '2024-02-28', 20, 130000),
('pm-004', 'proj-001', '1.4', 'mt-004', '详细设计', '["详细设计文档", "数据库设计文档"]',
 '2024-03-01', '2024-03-20', 20, 100000,
 'emp-002', '李华', true, false,
 '已完成', '2024-03-18', 22, 110000),
('pm-005', 'proj-001', '1.5', 'mt-005', '开发实施', '["源代码", "开发文档"]',
 '2024-03-21', '2024-05-31', 72, 800000,
 'emp-002', '李华', false, false,
 '进行中', NULL, 45, 450000),
('pm-006', 'proj-001', '1.6', 'mt-006', '集成联调', '["集成测试报告", "联调记录"]',
 '2024-06-01', '2024-06-30', 30, 200000,
 'emp-002', '李华', true, true,
 '未开始', NULL, 0, 0),
('pm-007', 'proj-001', '1.7', 'mt-007', '系统测试', '["测试报告", "缺陷清单"]',
 '2024-07-01', '2024-07-20', 20, 100000,
 'emp-005', '刘强', true, false,
 '未开始', NULL, 0, 0),
('pm-008', 'proj-001', '1.8', 'mt-008', '初验', '["初验报告", "用户反馈"]',
 '2024-07-21', '2024-07-31', 11, 50000,
 'emp-001', '徐明', true, true,
 '未开始', NULL, 0, 0),
('pm-009', 'proj-001', '1.9', 'mt-009', '试运行', '["试运行报告", "运维手册"]',
 '2024-08-01', '2024-09-30', 61, 80000,
 'emp-001', '徐明', true, false,
 '未开始', NULL, 0, 0),
('pm-010', 'proj-001', '1.10', 'mt-010', '终验', '["终验报告", "项目总结"]',
 '2024-10-01', '2024-10-15', 15, 50000,
 'emp-001', '徐明', true, true,
 '未开始', NULL, 0, 0);

-- 3. 人工预算
INSERT INTO project_labor_budgets (
  id, project_id, level_id, level_name, source,
  plan_man_days, plan_amount, actual_man_days, actual_amount
) VALUES
('plb-001', 'proj-001', 'el-004', 'G7', '内部', 50, 125000, 30, 75000),
('plb-002', 'proj-001', 'el-003', 'G6', '内部', 120, 216000, 80, 144000),
('plb-003', 'proj-001', 'el-002', 'G5', '内部', 200, 240000, 120, 144000),
('plb-004', 'proj-001', 'el-001', 'G4', '内部', 150, 120000, 80, 64000),
('plb-005', 'proj-001', 'el-002', 'G5', '外包', 100, 120000, 40, 48000);

-- 4. 采购预算
INSERT INTO project_procurement_budgets (
  id, project_id, material_id, material_name, material_type, unit,
  plan_quantity, tax_rate, plan_amount_with_tax, plan_amount_without_tax,
  submitted_quantity, approved_quantity, approved_amount
) VALUES
('ppb-001', 'proj-001', 'mat-001', '服务器-Dell R750', '硬件', '台',
 10, 13, 565000, 500000, 8, 6, 339000),
('ppb-002', 'proj-001', 'mat-002', '交换机-华为S5735', '硬件', '台',
 20, 13, 226000, 200000, 15, 12, 135600),
('ppb-003', 'proj-001', 'mat-003', '监控摄像头-海康威视', '硬件', '个',
 100, 13, 565000, 500000, 80, 60, 339000),
('ppb-004', 'proj-001', 'mat-004', 'Oracle数据库许可', '软件', '套',
 2, 6, 212000, 200000, 2, 2, 212000),
('ppb-005', 'proj-001', 'mat-005', '中间件-WebLogic', '软件', '套',
 4, 6, 424000, 400000, 2, 2, 212000);

-- 5. 费用预算
INSERT INTO project_expense_budgets (
  id, project_id, cost_item_id, cost_item_name, cost_type,
  plan_amount, actual_amount
) VALUES
('peb-001', 'proj-001', 'ci-003', '差旅费', '费用', 50000, 28000),
('peb-002', 'proj-001', 'ci-004', '培训费', '费用', 30000, 15000),
('peb-003', 'proj-001', 'ci-005', '会议费', '费用', 20000, 12000),
('peb-004', 'proj-001', 'ci-006', '其他费用', '费用', 10000, 5000);

-- 6. 项目成员
INSERT INTO project_members (
  id, project_id, employee_id, employee_name, role,
  department_id, department_name, level_id, level_name, source
) VALUES
('pmb-001', 'proj-001', 'emp-001', '徐明', '项目经理',
 'dept-004', '项目管理部', 'el-004', 'G7', '内部'),
('pmb-002', 'proj-001', 'emp-002', '李华', '技术负责人',
 'dept-001', '研发部', 'el-003', 'G6', '内部'),
('pmb-003', 'proj-001', 'emp-003', '张伟', '前端开发',
 'dept-005', '前端开发组', 'el-002', 'G5', '内部'),
('pmb-004', 'proj-001', 'emp-004', '王芳', '后端开发',
 'dept-006', '后端开发组', 'el-002', 'G5', '内部'),
('pmb-005', 'proj-001', 'emp-005', '刘强', '测试工程师',
 'dept-003', '测试部', 'el-001', 'G4', '内部'),
('pmb-006', 'proj-001', 'emp-006', '陈明', '产品经理',
 'dept-002', '产品部', 'el-003', 'G6', '内部'),
('pmb-007', 'proj-001', 'emp-008', '外包人员A', '前端开发',
 'dept-005', '前端开发组', 'el-002', 'G5', '外包');

-- 7. 项目风险
INSERT INTO project_risks (
  id, project_id, description, impact_level, probability,
  mitigation_plan, responsible_id, responsible_name
) VALUES
('pr-001', 'proj-001', '需求变更频繁，可能导致项目延期', '高', '中',
 '建立需求变更控制流程，所有变更需经过评审和审批', 'emp-001', '徐明'),
('pr-002', 'proj-001', '外包人员流动风险', '中', '中',
 '建立知识转移机制，关键文档及时归档', 'emp-002', '李华'),
('pr-003', 'proj-001', '硬件设备到货延迟', '中', '低',
 '提前下单，与供应商保持密切沟通', 'emp-001', '徐明');

-- 8. 收入计划
INSERT INTO project_revenue_plans (
  id, project_id, contract_node, milestone_id, milestone_name,
  plan_amount, confirmed_amount, status
) VALUES
('prp-001', 'proj-001', '合同首付款', 'pm-001', '项目启动',
 1160000, 1160000, '已确认'),
('prp-002', 'proj-001', '需求调研完成', 'pm-002', '需求调研',
 580000, 580000, '已确认'),
('prp-003', 'proj-001', '设计完成', 'pm-004', '详细设计',
 580000, 0, '未确认'),
('prp-004', 'proj-001', '开发完成', 'pm-005', '开发实施',
 1740000, 0, '未确认'),
('prp-005', 'proj-001', '初验完成', 'pm-008', '初验',
 580000, 0, '未确认'),
('prp-006', 'proj-001', '终验完成', 'pm-010', '终验',
 1160000, 0, '未确认');

-- 9. 产值参与部门
INSERT INTO project_value_departments (
  id, project_id, department_id, department_name, allocation_rate
) VALUES
('pvd-001', 'proj-001', 'dept-001', '研发部', 60.0),
('pvd-002', 'proj-001', 'dept-002', '产品部', 15.0),
('pvd-003', 'proj-001', 'dept-003', '测试部', 10.0),
('pvd-004', 'proj-001', 'dept-004', '项目管理部', 15.0);
