import React, { useMemo, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { Filter, Plus, RefreshCw, Search, Send, ShieldCheck } from 'lucide-react';
import './ContractManagementPage.css';

type ContractStatus = '草稿' | '履约' | '审核中' | '已归档';
type ContractDetailTab = 'basic' | 'plan';

interface IContractItem {
  id: string;
  contractNo: string;
  contractName: string;
  projectName: string;
  planningProjectName: string;
  regionCompany: string;
  contractOwner: string;
  majorDept: string;
  bidProject: string;
  contractStatus: ContractStatus;
  contractCategory: string;
  tenderType: string;
  contractTextStatus: string;
  warehouseStatus: string;
  currency: string;
  contractAmount: string;
  ourAmount: string;
  taxAmount: string;
  noTaxAmount: string;
  taxFee: string;
  taxRate: string;
  signRate: string;
  amountUpper: string;
  amountUpperRmb: string;
  partyA: string;
  partyB: string;
  consortium: string;
  hasConsortium: string;
  issueDate: string;
  applyingDept: string;
  contentRemark: string;
  memo: string;
  receivablePlanned: string;
  receivablePlannedRate: string;
  invoiceTotal: string;
  invoiceRate: string;
  uninvoicedTotal: string;
  uninvoicedRate: string;
  receivedTotal: string;
  receivedRate: string;
  unreceivedTotal: string;
  unreceivedRate: string;
  creator: string;
  createdAt: string;
  updater: string;
  updatedAt: string;
}

const contractList: IContractItem[] = [
  {
    id: 'contract-001',
    contractNo: '060025-ZH01',
    contractName: '福田区科技广场（暂名）项目交通规划研究及交通影响分析',
    projectName: '福田区科技广场（暂名）项目交通规划研究及交通影响分析（M-060025）',
    planningProjectName: '福田区科技广场（暂名）项目交通规划研究及交通影响分析（M-060025）',
    regionCompany: '深圳市城市交通规划设计研究中心股份有限公司',
    contractOwner: '管理员',
    majorDept: '交通规划三院（封存）',
    bidProject: '',
    contractStatus: '履约',
    contractCategory: '常规合同',
    tenderType: '甲方直接委托',
    contractTextStatus: '签回合同',
    warehouseStatus: '',
    currency: '',
    contractAmount: '0.00',
    ourAmount: '0.00',
    taxAmount: '180,000.00',
    noTaxAmount: '169,811',
    taxFee: '10,189',
    taxRate: '6.0%',
    signRate: '0',
    amountUpper: '壹拾捌万元整',
    amountUpperRmb: '壹拾捌万元整',
    partyA: '',
    partyB: '深圳市城市交通规划设计研究中心股份有限公司',
    consortium: '',
    hasConsortium: '',
    issueDate: '',
    applyingDept: '交通规划三院',
    contentRemark: '',
    memo: '',
    receivablePlanned: '0.00',
    receivablePlannedRate: '0%',
    invoiceTotal: '180,000',
    invoiceRate: '0%',
    uninvoicedTotal: '180,000',
    uninvoicedRate: '100%',
    receivedTotal: '0.00',
    receivedRate: '0%',
    unreceivedTotal: '180,000.00',
    unreceivedRate: '100%',
    creator: '管理员',
    createdAt: '2021-07-04',
    updater: '管理员',
    updatedAt: '2023-11-08',
  },
  {
    id: 'contract-002',
    contractNo: 'HT-2026-002',
    contractName: '智慧交通平台二期建设合同',
    projectName: '智慧交通平台二期建设（S250488）',
    planningProjectName: '智慧交通平台二期建设（S250488）',
    regionCompany: '深圳市城市交通规划设计研究中心股份有限公司',
    contractOwner: '赵峰',
    majorDept: '咨询二组',
    bidProject: '投标信息列表-002',
    contractStatus: '审核中',
    contractCategory: '常规合同',
    tenderType: '公开招标',
    contractTextStatus: '评审中',
    warehouseStatus: '',
    currency: '人民币',
    contractAmount: '5160000.00',
    ourAmount: '5160000.00',
    taxAmount: '5,160,000.00',
    noTaxAmount: '4,867,924.53',
    taxFee: '292,075.47',
    taxRate: '6.0%',
    signRate: '45',
    amountUpper: '伍佰壹拾陆万元整',
    amountUpperRmb: '伍佰壹拾陆万元整',
    partyA: '深圳市交通运输局',
    partyB: '深圳市城市交通规划设计研究中心股份有限公司',
    consortium: '',
    hasConsortium: '否',
    issueDate: '2026-05-30',
    applyingDept: '咨询二组',
    contentRemark: '平台建设、数据治理及专题应用服务。',
    memo: '',
    receivablePlanned: '2,064,000.00',
    receivablePlannedRate: '40%',
    invoiceTotal: '1,032,000.00',
    invoiceRate: '20%',
    uninvoicedTotal: '4,128,000.00',
    uninvoicedRate: '80%',
    receivedTotal: '516,000.00',
    receivedRate: '10%',
    unreceivedTotal: '4,644,000.00',
    unreceivedRate: '90%',
    creator: '管理员',
    createdAt: '2026-05-30',
    updater: '管理员',
    updatedAt: '2026-06-18',
  },
];

const statusClassMap: Record<ContractStatus, string> = {
  草稿: 'badge-gray',
  履约: 'badge-green',
  审核中: 'badge-orange',
  已归档: 'badge-blue',
};

const contractDetailTabs: Array<{ key: ContractDetailTab; label: string }> = [
  { key: 'basic', label: '基本信息' },
  { key: 'plan', label: '履约计划' },
];

const performancePlanRows = [
  ['1', '首期款', '', '060025-ZH0101', '6', '40.00%', '72,000.00', '4,075.47', '67,924.53', '0.00', '0.00', '72,000.00', '0.00', '□', '💬', '🔗'],
  ['2', '第二期款', '', '060025-ZH0102', '6', '30.00%', '54,000.00', '3,056.60', '50,943.40', '0.00', '0.00', '54,000.00', '0.00', '□', '💬', '🔗'],
  ['3', '第三期款', '', '060025-ZH0103', '6', '30.00%', '54,000.00', '3,056.60', '50,943.40', '0.00', '0.00', '54,000.00', '0.00', '□', '💬', '🔗'],
];

const ContractManagementPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();
  const [keyword, setKeyword] = useState('');
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [detailTab, setDetailTab] = useState<ContractDetailTab>('basic');

  const isDetail = Boolean(id) || location.pathname.endsWith('/create');
  const detailItem = contractList.find((item) => item.id === id) || contractList[0];

  const filteredList = useMemo(() => {
    return contractList.filter((item) => {
      const text = keyword.trim().toLowerCase();
      if (!text) return true;
      return [item.contractNo, item.contractName, item.projectName, item.regionCompany, item.contractOwner].some((value) =>
        value.toLowerCase().includes(text),
      );
    });
  }, [keyword]);

  if (isDetail) {
    return renderDetail(detailItem);
  }

  return renderList(filteredList);

  function renderList(list: IContractItem[]) {
    return (
      <div className="contract-list-page">
        <div className="toolbar">
          <div className="toolbar-left">
            <button className="primary-create-btn" onClick={() => navigate('/planning/contracts/create')}>
              <Plus className="w-4 h-4" />
              新增
            </button>
            <button className="toolbar-btn">
              <Send className="w-4 h-4" />
              提交
            </button>
            <button className="toolbar-btn">审核</button>
            <button className="toolbar-btn">
              <RefreshCw className="w-4 h-4" />
              刷新
            </button>
          </div>
          <div className="toolbar-right">
            <div className="search-box">
              <Search className="w-4 h-4" />
              <input
                value={keyword}
                onChange={(event) => setKeyword(event.target.value)}
                placeholder="搜索合同编号/合同名称/所属项目/区域公司/责任人"
              />
            </div>
            <button className={`toolbar-btn ${showFilterPanel ? 'active' : ''}`} onClick={() => setShowFilterPanel((value) => !value)}>
              <Filter className="w-4 h-4" />
              过滤
            </button>
          </div>
        </div>

        {showFilterPanel && (
          <div className="filter-panel">
            <div className="filter-row">
              <div className="filter-item">
                <label>合同编号</label>
                <input placeholder="请输入合同编号" />
              </div>
              <div className="filter-item">
                <label>合同名称</label>
                <input placeholder="请输入合同名称" />
              </div>
              <div className="filter-item">
                <label>合同状态</label>
                <select>
                  <option>全部</option>
                  <option>草稿</option>
                  <option>履约</option>
                  <option>审核中</option>
                  <option>已归档</option>
                </select>
              </div>
              <div className="filter-item">
                <label>所属区域公司</label>
                <input placeholder="请输入所属区域公司" />
              </div>
            </div>
            <div className="filter-actions">
              <button className="filter-btn-primary">查询</button>
              <button className="reset-btn" onClick={() => setKeyword('')}>
                重置
              </button>
            </div>
          </div>
        )}

        <div className="list-table-header">
          <div className="list-table-header-spacer" />
          <div className="list-table-header-right">
            <div className="pagination-info">显示 1-{list.length} 条，共 {list.length} 条</div>
            <div className="pagination-controls">
              <button className="page-btn" disabled>
                &lt;
              </button>
              <button className="page-btn active">1</button>
              <button className="page-btn" disabled>
                &gt;
              </button>
            </div>
          </div>
        </div>

        <div className="data-card">
          <div className="table-container">
            <table className="data-table contract-table">
              <thead>
                <tr>
                  <th style={{ width: '46px' }}>
                    <input type="checkbox" />
                  </th>
                  <th style={{ width: '130px' }}>合同编号</th>
                  <th style={{ width: '280px' }}>合同名称</th>
                  <th style={{ width: '240px' }}>所属项目</th>
                  <th style={{ width: '220px' }}>所属区域公司</th>
                  <th style={{ width: '120px' }}>合同责任人</th>
                  <th style={{ width: '120px' }}>合同类别</th>
                  <th style={{ width: '140px' }}>人民币金额(元)</th>
                  <th style={{ width: '110px' }}>合同状态</th>
                </tr>
              </thead>
              <tbody>
                {list.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <input type="checkbox" />
                    </td>
                    <td>
                      <span className="table-link" onClick={() => navigate(`/planning/contracts/${item.id}`)}>
                        {item.contractNo}
                      </span>
                    </td>
                    <td>
                      <span className="table-link" onClick={() => navigate(`/planning/contracts/${item.id}`)}>
                        {item.contractName}
                      </span>
                      <div className="sub-line">合同文本状态：{item.contractTextStatus}</div>
                    </td>
                    <td>
                      <strong>{item.projectName}</strong>
                      <div className="sub-line">关联策划项目：{item.planningProjectName}</div>
                    </td>
                    <td>{item.regionCompany}</td>
                    <td>{item.contractOwner}</td>
                    <td>{item.contractCategory}</td>
                    <td>{item.taxAmount}</td>
                    <td>
                      <span className={`status-badge ${statusClassMap[item.contractStatus]}`}>{item.contractStatus}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  function renderDetail(item: IContractItem) {
    return (
      <div className="contract-detail-page">
        <div className="detail-toolbar">
          <div className="detail-toolbar-left">
            <button className="detail-primary-btn">
              <Plus className="w-4 h-4" />
              新增
            </button>
            <button className="detail-toolbar-btn">
              <Send className="w-4 h-4" />
              提交
            </button>
            <button className="detail-toolbar-btn">
              <ShieldCheck className="w-4 h-4" />
              审核
            </button>
          </div>
        </div>

        <section className="detail-card">
          <div className="contract-detail-tabs">
            {contractDetailTabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                className={`contract-detail-tab ${detailTab === tab.key ? 'active' : ''}`}
                onClick={() => setDetailTab(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </section>

        {detailTab === 'basic' && (
          <>
            <section className="detail-card">
              <SectionTitle title="基本信息" />
              <div className="basic-info-grid">
                <BasicInfoCell label="所属项目" value="" required />
                <BasicInfoCell label="关联策划项目" value={item.projectName} />
                <BasicInfoCell label="合同编号" value={item.contractNo} />
                <BasicInfoCell label="合同状态" value={item.contractStatus} />
                <BasicInfoCell label="合同名称" value={item.contractName} required />
                <BasicInfoCell label="合同责任人" value={item.contractOwner} />
                <BasicInfoCell label="所属战区" value={item.regionCompany} required />
                <BasicInfoCell label="主导部门" value={item.majorDept} />
                <BasicInfoCell label="合同类别" value={item.contractCategory} />
                <BasicInfoCell label="投标项目" value={item.bidProject} />
                <BasicInfoCell label="招投标类型" value={item.tenderType} required />
                <BasicInfoCell label="合同文本状态" value={item.contractTextStatus} />
                <BasicInfoCell label="入库合同" value={item.warehouseStatus} />
                <BasicInfoCell label="币种" value={item.currency} required />
                <BasicInfoCell label="签约时汇率" value={item.signRate} />
                <BasicInfoCell label="合同总额" value={item.contractAmount} required />
                <BasicInfoCell label="我方合同金额" value={item.ourAmount} />
                <BasicInfoCell label="合同金额大写" value={item.amountUpper} />
                <BasicInfoCell label="人民币金额（元）" value={item.taxAmount} required />
                <BasicInfoCell label="人民币金额大写" value={item.amountUpperRmb} />
                <BasicInfoCell label="不含税金额" value={item.noTaxAmount} />
                <BasicInfoCell label="税率" value={item.taxRate} />
                <BasicInfoCell label="税金" value={item.taxFee} />
              </div>
            </section>

            <section className="detail-card">
              <SectionTitle title="合同签订信息" />
              <div className="basic-info-grid basic-info-grid-2">
                <BasicInfoCell label="甲方（合同对方）" value={item.partyA} required />
                <BasicInfoCell label="乙方" value={item.partyB} required />
                <BasicInfoCell label="是否联合体" value={item.hasConsortium} required />
                <BasicInfoCell label="联合体" value={item.consortium} />
                <BasicInfoCell label="发起日期" value={item.issueDate} required />
                <BasicInfoCell label="申请部门" value={item.applyingDept} />
              </div>
            </section>

            <section className="detail-card">
              <SectionTitle title="其它信息" />
              <div className="detail-form-grid detail-form-grid-single">
                <Field label="合同洽谈及内容说明" value={item.contentRemark} multiline rows={4} required />
                <Field label="备注" value={item.memo} multiline rows={4} />
              </div>
            </section>

            <section className="detail-card">
              <SectionTitle title="合同财务信息" />
              <div className="basic-info-grid basic-info-grid-2">
                <BasicInfoCell label="截至当前计划应收金额" value={item.receivablePlanned} />
                <BasicInfoCell label="截至当前计划应收比例" value={item.receivablePlannedRate} />
                <BasicInfoCell label="票款差额" value={item.invoiceTotal} />
                <BasicInfoCell label="已开发票比例" value={item.invoiceRate} />
                <BasicInfoCell label="已开发票金额" value={item.receivablePlanned} />
                <BasicInfoCell label="未开发票比例" value={item.uninvoicedRate} />
                <BasicInfoCell label="未开发票金额" value={item.uninvoicedTotal} />
                <BasicInfoCell label="实际收款金额" value={item.receivedTotal} />
                <BasicInfoCell label="实际收款比例" value={item.receivedRate} />
                <BasicInfoCell label="未收款金额" value={item.unreceivedTotal} />
                <BasicInfoCell label="未收款比例" value={item.unreceivedRate} />
                <BasicInfoCell label="创建人" value={item.creator} />
                <BasicInfoCell label="创建日期" value={item.createdAt} />
                <BasicInfoCell label="修改人" value={item.updater} />
                <BasicInfoCell label="修改日期" value={item.updatedAt} />
              </div>
            </section>

            <section className="detail-card">
              <SectionTitle title="甲方信息" />
              <SimpleTable
                headers={['序号', '甲方名称', '支付比例（%）', '支付金额（元）', '备注']}
                rows={[['', '没有记录.', '', '', '']]}
                footer={['', '总计', '0.00%', '0.00', '']}
              />
            </section>

            <section className="detail-card">
              <SectionTitle title="乙方信息" />
              <SimpleTable
                headers={['序号', '乙方名称', '收款比例（%）', '乙方合同金额（元）', '工作内容']}
                rows={[['1', item.partyB, '100%', item.taxAmount, '']]}
                footer={['', '总计', '100.00%', item.taxAmount, '']}
              />
            </section>

            <section className="detail-card">
              <SectionTitle title="联合体信息" />
              <SimpleTable
                headers={['序号', '联合体名称', '收款比例（%）', '联合体合同金额（元）', '工作内容']}
                rows={[['', '没有记录.', '', '', '']]}
                footer={['', '总计', '0.00%', '0.00', '']}
              />
            </section>

            <section className="detail-card">
              <SectionTitle title="参与部门" />
              <SimpleTable
                headers={['序号', '部门', '部门类型', '责任人', '产值划分比例%', '金额', '成本分配比例%', '工作内容']}
                rows={[['', '没有记录.', '', '', '', '', '', '']]}
                footer={['', '总计', '', '', '0%', '0.00', '0%', '']}
              />
            </section>
          </>
        )}

        {detailTab === 'plan' && (
          <section className="detail-card">
            <SectionTitle title="履约计划" />
            <div className="table-container">
              <table className="data-table simple-table performance-plan-table">
                <thead>
                  <tr>
                    <th>序号</th>
                    <th>* 收款项</th>
                    <th>* 收款类型</th>
                    <th>收款项编号</th>
                    <th>税率（%）</th>
                    <th>占比（%）</th>
                    <th>收款金额（元）</th>
                    <th>税费（元）</th>
                    <th>税后金额（元）</th>
                    <th>已开票金额（元）</th>
                    <th>已到账金额（元）</th>
                    <th>未到账金额（元）</th>
                    <th>已确认收入（元）</th>
                    <th>预收款节点</th>
                    <th>回访</th>
                    <th>附件</th>
                  </tr>
                </thead>
                <tbody>
                  {performancePlanRows.map((row) => (
                    <tr key={row[3]}>
                      {row.map((cell, cellIndex) => (
                        <td key={`${row[3]}-${cellIndex}`} className={cellIndex >= 4 && cellIndex <= 12 ? 'text-right' : ''}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <td colSpan={5}>收款项 合计</td>
                    <td className="text-right">100.00%</td>
                    <td className="text-right">180,000.00</td>
                    <td />
                    <td />
                    <td className="text-right">0.00</td>
                    <td className="text-right">0.00</td>
                    <td className="text-right">180,000.00</td>
                    <td className="text-right">0.00</td>
                    <td colSpan={3} />
                  </tr>
                  <tr>
                    <td colSpan={6}>人民币金额 总计</td>
                    <td className="text-right">180,000.00</td>
                    <td colSpan={9} />
                  </tr>
                </tfoot>
              </table>
            </div>
          </section>
        )}
      </div>
    );
  }
};

const SectionTitle = ({ title }: { title: string }) => (
  <div className="detail-section-title">
    <span className="detail-section-arrow">⌄</span>
    {title}
  </div>
);

const BasicInfoCell = ({
  label,
  value,
  required,
}: {
  label: string;
  value: string;
  required?: boolean;
}) => (
  <div className="basic-info-cell">
    <div className="basic-info-label">
      {required && <span className="required-mark">*</span>}
      {label}
    </div>
    <div className="basic-info-value">{value || ' '}</div>
  </div>
);

const Field = ({
  label,
  value,
  required,
  hidden,
  multiline,
  rows = 3,
}: {
  label: string;
  value: string;
  required?: boolean;
  hidden?: boolean;
  multiline?: boolean;
  rows?: number;
}) => {
  if (hidden) {
    return <div className="detail-field detail-field-hidden" aria-hidden="true" />;
  }

  return (
    <div className={`detail-field ${multiline ? 'detail-field-multiline' : ''}`}>
      <label>
        {required && <span className="required-mark">*</span>}
        {label}
      </label>
      <div className={`detail-value ${multiline ? 'detail-value-multiline' : ''}`}>
        {multiline ? <div style={{ minHeight: `${rows * 28 + 20}px` }}>{value || ' '}</div> : value || ' '}
      </div>
    </div>
  );
};

const SimpleTable = ({
  headers,
  rows,
  footer,
}: {
  headers: string[];
  rows: string[][];
  footer?: string[];
}) => (
  <div className="table-container">
    <table className="data-table simple-table">
      <thead>
        <tr>
          {headers.map((header) => (
            <th key={header}>{header}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, rowIndex) => (
          <tr key={`${rowIndex}-${row.join('-')}`}>
            {row.map((cell, cellIndex) => (
              <td key={`${rowIndex}-${cellIndex}`}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
      {footer && (
        <tfoot>
          <tr>
            {footer.map((cell, cellIndex) => (
              <td key={`footer-${cellIndex}`}>{cell}</td>
            ))}
          </tr>
        </tfoot>
      )}
    </table>
  </div>
);

export default ContractManagementPage;
