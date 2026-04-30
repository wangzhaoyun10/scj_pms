import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { DownloadIcon, FilterIcon, PlusIcon, RefreshCwIcon } from 'lucide-react';
import '../PlanningStageProjectListPage/PlanningStageProjectListPage.css';

const opportunityHeaders = ['业务编号', '业务名称', '业务类型', '阶段状态', '客户名称', '来源渠道/来源线索', '客户经理', '预计金额', '下一步动作', '关联对象'];

const opportunityRows = [
  ['XS-2026-018', '低空交通监管平台线索', '线索', '待转商机', '深圳市低空经济专班', '客户来访', '陈杰', '-', '确认客户需求背景', '-'],
  ['XS-2026-019', '道路安全改善咨询线索', '线索', '已转商机', '深圳市公安局交通警察支队龙岗大队', '客户拜访', '郭莹', '30.0 万元', '查看关联商机', 'OPP-2026-001'],
  ['OPP-2026-001', '龙岗区道路交通安全改善提升咨询服务商机', '商机', '已转策划', '深圳市公安局交通警察支队龙岗大队', 'XS-2026-019', '郭莹', '30.0 万元', '查看策划管理', 'CH-2026-001'],
  ['OPP-2026-003', '深圳市智慧交通平台二期建设商机', '商机', '待转策划', '深圳市交通运输局', '-', '李玮', '520.0 万元', '转策划立项', '-'],
  ['OPP-2026-004', '湾区低空交通运行监管平台商机', '商机', '商机跟进中', '深圳市低空经济专班', 'XS-2026-018', '陈杰', '640.0 万元', '补充客户预算信息', '-'],
];

const configs = {
  opportunities: {
    title: '线索/商机',
    primary: '新增线索',
    actions: ['提交', '审核', '转商机', '转策划立项', '关闭'],
    headers: opportunityHeaders,
    rows: opportunityRows,
  },
  contracts: {
    title: '合同台账',
    primary: '新增合同',
    actions: ['变更', '合同关闭'],
    headers: ['合同编号', '合同名称', '来源策划项目', '客户名称', '合同状态', '合同经理', '下一步动作'],
    rows: [
      ['HT-2026-001', '深圳市智慧交通平台二期咨询合同', 'CH-2026-002', '深圳市交通运输局', '待签订', '吴嘉豪', '补充合同前置资料'],
      ['HT-2026-002', '道路交通安全改善咨询合同', 'CH-2026-001', '深圳市公安局交通警察支队龙岗大队', '待转入', '孙梦韵', '等待中标确认'],
    ],
  },
  tracking: {
    title: '策划跟踪台账',
    primary: '新增跟踪',
    actions: ['生成任务', '归档记录'],
    headers: ['跟踪编号', '策划项目', '客户名称', '策划阶段', '最新进展', '下一步动作', '责任人', '计划时间'],
    rows: [
      ['GZ-2026-001', '龙岗区道路交通安全改善提升咨询服务', '深圳市公安局交通警察支队龙岗大队', '方案策划', '客户认可总体方案方向', '补充预算口径', '孙梦韵', '2026-05-08'],
    ],
  },
  bidding: {
    title: '投标管理',
    primary: '新增投标策划',
    actions: ['发起呈批', '文件审批'],
    headers: ['策划编号', '策划项目', '客户名称', '投标环节', '审批状态', '负责人', '下一步动作'],
    rows: [
      ['CH-2026-002', '深圳市智慧交通平台二期策划项目', '深圳市交通运输局', '投标策划', '方案审批已通过', '吴嘉豪', '发起投标呈批'],
    ],
  },
};

type PageType = keyof typeof configs;

const createClueFields = [
  ['线索编号', '系统自动生成'],
  ['线索名称', ''],
  ['业务类型', '线索'],
  ['阶段状态', '待跟进'],
  ['客户名称', ''],
  ['客户联系人', ''],
  ['联系人电话', ''],
  ['联系人职务', ''],
  ['战区', ''],
  ['来源渠道/来源线索', '客户来访'],
  ['线索详细描述', ''],
  ['客户经理', ''],
  ['预计金额', ''],
  ['下一步动作', '确认客户需求背景'],
  ['关联对象', '-'],
];

const clueBasicExtraFields = [
  ['客户联系人', '王工'],
  ['联系人电话', '138****2608'],
  ['联系人职务', '项目负责人'],
  ['战区', '湾区战区'],
  ['线索详细描述', '客户关注低空飞行活动监管、运行态势感知和跨部门协同处置能力，希望先了解平台建设可行性和实施路径。'],
];

const opportunityBasicExtraFields = [
  ['客户联系人', '刘工'],
  ['联系人电话', '0755-00000000'],
  ['联系人职务', '业务负责人'],
  ['战区', '深圳战区'],
  ['商机详细描述', '商机已完成前期需求识别，需继续确认预算、采购方式、竞争情况和可交付能力。'],
];

const assigneeUsers = [
  { name: '陈杰', department: '经营策划部' },
  { name: '郭莹', department: '经营策划部' },
  { name: '李玮', department: '经营策划部' },
  { name: '孙梦韵', department: '经营策划部' },
  { name: '吴嘉豪', department: '经营策划部' },
];

