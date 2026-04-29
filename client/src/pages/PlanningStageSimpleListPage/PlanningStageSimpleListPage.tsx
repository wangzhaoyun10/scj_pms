import React from 'react';
import { DownloadIcon, PlusIcon, RefreshCwIcon, SearchIcon } from 'lucide-react';
import '../PlanningStageProjectListPage/PlanningStageProjectListPage.css';

const configs = {
  tracking: {
    title: '策划跟踪台账',
    desc: '记录策划项目生成后的客户沟通、方案推进、内部协同和下一步动作，不承接商机阶段附件、跟进记录和四要素审核意见。',
    primary: '新增跟踪',
    actions: ['生成任务', '归档记录'],
    headers: ['跟踪编号', '策划项目', '客户名称', '策划阶段', '最新进展', '下一步动作', '责任人', '计划时间'],
    rows: [
      ['GZ-2026-001', '龙岗区道路交通安全改善提升咨询服务', '深圳市公安局交通警察支队龙岗大队', '方案策划', '客户认可总体方案方向', '补充预算口径', '孙梦韵', '2026-05-08'],
      ['GZ-2026-002', '深圳市智慧交通平台二期策划项目', '深圳市交通运输局', '投标策划', '投标策略草案编制中', '发起投标呈批', '吴嘉豪', '2026-05-09'],
    ],
  },
  reviews: {
    title: '审批流程台账',
    desc: '集中查看策划立项、方案审批、投标呈批、投标文件审批等工作流；审批通过后才允许进入下一阶段。',
    primary: '发起审批',
    actions: ['通过', '退回', '流程跟踪'],
    headers: ['审批编号', '策划项目', '审批类型', '提交人', '审批人', '审批状态', '审批结论'],
    rows: [
      ['WF-PS-001', '龙岗区道路交通安全改善提升咨询服务', '策划立项审批', '孙梦韵', '部门负责人', '已归档', '通过'],
      ['WF-PS-002', '龙岗区道路交通安全改善提升咨询服务', '方案审批', '孙梦韵', '分管领导', '待提交', '-'],
      ['WF-TB-001', '深圳市智慧交通平台二期策划项目', '投标呈批', '吴嘉豪', '经营负责人', '审批中', '待确认'],
    ],
  },
  documents: {
    title: '资料文档台账',
    desc: '沉淀策划项目形成后的方案、预算、审批和投标准备资料，按项目、阶段、版本统一管理。',
    primary: '上传资料',
    actions: ['归档', '下载'],
    headers: ['文档编号', '文档名称', '所属项目', '资料分类', '版本', '状态', '更新时间'],
    rows: [
      ['DOC-001', '总体方案框架', '龙岗区道路交通安全改善提升咨询服务', '方案资料', 'V0.8', '编制中', '2026-05-02'],
      ['DOC-002', '预算测算表', '龙岗区道路交通安全改善提升咨询服务', '预算资料', 'V0.6', '待复核', '2026-05-03'],
      ['DOC-003', '投标策略草案', '深圳市智慧交通平台二期策划项目', '投标资料', 'V0.3', '编制中', '2026-05-04'],
    ],
  },
  bidding: {
    title: '投标管理',
    desc: '策划阶段内的投标管理台账，覆盖投标策划、投标呈批、投标文件审批，并保留与策划项目的一对一来源关系。',
    primary: '新增投标策划',
    actions: ['发起呈批', '文件审批'],
    headers: ['策划编号', '策划项目', '客户名称', '投标环节', '审批状态', '负责人', '下一步动作'],
    rows: [
      ['CH-2026-002', '深圳市智慧交通平台二期策划项目', '深圳市交通运输局', '投标策划', '方案审批已通过', '吴嘉豪', '发起投标呈批'],
      ['CH-2026-001', '龙岗区道路交通安全改善提升咨询服务', '深圳市公安局交通警察支队龙岗大队', '投标策划', '方案审批待提交', '孙梦韵', '等待方案审批通过'],
    ],
  },
};

type PageType = keyof typeof configs;

const PlanningStageSimpleListPage: React.FC<{ type: PageType }> = ({ type }) => {
  const config = configs[type] || configs.tracking;

  return (
    <div className="planning-stage-list-page">
      <div className="planning-stage-page-title">
        <div>
          <h1>{config.title}</h1>
          <p>{config.desc}</p>
        </div>
      </div>

      <div className="planning-stage-toolbar">
        <div className="planning-stage-toolbar-left">
          <button className="planning-stage-primary-btn">
            <PlusIcon className="w-4 h-4" />
            {config.primary}
          </button>
          {config.actions.map((action) => (
            <button key={action} className="planning-stage-btn">
              {action}
            </button>
          ))}
        </div>
        <div className="planning-stage-toolbar-right">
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

      <div className="planning-stage-filter">
        <div className="planning-stage-search">
          <SearchIcon className="w-4 h-4" />
          <input placeholder={`搜索${config.title}`} />
        </div>
      </div>

      <div className="planning-stage-table-card">
        <table className="planning-stage-table">
          <thead>
            <tr>
              {config.headers.map((header) => (
                <th key={header}>{header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {config.rows.map((row, index) => (
              <tr key={`${type}-${index}`}>
                {row.map((cell, cellIndex) => (
                  <td key={`${type}-${index}-${cellIndex}`}>{cell}</td>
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
