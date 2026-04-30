/**
 * 策划项目 - 里程碑计划页面
 * 采用金蝶云苍穹风格的分格/列表设计
 */
import React, { useState } from 'react';
import { Table } from '@lark-apaas/client-toolkit/antd-table';
import type { TableProps } from '@lark-apaas/client-toolkit/antd-table';
import {
  FlagIcon,
  CalendarIcon,
  UserIcon,
  CheckCircleIcon,
  AlertCircleIcon,
  ClockIcon,
  PlusIcon,
  EditIcon,
  TrashIcon,
} from 'lucide-react';
import './PlanningMilestonePlanPage.css';

interface IMilestonePlan {
  id: string;
  sequence: number;
  milestoneName: string;
  planStartDate: string;
  planEndDate: string;
  actualEndDate: string;
  responsiblePerson: string;
  currentStatus: 'completed' | 'in_progress' | 'pending' | 'delayed';
  isKeyNode: boolean;
  deliverable: string;
  remark: string;
}

const mockMilestoneData: IMilestonePlan[] = [
  {
    id: '1',
    sequence: 1,
    milestoneName: '项目启动',
    planStartDate: '2024-01-01',
    planEndDate: '2024-01-15',
    actualEndDate: '2024-01-14',
    responsiblePerson: '张三',
    currentStatus: 'completed',
    isKeyNode: true,
    deliverable: '项目启动会纪要、立项审批文件',
    remark: '关键节点',
  },
  {
    id: '2',
    sequence: 2,
    milestoneName: '需求调研',
    planStartDate: '2024-01-16',
    planEndDate: '2024-02-28',
    actualEndDate: '2024-02-25',
    responsiblePerson: '李四',
    currentStatus: 'completed',
    isKeyNode: true,
    deliverable: '需求规格说明书、需求确认单',
    remark: '',
  },
  {
    id: '3',
    sequence: 3,
    milestoneName: '总体设计',
    planStartDate: '2024-03-01',
    planEndDate: '2024-03-30',
    actualEndDate: '2024-03-28',
    responsiblePerson: '王五',
    currentStatus: 'completed',
    isKeyNode: true,
    deliverable: '概要设计文档、详细设计文档',
    remark: '通过设计评审',
  },
  {
    id: '4',
    sequence: 4,
    milestoneName: '系统开发',
    planStartDate: '2024-04-01',
    planEndDate: '2024-06-30',
    actualEndDate: '',
    responsiblePerson: '赵六',
    currentStatus: 'in_progress',
    isKeyNode: true,
    deliverable: '系统代码、单元测试报告',
    remark: '开发进度正常',
  },
  {
    id: '5',
    sequence: 5,
    milestoneName: '集成测试',
    planStartDate: '2024-07-01',
    planEndDate: '2024-07-31',
    actualEndDate: '',
    responsiblePerson: '钱七',
    currentStatus: 'pending',
    isKeyNode: false,
    deliverable: '集成测试报告、测试用例',
    remark: '',
  },
  {
    id: '6',
    sequence: 6,
    milestoneName: '初验',
    planStartDate: '2024-08-01',
    planEndDate: '2024-08-15',
    actualEndDate: '',
    responsiblePerson: '孙八',
    currentStatus: 'pending',
    isKeyNode: true,
    deliverable: '初验报告、用户确认单',
    remark: '',
  },
  {
    id: '7',
    sequence: 7,
    milestoneName: '试运行',
    planStartDate: '2024-08-16',
    planEndDate: '2024-09-30',
    actualEndDate: '',
    responsiblePerson: '周九',
    currentStatus: 'pending',
    isKeyNode: false,
    deliverable: '试运行报告、问题清单',
    remark: '',
  },
  {
    id: '8',
    sequence: 8,
    milestoneName: '终验',
    planStartDate: '2024-10-01',
    planEndDate: '2024-10-30',
    actualEndDate: '',
    responsiblePerson: '吴十',
    currentStatus: 'pending',
    isKeyNode: true,
    deliverable: '终验报告、项目总结报告',
    remark: '',
  },
];

