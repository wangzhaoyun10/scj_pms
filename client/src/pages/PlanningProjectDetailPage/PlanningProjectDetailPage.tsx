import React, { useEffect, useMemo, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import './PlanningProjectDetailPage.css';

type TabId = 'basic-info' | 'solution-planning';

type FieldCell = {
  label: string;
  value: string;
  span?: number;
};

type BudgetChildRow = {
  seq: string;
  code: string;
  type: string;
  totalBudget: number;
  currentAccumulated: number;
  currentBudget: number;
  actual: number;
  basis: string;
  remark: string;
};

type BudgetParentRow = {
  id: string;
  code: string;
  type: string;
  children: BudgetChildRow[];
};

const tabs: Array<{ id: TabId; label: string }> = [
  { id: 'basic-info', label: '基本信息' },
  { id: 'solution-planning', label: '方案策划' },
];

const basicInfoRows: FieldCell[][] = [
  [
    { label: '项目名称', value: '2023年龙岗区道路交通安全改善提升咨询服务', span: 2 },
    { label: '项目编号', value: 'S230025' },
    { label: '', value: '' },
  ],
  [
    { label: '客户', value: '深圳市公安局交通警察支队龙岗大队', span: 2 },
    { label: '预计合同金额(元)', value: '300,000.00' },
    { label: '', value: '' },
  ],
  [
    { label: '目标毛利率（%）', value: '40.00' },
    { label: '毛利率要求（%）', value: '40.0' },
    { label: '我方合同金额(元)', value: '300,000.00' },
    { label: '项目预算金额限制', value: '500,000.00' },
  ],
  [
    { label: '是否有合作单位', value: '○ 是    ☑ 否' },
    { label: '业务类型(大类)', value: '规划咨询服务' },
    { label: '合作单位', value: '' },
    { label: '业务类型(小类)', value: '交通咨询项目' },
  ],
  [
    { label: '客户关键决策人', value: '蔡昌胜' },
    { label: '当前里程碑', value: '方案策划阶段' },
    { label: '', value: '' },
    { label: '', value: '' },
  ],
];

const projectContentRows = [
  [
    '项目内容',
    '以事故预防为核心，围绕“交通安全风险评估”和“短平快推进安全治理”两大主题开展龙岗区交通安全提升工作，通过开展全面系统评估全区道路交通安全风险、制定短平快交通安全改善规划方案和整改计划、滚动开展事故高风险点位“一点一段一策”安全治理、年度道路进度跟踪及效果评估闭环管理、开展辖区占道施工安全隐患改善等方面工作，全面建立全市道路交通安全风险防范的工作要求，变“被动治理”为“主动预防”，夯实龙岗区既有道路交通安全管理成果，支撑新形势下龙岗交通安全管理工作要求，从而实现全区道路交通事故风险的系统评估、短平快整治，不断提升龙岗区道路交通安全水平，最大限度的预防和减少亡人交通事故风险。'
  ],
];

const detailInfoRows: FieldCell[][] = [
  [
    { label: '期望开始日期', value: '2023-01-29' },
    { label: '状态', value: '进行中' },
    { label: '期望完成日期', value: '2024-01-29' },
    { label: '所属战区', value: '龙岗' },
  ],
  [
    { label: '合同甲方', value: '深圳市公安局交通警察支队龙岗大队' },
    { label: '项目负责人', value: '郭莹、孙桦韬' },
    { label: '主导部门', value: '运营组' },
    { label: '项目等级', value: '一般' },
  ],
  [
    { label: '预计合同时间', value: '2025-09-15' },
    { label: '项目来源', value: '项目牵引' },
    { label: '智慧项目阶段', value: '' },
    { label: '项目赢率', value: 'A' },
  ],
  [
    { label: '竞争对手', value: '' },
    { label: '省份', value: '深圳市' },
    { label: '所在国家', value: '中国' },
    { label: '城市', value: '深圳市' },
  ],
  [
    { label: '行政区域', value: '龙岗区' },
    { label: '方案牵头负责人', value: '孙桦韬' },
    { label: '', value: '' },
    { label: '', value: '' },
  ],
];

const triadRows = [
  ['1', '运维中心/智能公司（封存）', '主导', '郭莹', '100%', '0.00', '0%', '', ''],
];

const milestoneRows = [
  ['', '◉', '项目开始', '已完成', '', '2024-06-20', '2024-06-20', '', '立项通过'],
  ['1', '🛡', '商机阶段', '已完成', '', '2024-06-21', '', '20', ''],
  ['2', '🛡', '方案策划阶段', '已完成', '', '2024-06-24', '', '40', ''],
  ['3', '🛡', '投标策划阶段', '已完成', '', '2024-06-25', '2024-06-20', '60', '同意投标'],
  ['4', '🛡', '投标阶段', '已完成', '', '2024-06-26', '', '80', ''],
  ['5', '🛡', '合同阶段', '已完成', '', '2024-06-27', '2025-06-11', '100', ''],
  ['', '⚑', '项目完成', '已完成', '', '2024-06-27', '2025-06-11', '', ''],
];

const budgetTree: BudgetParentRow[] = [
  {
    id: 'labor',
    code: '50.5040.10',
    type: '人工成本',
    children: [
      {
        seq: '1',
        code: '50.5040.10.01',
        type: '方案策划人工费',
        totalBudget: 32000,
        currentAccumulated: 29800,
        currentBudget: 32000,
        actual: 31500,
        basis: '按解决方案经理、项目负责人、咨询顾问投入人天测算',
        remark: '核心成本项',
      },
    ],
  },
  {
    id: 'travel',
    code: '50.5040.20',
    type: '差旅费用',
    children: [
      {
        seq: '2',
        code: '50.5040.20.01',
        type: '现场调研差旅费',
        totalBudget: 12000,
        currentAccumulated: 9800,
        currentBudget: 12000,
        actual: 10250,
        basis: '按 6 次赴客户现场调研、汇报与会商测算',
        remark: '跟随关键里程碑安排',
      },
    ],
  },
  {
    id: 'reception',
    code: '50.5040.30',
    type: '业务接待费',
    children: [
      {
        seq: '3',
        code: '50.5040.30.01',
        type: '客户沟通接待费',
        totalBudget: 6500,
        currentAccumulated: 4200,
        currentBudget: 6500,
        actual: 3980,
        basis: '按客户沟通、评审接待及商务协调活动测算',
        remark: '',
      },
    ],
  },
  {
    id: 'materials',
    code: '50.5040.40',
    type: '汇报材料费',
    children: [
      {
        seq: '4',
        code: '50.5040.40.01',
        type: '汇报材料制作费',
        totalBudget: 8500,
        currentAccumulated: 7600,
        currentBudget: 8500,
        actual: 8120,
        basis: '按方案汇报稿、演示稿、评审版材料制作测算',
        remark: '含两轮迭代优化',
      },
    ],
  },
  {
    id: 'others',
    code: '50.5040.50',
    type: '其他费用',
    children: [
      {
        seq: '5',
        code: '50.5040.50.01',
        type: '其他专项费用',
        totalBudget: 5500,
        currentAccumulated: 4300,
        currentBudget: 5500,
        actual: 4680,
        basis: '按专题咨询、打印装订及临时专项支出测算',
        remark: '预留弹性空间',
      },
    ],
  },
];

const GroupTable = ({ rows }: { rows: FieldCell[][] }) => (
  <div className="detail-group-table">
    {rows.map((row, rowIndex) => (
      <div className="detail-group-row" key={rowIndex}>
        {row.map((cell) => (
          <div className={`detail-group-cell span-${cell.span ?? 1}`} key={`${rowIndex}-${cell.label}`}>
            <div className="detail-group-label">{cell.label}</div>
            <div className="detail-group-value">{cell.value}</div>
          </div>
        ))}
      </div>
    ))}
  </div>
);

const PlanningProjectDetailPage: React.FC = () => {
  const location = useLocation();
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState<TabId>('basic-info');
  const [expandedBudgetRows, setExpandedBudgetRows] = useState<string[]>(budgetTree.map((item) => item.id));

  useEffect(() => {
    const tab = new URLSearchParams(location.search).get('tab') as TabId | null;
    if (tab && tabs.some((item) => item.id === tab)) {
      setActiveTab(tab);
    }
  }, [location.search, id]);

  const budgetLeafRows = useMemo(() => budgetTree.flatMap((item) => item.children), []);
  const totalBudgetAmount = sumBudgetField(budgetLeafRows, 'totalBudget');
  const totalAccumulatedAmount = sumBudgetField(budgetLeafRows, 'currentAccumulated');
  const totalCurrentBudgetAmount = sumBudgetField(budgetLeafRows, 'currentBudget');
  const totalActualAmount = sumBudgetField(budgetLeafRows, 'actual');
  const totalDeviationAmount = totalActualAmount - totalCurrentBudgetAmount;

  const toggleBudgetRow = (rowId: string) => {
    setExpandedBudgetRows((rows) => (rows.includes(rowId) ? rows.filter((item) => item !== rowId) : [...rows, rowId]));
  };

  const renderBasicInfo = () => (
    <>
      <section className="detail-sheet">
        <div className="sheet-title">基本信息</div>
        <GroupTable rows={basicInfoRows} />
      </section>
      <section className="detail-sheet">
        <table className="detail-text-table">
          <tbody>
            {projectContentRows.map(([label, value]) => (
              <tr key={label}>
                <th>{label}</th>
                <td>{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <section className="detail-sheet">
        <div className="sheet-title">详细信息</div>
        <GroupTable rows={detailInfoRows} />
      </section>
    </>
  );

  const renderBudgetTable = () => (
    <div className="budget-table-wrapper">
      <table className="budget-entry-table">
        <thead>
          <tr>
            <th className="seq-column">序号</th>
            <th>成本类型编码</th>
            <th>成本类型</th>
            <th className="number-column">总预算</th>
            <th className="number-column">当前累计</th>
            <th className="number-column">本次预算</th>
            <th className="number-column">实际</th>
            <th className="number-column">偏差（实际-预算）</th>
            <th>测算依据</th>
            <th>备注</th>
          </tr>
        </thead>
        <tbody>
          {budgetTree.map((parent) => {
            const expanded = expandedBudgetRows.includes(parent.id);
            const parentTotalBudget = sumBudgetField(parent.children, 'totalBudget');
            const parentAccumulated = sumBudgetField(parent.children, 'currentAccumulated');
            const parentCurrentBudget = sumBudgetField(parent.children, 'currentBudget');
            const parentActual = sumBudgetField(parent.children, 'actual');
            const parentDeviation = parentActual - parentCurrentBudget;

            return (
              <React.Fragment key={parent.id}>
                <tr className="budget-parent-row">
                  <td>
                    <button type="button" className="table-expand-button" onClick={() => toggleBudgetRow(parent.id)}>
                      {expanded ? '收起' : '展开'}
                    </button>
                  </td>
                  <td>{parent.code}</td>
                  <td>{parent.type}</td>
                  <td className="number-cell">{formatAmount(parentTotalBudget)}</td>
                  <td className="number-cell">{formatAmount(parentAccumulated)}</td>
                  <td className="number-cell">{formatAmount(parentCurrentBudget)}</td>
                  <td className="number-cell">{formatAmount(parentActual)}</td>
                  <td className={`number-cell ${parentDeviation > 0 ? 'budget-over' : 'budget-under'}`}>{formatAmount(parentDeviation)}</td>
                  <td>汇总下级成本项</td>
                  <td>父级分类</td>
                </tr>
                {expanded &&
                  parent.children.map((child) => {
                    const deviation = child.actual - child.currentBudget;
                    return (
                      <tr className="budget-child-row" key={child.code}>
                        <td>{child.seq}</td>
                        <td>{child.code}</td>
                        <td>{child.type}</td>
                        <td className="number-cell">{formatAmount(child.totalBudget)}</td>
                        <td className="number-cell">{formatAmount(child.currentAccumulated)}</td>
                        <td className="number-cell budget-current">{formatAmount(child.currentBudget)}</td>
                        <td className="number-cell">{formatAmount(child.actual)}</td>
                        <td className={`number-cell ${deviation > 0 ? 'budget-over' : 'budget-under'}`}>{formatAmount(deviation)}</td>
                        <td>{child.basis}</td>
                        <td>{child.remark || '-'}</td>
                      </tr>
                    );
                  })}
              </React.Fragment>
            );
          })}
        </tbody>
        <tfoot>
          <tr className="budget-total-row">
            <td colSpan={3}>合计</td>
            <td className="number-cell">{formatAmount(totalBudgetAmount)}</td>
            <td className="number-cell">{formatAmount(totalAccumulatedAmount)}</td>
            <td className="number-cell budget-current">{formatAmount(totalCurrentBudgetAmount)}</td>
            <td className="number-cell">{formatAmount(totalActualAmount)}</td>
            <td className={`number-cell ${totalDeviationAmount > 0 ? 'budget-over' : 'budget-under'}`}>{formatAmount(totalDeviationAmount)}</td>
            <td>预算合计</td>
            <td>控制线校验完成</td>
          </tr>
        </tfoot>
      </table>
    </div>
  );

  const renderSolutionPlanning = () => (
    <>
      <section className="detail-sheet">
        <div className="sheet-title">铁三角确认</div>
        <div className="table-action-bar">
          <button type="button" className="text-button">新增行</button>
          <button type="button" className="text-button">删除行</button>
        </div>
        <table className="detail-entry-table triad-allocation-table">
          <thead>
            <tr>
              <th>序号</th>
              <th>生产部门</th>
              <th>部门类型</th>
              <th>责任人</th>
              <th>产值切分比例%</th>
              <th>金额</th>
              <th>成本分配比例%</th>
              <th>工作内容</th>
              <th>备注</th>
            </tr>
          </thead>
          <tbody>
            {triadRows.map((row) => (
              <tr key={`${row[0]}-${row[1]}`}>
                {row.map((cell, index) => (
                  <td key={`${index}-${cell}`}>{cell || ''}</td>
                ))}
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="triad-total-row">
              <td colSpan={4}>总计</td>
              <td>100.00%</td>
              <td>0.00</td>
              <td>0.00%</td>
              <td />
              <td />
            </tr>
          </tfoot>
        </table>
      </section>

      <section className="detail-sheet">
        <div className="sheet-title">方案预算（匡算）</div>
        <div className="table-action-bar">
          <button type="button" className="text-button">新增行</button>
          <button type="button" className="text-button">删除行</button>
        </div>
        {renderBudgetTable()}
      </section>

      <section className="detail-sheet">
        <div className="sheet-title">策划项目进度跟踪</div>
        <div className="table-action-bar">
          <button type="button" className="text-button">新增行</button>
          <button type="button" className="text-button">删除行</button>
        </div>
        <div className="progress-tracking-table-wrapper">
          <table className="detail-entry-table progress-tracking-table">
            <thead>
              <tr>
                <th>序号</th>
                <th className="progress-icon-column" />
                <th>里程碑</th>
                <th>状态</th>
                <th>责任人</th>
                <th>计划完成</th>
                <th>实际完成</th>
                <th>完成比例（%）</th>
                <th>项目评审</th>
              </tr>
            </thead>
            <tbody>
              {milestoneRows.map((row) => (
                <tr key={`${row[0]}-${row[2]}`}>
                  <td>{row[0]}</td>
                  <td className="progress-icon-cell">{row[1]}</td>
                  <td className="progress-milestone-cell">{row[2]}</td>
                  <td>
                    <span className="progress-status-pill">{row[3]}</span>
                  </td>
                  <td>{row[4] || '-'}</td>
                  <td>{row[5] || '-'}</td>
                  <td>{row[6] || '-'}</td>
                  <td>{row[7] || '-'}</td>
                  <td className="progress-review-cell">{row[8] || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="progress-tracking-footer">共7条</div>
        </div>
      </section>
    </>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'basic-info':
        return renderBasicInfo();
      case 'solution-planning':
        return renderSolutionPlanning();
      default:
        return null;
    }
  };

  return (
    <div className="planning-project-detail-page">
      <div className="detail-page-actions">
        <button type="button" className="text-button primary">保存</button>
        <button type="button" className="text-button">提交</button>
        <button type="button" className="text-button">审核</button>
        <button type="button" className="text-button">转生产</button>
        <button type="button" className="text-button">退出</button>
        <button type="button" className="text-button">列表</button>
      </div>

      <div className="detail-tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`detail-tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="detail-tab-content">{renderTabContent()}</div>
    </div>
  );
};

function sumBudgetField(
  items: BudgetChildRow[],
  field: keyof Pick<BudgetChildRow, 'totalBudget' | 'currentAccumulated' | 'currentBudget' | 'actual'>,
) {
  return items.reduce((sum, item) => sum + item[field], 0);
}

function formatAmount(value: number) {
  return value.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default PlanningProjectDetailPage;
