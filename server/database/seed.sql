-- 深城交项目运营管理平台 - 预设数据
-- 插入用户数据
INSERT INTO users (id, username, password, real_name, email, department, position) VALUES
('user-001', 'xu', '$2b$10$dummy', '徐明华', 'xu@sztransport.com', '总经办', '总经理'),
('user-002', 'zhangsan', '$2b$10$dummy', '张三', 'zhangsan@sztransport.com', '软件研发部', '前端工程师'),
('user-003', 'lisi', '$2b$10$dummy', '李四', 'lisi@sztransport.com', '软件研发部', '后端工程师'),
('user-004', 'wangwu', '$2b$10$dummy', '王五', 'wangwu@sztransport.com', '工程实施部', '项目经理'),
('user-005', 'zhaoliu', '$2b$10$dummy', '赵六', 'zhaoliu@sztransport.com', '数据平台部', '数据分析师');

-- 插入用户角色数据
INSERT INTO user_roles (id, user_id, role, is_current) VALUES
('ur-001', 'user-001', 'leader', TRUE),
('ur-002', 'user-001', 'pm', FALSE),
('ur-003', 'user-001', 'dept', FALSE),
('ur-004', 'user-001', 'employee', FALSE),
('ur-005', 'user-004', 'pm', TRUE),
('ur-006', 'user-004', 'employee', FALSE),
('ur-007', 'user-002', 'employee', TRUE),
('ur-008', 'user-003', 'employee', TRUE),
('ur-009', 'user-005', 'dept', TRUE),
('ur-010', 'user-005', 'employee', FALSE);

-- 插入项目数据
INSERT INTO projects (id, project_name, project_code, project_manager_id, contract_amount, budget_amount, actual_cost, received_amount, actual_progress, planned_progress, current_stage, status) VALUES
('proj-001', '深圳地铁12号线智慧站点项目', 'METRO-12-001', 'user-004', 12000000, 9800000, 6660000, 8160000, 68, 70, '系统开发', 'active'),
('proj-002', '前海自贸区交通规划咨询', 'QHAI-PLAN-001', 'user-004', 2800000, 2200000, 990000, 1260000, 45, 50, '方案设计', 'active'),
('proj-003', '智慧城市大脑项目', 'CITY-BRAIN-001', 'user-004', 8500000, 7200000, 2300000, 2720000, 32, 35, '数据集成', 'active'),
('proj-004', '深南大道智慧交通系统', 'SHENNAN-TRAFFIC-001', 'user-004', 6000000, 5000000, 4800000, 5100000, 85, 80, '验收阶段', 'active'),
('proj-005', '龙岗大道改造工程设计', 'LONGGANG-001', 'user-004', 4500000, 3800000, 1980000, 2340000, 52, 55, '施工图设计', 'active'),
('proj-006', '深圳湾口岸智慧通关系统', 'BAY-PORT-001', 'user-004', 3200000, 2800000, 896000, 1024000, 28, 30, '需求分析', 'active');

-- 插入待办事项数据
INSERT INTO todo_items (id, initiator_id, initiator_name, type, project_id, project_name, description, urgency, amount, status, assignee_id, assignee_role) VALUES
('todo-001', 'user-002', '张三', '工时审批', 'proj-001', '深圳地铁12号线智慧站点项目', '本周工时填报：项目工时32小时，管理工时8小时', 'high', NULL, 'pending', 'user-004', 'pm'),
('todo-002', 'user-003', '李四', '合同审批', 'proj-002', '前海自贸区交通规划咨询', '合同金额：280万元，工期：6个月', 'high', 2800000, 'pending', 'user-001', 'leader'),
('todo-003', 'user-005', '王五', '投标审批', 'proj-005', '龙岗大道改造工程设计', '投标金额：450万元，竞争对手：3家', 'medium', 4500000, 'pending', 'user-001', 'leader'),
('todo-004', 'user-002', '张三', '会议通知', 'proj-003', '智慧城市大脑项目', '项目周例会 - 会议室301，讨论里程碑节点', 'low', NULL, 'pending', 'user-001', 'leader'),
('todo-005', 'user-003', '赵六', '里程碑审批', 'proj-004', '深南大道智慧交通系统', '第一阶段验收申请：完成率85%', 'medium', NULL, 'pending', 'user-004', 'pm');

-- 插入工时记录数据
INSERT INTO work_hours (id, user_id, project_id, work_date, project_hours, manage_hours) VALUES
-- 2026年1月数据
('wh-001', 'user-002', 'proj-001', '2026-01-15', 8, 0),
('wh-002', 'user-002', 'proj-001', '2026-01-16', 8, 0),
('wh-003', 'user-002', 'proj-001', '2026-01-17', 8, 0),
('wh-004', 'user-003', 'proj-002', '2026-01-15', 6, 2),
('wh-005', 'user-003', 'proj-003', '2026-01-16', 7, 1),
('wh-006', 'user-005', 'proj-005', '2026-01-15', 8, 0),
('wh-007', 'user-005', NULL, '2026-01-16', 0, 8),
-- 2026年2月数据
('wh-008', 'user-002', 'proj-001', '2026-02-01', 8, 0),
('wh-009', 'user-002', 'proj-001', '2026-02-02', 8, 0),
('wh-010', 'user-003', 'proj-002', '2026-02-01', 7, 1),
('wh-011', 'user-003', 'proj-003', '2026-02-02', 6, 2),
('wh-012', 'user-005', 'proj-005', '2026-02-01', 8, 0),
-- 2026年3月数据
('wh-013', 'user-002', 'proj-001', '2026-03-01', 8, 0),
('wh-014', 'user-002', 'proj-001', '2026-03-02', 8, 0),
('wh-015', 'user-003', 'proj-002', '2026-03-01', 8, 0),
('wh-016', 'user-003', 'proj-003', '2026-03-02', 7, 1),
('wh-017', 'user-005', 'proj-005', '2026-03-01', 8, 0),
('wh-018', 'user-005', NULL, '2026-03-02', 0, 8);

-- 插入业绩指标数据
INSERT INTO performance_metrics (id, metric_name, metric_value, metric_unit, trend, change_rate, is_abnormal, scope, period) VALUES
('pm-001', '收款', 2856.8, '万', 'up', 12.5, FALSE, 'company', '2024-01-01'),
('pm-002', '成本', 1923.5, '万', 'down', 8.3, FALSE, 'company', '2024-01-01'),
('pm-003', '毛利额', 933.3, '万', 'up', 18.7, FALSE, 'company', '2024-01-01'),
('pm-004', '毛利率', 32.7, '%', 'up', 2.1, FALSE, 'company', '2024-01-01'),
('pm-005', '新签合同额', 1580, '万', 'down', 5.2, FALSE, 'company', '2024-01-01'),
('pm-006', '应回款', 2150, '万', 'up', 8.9, FALSE, 'company', '2024-01-01'),
('pm-007', '应回未回款', 293.2, '万', 'up', 15.3, FALSE, 'company', '2024-01-01'),
('pm-008', '异常项目', 3, '个', 'up', 50, TRUE, 'company', '2024-01-01');

-- 插入项目关注数据
INSERT INTO project_follows (id, user_id, project_id) VALUES
('pf-001', 'user-001', 'proj-001'),
('pf-002', 'user-001', 'proj-002'),
('pf-003', 'user-001', 'proj-003');
