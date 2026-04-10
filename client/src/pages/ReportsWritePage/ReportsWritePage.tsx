import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { PlusIcon, SaveIcon, SendIcon, CalendarIcon, FileTextIcon } from 'lucide-react';
import { logger } from '@lark-apaas/client-toolkit/logger';

interface IWorkItem {
  id: string;
  content: string;
  progress: string;
  status: 'completed' | 'in_progress' | 'pending';
}

type ReportType = 'weekly' | 'monthly';

// 模拟项目列表
const mockProjects = [
  { id: '1', name: '深圳市智慧城市大脑升级项目' },
  { id: '2', name: '前海综合交通枢纽规划咨询' },
  { id: '3', name: '东莞智能交通系统建设项目' },
  { id: '4', name: '珠海智慧园区综合管理平台' },
];

const ReportsWritePage: React.FC = () => {
  const [reportType, setReportType] = useState<ReportType>('weekly');
  const [period, setPeriod] = useState('');
  const [selectedProject, setSelectedProject] = useState('');
  const [summary, setSummary] = useState('');
  const [plan, setPlan] = useState('');
  const [workItems, setWorkItems] = useState<IWorkItem[]>([]);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [isSaveModalOpen, setIsSaveModalOpen] = useState(false);

  // 添加工作项
  const handleAddWorkItem = () => {
    setWorkItems([
      ...workItems,
      {
        id: Date.now().toString(),
        content: '',
        progress: '',
        status: 'in_progress',
      },
    ]);
  };

  // 更新工作项
  const handleUpdateWorkItem = (id: string, field: keyof IWorkItem, value: string) => {
    setWorkItems(workItems.map((item) =>
      item.id === id ? { ...item, [field]: value } : item
    ));
  };

  // 删除工作项
  const handleDeleteWorkItem = (id: string) => {
    setWorkItems(workItems.filter((item) => item.id !== id));
  };

  // 提交报告
  const handleSubmit = () => {
    logger.info('提交报告:', { reportType, period, selectedProject, summary, plan, workItems });
    setIsSubmitModalOpen(false);
    // 提交成功后清空表单或跳转
  };

  // 保存草稿
  const handleSave = () => {
    logger.info('保存草稿:', { reportType, period, selectedProject, summary, plan, workItems });
    setIsSaveModalOpen(false);
  };

  return (
    <div className="w-full space-y-6">
      {/* 页面标题 */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">填写报告</h1>
          <p className="text-sm text-muted-foreground mt-1">填写并提交工作周报或月报</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => setIsSaveModalOpen(true)}>
            <SaveIcon className="w-4 h-4 mr-2" />
            保存草稿
          </Button>
          <Button onClick={() => setIsSubmitModalOpen(true)}>
            <SendIcon className="w-4 h-4 mr-2" />
            提交报告
          </Button>
        </div>
      </div>

      {/* 报告基本信息 */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">报告类型：</span>
              <Tabs value={reportType} onValueChange={(v) => setReportType(v as ReportType)}>
                <TabsList>
                  <TabsTrigger value="weekly">周报</TabsTrigger>
                  <TabsTrigger value="monthly">月报</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">所属项目：</span>
              <Select value={selectedProject} onValueChange={setSelectedProject}>
                <SelectTrigger className="w-64">
                  <SelectValue placeholder="选择项目" />
                </SelectTrigger>
                <SelectContent>
                  {mockProjects.map((project) => (
                    <SelectItem key={project.id} value={project.id}>
                      {project.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">报告周期：</span>
              <div className="flex items-center gap-2">
                <CalendarIcon className="w-4 h-4 text-muted-foreground" />
                <Input
                  type={reportType === 'weekly' ? 'week' : 'month'}
                  value={period}
                  onChange={(e) => setPeriod(e.target.value)}
                  className="w-48"
                  placeholder={reportType === 'weekly' ? '选择周' : '选择月份'}
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 工作总结 */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">{reportType === 'weekly' ? '本周总结' : '本月总结'}</CardTitle>
        </CardHeader>
        <CardContent>
          <textarea
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            placeholder="请输入工作总结..."
            className="w-full min-h-[120px] p-3 rounded-md border border-input bg-background text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </CardContent>
      </Card>

      {/* 工作明细 */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base">工作明细</CardTitle>
          <Button variant="outline" size="sm" onClick={handleAddWorkItem}>
            <PlusIcon className="w-4 h-4 mr-1" />
            添加工作项
          </Button>
        </CardHeader>
        <CardContent>
          {workItems.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <FileTextIcon className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>暂无工作项，点击"添加工作项"按钮添加</p>
            </div>
          ) : (
            <div className="space-y-4">
              {workItems.map((item, index) => (
                <div key={item.id} className="p-4 border rounded-lg bg-muted/50">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium">工作项 {index + 1}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-destructive hover:text-destructive"
                      onClick={() => handleDeleteWorkItem(item.id)}
                    >
                      删除
                    </Button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="md:col-span-2">
                      <label className="text-xs text-muted-foreground mb-1 block">工作内容</label>
                      <Input
                        value={item.content}
                        onChange={(e) => handleUpdateWorkItem(item.id, 'content', e.target.value)}
                        placeholder="请输入工作内容"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-muted-foreground mb-1 block">状态</label>
                      <Select
                        value={item.status}
                        onValueChange={(v) => handleUpdateWorkItem(item.id, 'status', v)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="选择状态" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="completed">已完成</SelectItem>
                          <SelectItem value="in_progress">进行中</SelectItem>
                          <SelectItem value="pending">待开始</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="md:col-span-3">
                      <label className="text-xs text-muted-foreground mb-1 block">完成进度</label>
                      <Input
                        value={item.progress}
                        onChange={(e) => handleUpdateWorkItem(item.id, 'progress', e.target.value)}
                        placeholder="请输入完成进度说明"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* 工作计划 */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">{reportType === 'weekly' ? '下周计划' : '下月计划'}</CardTitle>
        </CardHeader>
        <CardContent>
          <textarea
            value={plan}
            onChange={(e) => setPlan(e.target.value)}
            placeholder={`请输入${reportType === 'weekly' ? '下周' : '下月'}工作计划...`}
            className="w-full min-h-[120px] p-3 rounded-md border border-input bg-background text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </CardContent>
      </Card>

      {/* 提交确认弹窗 */}
      <Dialog open={isSubmitModalOpen} onOpenChange={setIsSubmitModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>确认提交</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <p className="text-sm text-muted-foreground">
              您即将提交{reportType === 'weekly' ? '周报' : '月报'}，提交后不可修改，是否确认？
            </p>
            <div className="mt-4 p-3 bg-muted rounded space-y-2">
              <p className="text-sm"><strong>报告周期：</strong>{period || '未选择'}</p>
              <p className="text-sm"><strong>所属项目：</strong>{mockProjects.find(p => p.id === selectedProject)?.name || '未选择'}</p>
              <p className="text-sm"><strong>工作项数量：</strong>{workItems.length} 项</p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsSubmitModalOpen(false)}>
              取消
            </Button>
            <Button onClick={handleSubmit}>确认提交</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* 保存草稿确认弹窗 */}
      <Dialog open={isSaveModalOpen} onOpenChange={setIsSaveModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>保存草稿</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <p className="text-sm text-muted-foreground">确定要保存当前报告为草稿吗？</p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsSaveModalOpen(false)}>
              取消
            </Button>
            <Button onClick={handleSave}>保存</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ReportsWritePage;
