import React from 'react';
import './ProjectPlanningPage.css';

const baseInfoRows = [
  [
    { label: '策划项目名称', value: '深圳市智慧城市大脑升级策划项目', span: 2 },
    { label: '策划项目编码', value: 'PP202604001' },
    { label: '来源商机', value: 'OP202603015' },
  ],
  [
    { label: '客户名称', value: '深圳市政务服务和数据管理局' },
    { label: '业主单位', value: '深圳市智慧城市运行中心' },
    { label: '项目类别', value: '数字城市 / 平台建设' },
    { label: '当前阶段', value: '方案策划' },
  ],
  [
    { label: '客户经理', value: '张三' },
    { label: '方案经理', value: '赵六' },
    { label: '项目负责人', value: '王五' },
    { label: '策划周期', value: '2026-04-01 至 2026-06-30' },
  ],
];

const scopeRows = [
  { label: '策划目标', value: '形成可评审、可转投标、可承接交付的方案成果包，完成商务、技术、成本三线闭环。' },
  { label: '客户核心诉求', value: '围绕城市运行监测、专题应用、数据治理与驾驶舱展示，输出整体升级方案与阶段投资建议。' },
  { label: '策划范围', value: '包含现状调研、需求澄清、方案设计、预算测算、资源安排、评审组织与投标转段准备。' },
  { label: '非本次范围', value: '不含正式开发实施、硬件采购落地、第三方系统深度改造与验收交付。' },
  { label: '风险提示', value: '客户预算口径尚未最终锁定，数据接口边界与协同节奏存在不确定性，需要持续跟进登记。' },
];

const memberRows = [
  ['客户经理', '张三', '市场经营部', '负责客户沟通、商务策略、转投标发起', '已确认'],
  ['方案经理', '赵六', '技术研发中心', '负责技术路线、方案内容与边界控制', '已确认'],
  ['项目负责人', '王五', '智慧交通事业部', '负责组织协调、计划推进、风险闭环', '已确认'],
  ['财务BP', '李敏', '财务管理部', '负责预算测算、超比例说明、毛利校核', '已确认'],
];

const taskRows = [
  ['01', '现状调研', '调研提纲确认、客户访谈、现状材料收集', '调研纪要、问题清单', '张三', '2026-04-10', '已完成'],
  ['02', '需求澄清', '形成业务场景、数据接口、专题范围说明', '需求澄清记录', '王五', '2026-04-18', '已完成'],
  ['03', '方案设计', '明确总体架构、专题模块、实施路径', '方案初稿 V1.2', '赵六', '2026-04-25', '进行中'],
  ['04', '预算测算', '编制策划预算、毛利测算、超比例说明', '预算测算表', '李敏', '2026-04-28', '进行中'],
  ['05', '内部评审', '组织经营、技术、财务联合评审', '评审纪要', '王五', '2026-05-06', '未开始'],
  ['06', '转投标准备', '补齐成果包、确认投标接口、移交投标团队', '转段移交清单', '张三', '2026-05-12', '未开始'],
];

const deliverableRows = [
  ['方案策划书 V1.2', '方案正文', '赵六', '2026-04-25', '编制中', '查看 编辑 更多'],
  ['预算测算表', '成本测算', '李敏', '2026-04-28', '待提交', '查看 编辑 更多'],
  ['客户沟通纪要', '过程资料', '张三', '2026-04-18', '已归档', '查看 编辑 更多'],
  ['内部评审纪要', '评审资料', '王五', '2026-05-06', '未形成', '查看 编辑 更多'],
];

const reviewRows = [
  ['2026-04-20', '方案初审', '事业部负责人', '原则通过，补充预算超比例原因及接口边界说明。', '通过', '查看 更多'],
  ['2026-04-22', '财务校核', '财务BP', '测算口径一致，建议补充差旅与演示环境支出依据。', '通过', '查看 更多'],
  ['2026-05-06', '联合评审', '经营/技术/财务', '待发起。', '待提交', '查看 更多'],
];

const planningRows = [
  ['策划里程碑', '需求澄清完成', '2026-04-18', '已完成'],
  ['策划里程碑', '方案初稿完成', '2026-04-25', '进行中'],
  ['策划里程碑', '内部评审完成', '2026-05-06', '未开始'],
  ['转段条件', '预算说明闭环', '2026-05-08', '进行中'],
  ['转段条件', '成果包齐套', '2026-05-10', '未开始'],
];

type FieldCell = {
  label: string;
  value: string;
  span?: number;
};

const GroupTable = ({ rows }: { rows: FieldCell[][] }) => (
  <div className="group-table">
    {rows.map((row, rowIndex) => (
      <div className="group-table-row" key={rowIndex}>
        {row.map((cell) => (
          <div
            className={`group-table-cell span-${cell.span ?? 1}`}
            key={`${rowIndex}-${cell.label}`}
          >
            <div className="group-table-label">{cell.label}</div>
            <div className="group-table-value">{cell.value}</div>
          </div>
        ))}
      </div>
    ))}
  </div>
);

