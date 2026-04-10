-- 基础数据预设脚本
-- 执行时间: 2024-03-28

-- ============================================
-- 项目规范标准数据
-- ============================================

-- 项目分类
INSERT INTO project_categories (id, name, parent_id, code, sort_order) VALUES
('pc-001', '软件开发类', NULL, 'SOFTWARE', 1),
('pc-002', '系统集成类', NULL, 'INTEGRATION', 2),
('pc-003', '规划设计类', NULL, 'DESIGN', 3),
('pc-004', '工程实施类', NULL, 'ENGINEERING', 4),
('pc-005', '咨询服务类', NULL, 'CONSULTING', 5),
('pc-006', '智慧城市', 'pc-001', 'SMART_CITY', 1),
('pc-007', '企业信息化', 'pc-001', 'ENTERPRISE_IT', 2),
('pc-008', '数据中心', 'pc-002', 'DATA_CENTER', 1);

-- 员工级别
INSERT INTO employee_levels (id, name, code, daily_rate, sort_order) VALUES
('el-001', '高级工程师', 'SENIOR', 1500.00, 1),
('el-002', '中级工程师', 'MIDDLE', 1000.00, 2),
('el-003', '初级工程师', 'JUNIOR', 600.00, 3),
('el-004', '高级顾问', 'SENIOR_CONSULTANT', 2000.00, 4),
('el-005', '项目经理', 'PM', 1800.00, 5);

-- 里程碑模板
INSERT INTO milestone_templates (id, name, wbs_code, deliverable, duration_days, has_stage_confirmation, has_external_review, sort_order) VALUES
('mt-001', '需求分析', 'WBS-001', '需求规格说明书', 15, false, false, 1),
('mt-002', '系统设计', 'WBS-002', '系统设计文档', 20, true, false, 2),
('mt-003', '开发实施', 'WBS-003', '可运行系统', 45, false, false, 3),
('mt-004', '系统测试', 'WBS-004', '测试报告', 15, false, true, 4),
('mt-005', '上线部署', 'WBS-005', '上线系统', 10, true, true, 5),
('mt-006', '项目验收', 'WBS-006', '验收报告', 5, true, true, 6);

-- 成本项目
INSERT INTO cost_items (id, name, category, code, unit, sort_order) VALUES
('ci-001', '开发人员', '人工', 'DEV', '人天', 1),
('ci-002', '测试人员', '人工', 'QA', '人天', 2),
('ci-003', '项目经理', '人工', 'PM', '人天', 3),
('ci-004', '差旅费', '费用', 'TRAVEL', '次', 4),
('ci-005', '会议费', '费用', 'MEETING', '次', 5),
('ci-006', '培训费', '费用', 'TRAINING', '次', 6),
('ci-007', '服务器', '采购', 'SERVER', '台', 7),
('ci-008', '网络设备', '采购', 'NETWORK', '套', 8),
('ci-009', '软件许可', '采购', 'LICENSE', '套', 9);

-- 标准毛利率
INSERT INTO standard_profit_rates (id, project_type_id, min_rate, standard_rate) VALUES
('spr-001', 'pt-001', 15.0, 25.0),
('spr-002', 'pt-002', 12.0, 20.0),
('spr-003', 'pt-003', 18.0, 28.0);

-- ============================================
-- 基础设置数据
-- ============================================

-- 部门
INSERT INTO departments (id, name, parent_id, code, sort_order) VALUES
('dept-001', '软件事业部', NULL, 'SOFTWARE_DEPT', 1),
('dept-002', '系统集成部', NULL, 'INTEGRATION_DEPT', 2),
('dept-003', '工程设计部', NULL, 'ENGINEERING_DEPT', 3),
('dept-004', '规划咨询部', NULL, 'CONSULTING_DEPT', 4),
('dept-005', '硬件工程部', NULL, 'HARDWARE_DEPT', 5),
('dept-006', '研发一部', 'dept-001', 'RD1', 1),
('dept-007', '研发二部', 'dept-001', 'RD2', 2),
('dept-008', '测试部', 'dept-001', 'QA', 3);

-- 员工
INSERT INTO employees (id, name, code, department_id, level_id, position, email, phone) VALUES
('emp-001', '张建国', 'EMP001', 'dept-001', 'el-005', '项目经理', 'zhangjianguo@company.com', '13800138001'),
('emp-002', '李明华', 'EMP002', 'dept-001', 'el-001', '高级工程师', 'liminghua@company.com', '13800138002'),
('emp-003', '王芳', 'EMP003', 'dept-002', 'el-005', '项目经理', 'wangfang@company.com', '13800138003'),
('emp-004', '赵总', 'EMP004', 'dept-001', 'el-004', '部门总监', 'zhaomg@company.com', '13800138004'),
('emp-005', '钱总', 'EMP005', 'dept-002', 'el-004', '部门总监', 'qianzong@company.com', '13800138005'),
('emp-006', '周雪', 'EMP006', 'dept-001', 'el-002', '中级工程师', 'zhouxue@company.com', '13800138006'),
('emp-007', '吴刚', 'EMP007', 'dept-003', 'el-001', '高级工程师', 'wugang@company.com', '13800138007'),
('emp-008', '郑华', 'EMP008', 'dept-004', 'el-001', '高级工程师', 'zhenghua@company.com', '13800138008');

-- 物料
INSERT INTO materials (id, name, code, category, spec, unit, unit_price) VALUES
('mat-001', 'Dell R740服务器', 'MAT001', '服务器', 'Intel Xeon Gold 6248R*2/128GB/2TB', '台', 50000.00),
('mat-002', '华为S5720交换机', 'MAT002', '网络设备', '48口千兆+4口万兆', '台', 8000.00),
('mat-003', 'Oracle数据库许可', 'MAT003', '软件许可', 'Enterprise Edition', '套', 200000.00),
('mat-004', 'Windows Server许可', 'MAT004', '软件许可', 'Datacenter Edition', '套', 30000.00);

-- 客户
INSERT INTO customers (id, name, code, type, contact_person, contact_phone, address) VALUES
('cust-001', '深圳市智慧城市管理局', 'CUST001', '政府', '李处长', '0755-12345678', '深圳市福田区市民中心'),
('cust-002', '广州交通投资集团', 'CUST002', '国企', '王总', '020-87654321', '广州市天河区珠江新城'),
('cust-003', '东莞松山湖高新区', 'CUST003', '政府', '张主任', '0769-13579246', '东莞市松山湖高新区管委会');

-- 合同
INSERT INTO contracts (id, code, name, customer_id, amount, sign_date, start_date, end_date, status) VALUES
('cont-001', 'HT2024001', '智慧园区综合集成项目合同', 'cust-001', 5800000.00, '2024-01-15', '2024-02-01', '2024-12-31', '执行中'),
('cont-002', 'HT2024002', '智慧城市交通大脑项目合同', 'cust-002', 4500000.00, '2024-02-20', '2024-03-01', '2024-10-31', '执行中'),
('cont-003', 'HT2024003', '数据中心建设项目合同', 'cust-003', 3200000.00, '2024-03-10', '2024-04-01', '2024-09-30', '执行中');

-- 更新部门负责人
UPDATE departments SET manager_id = 'emp-004' WHERE id = 'dept-001';
UPDATE departments SET manager_id = 'emp-005' WHERE id = 'dept-002';
UPDATE departments SET manager_id = 'emp-007' WHERE id = 'dept-003';
UPDATE departments SET manager_id = 'emp-008' WHERE id = 'dept-004';