const followUpHeaders = ['跟进时间', '跟进方式', '跟进内容', '客户反馈', '下一步计划', '责任人'];

const followUpRows = [
  ['2026-04-20', '客户拜访', '沟通项目背景、建设范围和预算口径', '客户希望补充同类案例', '整理案例材料并预约二次沟通', '郭莹'],
  ['2026-04-23', '电话沟通', '确认需求边界和预期成果', '客户认可先形成初步方案', '完善商机材料后转策划立项', '郭莹'],
];

const conversionElements = [
  { key: 'customer', label: '客户', desc: '已明确客户主体、联系人和客户经理' },
  { key: 'fund', label: '资金', desc: '已确认预算、资金来源或采购意向' },
  { key: 'demand', label: '需求', desc: '已明确建设诉求、范围和下一步动作' },
  { key: 'capability', label: '能力', desc: '已判断公司具备可承接、可交付能力' },
];

const documentInfoFields = [
  ['创建人', '18628470762'],
  ['创建时间', '2026-04-29 17:10:40'],
  ['修改人', '18628470762'],
  ['修改时间', '2026-04-29 17:15:35'],
  ['审核人', '18628470762'],
  ['审核日期', '2026-04-29 17:15:39'],
  ['关闭状态', '已关闭'],
  ['关闭人', '18628470762'],
  ['关闭日期', '2026-04-29 17:25:45'],
  ['手工关闭', '是'],
];

const contractBaseFields = [
  ['流水号', 'S200887-ZH00'],
  ['审批状态', '待审批'],
  ['甲方', '福建省高速公路信息科技有限公司'],
  ['乙方', '深圳市城市交通规划设计研究中心有限公司'],
  ['标题', '福建省高速公路信息科技有限公司2021-2023年战略协作队伍入围单位项目'],
  ['所属战区', '深圳市城市交通规划设计研究中心股份有限公司'],
  ['合同名称', '道路交通安全改善咨询合同'],
  ['合同编号', 'HT-2026-002'],
  ['主导部门', '经营策划部'],
  ['合同文本状态', '中标未签合同'],
  ['合同有效期', '2026-05-01 至 2027-04-30'],
  ['关联策划项目', 'CH-2026-001'],
  ['经办人', '王童'],
  ['合同状态', '待评审'],
];

const contractStampFields = [
  ['盖章份数', ''],
  ['盖章日期', ''],
  ['盖章人', ''],
];

const contractArchiveFields = [
  ['合同原件存档份数', ''],
  ['原件合同是否已存档', ''],
  ['存档人', ''],
  ['合同存档日期', ''],
  ['合同签约日期', ''],
  ['扫描件合同是否已归档', ''],
];

const contractDetailBasicFields = [
  { label: '所属项目', value: '', required: true },
  { label: '关联策划项目', value: 'BRT4号线规划（M-060164）' },
  { label: '合同编号', value: '060164-ZH01' },
  { label: '合同状态', value: '履约' },
  { label: '合同名称', value: '深圳市快速公交（BRT）4号线详细规划', required: true },
  { label: '所属战区', value: '深圳市城市交通规划设计研究中心股份有限公司', required: true },
  { label: '合同责任人', value: '管理员' },
  { label: '合同类别', value: '常规合同' },
  { label: '主导部门', value: '运维中心/智能公司（封存）' },
  { label: '招投标类型', value: '中标项目', required: true },
  { label: '投标项目', value: '' },
  { label: '合同文本状态', value: '签回合同' },
  { label: '入库合同', value: '' },
  { label: '币种', value: '', required: true },
  { label: '签约时汇率', value: '0' },
  { label: '合同总额', value: '0.00', required: true },
  { label: '我方合同金额', value: '0.00' },
  { label: '合同金额大写', value: '伍拾陆万捌仟元整' },
  { label: '人民币金额（元）', value: '568,000.00', required: true },
  { label: '人民币金额大写', value: '伍拾陆万捌仟元整' },
  { label: '不含税金额', value: '535,849' },
  { label: '税率', value: '6.0%' },
  { label: '税金', value: '32,151' },
];

const contractDetailSignFields = [
  { label: '甲方（合同对方）', value: '深圳市规划和自然资源局', required: true },
  { label: '乙方', value: '深圳市城市交通规划设计研究中心股份有限公司', required: true },
  { label: '是否联合体', value: '', required: true },
  { label: '联合体', value: '' },
  { label: '发起日期', value: '', required: true },
  { label: '申请部门', value: '智能公司' },
];

const contractDetailFinanceFields = [
  { label: '截至当前计划应收金额', value: '0.00' },
  { label: '截至当前计划应收比例', value: '0%' },
  { label: '票款差额', value: '568,000' },
  { label: '已开发票比例', value: '0%' },
  { label: '已开发票金额', value: '0.00' },
  { label: '未开发票比例', value: '100%' },
  { label: '未开发票金额', value: '568,000' },
  { label: '实际收款金额', value: '0.00' },
  { label: '实际收款比例', value: '0%' },
  { label: '未收款金额', value: '568,000.00' },
  { label: '未收款比例', value: '100%' },
  { label: '创建人', value: '管理员' },
  { label: '创建日期', value: '2021-07-04' },
  { label: '修改人', value: '管理员' },
  { label: '修改日期', value: '2023-11-08' },
];

