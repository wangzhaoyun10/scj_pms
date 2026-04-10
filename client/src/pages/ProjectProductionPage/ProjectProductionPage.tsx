import React from 'react';
import { useParams } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  FolderKanbanIcon,
  ArrowRightIcon,
} from 'lucide-react';

const ProjectProductionPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  return (
    <div className="w-full h-[calc(100vh-120px)] flex items-center justify-center">
      <Card className="w-full max-w-lg mx-auto">
        <CardHeader className="pb-4">
          <CardTitle className="text-xl font-semibold flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <FolderKanbanIcon className="w-6 h-6 text-primary" />
            </div>
            生产管理
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-muted-foreground">
            生产管理包含项目执行过程中的各项功能，请通过左侧菜单选择具体模块：
          </p>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <ArrowRightIcon className="w-4 h-4 text-primary" />
              <span><strong>项目基本信息</strong> - 查看和管理项目详情</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <ArrowRightIcon className="w-4 h-4 text-primary" />
              <span><strong>里程碑计划</strong> - 管理WBS里程碑进度</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <ArrowRightIcon className="w-4 h-4 text-primary" />
              <span><strong>人工预算</strong> - 管理人力资源预算</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <ArrowRightIcon className="w-4 h-4 text-primary" />
              <span><strong>采购预算</strong> - 管理物料采购预算</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <ArrowRightIcon className="w-4 h-4 text-primary" />
              <span><strong>费用预算</strong> - 管理项目费用预算</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <ArrowRightIcon className="w-4 h-4 text-primary" />
              <span><strong>项目文档</strong> - 管理项目文档资料</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProjectProductionPage;
