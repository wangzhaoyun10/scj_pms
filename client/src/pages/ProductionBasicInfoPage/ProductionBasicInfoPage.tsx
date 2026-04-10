import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Building2Icon,
  CalendarIcon,
  UserIcon,
  DollarSignIcon,
  FileTextIcon,
  EditIcon,
  SaveIcon,
  XIcon,
} from 'lucide-react';

interface IProjectBasicInfo {
  id: string;
  name: string;
  code: string;
  type: string;
  customer: string;
  manager: string;
  department: string;
  status: string;
  startDate: string;
  endDate: string;
  budget: number;
  cost: number;
  progress: number;
  description: string;
  address: string;
  contact: string;
  phone: string;
}

const ProductionBasicInfoPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [projectInfo, setProjectInfo] = useState<IProjectBasicInfo>({
    id: '1',
    name: '智慧园区综合集成项目',
    code: 'P2024001',
    type: 'integration',
    customer: '深圳市智慧城市管理局',
    manager: '张伟',
    department: '系统集成部',
    status: 'in_progress',
    startDate: '2024-01-15',
    endDate: '2024-12-31',
    budget: 5800,
    cost: 2500,
    progress: 65,
    description: '本项目旨在建设智慧园区综合管理平台，集成安防监控、智能门禁、停车管理、环境监测等多个子系统，实现园区智能化管理。',
    address: '深圳市南山区科技园',
    contact: '李经理',
    phone: '13800138000',
  });

  const [editForm, setEditForm] = useState({ ...projectInfo });

  useEffect(() => {
    // 加载项目数据
    const savedProject = localStorage.getItem('__global_pms_currentProject');
    if (savedProject) {
      const project = JSON.parse(savedProject);
      setProjectInfo(prev => ({
        ...prev,
        id: project.id,
        name: project.name,
      }));
    }
  }, [id]);

  const handleEdit = () => {
    setEditForm({ ...projectInfo });
    setIsEditing(true);
  };

  const handleSave = () => {
    setProjectInfo({ ...editForm });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  const statusMap: Record<string, { label: string; color: 'blue' | 'emerald' | 'orange' | 'red' }> = {
    in_progress: { label: '进行中', color: 'blue' },
    completed: { label: '已完成', color: 'emerald' },
    pending: { label: '待启动', color: 'orange' },
    suspended: { label: '已暂停', color: 'red' },
  };

  const typeMap: Record<string, string> = {
    software: '软件开发',
    hardware: '硬件采购',
    engineering: '工程建设',
    integration: '系统集成',
    planning: '规划设计',
    design: '设计咨询',
  };

  return (
    <div className="w-full space-y-6">
      {/* 页面标题 */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">项目基本信息</h1>
          <p className="text-sm text-muted-foreground mt-1">查看和编辑项目基本信息</p>
        </div>
        <div className="flex items-center gap-2">
          {isEditing ? (
            <>
              <Button variant="outline" onClick={handleCancel}>
                <XIcon className="w-4 h-4 mr-2" />
                取消
              </Button>
              <Button onClick={handleSave}>
                <SaveIcon className="w-4 h-4 mr-2" />
                保存
              </Button>
            </>
          ) : (
            <Button onClick={handleEdit}>
              <EditIcon className="w-4 h-4 mr-2" />
              编辑
            </Button>
          )}
        </div>
      </div>

      {/* 项目概览卡片 */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">项目概览</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center">
                <Building2Icon className="w-8 h-8 text-primary" />
              </div>
              <div>
                {isEditing ? (
                  <Input
                    value={editForm.name}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    className="text-xl font-bold mb-1"
                  />
                ) : (
                  <h2 className="text-xl font-bold">{projectInfo.name}</h2>
                )}
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <span>项目编号：{projectInfo.code}</span>
                  <Badge color={statusMap[projectInfo.status]?.color || 'blue'}>
                    {statusMap[projectInfo.status]?.label || projectInfo.status}
                  </Badge>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-primary">{projectInfo.progress}%</div>
              <div className="text-sm text-muted-foreground">整体进度</div>
              <Progress value={projectInfo.progress} className="w-32 mt-2" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 基本信息 */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">基本信息</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* 项目名称 */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">项目名称</label>
              {isEditing ? (
                <Input
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                />
              ) : (
                <div className="text-sm font-medium">{projectInfo.name}</div>
              )}
            </div>

            {/* 项目编号 */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">项目编号</label>
              <div className="text-sm font-medium">{projectInfo.code}</div>
            </div>

            {/* 项目类型 */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">项目类型</label>
              {isEditing ? (
                <Select
                  value={editForm.type}
                  onValueChange={(v) => setEditForm({ ...editForm, type: v })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="选择类型" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="software">软件开发</SelectItem>
                    <SelectItem value="hardware">硬件采购</SelectItem>
                    <SelectItem value="engineering">工程建设</SelectItem>
                    <SelectItem value="integration">系统集成</SelectItem>
                    <SelectItem value="planning">规划设计</SelectItem>
                    <SelectItem value="design">设计咨询</SelectItem>
                  </SelectContent>
                </Select>
              ) : (
                <div className="text-sm font-medium">{typeMap[projectInfo.type] || projectInfo.type}</div>
              )}
            </div>

            {/* 客户名称 */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                <Building2Icon className="w-3 h-3" />
                客户名称
              </label>
              {isEditing ? (
                <Input
                  value={editForm.customer}
                  onChange={(e) => setEditForm({ ...editForm, customer: e.target.value })}
                />
              ) : (
                <div className="text-sm font-medium">{projectInfo.customer}</div>
              )}
            </div>

            {/* 项目经理 */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                <UserIcon className="w-3 h-3" />
                项目经理
              </label>
              {isEditing ? (
                <Input
                  value={editForm.manager}
                  onChange={(e) => setEditForm({ ...editForm, manager: e.target.value })}
                />
              ) : (
                <div className="text-sm font-medium">{projectInfo.manager}</div>
              )}
            </div>

            {/* 所属部门 */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">所属部门</label>
              {isEditing ? (
                <Input
                  value={editForm.department}
                  onChange={(e) => setEditForm({ ...editForm, department: e.target.value })}
                />
              ) : (
                <div className="text-sm font-medium">{projectInfo.department}</div>
              )}
            </div>

            {/* 开始日期 */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                <CalendarIcon className="w-3 h-3" />
                开始日期
              </label>
              {isEditing ? (
                <Input
                  type="date"
                  value={editForm.startDate}
                  onChange={(e) => setEditForm({ ...editForm, startDate: e.target.value })}
                />
              ) : (
                <div className="text-sm font-medium">{projectInfo.startDate}</div>
              )}
            </div>

            {/* 结束日期 */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                <CalendarIcon className="w-3 h-3" />
                结束日期
              </label>
              {isEditing ? (
                <Input
                  type="date"
                  value={editForm.endDate}
                  onChange={(e) => setEditForm({ ...editForm, endDate: e.target.value })}
                />
              ) : (
                <div className="text-sm font-medium">{projectInfo.endDate}</div>
              )}
            </div>

            {/* 项目状态 */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">项目状态</label>
              {isEditing ? (
                <Select
                  value={editForm.status}
                  onValueChange={(v) => setEditForm({ ...editForm, status: v })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="选择状态" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="in_progress">进行中</SelectItem>
                    <SelectItem value="completed">已完成</SelectItem>
                    <SelectItem value="pending">待启动</SelectItem>
                    <SelectItem value="suspended">已暂停</SelectItem>
                  </SelectContent>
                </Select>
              ) : (
                <div className="text-sm font-medium">
                  <Badge color={statusMap[projectInfo.status]?.color || 'blue'}>
                    {statusMap[projectInfo.status]?.label || projectInfo.status}
                  </Badge>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 财务信息 */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <DollarSignIcon className="w-4 h-4" />
            财务信息
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* 项目预算 */}
            <div className="p-4 rounded-lg bg-muted/50">
              <div className="text-sm text-muted-foreground mb-1">项目预算</div>
              {isEditing ? (
                <Input
                  type="number"
                  value={editForm.budget}
                  onChange={(e) => setEditForm({ ...editForm, budget: Number(e.target.value) })}
                  className="text-xl font-bold"
                />
              ) : (
                <div className="text-xl font-bold text-primary">{projectInfo.budget.toFixed(2)} 万元</div>
              )}
            </div>

            {/* 已发生成本 */}
            <div className="p-4 rounded-lg bg-muted/50">
              <div className="text-sm text-muted-foreground mb-1">已发生成本</div>
              <div className="text-xl font-bold text-destructive">{projectInfo.cost.toFixed(2)} 万元</div>
            </div>

            {/* 剩余预算 */}
            <div className="p-4 rounded-lg bg-muted/50">
              <div className="text-sm text-muted-foreground mb-1">剩余预算</div>
              <div className="text-xl font-bold text-success">{(projectInfo.budget - projectInfo.cost).toFixed(2)} 万元</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 项目描述 */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <FileTextIcon className="w-4 h-4" />
            项目描述
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isEditing ? (
            <textarea
              value={editForm.description}
              onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
              className="w-full min-h-[120px] p-3 rounded-md border border-input bg-background text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring"
              placeholder="请输入项目描述..."
            />
          ) : (
            <div className="text-sm text-muted-foreground leading-relaxed">
              {projectInfo.description}
            </div>
          )}
        </CardContent>
      </Card>

      {/* 联系信息 */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">联系信息</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* 项目地址 */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">项目地址</label>
              {isEditing ? (
                <Input
                  value={editForm.address}
                  onChange={(e) => setEditForm({ ...editForm, address: e.target.value })}
                />
              ) : (
                <div className="text-sm font-medium">{projectInfo.address}</div>
              )}
            </div>

            {/* 联系人 */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">联系人</label>
              {isEditing ? (
                <Input
                  value={editForm.contact}
                  onChange={(e) => setEditForm({ ...editForm, contact: e.target.value })}
                />
              ) : (
                <div className="text-sm font-medium">{projectInfo.contact}</div>
              )}
            </div>

            {/* 联系电话 */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">联系电话</label>
              {isEditing ? (
                <Input
                  value={editForm.phone}
                  onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                />
              ) : (
                <div className="text-sm font-medium">{projectInfo.phone}</div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProductionBasicInfoPage;
