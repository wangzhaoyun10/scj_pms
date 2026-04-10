import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Table } from '@lark-apaas/client-toolkit/antd-table';
import type { TableProps } from '@lark-apaas/client-toolkit/antd-table';
import {
  FlagIcon,
  CalendarIcon,
  UserIcon,
  DollarSignIcon,
  ClockIcon,
  PlusIcon,
  EditIcon,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface IMilestonePlan {
  id: string;
  milestone: string;
  deliverable: string;
  status: 'completed' | 'in_progress' | 'pending';
  duration: number;
  budget: number;
  startDate: string;
  endDate: string;
  progress: number;
  owner: string;
}

const mockMilestoneData: IMilestonePlan[] = [
  {
    id: '1',
    milestone: '计划',
    deliverable: '项目计划书、立项审批',
    status: 'completed',
    duration: 15,
    budget: 10.00,
    startDate: '2024-01-01',
    endDate: '2024-01-15',
    progress: 100,
    owner: '张三'
  },
  {
    id: '2',
    milestone: '需求调研',
    deliverable: '需求规格说明书',
    status: 'completed',
    duration: 45,
    budget: 25.00,
    startDate: '2024-01-16',
    endDate: '2024-02-28',
    progress: 100,
    owner: '李四'
  },
  {
    id: '3',
    milestone: '总体设计',
    deliverable: '概要设计、详细设计',
    status: 'completed',
    duration: 30,
    budget: 45.00,
    startDate: '2024-03-01',
    endDate: '2024-03-30',
    progress: 100,
    owner: '王五'
  },
  {
    id: '4',
    milestone: '集成联调',
    deliverable: '系统开发、集成测试',
    status: 'in_progress',
    duration: 90,
    budget: 280.00,
    startDate: '2024-04-01',
    endDate: '2024-06-30',
    progress: 65,
    owner: '赵六'
  },
  {
    id: '5',
    milestone: '初验',
    deliverable: '初验报告、测试报告',
    status: 'pending',
    duration: 45,
    budget: 120.00,
    startDate: '2024-07-01',
    endDate: '2024-08-15',
    progress: 0,
    owner: '钱七'
  },
  {
    id: '6',
    milestone: '试运行',
    deliverable: '试运行报告、问题清单',
    status: 'pending',
    duration: 60,
    budget: 60.00,
    startDate: '2024-08-01',
    endDate: '2024-09-30',
    progress: 0,
    owner: '孙八'
  },
  {
    id: '7',
    milestone: '终验',
    deliverable: '终验报告、项目总结',
    status: 'pending',
    duration: 30,
    budget: 40.00,
    startDate: '2024-10-01',
    endDate: '2024-10-30',
    progress: 0,
    owner: '周九'
  }
];

const ProductionMilestonePlanPage: React.FC = () => {
  const [milestoneData] = useState<IMilestonePlan[]>(mockMilestoneData);

  const columns: TableProps['columns'] = [
    {
      title: '序号',
      key: 'index',
      width: 60,
      render: (_: unknown, __: unknown, index: number) => index + 1,
    },
    {
      title: '里程碑',
      dataIndex: 'milestone',
      key: 'milestone',
      width: 120,
      render: (milestone: string) => (
        <div className="flex items-center gap-2">
          <FlagIcon className="w-4 h-4 text-primary" />
          <span className="font-medium">{milestone}</span>
        </div>
      ),
    },
    {
      title: '标的物',
      dataIndex: 'deliverable',
      key: 'deliverable',
      width: 200,
      render: (deliverable: string) => (
        <span className="text-sm text-muted-foreground">{deliverable}</span>
      ),
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status: string) => {
        const statusMap: Record<string, { label: string; color: 'emerald' | 'blue' | 'neutral' }> = {
          completed: { label: '已完成', color: 'emerald' },
          in_progress: { label: '进行中', color: 'blue' },
          pending: { label: '未开始', color: 'neutral' },
        };
        const { label, color } = statusMap[status] || { label: '未知', color: 'neutral' };
        return <Badge color={color}>{label}</Badge>;
      },
    },
    {
      title: '工期(天)',
      dataIndex: 'duration',
      key: 'duration',
      width: 90,
      render: (duration: number) => (
        <div className="flex items-center gap-1">
          <ClockIcon className="w-3 h-3 text-muted-foreground" />
          <span>{duration}天</span>
        </div>
      ),
    },
    {
      title: '阶段预算',
      dataIndex: 'budget',
      key: 'budget',
      width: 120,
      render: (budget: number) => (
        <div className="flex items-center gap-1">
          <DollarSignIcon className="w-3 h-3 text-muted-foreground" />
          <span className="font-medium">{budget.toFixed(2)}万</span>
        </div>
      ),
    },
    {
      title: '开始日期',
      dataIndex: 'startDate',
      key: 'startDate',
      width: 110,
      render: (date: string) => (
        <div className="flex items-center gap-1">
          <CalendarIcon className="w-3 h-3 text-muted-foreground" />
          <span className="text-sm">{date}</span>
        </div>
      ),
    },
    {
      title: '结束日期',
      dataIndex: 'endDate',
      key: 'endDate',
      width: 110,
      render: (date: string) => (
        <div className="flex items-center gap-1">
          <CalendarIcon className="w-3 h-3 text-muted-foreground" />
          <span className="text-sm">{date}</span>
        </div>
      ),
    },
    {
      title: '进度',
      dataIndex: 'progress',
      key: 'progress',
      width: 150,
      render: (progress: number, record: IMilestonePlan) => (
        <div className="w-full">
          <div className="flex items-center justify-between text-xs mb-1">
            <span className={record.status === 'completed' ? 'text-success' : record.status === 'in_progress' ? 'text-primary' : 'text-muted-foreground'}>
              {progress}%
            </span>
          </div>
          <Progress 
            value={progress} 
            className="h-2"
            aria-label={`${record.milestone}进度`}
          />
        </div>
      ),
    },
    {
      title: '负责人',
      dataIndex: 'owner',
      key: 'owner',
      width: 100,
      render: (owner: string) => (
        <div className="flex items-center gap-1">
          <UserIcon className="w-3 h-3 text-muted-foreground" />
          <span>{owner}</span>
        </div>
      ),
    },
    {
      title: '操作',
      key: 'action',
      width: 80,
      render: () => (
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <EditIcon className="w-4 h-4" />
        </Button>
      ),
    },
  ];

  const completedCount = milestoneData.filter(m => m.status === 'completed').length;
  const inProgressCount = milestoneData.filter(m => m.status === 'in_progress').length;
  const pendingCount = milestoneData.filter(m => m.status === 'pending').length;
  const totalBudget = milestoneData.reduce((sum, m) => sum + m.budget, 0);

  return (
    <>

      <div className="w-full space-y-6">
        {/* 页面标题 */}
        <section className="w-full">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">里程碑计划</h1>
              <p className="text-sm text-muted-foreground mt-1">
                管理项目各阶段里程碑及交付物
              </p>
            </div>
            <Button>
              <PlusIcon className="w-4 h-4 mr-2" />
              新增里程碑
            </Button>
          </div>
        </section>

        {/* 统计卡片 */}
        <section className="w-full grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="milestone-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground">总里程碑</p>
                  <p className="text-2xl font-bold">{milestoneData.length}</p>
                </div>
                <div className="p-3 bg-primary/10 rounded-lg">
                  <FlagIcon className="w-5 h-5 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="milestone-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground">已完成</p>
                  <p className="text-2xl font-bold text-success">{completedCount}</p>
                </div>
                <div className="p-3 bg-success/10 rounded-lg">
                  <FlagIcon className="w-5 h-5 text-success" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="milestone-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground">进行中</p>
                  <p className="text-2xl font-bold text-primary">{inProgressCount}</p>
                </div>
                <div className="p-3 bg-primary/10 rounded-lg">
                  <ClockIcon className="w-5 h-5 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="milestone-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground">总预算</p>
                  <p className="text-2xl font-bold">{totalBudget.toFixed(0)}万</p>
                </div>
                <div className="p-3 bg-warning/10 rounded-lg">
                  <DollarSignIcon className="w-5 h-5 text-warning" />
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* 里程碑列表 */}
        <section className="w-full">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">里程碑列表</CardTitle>
            </CardHeader>
            <CardContent>
              <Table
                columns={columns}
                dataSource={milestoneData}
                pagination={false}
                size="small"
              />
            </CardContent>
          </Card>
        </section>
      </div>
    </>
  );
};

export default ProductionMilestonePlanPage;
