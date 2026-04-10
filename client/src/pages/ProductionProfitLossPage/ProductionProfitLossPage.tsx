import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table } from '@lark-apaas/client-toolkit/antd-table';
import type { TableProps } from '@lark-apaas/client-toolkit/antd-table';
import {
  TrendingUpIcon,
  DollarSignIcon,
  PieChartIcon,
  ArrowUpIcon,
  ArrowDownIcon,
} from 'lucide-react';
import ReactECharts from 'echarts-for-react';
import { Badge } from '@/components/ui/badge';

interface IProfitLossItem {
  key: string;
  seq: string;
  subject: string;
  initialBudget: number | null;
  accrualBudget: number | null;
  accrualActual: number | null;
  cashBudget: number | null;
  cashActual: number | null;
  isGroup?: boolean;
  isPercent?: boolean;
  children?: IProfitLossItem[];
}

// 损益表数据
const profitLossData: IProfitLossItem[] = [
  {
    key: '1',
    seq: '1',
    subject: '项目收入/收款',
    initialBudget: 150100952.54,
    accrualBudget: 154803468.81,
    accrualActual: 82913180.62,
    cashBudget: 168735781.00,
    cashActual: 84367890.50,
    isGroup: false,
  },
  {
    key: '2',
    seq: '2',
    subject: '项目成本',
    initialBudget: 91974637.22,
    accrualBudget: 125301553.29,
    accrualActual: 53433826.42,
    cashBudget: 139233865.49,
    cashActual: 34847714.42,
    isGroup: true,
    children: [
      {
        key: '2.1',
        seq: '2.1',
        subject: '生产项目成本',
        initialBudget: 86876085.16,
        accrualBudget: 118985197.90,
        accrualActual: 52506923.59,
        cashBudget: 120941539.33,
        cashActual: 27506447.40,
        isGroup: true,
        children: [
          {
            key: '2.1.1',
            seq: '2.1.1',
            subject: '人力',
            initialBudget: 14732000.00,
            accrualBudget: 26524618.05,
            accrualActual: 20529981.08,
            cashBudget: 26524618.05,
            cashActual: 20529981.08,
            isGroup: false,
          },
          {
            key: '2.1.2',
            seq: '2.1.2',
            subject: '采购',
            initialBudget: 71460085.16,
            accrualBudget: 91753579.85,
            accrualActual: 31600054.00,
            cashBudget: 93709921.28,
            cashActual: 6599577.81,
            isGroup: false,
          },
          {
            key: '2.1.3',
            seq: '2.1.3',
            subject: '费用',
            initialBudget: 684000.00,
            accrualBudget: 707000.00,
            accrualActual: 376888.51,
            cashBudget: 707000.00,
            cashActual: 376888.51,
            isGroup: false,
          },
        ],
      },
      {
        key: '2.2',
        seq: '2.2',
        subject: '策划项目成本',
        initialBudget: 1000000.00,
        accrualBudget: 115009.13,
        accrualActual: 115009.13,
        cashBudget: 115009.13,
        cashActual: 115009.13,
        isGroup: false,
      },
      {
        key: '2.3',
        seq: '2.3',
        subject: '税金及附加',
        initialBudget: 71892.06,
        accrualBudget: 1515850.20,
        accrualActual: 811893.70,
        cashBudget: 13491820.96,
        cashActual: 7226257.89,
        isGroup: false,
      },
      {
        key: '2.4',
        seq: '2.4',
        subject: '风险准备金',
        initialBudget: 4026660.00,
        accrualBudget: 4685496.06,
        accrualActual: 0.00,
        cashBudget: 4685496.06,
        cashActual: 0.00,
        isGroup: false,
      },
    ],
  },
  {
    key: '3',
    seq: '3',
    subject: '项目毛利',
    initialBudget: 58126315.31,
    accrualBudget: 29501915.51,
    accrualActual: 29479354.20,
    cashBudget: 29501915.51,
    cashActual: 49520176.08,
    isGroup: false,
  },
  {
    key: '4',
    seq: '4',
    subject: '项目毛利率（%）',
    initialBudget: null,
    accrualBudget: 38.72,
    accrualActual: 19.06,
    cashBudget: 35.55,
    cashActual: 17.48,
    isGroup: false,
    isPercent: true,
  },
  {
    key: '5',
    seq: '5',
    subject: '项目毛利率要求（%）',
    initialBudget: null,
    accrualBudget: 25.00,
    accrualActual: 0.00,
    cashBudget: 0.00,
    cashActual: 58.70,
    isGroup: false,
    isPercent: true,
  },
];

// 成本结构数据（用于图表）
const costStructureData = [
  { name: '人力成本', value: 20529981.08 },
  { name: '采购成本', value: 31600054.00 },
  { name: '费用成本', value: 376888.51 },
  { name: '税金及附加', value: 811893.70 },
  { name: '风险准备金', value: 0 },
];

// 月度趋势数据
const monthlyTrendData = {
  months: ['1月', '2月', '3月', '4月', '5月', '6月'],
  revenue: [1250, 1380, 1520, 1680, 1890, 2100],
  cost: [980, 1050, 1120, 1180, 1250, 1320],
  profit: [270, 330, 400, 500, 640, 780],
};

