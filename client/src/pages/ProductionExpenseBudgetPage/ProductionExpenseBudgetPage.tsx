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
  MoreHorizontalIcon,
  DollarSignIcon,
  TrendingUpIcon,
  TrendingDownIcon,
  AlertCircleIcon,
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
import ReactECharts from 'echarts-for-react';

interface IExpenseBudget {
  id: string;
  category: string;
  subCategory: string;
  budgetAmount: number;
  usedAmount: number;
  remainingAmount: number;
  usageRate: number;
  status: 'normal' | 'warning' | 'overdue';
  description: string;
  createTime: string;
  updateTime: string;
}

const mockExpenseBudgets: IExpenseBudget[] = [
  {
    id: '1',
    category: '差旅费',
    subCategory: '交通费',
    budgetAmount: 150000,
    usedAmount: 85000,
    remainingAmount: 65000,
    usageRate: 56.7,
    status: 'normal',
    description: '项目团队差旅交通费用',
    createTime: '2024-01-15',
    updateTime: '2024-03-20',
  },
  {
    id: '2',
    category: '差旅费',
    subCategory: '住宿费',
    budgetAmount: 100000,
    usedAmount: 78000,
    remainingAmount: 22000,
    usageRate: 78.0,
    status: 'warning',
    description: '项目团队出差住宿费用',
    createTime: '2024-01-15',
    updateTime: '2024-03-20',
  },
  {
    id: '3',
    category: '差旅费',
    subCategory: '餐饮补贴',
    budgetAmount: 50000,
    usedAmount: 35000,
    remainingAmount: 15000,
    usageRate: 70.0,
    status: 'normal',
    description: '项目团队餐饮补贴',
    createTime: '2024-01-15',
    updateTime: '2024-03-20',
  },
  {
    id: '4',
    category: '办公费',
    subCategory: '办公用品',
    budgetAmount: 30000,
    usedAmount: 28000,
    remainingAmount: 2000,
    usageRate: 93.3,
    status: 'warning',
    description: '日常办公用品采购',
    createTime: '2024-01-15',
    updateTime: '2024-03-20',
  },
  {
    id: '5',
    category: '办公费',
    subCategory: '打印复印',
    budgetAmount: 20000,
    usedAmount: 15000,
    remainingAmount: 5000,
    usageRate: 75.0,
    status: 'normal',
    description: '项目文档打印复印费用',
    createTime: '2024-01-15',
    updateTime: '2024-03-20',
  },
  {
    id: '6',
    category: '会议费',
    subCategory: '会议室租赁',
    budgetAmount: 80000,
    usedAmount: 55000,
    remainingAmount: 25000,
    usageRate: 68.8,
    status: 'normal',
    description: '项目会议场地租赁费用',
    createTime: '2024-01-15',
    updateTime: '2024-03-20',
  },
  {
    id: '7',
    category: '会议费',
    subCategory: '会议服务',
    budgetAmount: 40000,
    usedAmount: 42000,
    remainingAmount: -2000,
    usageRate: 105.0,
    status: 'overdue',
    description: '会议餐饮、茶歇等服务费用',
    createTime: '2024-01-15',
    updateTime: '2024-03-20',
  },
  {
    id: '8',
    category: '培训费',
    subCategory: '内部培训',
    budgetAmount: 60000,
    usedAmount: 25000,
    remainingAmount: 35000,
    usageRate: 41.7,
    status: 'normal',
    description: '项目团队内部培训费用',
    createTime: '2024-01-15',
    updateTime: '2024-03-20',
  },
  {
    id: '9',
    category: '培训费',
    subCategory: '外部培训',
    budgetAmount: 80000,
    usedAmount: 65000,
    remainingAmount: 15000,
    usageRate: 81.3,
    status: 'warning',
    description: '外部专家培训费用',
    createTime: '2024-01-15',
    updateTime: '2024-03-20',
  },
  {
    id: '10',
    category: '其他费用',
    subCategory: '业务招待',
    budgetAmount: 50000,
    usedAmount: 32000,
    remainingAmount: 18000,
    usageRate: 64.0,
    status: 'normal',
    description: '客户接待、业务招待费用',
    createTime: '2024-01-15',
    updateTime: '2024-03-20',
  },
];