const EntryTable = ({
  headers,
  rows,
  compact,
}: {
  headers: string[];
  rows: string[][];
  compact?: boolean;
}) => (
  <table className={`entry-sheet ${compact ? 'compact' : ''}`}>
    <thead>
      <tr>
        {headers.map((header) => (
          <th key={header}>{header}</th>
        ))}
      </tr>
    </thead>
    <tbody>
      {rows.map((row, index) => (
        <tr key={`${row[0]}-${index}`}>
          {row.map((cell, cellIndex) => (
            <td key={`${cellIndex}-${cell}`}>{cell}</td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
);

const ProjectPlanningPage: React.FC = () => {
  return (
    <div className="planning-page">
      <div className="planning-page-header">
        <div>
          <div className="planning-breadcrumb">策划管理 / 策划项目 / 方案策划</div>
          <h1>方案策划</h1>
          <p>按金蝶云苍穹常见的分组、分栏、分格方式组织策划信息，统一通过表头字段与分录表推进策划过程。</p>
        </div>
        <div className="planning-header-actions">
          <button type="button" className="text-button primary">保存</button>
          <button type="button" className="text-button">刷新</button>
          <button type="button" className="text-button">导出</button>
          <button type="button" className="text-button">提交审批</button>
          <button type="button" className="text-button">转投标</button>
        </div>
      </div>

      <section className="sheet-group">
        <div className="sheet-group-title">基本信息</div>
        <GroupTable rows={baseInfoRows} />
      </section>

      <section className="sheet-group">
        <div className="sheet-group-title">策划目标与边界</div>
        <div className="text-field-grid">
          {scopeRows.map((item) => (
            <div className="text-field-row" key={item.label}>
              <div className="text-field-label">{item.label}</div>
              <div className="text-field-value">{item.value}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="sheet-group">
        <div className="sheet-group-title">策划组织</div>
        <EntryTable
          headers={['角色', '姓名', '所属部门', '职责说明', '确认状态']}
          rows={memberRows}
          compact
        />
      </section>

      <section className="sheet-group">
        <div className="sheet-group-title">策划计划</div>
        <div className="sheet-toolbar">
          <div className="sheet-toolbar-note">表头字段用于说明阶段要求，分录表用于维护计划任务与成果输出。</div>
          <div className="sheet-toolbar-actions">
            <button type="button" className="text-button">新建</button>
            <button type="button" className="text-button">分配</button>
            <button type="button" className="text-button">跟进登记</button>
            <button type="button" className="text-button">过滤</button>
          </div>
        </div>
        <GroupTable
          rows={[
            [
              { label: '阶段目标', value: '完成方案初稿、预算测算、评审组织，并形成可转投标成果包', span: 2 },
              { label: '转段条件', value: '评审通过、预算说明闭环、成果齐套' },
              { label: '当前状态', value: '方案设计与预算测算并行推进' },
            ],
            [
              { label: '计划负责人', value: '王五' },
              { label: '协同部门', value: '市场经营部、技术研发中心、财务管理部' },
              { label: '计划开始', value: '2026-04-01' },
              { label: '计划结束', value: '2026-05-12' },
            ],
          ]}
        />
        <EntryTable
          headers={['序号', '策划事项', '工作内容', '输出成果', '责任人', '计划完成日期', '状态']}
          rows={taskRows}
        />
      </section>

      <section className="double-sheet-layout">
        <section className="sheet-group">
          <div className="sheet-group-title">策划成果分录表</div>
          <div className="sheet-toolbar">
            <div className="sheet-toolbar-note">成果资料统一归集，操作列仅保留文字操作。</div>
            <div className="sheet-toolbar-actions">
              <button type="button" className="text-button">新建</button>
              <button type="button" className="text-button">结果登记</button>
              <button type="button" className="text-button">导出</button>
            </div>
          </div>
          <EntryTable
            headers={['成果名称', '成果类型', '责任人', '计划日期', '状态', '操作']}
            rows={deliverableRows}
          />
        </section>

        <section className="sheet-group">
          <div className="sheet-group-title">评审与转段控制</div>
          <GroupTable
            rows={[
              [
                { label: '预算控制线', value: '预计合同额 1% 以内' },
                { label: '当前测算', value: '8.2 万元，需补充超比例说明' },
              ],
              [
                { label: '是否具备转投标条件', value: '部分具备' },
                { label: '下一步动作', value: '完成预算闭环后提交联合评审并转投标' },
              ],
            ]}
          />
          <EntryTable
            headers={['日期', '评审节点', '评审人', '评审意见', '结论', '操作']}
            rows={reviewRows}
          />
        </section>
      </section>

      <section className="sheet-group">
        <div className="sheet-group-title">里程碑与跟进台账</div>
        <div className="sheet-toolbar">
          <div className="sheet-toolbar-note">跟进台账采用标准分录表表达，避免卡片和时间线式展示。</div>
          <div className="sheet-toolbar-actions">
            <button type="button" className="text-button">新建</button>
            <button type="button" className="text-button">刷新</button>
            <button type="button" className="text-button">提交审批</button>
          </div>
        </div>
        <EntryTable
          headers={['分类', '事项', '计划日期', '状态']}
          rows={planningRows}
          compact
        />
      </section>
    </div>
  );
};

export default ProjectPlanningPage;
