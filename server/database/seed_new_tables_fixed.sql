-- 项目空间新增表预设数据(修复版)
-- 包含：生产立项单、阶段确认单、外部会议评审、收入确认单、产值分配单、产值参与部门、项目关联合同

-- ============================================
-- 一、生产立项单预设数据
-- ============================================

INSERT INTO production_setup_forms (id, project_id, form_code, form_data, status, created_by, created_by_name, created_at, updated_at) VALUES
('psf-001', 'proj-001', 'PSF-2024-001', 
 '{"projectName":"智慧园区综合集成项目","projectManager":"徐明","totalBudget":5800000,"milestones":[{"name":"项目启动","budget":50000},{"name":"需求调研","budget":150000},{"name":"总体设计","budget":120000},{"name":"详细设计","budget":100000},{"name":"开发实施","budget":800000},{"name":"集成联调","budget":200000}],"laborBudgets":[{"level":"G7","manDays":100,"amount":200000},{"level":"G6","manDays":200,"amount":300000}]}',
 '已审批', 'emp-001', '徐明', '2024-01-15 10:00:00', '2024-01-15 10:00:00'),
('psf-002', 'proj-001', 'PSF-2024-002',
 '{"projectName":"智慧园区综合集成项目","projectManager":"徐明","totalBudget":6200000,"milestones":[{"name":"项目启动","budget":50000},{"name":"需求调研","budget":180000}]}',
 '已提交', 'emp-002', '李华', '2024-03-01 14:30:00', '2024-03-01 14:30:00'),
('psf-003', 'proj-001', 'PSF-2024-003',
 '{"projectName":"智慧园区综合集成项目","projectManager":"徐明","totalBudget":5500000}',
 '草稿', 'emp-003', '张伟', '2024-03-20 09:15:00', '2024-03-20 09:15:00');

-- ============================================
-- 二、阶段确认单预设数据
-- ============================================

INSERT INTO stage_confirmation_forms (id, project_id, milestone_id, milestone_name, form_code, confirmation_date, confirmation_content, status, created_at, updated_at) VALUES
('scf-001', 'proj-001', 'pm-001', '项目启动', 'SCF-2024-001', '2024-01-20', '项目启动会已召开，项目计划书已提交', '已确认', '2024-01-20 16:00:00', '2024-01-20 16:00:00'),
('scf-002', 'proj-001', 'pm-002', '需求调研', 'SCF-2024-002', '2024-02-08', '需求调研报告已完成，需求规格说明书已评审通过', '已确认', '2024-02-08 17:30:00', '2024-02-08 17:30:00'),
('scf-003', 'proj-001', 'pm-003', '总体设计', 'SCF-2024-003', '2024-02-28', '总体设计方案已完成，技术架构文档已评审通过', '已确认', '2024-02-28 15:00:00', '2024-02-28 15:00:00'),
('scf-004', 'proj-001', 'pm-004', '详细设计', 'SCF-2024-004', '2024-03-18', '详细设计文档已完成，数据库设计文档已评审通过', '已确认', '2024-03-18 16:30:00', '2024-03-18 16:30:00');

-- ============================================
-- 三、外部会议评审预设数据
-- ============================================

INSERT INTO external_review_forms (id, project_id, milestone_id, milestone_name, form_code, review_date, review_location, review_participants, review_result, review_comments, status, created_at, updated_at) VALUES
('erf-001', 'proj-001', 'pm-003', '总体设计', 'ERF-2024-001', '2024-02-28', '深圳市南山区科技园会议室A', 
 '["徐明","李华","张伟","客户代表张总"]', '通过', '总体设计方案合理，技术架构清晰，同意进入下一阶段', '已评审', '2024-02-28 18:00:00', '2024-02-28 18:00:00'),
('erf-002', 'proj-001', 'pm-006', '集成联调', 'ERF-2024-002', NULL, NULL, NULL, NULL, NULL, '草稿', '2024-03-20 10:00:00', '2024-03-20 10:00:00');

-- ============================================
-- 四、收入确认单预设数据
-- ============================================

