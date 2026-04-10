import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table } from '@lark-apaas/client-toolkit/antd-table';
import type { TableProps } from '@lark-apaas/client-toolkit/antd-table';
import {
  PlusIcon,
  UsersIcon,
  DownloadIcon,
  RefreshCwIcon,
  UploadIcon,
} from 'lucide-react';

interface LaborBudgetItem {
  id: string;
  level: string;
  source: 'own' | 'outsourced';
  budgetDays: number;
  budgetAmount: number;
  currentDays: number;
  currentAmount: number;
}

const laborBudgetData: LaborBudgetItem[] = [
  { id: '1', level: 'G7', source: 'own', budgetDays: 120, budgetAmount: 18.00, currentDays: 80, currentAmount: 12.00 },
  { id: '2', level: 'G6', source: 'own', budgetDays: 200, budgetAmount: 40.00, currentDays: 150, currentAmount: 30.00 },
  { id: '3', level: 'G5', source: 'own', budgetDays: 150, budgetAmount: 37.50, currentDays: 100, currentAmount: 25.00 },
  { id: '4', level: 'G4', source: 'own', budgetDays: 80, budgetAmount: 24.00, currentDays: 50, currentAmount: 15.00 },
  { id: '5', level: 'G7', source: 'outsourced', budgetDays: 60, budgetAmount: 9.00, currentDays: 40, currentAmount: 6.00 },
  { id: '6', level: 'G6', source: 'outsourced', budgetDays: 100, budgetAmount: 20.00, currentDays: 70, currentAmount: 14.00 },
];

