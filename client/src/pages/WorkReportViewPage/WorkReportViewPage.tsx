import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { SearchIcon, EyeIcon, CalendarIcon, FileTextIcon, ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';

interface IWorkItem {
  content: string;
  progress: string;
  status: 'completed' | 'in_progress' | 'pending';
}

interface IWorkReport {
  id: string;
  type: 'weekly' | 'monthly';
  period: string;
  submitDate: string;
  submitter: string;
  status: 'draft' | 'submitted' | 'approved';
  summary: string;
  plan: string;
  workItems: IWorkItem[];
}

const mockReports: IWorkReport[] = [
  {
    id: '1',
    type: 'weekly',
    period: '2024年第12周',
    submitDate: '2024-03-22',
    submitter: '张三',
    status: 'submitted',
    summary: '本周主要完成了智慧城市项目的需求分析文档编写，参加了两次客户会议，确定了项目的技术方案。',
    plan: '下周计划开始系统架构设计，完成数据库设计文档，安排开发团队进行技术预研。',
    workItems: [
      { content: '需求分析文档编写', progress: '已完成100%', status: 'completed' },
      { content: '客户会议沟通', progress: '已完成', status: 'completed' },
      { content: '技术方案确定', progress: '已完成', status: 'completed' },
    ],
  },
  {
    id: '2',
    type: 'weekly',
    period: '2024年第11周',
    submitDate: '2024-03-15',
    submitter: '张三',
    status: 'approved',
    summary: '本周完成了项目启动会的准备工作，梳理了项目需求，与团队成员进行了分工讨论。',
    plan: '下周进行详细的需求分析，编写需求规格说明书。',
    workItems: [
      { content: '项目启动会准备', progress: '已完成', status: 'completed' },
      { content: '需求梳理', progress: '已完成90%', status: 'completed' },
      { content: '团队分工讨论', progress: '已完成', status: 'completed' },
    ],
  },
  {
    id: '3',
    type: 'monthly',
    period: '2024年3月',
    submitDate: '2024-03-31',
    submitter: '张三',
    status: 'draft',
    summary: '本月主要完成了两个项目的立项工作，进行了多次客户沟通，项目整体进展顺利。',
    plan: '下月重点推进项目开发工作，确保里程碑按时完成。',
    workItems: [
      { content: '项目立项', progress: '已完成', status: 'completed' },
      { content: '客户沟通', progress: '进行中', status: 'in_progress' },
      { content: '需求分析', progress: '已完成80%', status: 'in_progress' },
    ],
  },
  {
    id: '4',
    type: 'monthly',
    period: '2024年2月',
    submitDate: '2024-02-29',
    submitter: '张三',
    status: 'approved',
    summary: '本月完成了年度规划制定，参与了三个项目的投标工作，中标两个项目。',
    plan: '下月开始中标项目的启动工作，组建项目团队。',
    workItems: [
      { content: '年度规划制定', progress: '已完成', status: 'completed' },
      { content: '项目投标', progress: '中标率66%', status: 'completed' },
      { content: '客户拜访', progress: '已完成', status: 'completed' },
    ],
  },
];

const WorkReportViewPage: React.FC = () => {
  const [filterType, setFilterType] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [viewingReport, setViewingReport] = useState<IWorkReport | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  // 过滤数据
  const filteredReports = mockReports.filter((report) => {
    const matchType = filterType === 'all' || report.type === filterType;
    const matchStatus = filterStatus === 'all' || report.status === filterStatus;
    const matchKeyword =
      searchKeyword === '' ||
      report.period.includes(searchKeyword) ||
      report.summary.includes(searchKeyword);
    return matchType && matchStatus && matchKeyword;
  });

  // 查看详情
  const handleViewDetail = (report: IWorkReport) => {
    setViewingReport(report);
    setIsDetailModalOpen(true);
  };

  // 获取状态徽章
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'draft':
        return <Badge color="neutral">草稿</Badge>;
      case 'submitted':
        return <Badge color="orange">已提交</Badge>;
      case 'approved':
        return <Badge color="emerald">已审批</Badge>;
      default:
        return null;
    }
  };

  // 获取类型标签
  const getTypeLabel = (type: string) => {
    return type === 'weekly' ? '周报' : '月报';
  };

  // 获取状态文本颜色
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-success';
      case 'in_progress':
        return 'text-primary';
      case 'pending':
        return 'text-muted-foreground';
      default:
        return '';
    }
  };

  // 获取状态文本
  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return '已完成';
      case 'in_progress':
        return '进行中';
      case 'pending':
        return '待开始';
      default:
        return status;
    }
  };

  return (
    <div className="w-full space-y-6">
      {/* 页面标题 */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">查看报告</h1>
        <p className="text-sm text-muted-foreground mt-1">查看已提交的工作报告</p>
      </div>

      {/* 筛选栏 */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 flex-1 min-w-[200px]">
              <SearchIcon className="w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="搜索报告周期..."
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
                className="max-w-xs"
              />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">类型：</span>
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger className="w-28">
                  <SelectValue placeholder="全部类型" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部</SelectItem>
                  <SelectItem value="weekly">周报</SelectItem>
                  <SelectItem value="monthly">月报</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">状态：</span>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-28">
                  <SelectValue placeholder="全部状态" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部</SelectItem>
                  <SelectItem value="draft">草稿</SelectItem>
                  <SelectItem value="submitted">已提交</SelectItem>
                  <SelectItem value="approved">已审批</SelectItem>
                </SelectContent>
              </Select>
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
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>报告类型</TableHead>
                <TableHead>报告周期</TableHead>
                <TableHead>提交人</TableHead>
                <TableHead>提交日期</TableHead>
                <TableHead>工作项数</TableHead>
                <TableHead>状态</TableHead>
                <TableHead className="text-right">操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredReports.map((report) => (
                <TableRow key={report.id}>
                  <TableCell>
                    <Badge variant="outline">{getTypeLabel(report.type)}</Badge>
                  </TableCell>
                  <TableCell className="font-medium">{report.period}</TableCell>
                  <TableCell>{report.submitter}</TableCell>
                  <TableCell>{report.submitDate}</TableCell>
                  <TableCell>{report.workItems.length} 项</TableCell>
                  <TableCell>{getStatusBadge(report.status)}</TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleViewDetail(report)}
                    >
                      <EyeIcon className="w-4 h-4 mr-1" />
                      查看
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {filteredReports.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <FileTextIcon className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>暂无报告记录</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* 报告详情弹窗 */}
      <Dialog open={isDetailModalOpen} onOpenChange={setIsDetailModalOpen}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-auto">
          {viewingReport && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Badge variant="outline">{getTypeLabel(viewingReport.type)}</Badge>
                  {viewingReport.period}
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-6 py-4">
                {/* 基本信息 */}
                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                  <span>提交人：{viewingReport.submitter}</span>
                  <span>提交日期：{viewingReport.submitDate}</span>
                  <span>状态：{getStatusBadge(viewingReport.status)}</span>
                </div>

                {/* 工作总结 */}
                <div>
                  <h4 className="text-sm font-medium mb-2">
                    {viewingReport.type === 'weekly' ? '本周总结' : '本月总结'}
                  </h4>
                  <div className="p-3 bg-muted rounded text-sm">
                    {viewingReport.summary}
                  </div>
                </div>

                {/* 工作明细 */}
                <div>
                  <h4 className="text-sm font-medium mb-2">工作明细</h4>
                  <div className="border rounded-lg overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>工作内容</TableHead>
                          <TableHead>完成进度</TableHead>
                          <TableHead>状态</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {viewingReport.workItems.map((item, index) => (
                          <TableRow key={index}>
                            <TableCell>{item.content}</TableCell>
                            <TableCell>{item.progress}</TableCell>
                            <TableCell className={getStatusColor(item.status)}>
                              {getStatusText(item.status)}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </div>

                {/* 工作计划 */}
                <div>
                  <h4 className="text-sm font-medium mb-2">
                    {viewingReport.type === 'weekly' ? '下周计划' : '下月计划'}
                  </h4>
                  <div className="p-3 bg-muted rounded text-sm">
                    {viewingReport.plan}
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default WorkReportViewPage;