INSERT INTO revenue_confirmation_forms (id, project_id, revenue_plan_id, contract_node, form_code, confirm_amount, confirm_date, confirm_method, status, created_at, updated_at) VALUES
('rcf-001', 'proj-001', 'rp-001', '首付款', 'RCF-2024-001', 1160000, '2024-01-20', '银行转账', '已确认', '2024-01-20 14:00:00', '2024-01-20 14:00:00'),
('rcf-002', 'proj-001', 'rp-002', '需求调研完成', 'RCF-2024-002', 580000, '2024-02-10', '银行转账', '已确认', '2024-02-10 15:30:00', '2024-02-10 15:30:00'),
('rcf-003', 'proj-001', 'rp-003', '设计完成', 'RCF-2024-003', 870000, '2024-03-20', '银行转账', '已确认', '2024-03-20 16:00:00', '2024-03-20 16:00:00');

-- ============================================
-- 五、产值分配单预设数据
-- ============================================

INSERT INTO value_allocation_forms (id, project_id, revenue_plan_id, contract_node, form_code, total_value, allocation_date, allocation_details, status, created_at, updated_at) VALUES
('vaf-001', 'proj-001', 'rp-001', '首付款', 'VAF-2024-001', 1160000, '2024-01-25',
 '[{"department":"研发部","rate":40,"amount":464000},{"department":"产品部","rate":30,"amount":348000},{"department":"测试部","rate":20,"amount":232000},{"department":"项目管理部","rate":10,"amount":116000}]',
 '已分配', '2024-01-25 10:00:00', '2024-01-25 10:00:00'),
('vaf-002', 'proj-001', 'rp-002', '需求调研完成', 'VAF-2024-002', 580000, '2024-02-15',
 '[{"department":"研发部","rate":40,"amount":232000},{"department":"产品部","rate":30,"amount":174000},{"department":"测试部","rate":20,"amount":116000},{"department":"项目管理部","rate":10,"amount":58000}]',
 '已分配', '2024-02-15 11:00:00', '2024-02-15 11:00:00'),
('vaf-003', 'proj-001', 'rp-003', '设计完成', 'VAF-2024-003', 870000, '2024-03-25',
 '[{"department":"研发部","rate":40,"amount":348000},{"department":"产品部","rate":30,"amount":261000},{"department":"测试部","rate":20,"amount":174000},{"department":"项目管理部","rate":10,"amount":87000}]',
 '已分配', '2024-03-25 09:30:00', '2024-03-25 09:30:00');

-- ============================================
-- 六、产值参与部门预设数据
-- ============================================

INSERT INTO project_value_departments (id, project_id, department_id, department_name, allocation_rate, allocated_value, created_at, updated_at) VALUES
('vd-001', 'proj-001', 'dept-001', '研发部', 40, 1052000, '2024-01-15 10:00:00', '2024-03-25 09:30:00'),
('vd-002', 'proj-001', 'dept-002', '产品部', 30, 789000, '2024-01-15 10:00:00', '2024-03-25 09:30:00'),
('vd-003', 'proj-001', 'dept-003', '测试部', 20, 526000, '2024-01-15 10:00:00', '2024-03-25 09:30:00'),
('vd-004', 'proj-001', 'dept-004', '项目管理部', 10, 263000, '2024-01-15 10:00:00', '2024-03-25 09:30:00');

-- ============================================
-- 七、项目关联合同预设数据
-- ============================================

INSERT INTO project_contracts (id, project_id, contract_id, contract_code, contract_name, customer_id, customer_name, amount, sign_date, status, created_at, updated_at) VALUES
('pcont-001', 'proj-001', 'cont-001', 'HT-2024-001', '智慧园区综合集成项目合同', 'cust-001', '深圳市城市交通规划设计研究中心', 5800000, '2024-01-15', '已签订', '2024-01-15 10:00:00', '2024-01-15 10:00:00'),
('pcont-002', 'proj-001', 'cont-002', 'HT-2024-002', '城市交通大数据平台合同', 'cust-002', '深圳市智慧城市建设中心', 3200000, '2024-02-20', '已签订', '2024-02-20 14:00:00', '2024-02-20 14:00:00');

-- ============================================
-- 八、更新收入计划状态(如果存在)
-- ============================================

-- 注意: 这部分需要根据实际的收入计划ID来更新
-- 如果收入计划表中有rp-001, rp-002, rp-003这些记录,可以执行以下更新
-- UPDATE project_revenue_plans SET confirmed_amount = 1160000, status = '已确认' WHERE id = 'rp-001';
-- UPDATE project_revenue_plans SET confirmed_amount = 580000, status = '已确认' WHERE id = 'rp-002';
-- UPDATE project_revenue_plans SET confirmed_amount = 870000, status = '已确认' WHERE id = 'rp-003';
