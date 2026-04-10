import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Table } from '@lark-apaas/client-toolkit/antd-table';
import type { TableProps } from '@lark-apaas/client-toolkit/antd-table';
import {
  SearchIcon,
  FilterIcon,
  EyeIcon,
  DownloadIcon,
  CalendarIcon,
  FileTextIcon,
  UserIcon,
  ChevronDownIcon,
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

type ReportType = 'weekly' | 'monthly';
type ReportStatus = 'submitted' | 'approved' | 'rejected';

interface IReport {
  id: string;
  title: string;
  type: ReportType;
  period: string;
  projectName: string;
  author: string;
  authorId: string;
  status: ReportStatus;
  submitTime: string;
  content: string;
  workItems: { content: string; progress: string; status: string }[];
  plan: string;
}

const mockReports: IReport[] = [
  {
    id: '1',
    title: '深圳市智慧城市大脑升级项目周报',
    type: 'weekly',
    period: '2024-W12',
    projectName: '深圳市智慧城市大脑升级项目',
    author: '张伟',
    authorId: 'u001',
    status: 'approved',
    submitTime: '2024-03-22 18:30',
    content: '本周完成了需求分析文档编写，启动了系统架构设计工作。',
    workItems: [
      { content: '需求分析文档编写', progress: '100%', status: 'completed' },
      { content: '系统架构设计', progress: '60%', status: 'in_progress' },
    ],
    plan: '下周完成系统架构设计，开始数据库设计。',
  },
  {
    id: '2',
    title: '前海综合交通枢纽规划咨询月报',
    type: 'monthly',
    period: '2024-03',
    projectName: '前海综合交通枢纽规划咨询',
    author: '李明',
    authorId: 'u002',
    status: 'submitted',
    submitTime: '2024-03-25 17:00',
    content: '本月完成了项目启动会议，与客户确认了项目范围和时间节点。',
    workItems: [
      { content: '项目启动会议', progress: '100%', status: 'completed' },
      { content: '需求调研', progress: '80%', status: 'in_progress' },
      { content: '方案初步设计', progress: '30%', status: 'in_progress' },
    ],
    plan: '下月完成需求调研报告，提交初步设计方案。',
  },
  {
    id: '3',
    title: '东莞智能交通系统建设项目周报',
    type: 'weekly',
    period: '2024-W11',
    projectName: '东莞智能交通系统建设项目',
    author: '王芳',
    authorId: 'u003',
    status: 'approved',
    submitTime: '2024-03-15 16:45',
    content: '本周完成了现场调研工作，收集了交通流量数据。',
    workItems: [
      { content: '现场调研', progress: '100%', status: 'completed' },
      { content: '数据收集与分析', progress: '70%', status: 'in_progress' },
    ],
    plan: '下周完成数据分析报告，准备初步方案汇报。',
  },
  {
    id: '4',
    title: '珠海智慧园区综合管理平台周报',
    type: 'weekly',
    period: '2024-W12',
    projectName: '珠海智慧园区综合管理平台',
    author: '赵磊',
    authorId: 'u004',
    status: 'rejected',
    submitTime: '2024-03-21 14:20',
    content: '本周完成了UI设计初稿，等待客户确认。',
    workItems: [
      { content: 'UI设计初稿', progress: '100%', status: 'completed' },
      { content: '前端框架搭建', progress: '40%', status: 'in_progress' },
    ],
    plan: '下周根据客户反馈修改UI设计，继续前端开发。',
  },
  {
    id: '5',
    title: '惠州智慧停车系统规划月报',
    type: 'monthly',
    period: '2024-03',
    projectName: '惠州智慧停车系统规划',
    author: '孙涛',
    authorId: 'u005',
    status: 'approved',
    submitTime: '2024-03-28 10:00',
    content: '本月完成了可行性研究报告，通过了专家评审。',
    workItems: [
      { content: '可行性研究报告', progress: '100%', status: 'completed' },
      { content: '专家评审', progress: '100%', status: 'completed' },
      { content: '项目立项申请', progress: '50%', status: 'in_progress' },
    ],
    plan: '下月完成项目立项，启动详细规划编制。',
  },
];

const statusMap: Record<ReportStatus, { label: string; color: 'emerald' | 'blue' | 'red' }> = {
  submitted: { label: '已提交', color: 'blue' },
  approved: { label: '已审核', color: 'emerald' },
  rejected: { label: '已驳回', color: 'red' },
};

const typeMap: Record<ReportType, { label: string }> = {
  weekly: { label: '周报' },
  monthly: { label: '月报' },
};

const ReportsViewPage: React.FC = () => {
  const [searchText, setSearchText] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedReport, setSelectedReport] = useState<IReport | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  const filteredReports = mockReports.filter((report) => {
    const matchSearch = report.title.toLowerCase().includes(searchText.toLowerCase()) ||
      report.projectName.toLowerCase().includes(searchText.toLowerCase()) ||
      report.author.toLowerCase().includes(searchText.toLowerCase());
    const matchType = typeFilter === 'all' || report.type === typeFilter;
    const matchStatus = statusFilter === 'all' || report.status === statusFilter;
    return matchSearch && matchType && matchStatus;
  });

  const handleViewDetail = (report: IReport) => {
    setSelectedReport(report);
    setIsDetailModalOpen(true);
  };

  const columns: TableProps['columns'] = [
    {
      title: '报告标题',
      dataIndex: 'title',
      key: 'title',
      width: 280,
      render: (title: string, record: IReport) => (
        <div className="flex items-center gap-2">
          <FileTextIcon className="w-4 h-4 text-primary shrink-0" />
          <div className="min-w-0">
            <div className="font-medium truncate">{title}</div>
            <div className="text-xs text-muted-foreground">{record.projectName}</div>
          </div>
        </div>
      ),
    },
    {
      title: '报告类型',
      dataIndex: 'type',
      key: 'type',
      width: 80,
      render: (type: ReportType) => (
        <Badge variant="outline">{typeMap[type].label}</Badge>
      ),
    },
    {
      title: '报告周期',
      dataIndex: 'period',
      key: 'period',
      width: 100,
      render: (period: string) => (
        <div className="flex items-center gap-1">
          <CalendarIcon className="w-3 h-3 text-muted-foreground" />
          <span>{period}</span>
        </div>
      ),
    },
    {
      title: '填报人',
      dataIndex: 'author',
      key: 'author',
      width: 100,
      render: (author: string) => (
        <div className="flex items-center gap-1">
          <UserIcon className="w-3 h-3 text-muted-foreground" />
          <span>{author}</span>
        </div>
      ),
    },
    {
      title: '提交时间',
      dataIndex: 'submitTime',
      key: 'submitTime',
      width: 140,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status: ReportStatus) => (
        <Badge color={statusMap[status].color}>{statusMap[status].label}</Badge>
      ),
    },
    {
      title: '操作',
      key: 'action',
      width: 120,
      fixed: 'right',
      render: (_: unknown, record: IReport) => (
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="h-7 px-2"
            onClick={() => handleViewDetail(record)}
          >
            <EyeIcon className="w-4 h-4 mr-1" />
            查看
          </Button>
          <Button variant="ghost" size="sm" className="h-7 px-2">
            <DownloadIcon className="w-4 h-4" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="w-full space-y-6">
      {/* 页面标题 */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">查看报告</h1>
        <p className="text-sm text-muted-foreground mt-1">查看已提交的工作周报和月报</p>
      </div>

      {/* 筛选栏 */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="relative flex-1 min-w-[240px] max-w-md">
              <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="搜索报告标题、项目名称或填报人..."
                className="pl-9"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-3">
              <FilterIcon className="w-4 h-4 text-muted-foreground" />
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="报告类型" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部类型</SelectItem>
                  <SelectItem value="weekly">周报</SelectItem>
                  <SelectItem value="monthly">月报</SelectItem>
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="审核状态" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部状态</SelectItem>
                  <SelectItem value="submitted">已提交</SelectItem>
                  <SelectItem value="approved">已审核</SelectItem>
                  <SelectItem value="rejected">已驳回</SelectItem>
                </SelectContent>
              </Select>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm">
                    导出
                    <ChevronDownIcon className="w-4 h-4 ml-1" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem>导出当前筛选结果</DropdownMenuItem>
                  <DropdownMenuItem>导出全部报告</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 报告列表 */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">报告列表</CardTitle>
        </CardHeader>
        <CardContent>
          <Table
            columns={columns}
            dataSource={filteredReports}
            pagination={{
              pageSize: 10,
              showTotal: (total) => `共 ${total} 条记录`,
            }}
            size="small"
          />
        </CardContent>
      </Card>

      {/* 报告详情弹窗 */}
      <Dialog open={isDetailModalOpen} onOpenChange={setIsDetailModalOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileTextIcon className="w-5 h-5 text-primary" />
              报告详情
            </DialogTitle>
          </DialogHeader>
          {selectedReport && (
            <div className="space-y-4">
              {/* 基本信息 */}
              <div className="grid grid-cols-2 gap-4 p-4 bg-muted/50 rounded-lg">
                <div>
                  <span className="text-xs text-muted-foreground">报告标题</span>
                  <p className="font-medium">{selectedReport.title}</p>
                </div>
                <div>
                  <span className="text-xs text-muted-foreground">报告类型</span>
                  <p>{typeMap[selectedReport.type].label}</p>
                </div>
                <div>
                  <span className="text-xs text-muted-foreground">报告周期</span>
                  <p>{selectedReport.period}</p>
                </div>
                <div>
                  <span className="text-xs text-muted-foreground">填报人</span>
                  <p>{selectedReport.author}</p>
                </div>
                <div>
                  <span className="text-xs text-muted-foreground">提交时间</span>
                  <p>{selectedReport.submitTime}</p>
                </div>
                <div>
                  <span className="text-xs text-muted-foreground">审核状态</span>
                  <Badge color={statusMap[selectedReport.status].color}>
                    {statusMap[selectedReport.status].label}
                  </Badge>
                </div>
              </div>

              {/* 工作总结 */}
              <div>
                <h4 className="font-medium mb-2">
                  {selectedReport.type === 'weekly' ? '本周总结' : '本月总结'}
                </h4>
                <p className="text-sm text-muted-foreground bg-muted/30 p-3 rounded">
                  {selectedReport.content}
                </p>
              </div>

              {/* 工作明细 */}
              <div>
                <h4 className="font-medium mb-2">工作明细</h4>
                <div className="space-y-2">
                  {selectedReport.workItems.map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-muted/30 rounded">
                      <span className="text-sm">{item.content}</span>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-xs">
                          {item.status === 'completed' ? '已完成' : '进行中'}
                        </Badge>
                        <span className="text-xs text-muted-foreground">{item.progress}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 工作计划 */}
              <div>
                <h4 className="font-medium mb-2">
                  {selectedReport.type === 'weekly' ? '下周计划' : '下月计划'}
                </h4>
                <p className="text-sm text-muted-foreground bg-muted/30 p-3 rounded">
                  {selectedReport.plan}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ReportsViewPage;