const PlanningMilestonePlanPage: React.FC = () => {
  const [milestoneData] = useState<IMilestonePlan[]>(mockMilestoneData);

  const getStatusConfig = (status: string) => {
    const statusMap: Record<
      string,
      { label: string; className: string; icon: React.ElementType }
    > = {
      completed: {
        label: '已完成',
        className: 'status-completed',
        icon: CheckCircleIcon,
      },
      in_progress: {
        label: '进行中',
        className: 'status-in-progress',
        icon: ClockIcon,
      },
      pending: {
        label: '未开始',
        className: 'status-pending',
        icon: ClockIcon,
      },
      delayed: {
        label: '已延期',
        className: 'status-delayed',
        icon: AlertCircleIcon,
      },
    };
    return (
      statusMap[status] || {
        label: '未知',
        className: 'status-pending',
        icon: AlertCircleIcon,
      }
    );
  };

  const columns: TableProps['columns'] = [
    {
      title: '序号',
      key: 'sequence',
      width: 60,
      dataIndex: 'sequence',
      render: (sequence: number) => (
        <span className="milestone-sequence">{sequence}</span>
      ),
    },
    {
      title: '里程碑名称',
      dataIndex: 'milestoneName',
      key: 'milestoneName',
      width: 150,
      render: (milestoneName: string, record: IMilestonePlan) => (
        <div className="milestone-name-cell">
          {record.isKeyNode && <FlagIcon className="key-node-icon" />}
          <span className="milestone-name">{milestoneName}</span>
        </div>
      ),
    },
    {
      title: '计划开始日期',
      dataIndex: 'planStartDate',
      key: 'planStartDate',
      width: 120,
      render: (date: string) => (
        <div className="date-cell">
          <CalendarIcon className="date-icon" />
          <span>{date}</span>
        </div>
      ),
    },
    {
      title: '计划完成日期',
      dataIndex: 'planEndDate',
      key: 'planEndDate',
      width: 120,
      render: (date: string) => (
        <div className="date-cell">
          <CalendarIcon className="date-icon" />
          <span>{date}</span>
        </div>
      ),
    },
    {
      title: '实际完成日期',
      dataIndex: 'actualEndDate',
      key: 'actualEndDate',
      width: 120,
      render: (date: string) => (
        <div className="date-cell">
          <CalendarIcon className="date-icon" />
          <span>{date || '-'}</span>
        </div>
      ),
    },
    {
      title: '责任人',
      dataIndex: 'responsiblePerson',
      key: 'responsiblePerson',
      width: 100,
      render: (person: string) => (
        <div className="person-cell">
          <UserIcon className="person-icon" />
          <span>{person}</span>
        </div>
      ),
    },
    {
      title: '当前状态',
      dataIndex: 'currentStatus',
      key: 'currentStatus',
      width: 100,
      render: (status: string) => {
        const config = getStatusConfig(status);
        const Icon = config.icon;
        return (
          <div className={`status-badge ${config.className}`}>
            <Icon className="status-icon" />
            <span>{config.label}</span>
          </div>
        );
      },
    },
    {
      title: '是否关键节点',
      dataIndex: 'isKeyNode',
      key: 'isKeyNode',
      width: 100,
      render: (isKeyNode: boolean) => (
        <span className={isKeyNode ? 'key-node-yes' : 'key-node-no'}>
          {isKeyNode ? '是' : '否'}
        </span>
      ),
    },
    {
      title: '交付物/标的物',
      dataIndex: 'deliverable',
      key: 'deliverable',
      width: 200,
      render: (deliverable: string) => (
        <span className="deliverable-text">{deliverable}</span>
      ),
    },
    {
      title: '备注',
      dataIndex: 'remark',
      key: 'remark',
      width: 150,
      render: (remark: string) => (
        <span className="remark-text">{remark || '-'}</span>
      ),
    },
    {
      title: '操作',
      key: 'action',
      width: 120,
      fixed: 'right',
      render: () => (
        <div className="action-buttons">
          <button className="action-btn edit-btn" title="编辑">
            <EditIcon className="w-4 h-4" />
          </button>
          <button className="action-btn delete-btn" title="删除">
            <TrashIcon className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  const completedCount = milestoneData.filter(
    (m) => m.currentStatus === 'completed'
  ).length;
  const inProgressCount = milestoneData.filter(
    (m) => m.currentStatus === 'in_progress'
  ).length;
  const pendingCount = milestoneData.filter(
    (m) => m.currentStatus === 'pending'
  ).length;
  const keyNodeCount = milestoneData.filter((m) => m.isKeyNode).length;

  return (
    <div className="planning-milestone-plan-page">
      {/* 页面标题区 */}
      <div className="page-header">
        <div className="header-left">
          <h1 className="page-title">里程碑计划</h1>
          <p className="page-subtitle">管理项目各阶段里程碑及交付物</p>
        </div>
        <div className="header-right">
          <button className="primary-button">
            <PlusIcon className="w-4 h-4" />
            <span>新增里程碑</span>
          </button>
        </div>
      </div>

      {/* 统计信息区 - 分格设计 */}
      <div className="statistics-section">
        <div className="statistics-grid">
          <div className="stat-item">
            <div className="stat-label">总里程碑</div>
            <div className="stat-value">{milestoneData.length}</div>
          </div>
          <div className="stat-item stat-completed">
            <div className="stat-label">已完成</div>
            <div className="stat-value">{completedCount}</div>
          </div>
          <div className="stat-item stat-in-progress">
            <div className="stat-label">进行中</div>
            <div className="stat-value">{inProgressCount}</div>
          </div>
          <div className="stat-item stat-pending">
            <div className="stat-label">未开始</div>
            <div className="stat-value">{pendingCount}</div>
          </div>
          <div className="stat-item stat-key-node">
            <div className="stat-label">关键节点</div>
            <div className="stat-value">{keyNodeCount}</div>
          </div>
        </div>
      </div>

      {/* 里程碑列表区 - 表格设计 */}
      <div className="milestone-list-section">
        <div className="section-header">
          <div className="section-title">
            <FlagIcon className="section-icon" />
            <span>里程碑列表</span>
          </div>
        </div>
        <div className="table-container">
          <Table
            columns={columns}
            dataSource={milestoneData}
            rowKey="id"
            pagination={false}
            scroll={{ x: 'max-content' }}
            bordered
          />
        </div>
      </div>
    </div>
  );
};

export default PlanningMilestonePlanPage;