const ProductionProfitLossPage: React.FC = () => {
  // 格式化金额
  const formatAmount = (value: number | null, isPercent?: boolean) => {
    if (value === null || value === undefined) return '-';
    if (isPercent) return `${value.toFixed(2)}%`;
    return value.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  // 表格列定义
  const columns: TableProps['columns'] = [
    {
      title: '序号',
      dataIndex: 'seq',
      key: 'seq',
      width: 60,
      align: 'center',
    },
    {
      title: '成本科目',
      dataIndex: 'subject',
      key: 'subject',
      width: 180,
      render: (text: string, record: IProfitLossItem) => (
        <span className={record.isGroup ? 'font-semibold' : 'pl-4'}>
          {text}
        </span>
      ),
    },
    {
      title: '初始预算',
      dataIndex: 'initialBudget',
      key: 'initialBudget',
      width: 140,
      align: 'right',
      render: (value: number | null) => formatAmount(value),
    },
    {
      title: '权责发生制（不含税）',
      children: [
        {
          title: '项目预算',
          dataIndex: 'accrualBudget',
          key: 'accrualBudget',
          width: 140,
          align: 'right',
          render: (value: number | null, record: IProfitLossItem) => formatAmount(value, record.isPercent),
        },
        {
          title: '项目核算',
          dataIndex: 'accrualActual',
          key: 'accrualActual',
          width: 140,
          align: 'right',
          render: (value: number | null, record: IProfitLossItem) => formatAmount(value, record.isPercent),
        },
      ],
    },
    {
      title: '收付实现制（含税）',
      children: [
        {
          title: '项目预算',
          dataIndex: 'cashBudget',
          key: 'cashBudget',
          width: 140,
          align: 'right',
          render: (value: number | null, record: IProfitLossItem) => formatAmount(value, record.isPercent),
        },
        {
          title: '项目核算',
          dataIndex: 'cashActual',
          key: 'cashActual',
          width: 140,
          align: 'right',
          render: (value: number | null, record: IProfitLossItem) => formatAmount(value, record.isPercent),
        },
      ],
    },
  ];

  // 成本结构图配置
  const costStructureOption = {
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c} ({d}%)',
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
        center: ['40%', '50%'],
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
        labelLine: {
          show: false,
        },
        data: costStructureData.map((item, index) => ({
          ...item,
          itemStyle: {
            color: ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'][index],
          },
        })),
      },
    ],
  };

  // 月度趋势图配置
  const trendOption = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'cross',
      },
    },
    legend: {
      data: ['收入', '成本', '毛利'],
      bottom: 0,
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '15%',
      top: '10%',
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      data: monthlyTrendData.months,
    },
    yAxis: {
      type: 'value',
      name: '万元',
    },
    series: [
      {
        name: '收入',
        type: 'bar',
        data: monthlyTrendData.revenue,
        itemStyle: { color: '#3b82f6' },
      },
      {
        name: '成本',
        type: 'bar',
        data: monthlyTrendData.cost,
        itemStyle: { color: '#ef4444' },
      },
      {
        name: '毛利',
        type: 'line',
        data: monthlyTrendData.profit,
        itemStyle: { color: '#10b981' },
        smooth: true,
      },
    ],
  };

  // 计算关键指标
  const currentRevenue = 82913180.62;
  const currentCost = 53433826.42;
  const currentProfit = 29479354.20;
  const profitRate = 19.06;
  const profitRateChange = -2.5;

  return (
    <div className="w-full space-y-6">
      {/* 页面标题 */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">项目损益分析</h1>
        <p className="text-sm text-muted-foreground mt-1">查看项目收入、成本与利润分析</p>
      </div>

      {/* 关键指标卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">项目收入</p>
                <p className="text-2xl font-bold text-foreground">
                  {(currentRevenue / 10000).toFixed(2)}万
                </p>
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
                <p className="text-sm text-muted-foreground">项目成本</p>
                <p className="text-2xl font-bold text-foreground">
                  {(currentCost / 10000).toFixed(2)}万
                </p>
              </div>
              <div className="w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center">
                <TrendingUpIcon className="w-5 h-5 text-destructive" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">项目毛利</p>
                <p className="text-2xl font-bold text-success">
                  {(currentProfit / 10000).toFixed(2)}万
                </p>
              </div>
              <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center">
                <TrendingUpIcon className="w-5 h-5 text-success" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">毛利率</p>
                <div className="flex items-center gap-2">
                  <p className="text-2xl font-bold text-foreground">{profitRate}%</p>
                  {profitRateChange < 0 ? (
                    <Badge variant="outline" className="text-destructive border-destructive">
                      <ArrowDownIcon className="w-3 h-3 mr-1" />
                      {Math.abs(profitRateChange)}%
                    </Badge>
                  ) : (
                    <Badge variant="outline" className="text-success border-success">
                      <ArrowUpIcon className="w-3 h-3 mr-1" />
                      {profitRateChange}%
                    </Badge>
                  )}
                </div>
              </div>
              <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
                <PieChartIcon className="w-5 h-5 text-accent-foreground" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 损益表 */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">项目损益表</CardTitle>
        </CardHeader>
        <CardContent>
          <Table
            columns={columns}
            dataSource={profitLossData}
            pagination={false}
            size="small"
            scroll={{ x: 900 }}
            indentSize={20}
          />
        </CardContent>
      </Card>

      {/* 图表区域 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">成本结构分析</CardTitle>
          </CardHeader>
          <CardContent>
            <ReactECharts option={costStructureOption} style={{ height: 300 }} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">月度趋势分析</CardTitle>
          </CardHeader>
          <CardContent>
            <ReactECharts option={trendOption} style={{ height: 300 }} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ProductionProfitLossPage;
