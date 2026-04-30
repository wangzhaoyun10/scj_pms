import React, { useMemo, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import './ProjectBidPage.css';

type BidSection = 'project' | 'planning' | 'approval' | 'file-approval' | 'result';

type FieldCell = {
  label: string;
  value: string;
  span?: number;
};

const sectionTabs: Array<{ id: BidSection; label: string; query?: string }> = [
  { id: 'project', label: '投标项目' },
  { id: 'planning', label: '投标策划', query: 'planning' },
  { id: 'approval', label: '投标呈批', query: 'approval' },
  { id: 'file-approval', label: '投标文件审批', query: 'file-approval' },
  { id: 'result', label: '投标结果登记', query: 'result' },
];

const bidProjectRows: FieldCell[][] = [
  [
    { label: '投标项目名称', value: '深圳市智慧城市大脑升级项目投标' },
    { label: '投标编号', value: 'TB202604001' },
    { label: '对应策划项目', value: 'PP202604001' },
    { label: '来源商机', value: 'OP202603015' },
  ],
  [
    { label: '招标单位', value: '深圳市政务服务和数据管理局' },
    { label: '招标代理', value: '深圳市公共资源交易中心' },
    { label: '项目类型', value: '数字城市 / 平台建设' },
    { label: '投标方式', value: '公开招标' },
  ],
  [
    { label: '投标负责人', value: '张三' },
    { label: '解方负责人', value: '赵六' },
    { label: '交付负责人', value: '王五' },
    { label: '当前状态', value: '投标文件审批中' },
  ],
  [
    { label: '开标日期', value: '2026-05-18 09:30' },
    { label: '投标截止时间', value: '2026-05-17 18:00' },
    { label: '预计投标金额', value: '860.00 万元' },
    { label: '目标毛利率', value: '24.50%' },
  ],
];

const bidIndicatorRows: FieldCell[][] = [
  [
    { label: '竞争对手数量', value: '4 家' },
    { label: '报价策略', value: '控制线内报价 + 方案优势拉开差异' },
    { label: '关键风险数', value: '3 项' },
    { label: '授权状态', value: '已完成内部授权' },
  ],
];

const externalEstimateRows: FieldCell[][] = [
  [
    { label: '来源匡算金额', value: '645.00 万元' },
    { label: '外部概算来源', value: '招标文件控制价 + 历史同类项目对标' },
    { label: '外部概算金额', value: '880.00 万元' },
    { label: '控制价', value: '910.00 万元' },
  ],
  [
    { label: '建议投标报价', value: '860.00 万元' },
    { label: '报价原则', value: '兼顾中标概率与后续交付利润空间' },
    { label: '概算依据', value: '参考招标清单、同类项目均价、内部匡算结果' },
    { label: '差异说明', value: '外部概算较来源匡算上浮，主要考虑招标范围扩大与运维保障要求' },
  ],
];

const scheduleRows: FieldCell[][] = [
  [
    { label: '计划工期', value: '360 天' },
    { label: '计划开始日期', value: '2026-06-01' },
    { label: '计划完成日期', value: '2027-05-26' },
    { label: '关键节点', value: '方案交底、初设评审、平台搭建、试运行' },
  ],
  [
    { label: '工期说明', value: '采用“需求澄清—平台建设—专题开发—试运行”四段式推进，关键节点按月度里程碑管控。', span: 2 },
    { label: '工期风险', value: '客户窗口期紧、跨单位联调节奏不确定，可能影响阶段验收节奏。', span: 2 },
  ],
];

const boundaryRows = [
  ['平台升级边界', '包含数据底座升级、专题看板、运行监测能力建设，不含硬件采购与机房建设。'],
  ['接口边界', '包含政务数据共享接口梳理与标准接入，不含第三方系统深度改造。'],
  ['交付边界', '包含需求分析、方案设计、开发实施、测试上线、培训交付。'],
  ['服务边界', '包含 1 年运维保障，超出范围的驻场服务按变更申请执行。'],
  ['非交付范围说明', '不包含甲方历史数据治理补录、第三方硬件集成施工及额外驻场开发服务。'],
];

const riskClauseRows = [
  ['付款条款风险', '首付款比例偏低', '建议在澄清阶段争取启动款比例提升至 30%', '市场经营部', '是'],
  ['验收条款风险', '阶段验收标准待细化', '补充交付物清单并固化验收口径', '交付管理部', '是'],
  ['价格风险', '竞争对手存在低价冲击', '通过方案完整度与交付能力支撑报价', '市场经营部', '否'],
];

const resourceStrategyRows = [
  ['资源组织', '铁三角+技术中心+交付骨干联合投标，设专职报价与文件统稿角色。'],
  ['商务策略', '突出本地项目经验、政务数据治理能力和可持续运维保障。'],
  ['技术策略', '采用成熟平台能力复用，缩短建设周期，降低交付风险。'],
  ['交付策略', '前置交付团队参与投标策划，确保方案、资源、工期口径一致。'],
];

const approvalMainRows: FieldCell[][] = [
  [
    { label: '呈批单号', value: 'CP202605001' },
    { label: '呈批事项', value: '深圳市智慧城市大脑升级项目投标决策审批', span: 2 },
    { label: '呈批状态', value: '会审中' },
  ],
  [
    { label: '业务价值判断', value: '高价值战略项目，具备行业示范效应' },
    { label: '竞争策略', value: '稳价控险，方案差异化突围' },
    { label: '资源保障', value: '核心骨干已锁定' },
    { label: '授权要求', value: '需总经理授权报价与签章' },
  ],
];

const internalEstimateRows = [
  ['收入测算', '860.00 万元', '按建议投标报价测算', '860.00 万元'],
  ['人工成本', '420.00 万元', '按实施人天和人员级别测算', '425.00 万元'],
  ['采购成本', '138.00 万元', '按软硬件配套及外协服务测算', '136.00 万元'],
  ['差旅及其他', '91.30 万元', '按项目周期和实施区域测算', '89.50 万元'],
  ['预计毛利', '210.70 万元', '收入减总成本', '209.50 万元'],
  ['预计毛利率', '24.50%', '按投标报价口径测算', '24.36%'],
];

const jointReviewRows = [
  ['业务会审', '市场经营部', '同意', '项目价值高，建议保持报价纪律并争取关系突破。'],
  ['财务会审', '财务 BP', '同意', '毛利可控，建议关注付款条款和发票节奏。'],
  ['采购会审', '采购中心', '有条件同意', '关键外采资源需提前锁价，避免中标后成本上浮。'],
  ['质量会审', '质量管理部', '同意', '投标文件技术、商务、交付口径需统一输出。'],
];

const fileListRows = [
  ['技术方案书', '技术文件', '赵六', '已上传', 'V1.3', '2026-05-13 14:20'],
  ['商务响应文件', '商务文件', '张三', '已上传', 'V1.1', '2026-05-13 16:10'],
  ['报价汇总表', '报价文件', '李四', '已上传', 'V1.2', '2026-05-14 09:35'],
  ['授权委托书', '合规文件', '陈晨', '已上传', 'V1.0', '2026-05-14 10:00'],
];

const versionRows: FieldCell[][] = [
  [
    { label: '当前汇总版本', value: 'BID-V1.3' },
    { label: '锁版时间', value: '2026-05-14 18:00' },
    { label: '统稿人', value: '赵六' },
    { label: '版本状态', value: '待审批通过' },
  ],
];

const approvalRecordRows = [
  ['技术审批', '赵六', '通过', '技术方案已统一，建议按当前版本锁版。', '2026-05-14 11:20'],
  ['商务审批', '张三', '通过', '商务响应内容完整，需注意授权文件原件。', '2026-05-14 11:50'],
  ['报价审批', '财务 BP', '通过', '报价与内部测算一致，可提交。', '2026-05-14 12:30'],
  ['合规审批', '法务专员', '通过', '合规附件齐全，盖章路径明确。', '2026-05-14 13:10'],
];

const resultRows: FieldCell[][] = [
  [
    { label: '投标结果', value: '中标' },
    { label: '中标金额', value: '852.60 万元' },
    { label: '排名情况', value: '综合评分第 1 名' },
    { label: '是否进入合同', value: '是' },
  ],
  [
    { label: '未中标原因', value: '不适用', span: 3 },
    { label: '后续动作', value: '发起合同立项与签约准备' },
  ],
];

const resultEntryRows = [
  ['中标通知书', '已收到', '2026-05-22', '进入合同发起流程'],
  ['合同谈判准备', '进行中', '2026-05-24', '整理商务条款与交付边界'],
  ['项目移交', '待启动', '2026-05-28', '转交交付管理团队'],
];

const GroupTable = ({ rows }: { rows: FieldCell[][] }) => (
  <div className="bid-group-table">
    {rows.map((row, rowIndex) => (
      <div className="bid-group-row" key={rowIndex}>
        {row.map((cell) => (
          <div className={`bid-group-cell span-${cell.span ?? 1}`} key={`${rowIndex}-${cell.label}`}>
            <div className="bid-group-label">{cell.label}</div>
            <div className="bid-group-value">{cell.value}</div>
          </div>
        ))}
      </div>
    ))}
  </div>
);

const EntryTable = ({ headers, rows }: { headers: string[]; rows: string[][] }) => (
  <table className="bid-entry-table">
    <thead>
      <tr>
        {headers.map((header) => (
          <th key={header}>{header}</th>
        ))}
      </tr>
    </thead>
    <tbody>
      {rows.map((row, rowIndex) => (
        <tr key={`${rowIndex}-${row[0]}`}>
          {row.map((cell, cellIndex) => (
            <td key={`${cellIndex}-${cell}`}>{cell}</td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
);

const TextTable = ({ rows }: { rows: string[][] }) => (
  <table className="bid-text-table">
    <tbody>
      {rows.map(([label, value]) => (
        <tr key={label}>
          <th>{label}</th>
          <td>{value}</td>
        </tr>
      ))}
    </tbody>
  </table>
);

const ProjectBidPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { id = '1' } = useParams();
  const [planningSubmitMessage, setPlanningSubmitMessage] = useState('');

  const activeSection = useMemo<BidSection>(() => {
    const section = new URLSearchParams(location.search).get('section');
    if (section === 'planning') return 'planning';
    if (section === 'approval') return 'approval';
    if (section === 'file-approval') return 'file-approval';
    if (section === 'result') return 'result';
    return 'project';
  }, [location.search]);

  const switchSection = (section: BidSection) => {
    const target = sectionTabs.find((item) => item.id === section);
    if (!target?.query) {
      navigate(`/planning/projects/${id}/bid`);
      return;
    }
    navigate(`/planning/projects/${id}/bid?section=${target.query}`);
  };

  const validatePlanningSection = () => {
    const missingFields: string[] = [];

    const externalEstimateAmount = externalEstimateRows.flatMap((row) => row).find((item) => item.label === '外部概算金额')?.value;
    const plannedDuration = scheduleRows.flatMap((row) => row).find((item) => item.label === '计划工期')?.value;
    const deliveryBoundary = boundaryRows.find((row) => row[0] === '交付边界')?.[1];
    const hasRiskRows = riskClauseRows.length > 0;

    if (!externalEstimateAmount?.trim()) missingFields.push('外部概算金额');
    if (!plannedDuration?.trim()) missingFields.push('计划工期');
    if (!deliveryBoundary?.trim()) missingFields.push('交付边界');
    if (!hasRiskRows) missingFields.push('风险条款');

    return missingFields;
  };

  const handleSubmitPlanningApproval = () => {
    const missingFields = validatePlanningSection();
    if (missingFields.length > 0) {
      setPlanningSubmitMessage(`发起投标呈批前请先补全：${missingFields.join('、')}`);
      return;
    }

    setPlanningSubmitMessage('');
    switchSection('approval');
  };

  const renderProjectSection = () => (
    <>
      <section className="bid-sheet">
        <div className="bid-sheet-title">投标基础信息</div>
        <GroupTable rows={bidProjectRows} />
      </section>
      <section className="bid-sheet">
        <div className="bid-sheet-title">关键指标</div>
        <GroupTable rows={bidIndicatorRows} />
      </section>
    </>
  );

  const renderPlanningSection = () => (
    <>
      <section className="bid-sheet">
        <div className="bid-sheet-title">外部概算信息</div>
        <GroupTable rows={externalEstimateRows} />
      </section>
      <section className="bid-sheet">
        <div className="bid-sheet-title">工期信息</div>
        <GroupTable rows={scheduleRows} />
      </section>
      <section className="bid-sheet">
        <div className="bid-sheet-title">交付边界</div>
        <TextTable rows={boundaryRows} />
      </section>
      <section className="bid-sheet">
        <div className="bid-sheet-title">风险条款</div>
        <EntryTable headers={['条款类型', '风险说明', '控制建议', '责任部门', '是否重点风险']} rows={riskClauseRows} />
      </section>
      <section className="bid-sheet">
        <div className="bid-sheet-title">资源组织与投标策略</div>
        <TextTable rows={resourceStrategyRows} />
      </section>
      <section className="bid-sheet">
        <div className="bid-sheet-title">提交校验</div>
        <div className="bid-submit-panel">
          <div className="bid-submit-note">发起投标呈批前，系统将校验外部概算金额、计划工期、交付边界和风险条款是否已维护完整。</div>
          {planningSubmitMessage ? <div className="bid-submit-message">{planningSubmitMessage}</div> : null}
          <div className="bid-submit-actions">
            <button type="button" className="text-button" onClick={() => setPlanningSubmitMessage('')}>
              清空提示
            </button>
            <button type="button" className="text-button primary" onClick={handleSubmitPlanningApproval}>
              发起投标呈批
            </button>
          </div>
        </div>
      </section>
    </>
  );

  const renderApprovalSection = () => (
    <>
      <section className="bid-sheet">
        <div className="bid-sheet-title">呈批主表</div>
        <GroupTable rows={approvalMainRows} />
      </section>
      <section className="bid-sheet">
        <div className="bid-sheet-title">内部概算与毛利测算</div>
        <EntryTable headers={['测算项目', '测算值', '测算说明', '审批口径']} rows={internalEstimateRows} />
      </section>
      <section className="bid-sheet">
        <div className="bid-sheet-title">业务 / 财务 / 采购 / 质量会审意见</div>
        <EntryTable headers={['会审环节', '责任部门', '意见结论', '会审意见']} rows={jointReviewRows} />
      </section>
    </>
  );

  const renderFileApprovalSection = () => (
    <>
      <section className="bid-sheet">
        <div className="bid-sheet-title">文件清单</div>
        <EntryTable headers={['文件名称', '文件类型', '责任人', '上传状态', '当前版本', '更新时间']} rows={fileListRows} />
      </section>
      <section className="bid-sheet">
        <div className="bid-sheet-title">版本信息</div>
        <GroupTable rows={versionRows} />
      </section>
      <section className="bid-sheet">
        <div className="bid-sheet-title">审批记录</div>
        <EntryTable headers={['审批环节', '审批人', '审批结果', '审批意见', '审批时间']} rows={approvalRecordRows} />
      </section>
    </>
  );

  const renderResultSection = () => (
    <>
      <section className="bid-sheet">
        <div className="bid-sheet-title">投标结果</div>
        <GroupTable rows={resultRows} />
      </section>
      <section className="bid-sheet">
        <div className="bid-sheet-title">结果登记台账</div>
        <EntryTable headers={['事项', '状态', '时间', '说明']} rows={resultEntryRows} />
      </section>
    </>
  );

  const renderSectionContent = () => {
    switch (activeSection) {
      case 'planning':
        return renderPlanningSection();
      case 'approval':
        return renderApprovalSection();
      case 'file-approval':
        return renderFileApprovalSection();
      case 'result':
        return renderResultSection();
      default:
        return renderProjectSection();
    }
  };

  return (
    <div className="project-bid-page">
      <section className="bid-header-sheet">
        <div className="bid-header">
          <div>
            <div className="bid-breadcrumb">策划管理 / 策划项目详情 / 投标管理</div>
            <h1>投标管理</h1>
            <p>围绕投标项目、投标策划、投标呈批、投标文件审批及投标结果登记进行全过程管理。</p>
          </div>
          <div className="bid-header-actions">
            <button type="button" className="text-button">刷新</button>
            <button type="button" className="text-button">导出</button>
            <button type="button" className="text-button primary">提交审批</button>
          </div>
        </div>
        <div className="bid-summary-strip">
          <div className="bid-summary-item">
            <span>投标编号</span>
            <strong>TB202604001</strong>
          </div>
          <div className="bid-summary-item">
            <span>当前环节</span>
            <strong>{sectionTabs.find((item) => item.id === activeSection)?.label}</strong>
          </div>
          <div className="bid-summary-item">
            <span>建议投标金额</span>
            <strong>860.00 万元</strong>
          </div>
          <div className="bid-summary-item">
            <span>目标毛利率</span>
            <strong>24.50%</strong>
          </div>
          <div className="bid-summary-item">
            <span>投标截止时间</span>
            <strong>2026-05-17 18:00</strong>
          </div>
        </div>
      </section>

      <div className="bid-tabs">
        {sectionTabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`bid-tab ${activeSection === tab.id ? 'active' : ''}`}
            onClick={() => switchSection(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="bid-content">{renderSectionContent()}</div>
    </div>
  );
};

export default ProjectBidPage;