const contractDetailPartyARows = [['1', '深圳市规划和自然资源局', '100%', '568,000.00', '']];
const contractDetailPartyBRows = [['1', '深圳市城市交通规划设计研究中心股份有限公司', '100%', '568,000.00', '']];

const contractPaymentPlanRows = [
  ['1', '首期款', '收款', '060335-ZH0101', '6', '25.00%', '220,000.00', '12,452.83', '207,547.17', '0.00', '0.00', '220,000.00', '0.00', false],
  ['2', '第二期款', '收款', '060335-ZH0102', '6', '45.00%', '396,000.00', '22,415.09', '373,584.91', '0.00', '0.00', '396,000.00', '0.00', false],
  ['3', '第三期款', '收款', '060335-ZH0103', '6', '20.00%', '176,000.00', '9,962.26', '166,037.74', '0.00', '0.00', '176,000.00', '0.00', false],
  ['4', '第四期款', '收款', '060335-ZH0104', '6', '10.00%', '88,000.00', '4,981.13', '83,018.87', '0.00', '0.00', '88,000.00', '0.00', false],
];

const PlanningStageSimpleListPage: React.FC<{ type: PageType }> = ({ type }) => {
  const config = configs[type] || configs.opportunities;
  const navigate = useNavigate();
  const { id } = useParams();
  const [showFilter, setShowFilter] = useState(false);
  const [pageSize, setPageSize] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);
  const [showAssigneePicker, setShowAssigneePicker] = useState(false);
  const [assignedManager, setAssignedManager] = useState('');
  const [selectedRowIds, setSelectedRowIds] = useState<string[]>([]);
  const [showConvertDialog, setShowConvertDialog] = useState(false);
  const [convertedToOpportunity, setConvertedToOpportunity] = useState(false);
  const [conversionChecked, setConversionChecked] = useState<Record<string, boolean>>({});
  const [contractTab, setContractTab] = useState<'basic' | 'payment'>('basic');

  const pageCount = Math.max(1, Math.ceil(config.rows.length / pageSize));
  const safePage = Math.min(currentPage, pageCount);
  const pagedRows = config.rows.slice((safePage - 1) * pageSize, safePage * pageSize);
  const pageRowIds = pagedRows.map((row) => String(row[0]));
  const allPageRowsSelected = pageRowIds.length > 0 && pageRowIds.every((rowId) => selectedRowIds.includes(rowId));
  const canConvertToOpportunityFromList = conversionElements.every((item) => conversionChecked[item.key]);
  const detailRow = type === 'opportunities' && id ? opportunityRows.find((row) => row[0] === id) : undefined;
  const contractRow = type === 'contracts' && id ? configs.contracts.rows.find((row) => row[0] === id) : undefined;
  const isCreateClue = type === 'opportunities' && id === 'create';

  if (contractRow) {
    const renderContractFields = (fields: typeof contractDetailBasicFields) => (
      <div className="planning-stage-contract-form-grid">
        {fields.map((field) => (
          <div key={field.label} className="planning-stage-contract-field">
            <span className={field.required ? 'required' : ''}>{field.label}</span>
            <strong>{field.value}</strong>
          </div>
        ))}
      </div>
    );

    return (
      <div className="planning-stage-list-page">
        <div className="planning-stage-page-title">
          <div>
            <h1>合同明细</h1>
          </div>
        </div>

        <div className="planning-stage-toolbar planning-stage-kd-toolbar">
          <div className="planning-stage-toolbar-left">
            <button className="planning-stage-primary-btn">保存</button>
            <button className="planning-stage-btn">提交</button>
            <button className="planning-stage-btn">审核</button>
            <button className="planning-stage-btn">变更</button>
            <button className="planning-stage-btn">合同关闭</button>
            <button className="planning-stage-btn" onClick={() => window.location.reload()}>刷新</button>
            <button className="planning-stage-btn" onClick={() => navigate('/planning-stage/contracts')}>列表</button>
            <button className="planning-stage-btn" onClick={() => navigate('/planning-stage/contracts')}>退出</button>
          </div>
        </div>

        {contractTab === 'basic' && (
          <>
        <section className="planning-stage-table-card planning-stage-contract-detail">
          <div className="planning-stage-detail-head">
            <div className="planning-stage-contract-head-tabs">
              <button className="active" onClick={() => setContractTab('basic')}>基本信息</button>
              <button onClick={() => setContractTab('payment')}>收款计划</button>
            </div>
          </div>
          {renderContractFields(contractDetailBasicFields)}
        </section>

        <section className="planning-stage-table-card planning-stage-contract-detail">
          <div className="planning-stage-detail-head">
            <strong>合同签订信息</strong>
          </div>
          {renderContractFields(contractDetailSignFields)}
        </section>

        <section className="planning-stage-table-card planning-stage-contract-detail">
          <div className="planning-stage-detail-head">
            <strong>其他信息</strong>
          </div>
          <div className="planning-stage-contract-form-grid">
            <div className="planning-stage-contract-field planning-stage-contract-field-wide planning-stage-contract-textarea">
              <span className="required">合同洽谈及内容说明</span>
              <strong />
            </div>
            <div className="planning-stage-contract-field planning-stage-contract-field-wide planning-stage-contract-textarea">
              <span>备注</span>
              <strong />
            </div>
          </div>
        </section>

        <section className="planning-stage-table-card planning-stage-contract-detail">
          <div className="planning-stage-detail-head">
            <strong>合同财务信息</strong>
          </div>
          {renderContractFields(contractDetailFinanceFields)}
        </section>

        <section className="planning-stage-table-card planning-stage-contract-detail">
          <div className="planning-stage-detail-head">
            <strong>甲方信息</strong>
          </div>
          <div className="planning-stage-contract-table-wrap">
            <table className="planning-stage-table planning-stage-contract-table">
              <thead>
                <tr>
                  <th>序号</th>
                  <th>甲方名称</th>
                  <th>支付比例（%）</th>
                  <th>支付金额（元）</th>
                  <th>备注</th>
                </tr>
              </thead>
              <tbody>
                {contractDetailPartyARows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell) => <td key={cell}>{cell}</td>)}
                  </tr>
                ))}
                <tr className="planning-stage-contract-total-row">
                  <td colSpan={2}>总计</td>
                  <td>100.00%</td>
                  <td>568,000.00</td>
                  <td />
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="planning-stage-table-card planning-stage-contract-detail">
          <div className="planning-stage-detail-head">
            <strong>乙方信息</strong>
          </div>
          <div className="planning-stage-contract-table-wrap">
            <table className="planning-stage-table planning-stage-contract-table">
              <thead>
                <tr>
                  <th>序号</th>
                  <th>乙方名称</th>
                  <th>收款比例（%）</th>
                  <th>乙方合同金额（元）</th>
                  <th>工作内容</th>
                </tr>
              </thead>
              <tbody>
                {contractDetailPartyBRows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell) => <td key={cell}>{cell}</td>)}
                  </tr>
                ))}
                <tr className="planning-stage-contract-total-row">
                  <td colSpan={2}>总计</td>
                  <td>100.00%</td>
                  <td>568,000.00</td>
                  <td />
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="planning-stage-table-card planning-stage-contract-detail">
          <div className="planning-stage-detail-head">
            <strong>联合体信息</strong>
          </div>
          <div className="planning-stage-contract-table-wrap">
            <table className="planning-stage-table planning-stage-contract-table">
              <thead>
                <tr>
                  <th>序号</th>
                  <th>联合体名称</th>
                  <th>收款比例（%）</th>
                  <th>联合体合同金额（元）</th>
                  <th>工作内容</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colSpan={5} className="planning-stage-empty-cell">没有记录.</td>
                </tr>
                <tr className="planning-stage-contract-total-row">
                  <td colSpan={2}>总计</td>
                  <td>0.00%</td>
                  <td>0.00</td>
                  <td />
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="planning-stage-table-card planning-stage-contract-detail">
          <div className="planning-stage-detail-head">
            <strong>参与部门</strong>
          </div>
          <div className="planning-stage-contract-table-wrap">
            <table className="planning-stage-table planning-stage-contract-table">
              <thead>
                <tr>
                  <th>序号</th>
                  <th>部门</th>
                  <th>部门类型</th>
                  <th>责任人</th>
                  <th>产值划分比例%</th>
                  <th>金额</th>
                  <th>成本分配比例%</th>
                  <th>工作内容</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colSpan={8} className="planning-stage-empty-cell">没有记录.</td>
                </tr>
                <tr className="planning-stage-contract-total-row">
                  <td colSpan={4}>总计</td>
                  <td>0%</td>
                  <td>0.00</td>
                  <td>0%</td>
                  <td />
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="planning-stage-table-card planning-stage-contract-detail">
          <div className="planning-stage-detail-head">
            <strong>附件 0</strong>
          </div>
          <div className="planning-stage-contract-attachment">
            <div className="planning-stage-contract-attachment-toolbar">
              <button className="planning-stage-btn">上传文件</button>
              <span>支持ctrl+v粘贴截图</span>
            </div>
            <div className="planning-stage-contract-upload-area">
              <strong>+</strong>
              <span>点击或拖拽上传</span>
            </div>
          </div>
        </section>
          </>
        )}

        {contractTab === 'payment' && (
          <section className="planning-stage-table-card planning-stage-contract-detail planning-stage-contract-payment-detail">
            <div className="planning-stage-detail-head">
              <div className="planning-stage-contract-head-tabs">
                <button onClick={() => setContractTab('basic')}>基本信息</button>
                <button className="active" onClick={() => setContractTab('payment')}>收款计划</button>
              </div>
            </div>
            <div className="planning-stage-contract-table-wrap">
              <table className="planning-stage-table planning-stage-contract-table planning-stage-contract-payment-table">
                <thead>
                  <tr>
                    <th>序号</th>
                    <th><span className="required">收款项</span></th>
                    <th><span className="required">收款类型</span></th>
                    <th>收款项编号</th>
                    <th>税率（%）</th>
                    <th>占比（%）</th>
                    <th>收款金额（元）</th>
                    <th>税费（元）</th>
                    <th>税后金额（元）</th>
                    <th>已开票金额（元）</th>
                    <th>已到金额（元）</th>
                    <th>未到金额（元）</th>
                    <th>已确认收入（元）</th>
                    <th>预收款节点</th>
                  </tr>
                </thead>
                <tbody>
                  {contractPaymentPlanRows.map((row) => (
                    <tr key={String(row[0])}>
                      {row.slice(0, 13).map((cell, cellIndex) => (
                        <td key={`${row[0]}-${cellIndex}`} className={cellIndex === 1 ? 'planning-stage-contract-link-cell' : ''}>{cell}</td>
                      ))}
                      <td><input type="checkbox" checked={Boolean(row[13])} readOnly /></td>
                    </tr>
                  ))}
                  <tr className="planning-stage-contract-total-row">
                    <td colSpan={5}>收款项 合计</td>
                    <td>100.00%</td>
                    <td>880,000.00</td>
                    <td />
                    <td />
                    <td>0.00</td>
                    <td>0.00</td>
                    <td>880,000.00</td>
                    <td>0.00</td>
                    <td />
                  </tr>
                  <tr className="planning-stage-contract-total-row">
                    <td colSpan={6}>人民币金额 总计</td>
                    <td>880,000.00</td>
                    <td colSpan={7} />
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        )}
      </div>
    );
  }

  if (contractRow) {
    return (
      <div className="planning-stage-list-page">
        <div className="planning-stage-page-title">
          <div>
            <h1>合同明细</h1>
          </div>
        </div>

        <div className="planning-stage-toolbar">
          <div className="planning-stage-toolbar-left">
            <button className="planning-stage-primary-btn">保存</button>
            <button className="planning-stage-btn">提交</button>
            <button className="planning-stage-btn">审核</button>
            <button className="planning-stage-btn" onClick={() => window.location.reload()}>刷新</button>
            <button className="planning-stage-btn" onClick={() => navigate('/planning-stage/contracts')}>列表</button>
            <button className="planning-stage-btn" onClick={() => navigate('/planning-stage/contracts')}>退出</button>
          </div>
        </div>

        <section className="planning-stage-table-card planning-stage-contract-detail">
          <div className="planning-stage-detail-head">
            <strong>基本信息</strong>
          </div>
          <div className="planning-stage-contract-form-grid">
            {contractBaseFields.map(([label, value]) => (
              <div key={label} className="planning-stage-contract-field">
                <span className={['甲方', '标题', '所属战区', '合同名称', '合同编号', '主导部门', '关联策划项目'].includes(label) ? 'required' : ''}>
                  {label}
                </span>
                <strong>{label === '合同编号' ? contractRow[0] : label === '合同名称' ? contractRow[1] : label === '关联策划项目' ? contractRow[2] : value}</strong>
              </div>
            ))}
            <div className="planning-stage-contract-field planning-stage-contract-field-wide planning-stage-contract-textarea">
              <span className="required">合同洽谈及内容说明</span>
              <strong>
                中心领导：本合同由策划项目中标后转入，当前需补充合同签订前置资料、确认合同文本状态、经办人及归档要求。请按合同管理要求完成审批后推进签订。
              </strong>
            </div>
            <div className="planning-stage-contract-field planning-stage-contract-field-wide planning-stage-contract-textarea compact">
              <span>备注</span>
              <strong />
            </div>
          </div>
        </section>

        <section className="planning-stage-table-card planning-stage-contract-detail">
          <div className="planning-stage-detail-head">
            <strong>合同盖章信息</strong>
          </div>
          <div className="planning-stage-contract-form-grid">
            {contractStampFields.map(([label, value]) => (
              <div key={label} className="planning-stage-contract-field">
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
            <div className="planning-stage-contract-field planning-stage-contract-field-wide planning-stage-contract-textarea compact">
              <span>盖章备注</span>
              <strong />
            </div>
          </div>
        </section>

        <section className="planning-stage-table-card planning-stage-contract-detail">
          <div className="planning-stage-detail-head">
            <strong>合同存档信息</strong>
          </div>
          <div className="planning-stage-contract-form-grid">
            {contractArchiveFields.map(([label, value]) => (
              <div key={label} className="planning-stage-contract-field">
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
            <div className="planning-stage-contract-field planning-stage-contract-field-wide planning-stage-contract-textarea compact">
              <span>存档备注</span>
              <strong />
            </div>
            <div className="planning-stage-contract-field">
              <span>创建人</span>
              <strong>王童</strong>
            </div>
            <div className="planning-stage-contract-field">
              <span>创建日期</span>
              <strong>2021-02-24</strong>
            </div>
            <div className="planning-stage-contract-field">
              <span>修改人</span>
              <strong>林涛</strong>
            </div>
            <div className="planning-stage-contract-field">
              <span>最后修改时间</span>
              <strong>2021-02-28</strong>
            </div>
          </div>
        </section>

        <section className="planning-stage-table-card planning-stage-contract-detail">
          <div className="planning-stage-detail-head">
            <strong>附件</strong>
          </div>
          <div className="planning-stage-contract-attachment">
            <div className="planning-stage-contract-attachment-toolbar">
              <button className="planning-stage-btn">上传文件</button>
              <span>支持ctrl+v粘贴截图</span>
            </div>
            <div className="planning-stage-contract-upload-area">
              <strong>+</strong>
              <span>点击或拖拽上传</span>
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (detailRow || isCreateClue) {
    const rawIsClue = isCreateClue || detailRow?.[2] === '线索';
    const isConvertedOpportunity = convertedToOpportunity || detailRow?.[3] === '已转商机';
    const isClue = rawIsClue && !isConvertedOpportunity;
    const displayStatus = convertedToOpportunity ? '商机跟进中' : isConvertedOpportunity ? '已转商机' : detailRow?.[3];
    const canRegisterFollowUp = !isCreateClue && (!isClue || isConvertedOpportunity);
    const canConvertToOpportunity = conversionElements.every((item) => conversionChecked[item.key]);
    const detailFields = isCreateClue
      ? createClueFields
      : [
          ...opportunityHeaders.map((header, index) => {
            if (isClue && index === 0) return ['线索编号', detailRow?.[index] || ''];
            if (isClue && index === 1) return ['线索名称', detailRow?.[index] || ''];
            if (!isClue && index === 0) return ['商机编号', detailRow?.[index] || ''];
            if (!isClue && index === 1) return ['商机名称', detailRow?.[index] || ''];
            if (index === 2 && convertedToOpportunity) return [header, '商机'];
            if (index === 3 && convertedToOpportunity) return [header, '商机跟进中'];
            if (index === 6) return [header, assignedManager || detailRow?.[index] || ''];
            return [header, detailRow?.[index] || ''];
          }),
          ...(isClue ? clueBasicExtraFields : opportunityBasicExtraFields),
        ];

    return (
      <div className="planning-stage-list-page">
        <div className="planning-stage-page-title">
          <div>
            <h1>{isCreateClue ? '新增线索' : isClue ? '线索明细' : '商机明细'}</h1>
          </div>
        </div>

        <div className="planning-stage-toolbar">
          <div className="planning-stage-toolbar-left">
            <button className="planning-stage-primary-btn">保存</button>
            <button className="planning-stage-btn">提交</button>
            <button className="planning-stage-btn">审核</button>
            <button className="planning-stage-btn" onClick={() => setShowAssigneePicker((value) => !value)}>
              分配
            </button>
            {isClue ? (
              <button className="planning-stage-primary-btn" onClick={() => setShowConvertDialog(true)}>
                转商机
              </button>
            ) : (
              <button className="planning-stage-primary-btn">转策划立项</button>
            )}
            {isClue && (
              <button className="planning-stage-btn" onClick={() => navigate('/planning-stage/projects/create')}>
                转策划立项
              </button>
            )}
            <button className="planning-stage-btn">{isClue ? '关闭线索' : '关闭商机'}</button>
            <button className="planning-stage-btn" onClick={() => navigate('/planning-stage/opportunities')}>
              退出
            </button>
            <button className="planning-stage-btn" onClick={() => navigate('/planning-stage/opportunities')}>
              返回列表
            </button>
          </div>
        </div>

        {showAssigneePicker && (
          <div className="planning-stage-modal-mask">
            <div className="planning-stage-user-modal">
              <div className="planning-stage-user-modal-head">
                <strong>选择客户经理</strong>
                <button onClick={() => setShowAssigneePicker(false)}>×</button>
              </div>
              <div className="planning-stage-user-table-wrap">
                <table className="planning-stage-user-table">
                  <thead>
                    <tr>
                      <th className="planning-stage-check-col">选择</th>
                      <th>姓名</th>
                      <th>部门</th>
                    </tr>
                  </thead>
                  <tbody>
                    {assigneeUsers.map((user) => (
                      <tr
                        key={user.name}
                        className={user.name === (assignedManager || detailRow?.[6]) ? 'active' : ''}
                        onClick={() => {
                          setAssignedManager(user.name);
                          setShowAssigneePicker(false);
                        }}
                      >
                        <td className="planning-stage-check-col">
                          <input type="radio" checked={user.name === (assignedManager || detailRow?.[6])} readOnly />
                        </td>
                        <td>{user.name}</td>
                        <td>{user.department}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="planning-stage-user-modal-foot">
                <button className="planning-stage-btn" onClick={() => setShowAssigneePicker(false)}>
                  取消
                </button>
              </div>
            </div>
          </div>
        )}

        {showConvertDialog && (
          <div className="planning-stage-modal-mask">
            <div className="planning-stage-user-modal planning-stage-convert-modal">
              <div className="planning-stage-user-modal-head">
                <strong>转商机确认</strong>
                <button onClick={() => setShowConvertDialog(false)}>×</button>
              </div>
              <div className="planning-stage-convert-body">
                <p>请确认商机四要素，全部满足后方可从线索转为商机。</p>
                <div className="planning-stage-convert-checks">
                  {conversionElements.map((item) => (
                    <label key={item.key}>
                      <input
                        type="checkbox"
                        checked={Boolean(conversionChecked[item.key])}
                        onChange={(event) => setConversionChecked((current) => ({
                          ...current,
                          [item.key]: event.target.checked,
                        }))}
                      />
                      <span>{item.label}</span>
                      <small>{item.desc}</small>
                    </label>
                  ))}
                </div>
              </div>
              <div className="planning-stage-user-modal-foot">
                <button className="planning-stage-btn" onClick={() => setShowConvertDialog(false)}>
                  取消
                </button>
                <button
                  className="planning-stage-primary-btn"
                  disabled={!canConvertToOpportunity}
                  onClick={() => {
                    setConvertedToOpportunity(true);
                    setShowConvertDialog(false);
                  }}
                >
                  确认转商机
                </button>
              </div>
            </div>
          </div>
        )}

        <section className="planning-stage-table-card">
          <div className="planning-stage-detail-head">
            <strong>基本信息</strong>
            <span className="planning-stage-status">{isCreateClue ? '待跟进' : displayStatus}</span>
          </div>
          <div className="planning-stage-detail-grid">
            {detailFields.map(([label, value]) => (
              <div key={label} className={label.includes('详细描述') ? 'planning-stage-detail-wide' : undefined}>
                <span>{label}</span>
                {isCreateClue && !['线索编号', '业务类型', '阶段状态'].includes(label) ? (
                  <input defaultValue={value} placeholder={`请输入${label}`} />
                ) : (
                  <strong>{value}</strong>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="planning-stage-table-card" id="opportunity-follow-up">
          <div className="planning-stage-detail-head">
            <strong>跟进记录</strong>
            <span>{canRegisterFollowUp ? '可直接编辑并保存' : '线索转化为商机后开放登记'}</span>
          </div>
          <table className="planning-stage-table planning-stage-edit-table">
            <thead>
              <tr>
                <th className="planning-stage-seq-col">序号</th>
                {followUpHeaders.map((header) => (
                  <th key={header}>{header}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(canRegisterFollowUp ? followUpRows : [['', '', '', '', '', '']]).map((row, index) => (
                <tr key={`follow-up-${index}`}>
                  <td className="planning-stage-seq-col">{index + 1}</td>
                  <td><input defaultValue={row[0]} placeholder="请选择日期" disabled={!canRegisterFollowUp} /></td>
                  <td>
                    <select defaultValue={row[1]} disabled={!canRegisterFollowUp}>
                      <option value="">请选择</option>
                      <option>客户拜访</option>
                      <option>电话沟通</option>
                      <option>会议沟通</option>
                      <option>资料往来</option>
                    </select>
                  </td>
                  <td><input defaultValue={row[2]} placeholder="请输入跟进内容" disabled={!canRegisterFollowUp} /></td>
                  <td><input defaultValue={row[3]} placeholder="请输入客户反馈" disabled={!canRegisterFollowUp} /></td>
                  <td><input defaultValue={row[4]} placeholder="请输入下一步计划" disabled={!canRegisterFollowUp} /></td>
                  <td><input defaultValue={row[5]} placeholder="责任人" disabled={!canRegisterFollowUp} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="planning-stage-table-card">
          <div className="planning-stage-detail-head">
            <strong>制单信息</strong>
          </div>
          <div className="planning-stage-detail-grid planning-stage-document-grid">
            {documentInfoFields.map(([label, value]) => (
              <div key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="planning-stage-list-page">
      <div className="planning-stage-page-title">
        <div>
          <h1>{config.title}</h1>
        </div>
      </div>

      <div className="planning-stage-toolbar">
        <div className="planning-stage-toolbar-left">
          <button
            className="planning-stage-primary-btn"
            onClick={() => {
              if (type === 'opportunities') {
                navigate('/planning-stage/opportunities/create');
              }
            }}
          >
            <PlusIcon className="w-4 h-4" />
            {config.primary}
          </button>
          {type === 'contracts' && (
            <>
              <button className="planning-stage-btn">提交</button>
              <button className="planning-stage-btn">审核</button>
            </>
          )}
          {config.actions.map((action) => (
            <button
              key={action}
              className="planning-stage-btn"
              onClick={() => {
                if (action === '转商机') {
                  setShowConvertDialog(true);
                }
                if (action === '转策划立项') {
                  navigate('/planning-stage/projects/create');
                }
              }}
            >
              {action}
            </button>
          ))}
          <button className="planning-stage-btn">
            <DownloadIcon className="w-4 h-4" />
            导出
          </button>
          <button className="planning-stage-btn">
            <RefreshCwIcon className="w-4 h-4" />
            刷新
          </button>
        </div>
      </div>

      {showConvertDialog && (
        <div className="planning-stage-modal-mask">
          <div className="planning-stage-user-modal planning-stage-convert-modal">
            <div className="planning-stage-user-modal-head">
              <strong>转商机确认</strong>
              <button onClick={() => setShowConvertDialog(false)}>×</button>
            </div>
            <div className="planning-stage-convert-body">
              <p>请确认商机四要素，全部满足后方可从线索转为商机。</p>
              <div className="planning-stage-convert-checks">
                {conversionElements.map((item) => (
                  <label key={item.key}>
                    <input
                      type="checkbox"
                      checked={Boolean(conversionChecked[item.key])}
                      onChange={(event) => setConversionChecked((current) => ({
                        ...current,
                        [item.key]: event.target.checked,
                      }))}
                    />
                    <span>{item.label}</span>
                    <small>{item.desc}</small>
                  </label>
                ))}
              </div>
            </div>
            <div className="planning-stage-user-modal-foot">
              <button className="planning-stage-btn" onClick={() => setShowConvertDialog(false)}>
                取消
              </button>
              <button
                className="planning-stage-primary-btn"
                disabled={!canConvertToOpportunityFromList}
                onClick={() => {
                  setConvertedToOpportunity(true);
                  setShowConvertDialog(false);
                }}
              >
                确认转商机
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="planning-stage-filter planning-stage-filter-actions">
        <button className={`planning-stage-btn ${showFilter ? 'active' : ''}`} onClick={() => setShowFilter((value) => !value)}>
          <FilterIcon className="w-4 h-4" />
          筛选
        </button>
      </div>

      {showFilter && (
        <div className="planning-stage-query-panel planning-stage-query-panel-right">
          <div className="planning-stage-query-item">
            <label>业务编号/名称</label>
            <input placeholder="请输入编号或名称" />
          </div>
          <div className="planning-stage-query-item">
            <label>业务类型</label>
            <select>
              <option>全部</option>
              <option>线索</option>
              <option>商机</option>
            </select>
          </div>
          <div className="planning-stage-query-item">
            <label>阶段状态</label>
            <select>
              <option>全部</option>
              <option>待转商机</option>
              <option>已转商机</option>
              <option>商机跟进中</option>
              <option>待转策划</option>
              <option>已转策划</option>
            </select>
          </div>
          <div className="planning-stage-query-item">
            <label>客户经理</label>
            <input placeholder="请输入客户经理" />
          </div>
          <button className="planning-stage-primary-btn">查询</button>
          <button className="planning-stage-btn">重置</button>
        </div>
      )}

      <div className="planning-stage-table-card">
        <div className="planning-stage-table-meta">
          <span>共 {config.rows.length} 条</span>
          <label>
            每页
            <select
              value={pageSize}
              onChange={(event) => {
                setPageSize(Number(event.target.value));
                setCurrentPage(1);
              }}
            >
              {[2, 5, 10, 20, 50].map((size) => (
                <option key={size} value={size}>
                  {size} 条
                </option>
              ))}
            </select>
          </label>
          <button className="planning-stage-page-btn" disabled={safePage <= 1} onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}>
            上一页
          </button>
          <label>
            第
            <select value={safePage} onChange={(event) => setCurrentPage(Number(event.target.value))}>
              {Array.from({ length: pageCount }, (_, index) => index + 1).map((page) => (
                <option key={page} value={page}>
                  {page}
                </option>
              ))}
            </select>
            页
          </label>
          <span>/ {pageCount} 页</span>
          <button
            className="planning-stage-page-btn"
            disabled={safePage >= pageCount}
            onClick={() => setCurrentPage((page) => Math.min(pageCount, page + 1))}
          >
            下一页
          </button>
        </div>
        <table className="planning-stage-table">
          <thead>
            <tr>
              <th className="planning-stage-check-col">
                <input
                  type="checkbox"
                  checked={allPageRowsSelected}
                  onChange={(event) => {
                    if (event.target.checked) {
                      setSelectedRowIds((current) => Array.from(new Set([...current, ...pageRowIds])));
                    } else {
                      setSelectedRowIds((current) => current.filter((rowId) => !pageRowIds.includes(rowId)));
                    }
                  }}
                />
              </th>
              <th className="planning-stage-seq-col">序号</th>
              {config.headers.map((header) => (
                <th key={header}>{header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pagedRows.map((row, index) => (
              <tr
                key={`${type}-${index}`}
                className={type === 'opportunities' || type === 'contracts' ? 'planning-stage-clickable-row' : ''}
                onDoubleClick={() => {
                  if (type === 'opportunities') {
                    navigate(`/planning-stage/opportunities/${row[0]}`);
                  }
                  if (type === 'contracts') {
                    navigate(`/planning-stage/contracts/${row[0]}`);
                  }
                }}
              >
                <td className="planning-stage-check-col">
                  <input
                    type="checkbox"
                    checked={selectedRowIds.includes(String(row[0]))}
                    onClick={(event) => event.stopPropagation()}
                    onDoubleClick={(event) => event.stopPropagation()}
                    onChange={(event) => {
                      const rowId = String(row[0]);
                      setSelectedRowIds((current) => (
                        event.target.checked ? [...current, rowId] : current.filter((selectedId) => selectedId !== rowId)
                      ));
                    }}
                  />
                </td>
                <td className="planning-stage-seq-col">{(safePage - 1) * pageSize + index + 1}</td>
                {row.map((cell, cellIndex) => (
                  <td key={`${type}-${index}-${cellIndex}`}>
                    {cellIndex === 3 ? <span className="planning-stage-status">{cell}</span> : cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PlanningStageSimpleListPage;
