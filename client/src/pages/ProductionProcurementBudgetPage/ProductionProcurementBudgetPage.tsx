import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table } from '@lark-apaas/client-toolkit/antd-table';
import type { TableProps } from '@lark-apaas/client-toolkit/antd-table';
import {
  PlusIcon,
  SearchIcon,
  DownloadIcon,
  UploadIcon,
  ShoppingCartIcon,
  DollarSignIcon,
  TrendingUpIcon,
  TrendingDownIcon,
  MoreHorizontalIcon,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import ReactECharts from 'echarts-for-react';

interface IProcurementItem {
  id: string;
  name: string;
  category: string;
  specification: string;
  unit: string;
  budgetQuantity: number;
  budgetUnitPrice: number;
  budgetAmount: number;
  actualQuantity: number;
  actualUnitPrice: number;
  actualAmount: number;
  remainingBudget: number;
  progress: number;
  status: 'pending' | 'purchasing' | 'partial' | 'completed';
  supplier?: string;
  purchaser: string;
  remark?: string;
}

const mockProcurementData: IProcurementItem[] = [
  {
    id: '1',
    name: '服务器设备',
    category: '硬件设备',
    specification: 'Dell R750',
    unit: '台',
    budgetQuantity: 10,
    budgetUnitPrice: 15,
    budgetAmount: 150,
    actualQuantity: 8,
    actualUnitPrice: 14.5,
    actualAmount: 116,
    remainingBudget: 34,
    progress: 80,
    status: 'partial',
    supplier: '戴尔科技',
    purchaser: '张三',
  },
  {
    id: '2',
    name: '网络交换机',
    category: '网络设备',
    specification: '华为 S5735-L48P',
    unit: '台',
    budgetQuantity: 20,
    budgetUnitPrice: 2.5,
    budgetAmount: 50,
    actualQuantity: 20,
    actualUnitPrice: 2.4,
    actualAmount: 48,
    remainingBudget: 2,
    progress: 100,
    status: 'completed',
    supplier: '华为技术',
    purchaser: '李四',
  },
  {
    id: '3',
    name: '监控摄像头',
    category: '安防设备',
    specification: '海康威视 DS-2CD2T87G2',
    unit: '个',
    budgetQuantity: 50,
    budgetUnitPrice: 0.35,
    budgetAmount: 17.5,
    actualQuantity: 30,
    actualUnitPrice: 0.32,
    actualAmount: 9.6,
    remainingBudget: 7.9,
    progress: 60,
    status: 'purchasing',
    supplier: '海康威视',
    purchaser: '王五',
  },
  {
    id: '4',
    name: '存储阵列',
    category: '存储设备',
    specification: '华为 OceanStor 2600',
    unit: '套',
    budgetQuantity: 2,
    budgetUnitPrice: 80,
    budgetAmount: 160,
    actualQuantity: 0,
    actualUnitPrice: 0,
    actualAmount: 0,
    remainingBudget: 160,
    progress: 0,
    status: 'pending',
    purchaser: '赵六',
  },
  {
    id: '5',
    name: 'UPS电源',
    category: '电源设备',
    specification: '山特 C3K',
    unit: '台',
    budgetQuantity: 15,
    budgetUnitPrice: 1.8,
    budgetAmount: 27,
    actualQuantity: 15,
    actualUnitPrice: 1.75,
    actualAmount: 26.25,
    remainingBudget: 0.75,
    progress: 100,
    status: 'completed',
    supplier: '山特电子',
    purchaser: '钱七',
  },
  {
    id: '6',
    name: '数据库软件授权',
    category: '软件许可',
    specification: 'Oracle 19C 企业版',
    unit: '套',
    budgetQuantity: 1,
    budgetUnitPrice: 45,
    budgetAmount: 45,
    actualQuantity: 1,
    actualUnitPrice: 42,
    actualAmount: 42,
    remainingBudget: 3,
    progress: 100,
    status: 'completed',
    supplier: '甲骨文',
    purchaser: '孙八',
  },
  {
    id: '7',
    name: '机柜',
    category: '机房设施',
    specification: '42U标准机柜',
    unit: '个',
    budgetQuantity: 8,
    budgetUnitPrice: 0.8,
    budgetAmount: 6.4,
    actualQuantity: 4,
    actualUnitPrice: 0.75,
    actualAmount: 3,
    remainingBudget: 3.4,
    progress: 50,
    status: 'purchasing',
    supplier: '图腾机柜',
    purchaser: '周九',
  },
  {
    id: '8',
    name: '防火墙',
    category: '安全设备',
    specification: '深信服 NGAF',
    unit: '台',
    budgetQuantity: 2,
    budgetUnitPrice: 25,
    budgetAmount: 50,
    actualQuantity: 1,
    actualUnitPrice: 24,
    actualAmount: 24,
    remainingBudget: 26,
    progress: 50,
    status: 'partial',
    supplier: '深信服科技',
    purchaser: '吴十',
  },
];

const categoryOptions = [
  { value: 'all', label: '全部类别' },
  { value: '硬件设备', label: '硬件设备' },
  { value: '网络设备', label: '网络设备' },
  { value: '安防设备', label: '安防设备' },
  { value: '存储设备', label: '存储设备' },
  { value: '软件许可', label: '软件许可' },
  { value: '机房设施', label: '机房设施' },
  { value: '安全设备', label: '安全设备' },
];

const statusMap: Record<string, { label: string; color: 'blue' | 'orange' | 'emerald' }> = {
  pending: { label: '待采购', color: 'blue' },
  purchasing: { label: '采购中', color: 'orange' },
  partial: { label: '部分到货', color: 'orange' },
  completed: { label: '已完成', color: 'emerald' },
};

const ProductionProcurementBudgetPage: React.FC = () => {
  const [searchText, setSearchText] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  // 统计数据
  const totalBudget = mockProcurementData.reduce((sum, item) => sum + item.budgetAmount, 0);
  const totalActual = mockProcurementData.reduce((sum, item) => sum + item.actualAmount, 0);
  const totalRemaining = mockProcurementData.reduce((sum, item) => sum + item.remainingBudget, 0);
  const overallProgress = totalBudget > 0 ? Math.round((totalActual / totalBudget) * 100) : 0;

  // 筛选数据
  const filteredData = mockProcurementData.filter((item) => {
    const matchSearch = item.name.toLowerCase().includes(searchText.toLowerCase()) ||
      item.specification.toLowerCase().includes(searchText.toLowerCase());
    const matchCategory = categoryFilter === 'all' || item.category === categoryFilter;
    return matchSearch && matchCategory;
  });

  // 表格列定义
  const columns: TableProps['columns'] = [
    {
      title: '采购项目',
      dataIndex: 'name',
      key: 'name',
      width: 150,
      fixed: 'left',
      render: (name: string) => (
        <div className="flex items-center gap-2">
          <ShoppingCartIcon className="w-4 h-4 text-primary" />
          <span className="font-medium">{name}</span>
        </div>
      ),
    },
    {
      title: '类别',
      dataIndex: 'category',
      key: 'category',
      width: 100,
    },
    {
      title: '规格型号',
      dataIndex: 'specification',
      key: 'specification',
      width: 180,
    },
    {
      title: '单位',
      dataIndex: 'unit',
      key: 'unit',
      width: 60,
      align: 'center',
    },
    {
      title: '预算数量',
      dataIndex: 'budgetQuantity',
      key: 'budgetQuantity',
      width: 90,
      align: 'right',
    },
    {
      title: '预算单价(万)',
      dataIndex: 'budgetUnitPrice',
      key: 'budgetUnitPrice',
      width: 110,
      align: 'right',
      render: (value: number) => value.toFixed(2),
    },
    {
      title: '预算金额(万)',
      dataIndex: 'budgetAmount',
      key: 'budgetAmount',
      width: 110,
      align: 'right',
      render: (value: number) => (
        <span className="font-medium">{value.toFixed(2)}</span>
      ),
    },
    {
      title: '实际数量',
      dataIndex: 'actualQuantity',
      key: 'actualQuantity',
      width: 90,
      align: 'right',
    },
    {
      title: '实际单价(万)',
      dataIndex: 'actualUnitPrice',
      key: 'actualUnitPrice',
      width: 110,
      align: 'right',
      render: (value: number) => value > 0 ? value.toFixed(2) : '-',
    },
    {
      title: '实际金额(万)',
      dataIndex: 'actualAmount',
      key: 'actualAmount',
      width: 110,
      align: 'right',
      render: (value: number) => (
        <span className={value > 0 ? 'text-primary font-medium' : ''}>
          {value > 0 ? value.toFixed(2) : '-'}
        </span>
      ),
    },
    {
      title: '剩余预算(万)',
      dataIndex: 'remainingBudget',
      key: 'remainingBudget',
      width: 120,
      align: 'right',
      render: (value: number) => (
        <span className={value < 0 ? 'text-destructive font-medium' : ''}>
          {value.toFixed(2)}
        </span>
      ),
    },
    {
      title: '执行进度',
      dataIndex: 'progress',
      key: 'progress',
      width: 120,
      render: (progress: number) => (
        <div className="flex items-center gap-2">
          <Progress value={progress} className="w-16 h-2" />
          <span className="text-xs text-muted-foreground w-8">{progress}%</span>
        </div>
      ),
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status: string) => (
        <Badge color={statusMap[status]?.color || 'blue'}>
          {statusMap[status]?.label || status}
        </Badge>
      ),
    },
    {
      title: '供应商',
      dataIndex: 'supplier',
      key: 'supplier',
      width: 120,
      render: (value: string) => value || '-',
    },
    {
      title: '采购人',
      dataIndex: 'purchaser',
      key: 'purchaser',
      width: 80,
    },
    {
      title: '操作',
      key: 'action',
      width: 80,
      fixed: 'right',
      render: () => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreHorizontalIcon className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>编辑</DropdownMenuItem>
            <DropdownMenuItem>查看详情</DropdownMenuItem>
            <DropdownMenuItem className="text-destructive">删除</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

  // 分类统计图表配置
  const categoryChartOption = {
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c}万 ({d}%)',
    },
    legend: {
      orient: 'vertical',
      right: 10,
      top: 'center',
      textStyle: { fontSize: 12 },
    },
    series: [
      {
        type: 'pie',
        radius: ['40%', '70%'],
        center: ['35%', '50%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 4,
          borderColor: '#fff',
          borderWidth: 2,
        },
        label: { show: false },
        emphasis: {
          label: { show: true, fontSize: 14, fontWeight: 'bold' },
        },
        data: Object.entries(
          mockProcurementData.reduce((acc, item) => {
            acc[item.category] = (acc[item.category] || 0) + item.budgetAmount;
            return acc;
          }, {} as Record<string, number>)
        ).map(([name, value]) => ({ name, value: Number(value.toFixed(2)) })),
      },
    ],
  };

  // 预算执行对比图表
  const budgetCompareOption = {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
    },
    legend: {
      data: ['预算金额', '实际金额'],
      top: 0,
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      data: mockProcurementData.slice(0, 6).map(item => item.name.slice(0, 6)),
      axisLabel: { fontSize: 10, rotate: 30 },
    },
    yAxis: {
      type: 'value',
      name: '万元',
      axisLabel: { fontSize: 10 },
    },
    series: [
      {
        name: '预算金额',
        type: 'bar',
        data: mockProcurementData.slice(0, 6).map(item => item.budgetAmount),
        itemStyle: { color: '#3b82f6' },
      },
      {
        name: '实际金额',
        type: 'bar',
        data: mockProcurementData.slice(0, 6).map(item => item.actualAmount),
        itemStyle: { color: '#10b981' },
      },
    ],
  };

  return (
    <div className="w-full space-y-6">
      {/* 页面标题 */}
      <section className="w-full">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">采购预算</h1>
            <p className="text-sm text-muted-foreground mt-1">管理项目采购成本预算，跟踪采购执行情况</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline">
              <DownloadIcon className="w-4 h-4 mr-2" />
              导出
            </Button>
            <Button variant="outline">
              <UploadIcon className="w-4 h-4 mr-2" />
              导入
            </Button>
            <Button>
              <PlusIcon className="w-4 h-4 mr-2" />
              新增采购项
            </Button>
          </div>
        </div>
      </section>

      {/* 指标卡片 */}
      <section className="w-full grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">采购总预算</p>
                <p className="text-2xl font-bold mt-1">{totalBudget.toFixed(2)}万</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <DollarSignIcon className="w-5 h-5 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">已采购金额</p>
                <p className="text-2xl font-bold mt-1">{totalActual.toFixed(2)}万</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center">
                <TrendingUpIcon className="w-5 h-5 text-success" />
              </div>
            </div>
            <div className="mt-2 flex items-center gap-1 text-xs text-success">
              <TrendingUpIcon className="w-3 h-3" />
              <span>节约 {(totalBudget - totalActual).toFixed(2)}万</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">剩余预算</p>
                <p className="text-2xl font-bold mt-1">{totalRemaining.toFixed(2)}万</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-info/10 flex items-center justify-center">
                <TrendingDownIcon className="w-5 h-5 text-info" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">执行进度</p>
                <p className="text-2xl font-bold mt-1">{overallProgress}%</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-warning/10 flex items-center justify-center">
                <ShoppingCartIcon className="w-5 h-5 text-warning" />
              </div>
            </div>
            <Progress value={overallProgress} className="mt-2 h-2" />
          </CardContent>
        </Card>
      </section>

      {/* 筛选栏 */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="relative flex-1 min-w-[240px] max-w-md">
              <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="搜索采购项目或规格型号..."
                className="pl-9"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-3">
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="采购类别" />
                </SelectTrigger>
                <SelectContent>
                  {categoryOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 图表区域 */}
      <section className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">预算分类分布</CardTitle>
          </CardHeader>
          <CardContent>
            <ReactECharts option={categoryChartOption} style={{ height: 280 }} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">预算执行对比</CardTitle>
          </CardHeader>
          <CardContent>
            <ReactECharts option={budgetCompareOption} style={{ height: 280 }} />
          </CardContent>
        </Card>
      </section>

      {/* 采购明细表 */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">采购明细</CardTitle>
        </CardHeader>
        <CardContent>
          <Table
            columns={columns}
            dataSource={filteredData}
            scroll={{ x: 1800 }}
            pagination={{
              pageSize: 10,
              showSizeChanger: true,
              showTotal: (total) => `共 ${total} 条`,
            }}
            size="small"
          />
        </CardContent>
      </Card>
    </div>
  );
};

export default ProductionProcurementBudgetPage;
