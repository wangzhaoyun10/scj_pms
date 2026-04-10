import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table } from '@lark-apaas/client-toolkit/antd-table';
import {
  FileTextIcon,
  DollarSignIcon,
  TrendingDownIcon,
  PlusIcon,
  DownloadIcon,
  CheckCircleIcon,
  ClockIcon,
  AlertCircleIcon,
} from 'lucide-react';

// 合同数据
const contractData = [
  {
    id: 'HT-2024-001',
    name: '深圳市智慧城市大脑升级项目合同',
    amount: 12000000,
    signDate: '2024-01-15',
    status: 'signed',
    party: '深圳市政务服务数据管理局',
  },
  {
    id: 'HT-2024-002',
    name: '交通规划咨询服务合同',
    amount: 2800000,
    signDate: '2024-02-20',
    status: 'signed',
    party: '深圳市交通运输局',
  },
  {
    id: 'HT-2024-003',
    name: '软件开发服务合同',
    amount: 5600000,
    signDate: '2024-03-10',
    status: 'draft',
    party: '深圳市地铁集团',
  },
  {
    id: 'HT-2024-004',
    name: '系统集成项目合同',
    amount: 8900000,
    signDate: '2024-04-05',
    status: 'reviewing',
    party: '深圳市公安局交通警察局',
  },
];

// 开票申请数据
const invoiceData = [
  {
    id: 'KP-2024-001',
    contractName: '深圳市智慧城市大脑升级项目合同',
    amount: 3600000,
    applyDate: '2024-02-01',
    status: 'approved',
    invoiceNo: '044002400111',
  },
  {
    id: 'KP-2024-002',
    contractName: '交通规划咨询服务合同',
    amount: 840000,
    applyDate: '2024-03-15',
    status: 'pending',
    invoiceNo: '-',
  },
  {
    id: 'KP-2024-003',
    contractName: '深圳市智慧城市大脑升级项目合同',
    amount: 2400000,
    applyDate: '2024-05-01',
    status: 'approved',
    invoiceNo: '044002400156',
  },
];

// 回款数据
const paymentData = [
  {
    id: 'HK-2024-001',
    contractName: '深圳市智慧城市大脑升级项目合同',
    amount: 3600000,
    receiveDate: '2024-02-15',
    status: 'received',
    payer: '深圳市政务服务数据管理局',
  },
  {
    id: 'HK-2024-002',
    contractName: '交通规划咨询服务合同',
    amount: 840000,
    receiveDate: '2024-04-10',
    status: 'pending',
    payer: '深圳市交通运输局',
  },
];

// 成本预算执行数据
const costBudgetData = [
  {
    category: '人工成本',
    budget: 4500000,
    actual: 3890000,
    remaining: 610000,
    rate: 86.4,
  },
  {
    category: '采购成本',
    budget: 3200000,
    actual: 2980000,
    remaining: 220000,
    rate: 93.1,
  },
  {
    category: '报销成本',
    budget: 1200000,
    actual: 1350000,
    remaining: -150000,
    rate: 112.5,
  },
  {
    category: '其他成本',
    budget: 800000,
    actual: 520000,
    remaining: 280000,
    rate: 65.0,
  },
];

const ProjectFinancePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('contract');

  // 合同表格列
  const contractColumns = [
    {
      title: '合同编号',
      dataIndex: 'id',
      key: 'id',
      width: 140,
    },
    {
      title: '合同名称',
      dataIndex: 'name',
      key: 'name',
      render: (text: string) => <span className="font-medium">{text}</span>,
    },
    {
      title: '合同金额',
      dataIndex: 'amount',
      key: 'amount',
      width: 150,
      render: (amount: number) => (
        <span className="font-medium">¥{(amount / 10000).toFixed(2)}万</span>
      ),
    },
    {
      title: '签订日期',
      dataIndex: 'signDate',
      key: 'signDate',
      width: 120,
    },
    {
      title: '甲方单位',
      dataIndex: 'party',
      key: 'party',
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status: string) => {
        const statusMap: Record<string, { label: string; variant: 'default' | 'secondary' | 'warning' | 'success' }> = {
          signed: { label: '已签订', variant: 'success' },
          draft: { label: '草稿', variant: 'secondary' },
          reviewing: { label: '审核中', variant: 'warning' },
        };
        const { label, variant } = statusMap[status] || { label: status, variant: 'default' };
        return <Badge color={variant === 'success' ? 'emerald' : variant === 'warning' ? 'orange' : 'neutral'}>{label}</Badge>;
      },
    },
    {
      title: '操作',
      key: 'action',
      width: 120,
      render: () => (
        <div className="flex gap-2">
          <Button variant="ghost" size="sm">查看</Button>
          <Button variant="ghost" size="sm">下载</Button>
        </div>
      ),
    },
  ];

  // 开票表格列
  const invoiceColumns = [
    {
      title: '申请编号',
      dataIndex: 'id',
      key: 'id',
      width: 140,
    },
    {
      title: '关联合同',
      dataIndex: 'contractName',
      key: 'contractName',
    },
    {
      title: '开票金额',
      dataIndex: 'amount',
      key: 'amount',
      width: 150,
      render: (amount: number) => (
        <span className="font-medium">¥{(amount / 10000).toFixed(2)}万</span>
      ),
    },
    {
      title: '申请日期',
      dataIndex: 'applyDate',
      key: 'applyDate',
      width: 120,
    },
    {
      title: '发票号码',
      dataIndex: 'invoiceNo',
      key: 'invoiceNo',
      width: 140,
      render: (no: string) => no === '-' ? <span className="text-muted-foreground">-</span> : no,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status: string) => {
        const statusMap: Record<string, { label: string; color: 'emerald' | 'orange' | 'blue' }> = {
          approved: { label: '已开票', color: 'emerald' },
          pending: { label: '待审核', color: 'orange' },
        };
        const { label, color } = statusMap[status] || { label: status, color: 'blue' };
        return <Badge color={color}>{label}</Badge>;
      },
    },
  ];

  // 回款表格列
  const paymentColumns = [
    {
      title: '回款编号',
      dataIndex: 'id',
      key: 'id',
      width: 140,
    },
    {
      title: '关联合同',
      dataIndex: 'contractName',
      key: 'contractName',
    },
    {
      title: '回款金额',
      dataIndex: 'amount',
      key: 'amount',
      width: 150,
      render: (amount: number) => (
        <span className="font-medium text-success">¥{(amount / 10000).toFixed(2)}万</span>
      ),
    },
    {
      title: '回款日期',
      dataIndex: 'receiveDate',
      key: 'receiveDate',
      width: 120,
    },
    {
      title: '付款方',
      dataIndex: 'payer',
      key: 'payer',
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status: string) => {
        const statusMap: Record<string, { label: string; color: 'emerald' | 'orange' }> = {
          received: { label: '已到账', color: 'emerald' },
          pending: { label: '待回款', color: 'orange' },
        };
        const { label, color } = statusMap[status] || { label: status, color: 'emerald' };
        return <Badge color={color}>{label}</Badge>;
      },
    },
  ];

  // 成本预算表格列
  const costColumns = [
    {
      title: '成本类别',
      dataIndex: 'category',
      key: 'category',
      render: (text: string) => <span className="font-medium">{text}</span>,
    },
    {
      title: '预算金额',
      dataIndex: 'budget',
      key: 'budget',
      width: 150,
      render: (amount: number) => (
        <span>¥{(amount / 10000).toFixed(2)}万</span>
      ),
    },
    {
      title: '实际发生',
      dataIndex: 'actual',
      key: 'actual',
      width: 150,
      render: (amount: number) => (
        <span>¥{(amount / 10000).toFixed(2)}万</span>
      ),
    },
    {
      title: '预算剩余',
      dataIndex: 'remaining',
      key: 'remaining',
      width: 150,
      render: (amount: number) => (
        <span className={amount < 0 ? 'text-destructive font-medium' : ''}>
          ¥{(amount / 10000).toFixed(2)}万
        </span>
      ),
    },
    {
      title: '执行率',
      dataIndex: 'rate',
      key: 'rate',
      width: 120,
      render: (rate: number) => (
        <div className="flex items-center gap-2">
          <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full ${rate > 100 ? 'bg-destructive' : rate > 90 ? 'bg-warning' : 'bg-success'}`}
              style={{ width: `${Math.min(rate, 100)}%` }}
            />
          </div>
          <span className={`text-sm ${rate > 100 ? 'text-destructive' : ''}`}>{rate.toFixed(1)}%</span>
        </div>
      ),
    },
  ];

  // 计算汇总数据
  const totalContractAmount = contractData.filter(c => c.status === 'signed').reduce((sum, c) => sum + c.amount, 0);
  const totalInvoiced = invoiceData.filter(i => i.status === 'approved').reduce((sum, i) => sum + i.amount, 0);
  const totalReceived = paymentData.filter(p => p.status === 'received').reduce((sum, p) => sum + p.amount, 0);
  const totalBudget = costBudgetData.reduce((sum, c) => sum + c.budget, 0);
  const totalActualCost = costBudgetData.reduce((sum, c) => sum + c.actual, 0);

  return (
    <div className="w-full space-y-6">

      {/* 页面标题 */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">合同与财务</h1>
          <p className="text-sm text-muted-foreground mt-1">项目合同签订、收入回款及成本预算管理</p>
        </div>
        <Button>
          <PlusIcon className="w-4 h-4 mr-2" />
          新增合同
        </Button>
      </div>

      {/* 财务概览卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">合同总额</p>
                <p className="text-2xl font-bold mt-1">¥{(totalContractAmount / 10000).toFixed(2)}万</p>
              </div>
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <FileTextIcon className="w-5 h-5 text-primary" />
              </div>
            </div>
            <div className="mt-3 flex items-center text-xs text-muted-foreground">
              <span>已签合同 {contractData.filter(c => c.status === 'signed').length} 份</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">已开票金额</p>
                <p className="text-2xl font-bold mt-1">¥{(totalInvoiced / 10000).toFixed(2)}万</p>
              </div>
              <div className="w-10 h-10 bg-info/10 rounded-lg flex items-center justify-center">
                <ClockIcon className="w-5 h-5 text-info" />
              </div>
            </div>
            <div className="mt-3 flex items-center text-xs text-muted-foreground">
              <span>开票率 {((totalInvoiced / totalContractAmount) * 100).toFixed(1)}%</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">已回款金额</p>
                <p className="text-2xl font-bold text-success mt-1">¥{(totalReceived / 10000).toFixed(2)}万</p>
              </div>
              <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                <DollarSignIcon className="w-5 h-5 text-success" />
              </div>
            </div>
            <div className="mt-3 flex items-center text-xs">
              <span className="text-muted-foreground">回款率 </span>
              <span className="text-success ml-1">{((totalReceived / totalContractAmount) * 100).toFixed(1)}%</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">预算执行</p>
                <p className="text-2xl font-bold mt-1">¥{(totalActualCost / 10000).toFixed(2)}万</p>
              </div>
              <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center">
                <TrendingDownIcon className="w-5 h-5 text-warning" />
              </div>
            </div>
            <div className="mt-3 flex items-center text-xs text-muted-foreground">
              <span>预算使用率 {((totalActualCost / totalBudget) * 100).toFixed(1)}%</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 主内容区 */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3 lg:w-auto">
          <TabsTrigger value="contract" className="flex items-center gap-2">
            <FileTextIcon className="w-4 h-4" />
            合同管理
          </TabsTrigger>
          <TabsTrigger value="income" className="flex items-center gap-2">
            <DollarSignIcon className="w-4 h-4" />
            收入管理
          </TabsTrigger>
          <TabsTrigger value="cost" className="flex items-center gap-2">
            <TrendingDownIcon className="w-4 h-4" />
            成本管理
          </TabsTrigger>
        </TabsList>

        {/* 合同管理 */}
        <TabsContent value="contract" className="space-y-4">
          <Card>
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                  <FileTextIcon className="w-5 h-5 text-primary" />
                  合同签订列表
                </CardTitle>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <DownloadIcon className="w-4 h-4 mr-2" />
                    导出
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table
                columns={contractColumns}
                dataSource={contractData}
                rowKey="id"
                pagination={{ pageSize: 10 }}
              />
            </CardContent>
          </Card>
        </TabsContent>

        {/* 收入管理 */}
        <TabsContent value="income" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* 开票申请 */}
            <Card>
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-semibold flex items-center gap-2">
                    <ClockIcon className="w-5 h-5 text-info" />
                    开票申请
                  </CardTitle>
                  <Button size="sm">
                    <PlusIcon className="w-4 h-4 mr-2" />
                    申请开票
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <Table
                  columns={invoiceColumns}
                  dataSource={invoiceData}
                  rowKey="id"
                  pagination={{ pageSize: 5 }}
                />
              </CardContent>
            </Card>

            {/* 回款认领 */}
            <Card>
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-semibold flex items-center gap-2">
                    <CheckCircleIcon className="w-5 h-5 text-success" />
                    回款记录
                  </CardTitle>
                  <Button size="sm" variant="outline">
                    认领回款
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <Table
                  columns={paymentColumns}
                  dataSource={paymentData}
                  rowKey="id"
                  pagination={{ pageSize: 5 }}
                />
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* 成本管理 */}
        <TabsContent value="cost" className="space-y-4">
          <Card>
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                  <TrendingDownIcon className="w-5 h-5 text-warning" />
                  预算 vs 实际对比
                </CardTitle>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-success" />
                    <span className="text-muted-foreground">正常</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-warning" />
                    <span className="text-muted-foreground">预警 (&gt;90%)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-destructive" />
                    <span className="text-muted-foreground">超支</span>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table
                columns={costColumns}
                dataSource={costBudgetData}
                rowKey="category"
                pagination={false}
              />
              
              {/* 汇总行 */}
              <div className="mt-4 pt-4 border-t flex items-center justify-between text-sm">
                <span className="font-medium">合计</span>
                <div className="flex gap-8">
                  <span>预算: <strong>¥{(totalBudget / 10000).toFixed(2)}万</strong></span>
                  <span>实际: <strong className={totalActualCost > totalBudget ? 'text-destructive' : ''}>¥{(totalActualCost / 10000).toFixed(2)}万</strong></span>
                  <span>剩余: <strong className={totalBudget - totalActualCost < 0 ? 'text-destructive' : 'text-success'}>¥{((totalBudget - totalActualCost) / 10000).toFixed(2)}万</strong></span>
                  <span>总执行率: <strong>{((totalActualCost / totalBudget) * 100).toFixed(1)}%</strong></span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 成本预警提示 */}
          {costBudgetData.some(c => c.remaining < 0) && (
            <div className="flex items-start gap-3 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
              <AlertCircleIcon className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-destructive">成本超支警告</p>
                <p className="text-sm text-destructive/80 mt-1">
                  报销成本类别已超出预算 ¥15万，请尽快调整支出计划或申请预算调整。
                </p>
              </div>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ProjectFinancePage;