const ProductionLaborBudgetPage: React.FC = () => {
  const columns: TableProps['columns'] = [
    {
      title: '序号',
      key: 'index',
      width: 60,
      render: (_: unknown, __: unknown, index: number) => index + 1,
    },
    {
      title: '级别',
      dataIndex: 'level',
      key: 'level',
      width: 80,
      render: (level: string) => (
        <span className="font-medium">{level}</span>
      ),
    },
    {
      title: '来源',
      dataIndex: 'source',
      key: 'source',
      width: 100,
      render: (source: string) => (
        <Badge color={source === 'own' ? 'blue' : 'emerald'}>
          {source === 'own' ? '自有' : '外包'}
        </Badge>
      ),
    },
    {
      title: '预算（人天）',
      dataIndex: 'budgetDays',
      key: 'budgetDays',
      width: 120,
      align: 'right' as const,
    },
    {
      title: '预算（金额）',
      dataIndex: 'budgetAmount',
      key: 'budgetAmount',
      width: 120,
      align: 'right' as const,
      render: (value: number) => `${value.toFixed(2)}万`,
    },
    {
      title: '当前累计（人天）',
      dataIndex: 'currentDays',
      key: 'currentDays',
      width: 140,
      align: 'right' as const,
    },
    {
      title: '当前累计（金额）',
      dataIndex: 'currentAmount',
      key: 'currentAmount',
      width: 140,
      align: 'right' as const,
      render: (value: number) => `${value.toFixed(2)}万`,
    },
    {
      title: '执行率',
      key: 'executionRate',
      width: 100,
      align: 'right' as const,
      render: (_: unknown, record: LaborBudgetItem) => {
        const rate = (record.currentDays / record.budgetDays) * 100;
        return (
          <span className={rate > 100 ? 'text-destructive font-medium' : ''}>
            {rate.toFixed(1)}%
          </span>
        );
      },
    },
  ];

  // 统计
  const totalBudgetDays = laborBudgetData.reduce((sum, item) => sum + item.budgetDays, 0);
  const totalBudgetAmount = laborBudgetData.reduce((sum, item) => sum + item.budgetAmount, 0);
  const totalCurrentDays = laborBudgetData.reduce((sum, item) => sum + item.currentDays, 0);
  const totalCurrentAmount = laborBudgetData.reduce((sum, item) => sum + item.currentAmount, 0);
  const ownBudget = laborBudgetData.filter(item => item.source === 'own').reduce((sum, item) => sum + item.budgetAmount, 0);
  const outsourcedBudget = laborBudgetData.filter(item => item.source === 'outsourced').reduce((sum, item) => sum + item.budgetAmount, 0);

  return (
    <>

      <div className="w-full space-y-6">
        {/* 页面标题 */}
        <section className="w-full">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">人工预算</h1>
              <p className="text-sm text-muted-foreground mt-1">
                管理项目人工资源预算及执行情况
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="gap-1">
                <RefreshCwIcon className="w-4 h-4" />
                刷新
              </Button>
              <Button variant="outline" size="sm" className="gap-1">
                <UploadIcon className="w-4 h-4" />
                导入
              </Button>
              <Button variant="outline" size="sm" className="gap-1">
                <DownloadIcon className="w-4 h-4" />
                导出
              </Button>
              <Button size="sm" className="gap-1">
                <PlusIcon className="w-4 h-4" />
                新增预算
              </Button>
            </div>
          </div>
        </section>

        {/* 统计卡片 */}
        <section className="w-full grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="kpi-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground">预算总额</p>
                  <p className="text-xl font-bold text-foreground">{totalBudgetAmount.toFixed(2)}万</p>
                  <p className="text-xs text-muted-foreground mt-1">{totalBudgetDays}人天</p>
                </div>
                <div className="p-3 bg-primary/10 rounded-lg">
                  <UsersIcon className="w-5 h-5 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="kpi-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground">当前累计</p>
                  <p className="text-xl font-bold text-foreground">{totalCurrentAmount.toFixed(2)}万</p>
                  <p className="text-xs text-muted-foreground mt-1">{totalCurrentDays}人天</p>
                </div>
                <div className="p-3 bg-info/10 rounded-lg">
                  <UsersIcon className="w-5 h-5 text-info" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="kpi-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground">自有预算</p>
                  <p className="text-xl font-bold text-foreground">{ownBudget.toFixed(2)}万</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {laborBudgetData.filter(item => item.source === 'own').reduce((sum, item) => sum + item.budgetDays, 0)}人天
                  </p>
                </div>
                <div className="p-3 bg-success/10 rounded-lg">
                  <UsersIcon className="w-5 h-5 text-success" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="kpi-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground">外包预算</p>
                  <p className="text-xl font-bold text-foreground">{outsourcedBudget.toFixed(2)}万</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {laborBudgetData.filter(item => item.source === 'outsourced').reduce((sum, item) => sum + item.budgetDays, 0)}人天
                  </p>
                </div>
                <div className="p-3 bg-warning/10 rounded-lg">
                  <UsersIcon className="w-5 h-5 text-warning" />
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* 人工预算表格 */}
        <section className="w-full">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-semibold flex items-center gap-2">
                <UsersIcon className="w-4 h-4" />
                人工预算明细
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table
                columns={columns}
                dataSource={laborBudgetData}
                rowKey="id"
                pagination={false}
                scroll={{ x: 'max-content' }}
                size="small"
              />
              
              {/* 合计行 */}
              <div className="mt-4 pt-4 border-t border-border">
                <div className="grid grid-cols-8 gap-4 text-sm font-medium">
                  <div className="col-span-2">合计</div>
                  <div className="text-right">{totalBudgetDays}人天</div>
                  <div className="text-right">{totalBudgetAmount.toFixed(2)}万</div>
                  <div className="text-right">{totalCurrentDays}人天</div>
                  <div className="text-right">{totalCurrentAmount.toFixed(2)}万</div>
                  <div className="text-right">
                    {((totalCurrentDays / totalBudgetDays) * 100).toFixed(1)}%
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* 级别说明 */}
        <section className="w-full">
          <Card className="bg-muted/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                级别说明
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-2">
              <div className="flex flex-wrap gap-4">
                <span><strong>G7</strong> - 单位成本: 1500元/人天</span>
                <span><strong>G6</strong> - 单位成本: 2000元/人天</span>
                <span><strong>G5</strong> - 单位成本: 2500元/人天</span>
                <span><strong>G4</strong> - 单位成本: 3000元/人天</span>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </>
  );
};

export default ProductionLaborBudgetPage;
