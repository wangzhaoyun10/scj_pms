import React, { useMemo, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { Filter, Plus, RefreshCw, Search, Send, ShieldCheck } from 'lucide-react';
import './BiddingProjectPage.css';

type BidStatus = '草稿' | '已提交' | '审核中' | '已审核';
type BidDetailMainTab = 'basic' | 'result' | 'estimate' | 'profit';
type EstimateSubTab = 'labor' | 'expense' | 'purchase';

interface IBiddingItem {
  id: string;
  bidNo: string;
  planningProjectName: string;
  planningProjectCode: string;
  bidProjectName: string;
  customerName: string;
  department: string;
  bidOwner: string;
  bidMethod: string;
  quoteUpperLimit: string;
  deadline: string;
  submitDate: string;
  status: BidStatus;
  businessTypeMajor: string;
  businessTypeMinor: string;
  contractReview: string;
  profitReview: string;
  involveSubsidiary: string;
  creator: string;
  ourShareAmount: string;
  projectLevel: string;
  tenderNo: string;
  bidCloseTime: string;
  openBidTime: string;
  isElectronicBid: string;
  deliveryMethod: string;
  bidAmount: string;
  tenderer: string;
  needDeposit: string;
  depositAccount: string;
  bidDescription: string;
  winBid: string;
  winBidAmount: string;
  resultRemark: string;
  bidDepositAmount: string;
  winningUnit: string;
  archiveOriginal: string;
  archiveOwner: string;
  archiveDate: string;
  archiveCopies: string;
  qaUser: string;
  borrowed: string;
  trackingStatus: string;
}

const biddingList: IBiddingItem[] = [
  {
    id: 'bid-001',
    bidNo: 'TBXX-2026-001',
    planningProjectName: '策划项目12190916',
    planningProjectCode: 'S250477',
    bidProjectName: '策划项目12190916-投标信息',
    customerName: '深圳市百纳九洲科技有限公司',
    department: '智慧交通事业部',
    bidOwner: 'Admin',
    bidMethod: '公开招标',
    quoteUpperLimit: '1,200.00',
    deadline: '2026-05-12 17:30',
    submitDate: '2026-04-27',
    status: '审核中',
    businessTypeMajor: '智慧交通开发应用',
    businessTypeMinor: '交通咨询项目',
    contractReview: '是',
    profitReview: '否',
    involveSubsidiary: '否',
    creator: '测试环境管理员',
    ourShareAmount: '1,000.00',
    projectLevel: '一般',
    tenderNo: 'ZB-2026-0427',
    bidCloseTime: '2026-05-10 18:00',
    openBidTime: '2026-05-12 09:30',
    isElectronicBid: '是',
    deliveryMethod: '电子',
    bidAmount: '980.00',
    tenderer: '深圳市百纳九洲科技有限公司',
    needDeposit: '否',
    depositAccount: '',
    bidDescription: '本次投标围绕智慧交通开发应用场景展开，重点突出咨询方案能力、实施保障能力和交付经验。',
    winBid: '否',
    winBidAmount: '',
    resultRemark: '投标文件已提交，等待开标结果。',
    bidDepositAmount: '',
    winningUnit: '',
    archiveOriginal: '否',
    archiveOwner: '测试环境管理员',
    archiveDate: '2026-04-27',
    archiveCopies: '',
    qaUser: '',
    borrowed: '否',
    trackingStatus: '等待开标，资料已归档。',
  },
  {
    id: 'bid-002',
    bidNo: 'TBXX-2026-002',
    planningProjectName: '策划项目12190928',
    planningProjectCode: 'S250488',
    bidProjectName: '策划项目12190928-投标信息',
    customerName: '深圳市交通运输局',
    department: '咨询二组',
    bidOwner: '赵峰',
    bidMethod: '邀请招标',
    quoteUpperLimit: '2,800.00',
    deadline: '2026-05-18 18:00',
    submitDate: '2026-04-28',
    status: '已提交',
    businessTypeMajor: '智慧交通开发应用',
    businessTypeMinor: '平台建设项目',
    contractReview: '否',
    profitReview: '是',
    involveSubsidiary: '是',
    creator: '测试环境管理员',
    ourShareAmount: '2,000.00',
    projectLevel: '重点',
    tenderNo: 'YQ-2026-118',
    bidCloseTime: '2026-05-17 16:30',
    openBidTime: '2026-05-19 10:00',
    isElectronicBid: '否',
    deliveryMethod: '纸质',
    bidAmount: '2,360.00',
    tenderer: '深圳市交通运输局',
    needDeposit: '是',
    depositAccount: '6222 1000 9988 7766',
    bidDescription: '投标内容涵盖平台建设、数据治理及专题应用配置，需联合合作单位共同完成交付。',
    winBid: '是',
    winBidAmount: '2,300.00',
    resultRemark: '已中标，待启动合同签订流程。',
    bidDepositAmount: '50.00',
    winningUnit: '深圳市交通设计研究院',
    archiveOriginal: '是',
    archiveOwner: '测试环境管理员',
    archiveDate: '2026-04-27',
    archiveCopies: '2',
    qaUser: '质量管理员A',
    borrowed: '否',
    trackingStatus: '已中标，准备办理履约与合同资料移交。',
  },
  {
    id: 'bid-003',
    bidNo: 'TBXX-2026-003',
    planningProjectName: '策划项目12190935',
    planningProjectCode: 'S250492',
    bidProjectName: '策划项目12190935-投标信息',
    customerName: '深圳市某区交警大队',
    department: '运维中心',
    bidOwner: '郭莉',
    bidMethod: '竞争性磋商',
    quoteUpperLimit: '680.00',
    deadline: '2026-05-08 17:00',
    submitDate: '2026-04-29',
    status: '草稿',
    businessTypeMajor: '智慧交通开发应用',
    businessTypeMinor: '交通咨询项目',
    contractReview: '否',
    profitReview: '否',
    involveSubsidiary: '否',
    creator: '测试环境管理员',
    ourShareAmount: '680.00',
    projectLevel: '一般',
    tenderNo: 'CS-2026-051',
    bidCloseTime: '2026-05-07 17:30',
    openBidTime: '2026-05-09 09:30',
    isElectronicBid: '是',
    deliveryMethod: '电子',
    bidAmount: '650.00',
    tenderer: '深圳市某区交警大队',
    needDeposit: '否',
    depositAccount: '',
    bidDescription: '本次项目以交通治理咨询服务为核心，计划突出案例经验与响应效率优势。',
    winBid: '否',
    winBidAmount: '',
    resultRemark: '正在完善报价与技术方案。',
    bidDepositAmount: '',
    winningUnit: '',
    archiveOriginal: '否',
    archiveOwner: '测试环境管理员',
    archiveDate: '2026-04-27',
    archiveCopies: '',
    qaUser: '',
    borrowed: '否',
    trackingStatus: '方案编制中，尚未发起开标跟踪。',
  },
];

const statusClassMap: Record<BidStatus, string> = {
  草稿: 'badge-gray',
  已提交: 'badge-blue',
  审核中: 'badge-orange',
  已审核: 'badge-green',
};

const detailTabs: Array<{ key: BidDetailMainTab; label: string }> = [
  { key: 'basic', label: '基本信息' },
  { key: 'result', label: '投标结果' },
  { key: 'estimate', label: '投标概算' },
  { key: 'profit', label: '损益表' },
];

const estimateTabs: Array<{ key: EstimateSubTab; label: string }> = [
  { key: 'labor', label: '人工成本概算*' },
  { key: 'expense', label: '费用成本概算*' },
  { key: 'purchase', label: '采购成本概算' },
];

const profitRows = [
  { no: '1', name: '项目收入', amount: '194,174.76' },
  { no: '2', name: '项目成本', amount: '3,360.80', level: 'group' },
  { no: '2.1', name: '生产项目成本', amount: '1,197.09', level: 'subgroup' },
  { no: '2.1.1', name: '人力', amount: '1,000.00', level: 'child' },
  { no: '2.1.2', name: '采购', amount: '97.09', level: 'child' },
  { no: '2.1.3', name: '费用', amount: '100.00', level: 'child' },
  { no: '2.2', name: '策划项目成本', amount: '1,400.00', level: 'subgroup' },
  { no: '2.2.1', name: '人力', amount: '500.00', level: 'child' },
  { no: '2.2.2', name: '采购', amount: '0.00', level: 'child' },
  { no: '2.2.3', name: '费用', amount: '900.00', level: 'child' },
  { no: '2.3', name: '税金及附加', amount: '758.71', level: 'highlight' },
  { no: '2.4', name: '风险准备金', amount: '5.00' },
  { no: '3', name: '项目毛利率要求（%）', amount: '40.00' },
  { no: '4', name: '项目毛利要求值', amount: '2,240.53' },
  { no: '5', name: '满足毛利率要求的报价保底额（下浮前）', amount: '5,769.37' },
  { no: '6', name: '满足毛利率要求的报价保底额（下浮后）', amount: '5,769.37' },
  { no: '7', name: '预计中标价/合同额（下浮前）', amount: '200,000.00' },
  { no: '8', name: '预计中标价/合同额（下浮后）', amount: '200,000.00' },
  { no: '9', name: '预计项目净产值（含税）', amount: '199,900.00' },
  { no: '10', name: '预计项目净产值（不含税）', amount: '194,077.67' },
  { no: '11', name: '预计项目毛利', amount: '190,813.96' },
  { no: '12', name: '预计项目销售毛利率（%）', amount: '98.27' },
  { no: '13', name: '预计项目贡献毛利率（%）', amount: '98.32' },
] as const;

const BiddingProjectPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();
  const [keyword, setKeyword] = useState('');
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [stageFilter, setStageFilter] = useState('全部');
  const [statusFilter, setStatusFilter] = useState('全部');
  const [detailMainTab, setDetailMainTab] = useState<BidDetailMainTab>('basic');
  const [estimateSubTab, setEstimateSubTab] = useState<EstimateSubTab>('labor');

  const isDetail = Boolean(id) || location.pathname.endsWith('/create');
  const detailItem = biddingList.find((item) => item.id === id) || biddingList[0];

  const filteredList = useMemo(() => {
    return biddingList.filter((item) => {
      const matchKeyword =
        !keyword.trim() ||
        [item.bidNo, item.bidProjectName, item.planningProjectName, item.customerName, item.bidOwner].some((text) =>
          text.toLowerCase().includes(keyword.trim().toLowerCase()),
        );
      const matchStage = stageFilter === '全部' || item.businessTypeMinor === stageFilter;
      const matchStatus = statusFilter === '全部' || item.status === statusFilter;
      return matchKeyword && matchStage && matchStatus;
    });
  }, [keyword, stageFilter, statusFilter]);

  if (isDetail) {
    return renderDetail(detailItem);
  }

  return renderList(filteredList);

  function renderList(list: IBiddingItem[]) {
    return (
      <div className="bidding-info-list-page">
        <div className="toolbar">
          <div className="toolbar-left">
            <button className="primary-create-btn" onClick={() => navigate('/bidding/projects/create')}>
              <Plus className="w-4 h-4" />
              新增
            </button>
            <button className="toolbar-btn">
              <Send className="w-4 h-4" />
              提交
            </button>
            <button className="toolbar-btn">审核</button>
            <button className="toolbar-btn">转合同</button>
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
                placeholder="搜索投标编号/投标项目/策划项目/客户/负责人"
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
                <label>业务类型(小类)</label>
                <select value={stageFilter} onChange={(event) => setStageFilter(event.target.value)}>
                  <option value="全部">全部</option>
                  <option value="交通咨询项目">交通咨询项目</option>
                  <option value="平台建设项目">平台建设项目</option>
                </select>
              </div>
              <div className="filter-item">
                <label>状态</label>
                <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
                  <option value="全部">全部</option>
                  <option value="草稿">草稿</option>
                  <option value="已提交">已提交</option>
                  <option value="审核中">审核中</option>
                  <option value="已审核">已审核</option>
                </select>
              </div>
              <div className="filter-item">
                <label>投标负责人</label>
                <input placeholder="请输入投标负责人" />
              </div>
              <div className="filter-item">
                <label>申报日期</label>
                <input type="date" />
              </div>
            </div>
            <div className="filter-actions">
              <button className="filter-btn-primary">查询</button>
              <button
                className="reset-btn"
                onClick={() => {
                  setKeyword('');
                  setStageFilter('全部');
                  setStatusFilter('全部');
                }}
              >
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
            <table className="data-table bidding-info-table">
              <thead>
                <tr>
                  <th style={{ width: '46px' }}>
                    <input type="checkbox" />
                  </th>
                  <th style={{ width: '130px' }}>投标编号</th>
                  <th style={{ width: '260px' }}>投标项目名称</th>
                  <th style={{ width: '220px' }}>策划项目名称</th>
                  <th style={{ width: '180px' }}>客户名称</th>
                  <th style={{ width: '120px' }}>所属生产部门</th>
                  <th style={{ width: '100px' }}>负责人</th>
                  <th style={{ width: '120px' }}>业务类型(小类)</th>
                  <th style={{ width: '110px' }}>我方占比金额</th>
                  <th style={{ width: '140px' }}>申报日期</th>
                  <th style={{ width: '110px' }}>状态</th>
                </tr>
              </thead>
              <tbody>
                {list.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <input type="checkbox" />
                    </td>
                    <td>
                      <span className="table-link" onClick={() => navigate(`/bidding/projects/${item.id}`)}>
                        {item.bidNo}
                      </span>
                    </td>
                    <td>
                      <span className="table-link" onClick={() => navigate(`/bidding/projects/${item.id}`)}>
                        {item.bidProjectName}
                      </span>
                      <div className="sub-line">招标编号：{item.tenderNo}</div>
                    </td>
                    <td>
                      <strong>{item.planningProjectName}</strong>
                      <div className="sub-line">项目编号：{item.planningProjectCode}</div>
                    </td>
                    <td>{item.customerName}</td>
                    <td>{item.department}</td>
                    <td>{item.bidOwner}</td>
                    <td>{item.businessTypeMinor}</td>
                    <td>{item.ourShareAmount}</td>
                    <td>{item.submitDate}</td>
                    <td>
                      <span className={`status-badge ${statusClassMap[item.status]}`}>{item.status}</span>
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

  function renderDetail(item: IBiddingItem) {
    return (
      <div className="bidding-detail-page">
        <div className="detail-toolbar">
          <div className="detail-toolbar-left">
            <button className="detail-primary-btn">
              保存
            </button>
            <button className="detail-toolbar-btn">
              <Send className="w-4 h-4" />
              提交
            </button>
            <button className="detail-toolbar-btn">
              <ShieldCheck className="w-4 h-4" />
              审核
            </button>
            <button className="detail-toolbar-btn" onClick={() => navigate('/bidding/projects')}>
              列表
            </button>
            <button className="detail-toolbar-btn" onClick={() => navigate(-1)}>
              退出
            </button>
          </div>
        </div>

        <section className="detail-card">
          <div className="detail-main-tabs">
            {detailTabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                className={`detail-main-tab ${detailMainTab === tab.key ? 'active' : ''}`}
                onClick={() => setDetailMainTab(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {detailMainTab === 'basic' && (
            <div className="detail-form-grid">
              <Field label="策划项目名称" value={`${item.planningProjectName}（${item.planningProjectCode}）`} link />
              <Field label="流水号" value="" />
              <Field label="投标项目名称" value={item.bidProjectName} />
              <Field label="创建人" value={item.creator} />
              <Field label="所属生产部门" value={item.department} />
              <Field label="我方占比金额" value={item.ourShareAmount} />
              <Field label="投标负责人" value={item.bidOwner} />
              <Field label="申报日期" value={item.submitDate} />
              <Field label="项目等级" value={item.projectLevel} />
              <Field label="业务类型(大类)" value={item.businessTypeMajor} />
              <Field label="合同是否预评审" value={item.contractReview} />
              <Field label="业务类型(小类)" value={item.businessTypeMinor} />
              <Field label="项目毛利是否评审" value={item.profitReview} />
              <Field label="是否涉及子公司" value={item.involveSubsidiary} />
            </div>
          )}

          {detailMainTab === 'result' && (
            <div className="detail-form-grid">
              <Field label="投标保证金" value={item.bidDepositAmount} />
              <Field label="是否中标" value={item.winBid} radio />
              <Field label="中标单位" value={item.winningUnit} />
              <Field label="中标金额" value={item.winBidAmount} />
              <Field label="中标时间" value={item.openBidTime} />
              <Field label="" value="" hidden />
              <Field label="情况说明" value={item.resultRemark} wide multiline rows={3} />
              <Field label="原件是否存档" value={item.archiveOriginal} radio />
              <Field label="存档人" value={item.archiveOwner} />
              <Field label="存档日期" value={item.archiveDate} />
              <Field label="存档份数" value={item.archiveCopies} />
              <Field label="qa（用户）" value={item.qaUser} />
              <Field label="是否取数" value={item.borrowed} radio />
              <Field label="跟踪情况" value={item.trackingStatus} wide multiline rows={3} />
            </div>
          )}

          {detailMainTab === 'estimate' && renderEstimateSection()}

          {detailMainTab === 'profit' && renderProfitSection()}
        </section>
      </div>
    );
  }

  function renderEstimateSection() {
    return (
      <div className="estimate-section">
        <div className="estimate-sub-tabs">
          {estimateTabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              className={`estimate-sub-tab ${estimateSubTab === tab.key ? 'active' : ''}`}
              onClick={() => setEstimateSubTab(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="estimate-toolbar">
          <button className="estimate-tool-btn">添加</button>
          <button className="estimate-tool-btn">删除</button>
        </div>

        {estimateSubTab === 'labor' && (
          <div className="estimate-table-wrap">
            <table className="estimate-table">
              <thead>
                <tr>
                  <th style={{ width: '40px' }}>
                    <input type="checkbox" />
                  </th>
                  <th style={{ width: '320px' }}>* 资源团队</th>
                  <th style={{ width: '160px' }}>资源类型</th>
                  <th style={{ width: '160px' }}>* 预计投入人天</th>
                  <th style={{ width: '160px' }}>费率(人天)</th>
                  <th style={{ width: '180px' }}>成本小计（元）</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <input type="checkbox" />
                  </td>
                  <td>科研组</td>
                  <td>G16</td>
                  <td className="text-right">1.0</td>
                  <td className="text-right">1,000.0</td>
                  <td className="text-right">1,000.00</td>
                </tr>
                <tr className="estimate-input-row">
                  <td>
                    <input type="checkbox" />
                  </td>
                  <td>
                    <div className="estimate-input" />
                  </td>
                  <td>
                    <div className="estimate-select" />
                  </td>
                  <td>
                    <div className="estimate-input" />
                  </td>
                  <td />
                  <td />
                </tr>
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan={5} className="estimate-total-label">
                    总计
                  </td>
                  <td className="text-right">1,000.00</td>
                </tr>
              </tfoot>
            </table>
          </div>
        )}

        {estimateSubTab === 'expense' && (
          <div className="estimate-table-wrap">
            <table className="estimate-table">
              <thead>
                <tr>
                  <th style={{ width: '40px' }}>
                    <input type="checkbox" />
                  </th>
                  <th>* 费用项</th>
                  <th style={{ width: '320px' }}>说明</th>
                  <th style={{ width: '180px' }}>* 金额（元）</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <input type="checkbox" />
                  </td>
                  <td>业务接待费</td>
                  <td>1</td>
                  <td className="text-right">100.00</td>
                </tr>
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan={3} className="estimate-total-label">
                    总计
                  </td>
                  <td className="text-right">100.00</td>
                </tr>
              </tfoot>
            </table>
          </div>
        )}

        {estimateSubTab === 'purchase' && (
          <div className="estimate-table-wrap estimate-table-scroll">
            <table className="estimate-table estimate-wide-table">
              <thead>
                <tr>
                  <th rowSpan={2} style={{ width: '40px' }}>
                    <input type="checkbox" />
                  </th>
                  <th colSpan={7}>招标文件清单信息</th>
                  <th colSpan={8}>预计采购信息</th>
                </tr>
                <tr>
                  <th style={{ width: '150px' }}>* 项目内容</th>
                  <th style={{ width: '240px' }}>* 设备材料/软件名/技术服务名称</th>
                  <th style={{ width: '220px' }}>* 规格型号/参数/要求</th>
                  <th style={{ width: '120px' }}>* 计量单位</th>
                  <th style={{ width: '130px' }}>* 预计主合同数量</th>
                  <th style={{ width: '150px' }}>* 预计主合同单价</th>
                  <th style={{ width: '150px' }}>* 预计主合同合价</th>
                  <th style={{ width: '130px' }}>* 预计采购数量</th>
                  <th style={{ width: '150px' }}>* 预计采购单价（元）</th>
                  <th style={{ width: '100px' }}>* 税率（%）</th>
                  <th style={{ width: '120px' }}>* 税额（元）</th>
                  <th style={{ width: '140px' }}>* 不含税金额（元）</th>
                  <th style={{ width: '120px' }}>* 价税合计（元）</th>
                  <th style={{ width: '120px' }}>* 采购类型</th>
                  <th style={{ width: '140px' }}>成本承担部门</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <input type="checkbox" />
                  </td>
                  <td>应用软件开发费</td>
                  <td>1</td>
                  <td>1</td>
                  <td>1</td>
                  <td className="text-right">1</td>
                  <td className="text-right">200,000.00</td>
                  <td className="text-right">1</td>
                  <td className="text-right">100.00</td>
                  <td className="text-right">3%</td>
                  <td className="text-right">2.91</td>
                  <td className="text-right">97.09</td>
                  <td className="text-right">100.00</td>
                  <td>服务采购</td>
                  <td>顾问专家</td>
                </tr>
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan={5} className="estimate-total-label">
                    总计
                  </td>
                  <td className="text-right">1.00</td>
                  <td className="text-right">200,000.00</td>
                  <td />
                  <td />
                  <td />
                  <td className="text-right">2.91</td>
                  <td className="text-right">97.09</td>
                  <td className="text-right">100.00</td>
                  <td colSpan={2} />
                </tr>
              </tfoot>
            </table>
          </div>
        )}
      </div>
    );
  }

  function renderProfitSection() {
    return (
      <div className="profit-section">
        <div className="profit-toolbar">
          <div className="profit-control">
            <span>增值税税率（%）</span>
            <div className="profit-select">3</div>
          </div>
          <div className="profit-control">
            <span>下浮率（%）</span>
            <div className="profit-input" />
          </div>
        </div>

        <div className="profit-table-wrap">
          <table className="profit-table">
            <thead>
              <tr>
                <th style={{ width: '90px' }}>序号</th>
                <th>成本科目</th>
                <th style={{ width: '180px' }}>金额</th>
              </tr>
            </thead>
            <tbody>
              {profitRows.map((row) => (
                <tr key={row.no} className={row.level ? `profit-row-${row.level}` : ''}>
                  <td className="profit-no">
                    {(row.level === 'group' || row.level === 'subgroup') && <span className="profit-arrow">⌄</span>}
                    {row.no}
                  </td>
                  <td className={`profit-name ${row.level === 'child' ? 'profit-name-child' : ''}`}>{row.name}</td>
                  <td className="text-right">{row.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }
};

const Field = ({
  label,
  value,
  link,
  radio,
  wide,
  multiline,
  rows = 3,
  hidden,
}: {
  label: string;
  value: string;
  link?: boolean;
  radio?: boolean;
  wide?: boolean;
  multiline?: boolean;
  rows?: number;
  hidden?: boolean;
}) => {
  if (hidden) {
    return <div className="detail-field detail-field-hidden" aria-hidden="true" />;
  }

  return (
    <div className={`detail-field ${wide ? 'wide' : ''} ${multiline ? 'detail-field-multiline' : ''}`}>
      <label>{label}</label>
      <div className={`detail-value ${link ? 'link' : ''} ${multiline ? 'detail-value-multiline' : ''}`}>
        {radio ? (
          <span className="radio-text">
            {value === '是' || value === '电子' ? '◉' : '○'} 是
            <span className="radio-gap" />
            {value === '否' || value === '纸质' ? '◉' : '○'} 否
          </span>
        ) : multiline ? (
          <div className="multiline-box" style={{ minHeight: `${rows * 28 + 20}px` }}>
            {value || ' '}
          </div>
        ) : (
          value || ' '
        )}
      </div>
    </div>
  );
};

export default BiddingProjectPage;