const categoryOptions = [
  { value: 'all', label: '全部类别' },
  { value: '差旅费', label: '差旅费' },
  { value: '办公费', label: '办公费' },
  { value: '会议费', label: '会议费' },
  { value: '培训费', label: '培训费' },
  { value: '其他费用', label: '其他费用' },
];

const ProductionExpenseBudgetPage: React.FC = () => {
  const [searchText, setSearchText] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  // 计算统计数据
  const totalBudget = mockExpenseBudgets.reduce((sum, item) => sum + item.budgetAmount, 0);
  const totalUsed = mockExpenseBudgets.reduce((sum, item) => sum + item.usedAmount, 0);
  const totalRemaining = mockExpenseBudgets.reduce((sum, item) => sum + item.remainingAmount, 0);
  const avgUsageRate = (totalUsed / totalBudget * 100).toFixed(1);
  const overdueCount = mockExpenseBudgets.filter(item => item.status === 'overdue').length;
  const warningCount = mockExpenseBudgets.filter(item => item.status === 'warning').length;

  // 筛选数据
  const filteredData = mockExpenseBudgets.filter(item => {
    const matchSearch = item.category.includes(searchText) || 
                        item.subCategory.includes(searchText) ||
                        item.description.includes(searchText);
    const matchCategory = categoryFilter === 'all' || item.category === categoryFilter;
    return matchSearch && matchCategory;
  });

  // 图表配置 - 费用分布饼图
  const pieChartOption = {
    tooltip: {
      trigger: 'item',
      formatter: '{b}: ¥{c} ({d}%)',
    },
    legend: {
      orient: 'vertical',
      right: '5%',
      top: 'center',
    },
    series: [
      {
        type: 'pie',
        radius: ['40%', '70%'],
        center: ['35%', '50%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 8,
          borderColor: '#fff',
          borderWidth: 2,
        },
        label: {
          show: false,
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 14,
            fontWeight: 'bold',
          },
        },
        data: [
          { value: 235000, name: '差旅费', itemStyle: { color: '#3b82f6' } },
          { value: 48000, name: '办公费', itemStyle: { color: '#22c55e' } },
          { value: 123000, name: '会议费', itemStyle: { color: '#f59e0b' } },
          { value: 140000, name: '培训费', itemStyle: { color: '#8b5cf6' } },
          { value: 82000, name: '其他费用', itemStyle: { color: '#ef4444' } },
        ],
      },
    ],
  };

  // 图表配置 - 预算执行趋势
  const lineChartOption = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'cross',
      },
    },
    legend: {
      data: ['预算额度', '实际支出'],
      top: 0,
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      top: '15%',
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      data: ['1月', '2月', '3月', '4月', '5月', '6月'],
    },
    yAxis: {
      type: 'value',
      axisLabel: {
        formatter: '¥{value}万',
      },
    },
    series: [
      {
        name: '预算额度',
        type: 'line',
        smooth: true,
        data: [100, 120, 110, 130, 125, 140],
        lineStyle: { color: '#3b82f6', width: 2 },
        itemStyle: { color: '#3b82f6' },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(59, 130, 246, 0.3)' },
              { offset: 1, color: 'rgba(59, 130, 246, 0.05)' },
            ],
          },
        },
      },
      {
        name: '实际支出',
        type: 'line',
        smooth: true,
        data: [85, 105, 115, 125, 118, 135],
        lineStyle: { color: '#ef4444', width: 2 },
        itemStyle: { color: '#ef4444' },
      },
    ],
  };

  const columns: TableProps['columns'] = [
    {
      title: '费用类别',
      dataIndex: 'category',
      key: 'category',
      width: 100,
    },
    {
      title: '费用科目',
      dataIndex: 'subCategory',
      key: 'subCategory',
      width: 120,
    },
    {
      title: '预算金额',
      dataIndex: 'budgetAmount',
      key: 'budgetAmount',
      width: 120,
      align: 'right',
      render: (value: number) => `¥${value.toLocaleString()}`,
    },
    {
      title: '已使用金额',
      dataIndex: 'usedAmount',
      key: 'usedAmount',
      width: 120,
      align: 'right',
      render: (value: number) => `¥${value.toLocaleString()}`,
    },
    {
      title: '剩余金额',
      dataIndex: 'remainingAmount',
      key: 'remainingAmount',
      width: 120,
      align: 'right',
      render: (value: number, record: IExpenseBudget) => (
        <span className={record.status === 'overdue' ? 'text-destructive font-medium' : ''}>
          {value < 0 ? '-' : ''}¥{Math.abs(value).toLocaleString()}
        </span>
      ),
    },
    {
      title: '使用率',
      dataIndex: 'usageRate',
      key: 'usageRate',
      width: 100,
      align: 'right',
      render: (value: number, record: IExpenseBudget) => {
        const getColor = () => {
          if (record.status === 'overdue') return 'text-destructive';
          if (record.status === 'warning') return 'text-warning';
          return 'text-foreground';
        };
        return <span className={getColor()}>{value.toFixed(1)}%</span>;
      },
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status: string) => {
        const statusMap: Record<string, { label: string; color: 'neutral' | 'orange' | 'red' }> = {
          normal: { label: '正常', color: 'neutral' },
          warning: { label: '预警', color: 'orange' },
          overdue: { label: '超支', color: 'red' },
        };
        const config = statusMap[status];
        return <Badge color={config.color}>{config.label}</Badge>;
      },
    },
    {
      title: '备注说明',
      dataIndex: 'description',
      key: 'description',
      width: 200,
      ellipsis: true,
    },
    {
      title: '更新时间',
      dataIndex: 'updateTime',
      key: 'updateTime',
      width: 110,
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
            <DropdownMenuItem>编辑预算</DropdownMenuItem>
            <DropdownMenuItem>调整金额</DropdownMenuItem>
            <DropdownMenuItem>查看明细</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

  return (
    <div className="w-full space-y-6">
      {/* 页面标题 */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">费用预算</h1>
        <p className="text-sm text-muted-foreground mt-1">管理项目费用预算，包括差旅费、办公费、会议费等</p>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <DollarSignIcon className="w-4 h-4" />
              预算总额
            </div>
            <div className="text-2xl font-bold mt-1">¥{(totalBudget / 10000).toFixed(1)}万</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <TrendingUpIcon className="w-4 h-4" />
              已使用金额
            </div>
            <div className="text-2xl font-bold mt-1">¥{(totalUsed / 10000).toFixed(1)}万</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <TrendingDownIcon className="w-4 h-4" />
              剩余金额
            </div>
            <div className={`text-2xl font-bold mt-1 ${totalRemaining < 0 ? 'text-destructive' : ''}`}>
              {totalRemaining < 0 ? '-' : ''}¥{Math.abs(totalRemaining / 10000).toFixed(1)}万
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-muted-foreground text-sm">使用率</div>
            <div className="text-2xl font-bold mt-1">{avgUsageRate}%</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <AlertCircleIcon className="w-4 h-4" />
              预警项目
            </div>
            <div className="text-2xl font-bold mt-1">
              <span className="text-warning">{warningCount}</span>
              <span className="text-muted-foreground mx-1">/</span>
              <span className="text-destructive">{overdueCount}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 图表区域 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">费用类别分布</CardTitle>
          </CardHeader>
          <CardContent>
            <ReactECharts option={pieChartOption} style={{ height: '280px' }} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">预算执行趋势</CardTitle>
          </CardHeader>
          <CardContent>
            <ReactECharts option={lineChartOption} style={{ height: '280px' }} />
          </CardContent>
        </Card>
      </div>

      {/* 工具栏 */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="relative flex-1 min-w-[200px] max-w-xs">
                <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="搜索费用类别、科目..."
                  className="pl-9"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                />
              </div>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="费用类别" />
                </SelectTrigger>
                <SelectContent>
                  {categoryOptions.map(option => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <UploadIcon className="w-4 h-4 mr-1" />
                导入
              </Button>
              <Button variant="outline" size="sm">
                <DownloadIcon className="w-4 h-4 mr-1" />
                导出
              </Button>
              <Button size="sm">
                <PlusIcon className="w-4 h-4 mr-1" />
                新增预算
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 费用预算表格 */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">费用预算明细</CardTitle>
        </CardHeader>
        <CardContent>
          <Table
            columns={columns}
            dataSource={filteredData}
            pagination={{
              pageSize: 10,
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total) => `共 ${total} 条`,
            }}
            scroll={{ x: 1200 }}
            size="small"
          />
        </CardContent>
      </Card>
    </div>
  );
};

export default ProductionExpenseBudgetPage;
