import React, { useState } from 'react';
import { ArrowLeftIcon, CheckCircleIcon, SearchIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import '../PlanningStageProjectListPage/PlanningStageProjectListPage.css';
import './PlanningStageProjectCreatePage.css';

const opportunities = [
  {
    code: 'OPP-2026-001',
    name: '龙岗区道路交通安全改善提升咨询服务商机',
    customer: '深圳市公安局交通警察支队龙岗大队',
    amount: '30.0 万元',
    customerManager: '郭莹',
    elementStatus: '四要素审核通过',
    followStatus: '商机跟进完成',
    planningProject: '未关联',
    available: true,
  },
  {
    code: 'OPP-2026-003',
    name: '深圳市智慧交通平台二期建设商机',
    customer: '深圳市交通运输局',
    amount: '520.0 万元',
    customerManager: '李玮',
    elementStatus: '四要素审核通过',
    followStatus: '商机跟进完成',
    planningProject: 'CH-2026-002',
    available: false,
  },
  {
    code: 'OPP-2026-004',
    name: '湾区低空交通运行监管平台商机',
    customer: '深圳市低空经济专班',
    amount: '640.0 万元',
    customerManager: '陈杰',
    elementStatus: '四要素审核通过',
    followStatus: '商机跟进中',
    planningProject: '未关联',
    available: false,
  },
];

const PlanningStageProjectCreatePage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedCode, setSelectedCode] = useState('OPP-2026-001');
  const selected = opportunities.find((item) => item.code === selectedCode) || opportunities[0];

  return (
    <div className="planning-stage-create-page">
      <div className="planning-stage-create-head">
        <button className="planning-stage-back-inline" onClick={() => navigate('/planning-stage/projects')}>
          <ArrowLeftIcon className="w-4 h-4" />
          返回
        </button>
        <div>
          <h1>新增策划项目</h1>
          <p>从来源商机生成策划项目；仅允许选择“四要素审核通过 + 商机跟进完成 + 未关联策划项目”的商机。</p>
        </div>
      </div>

      <div className="planning-stage-create-steps">
        {['选择来源商机', '填写策划信息', '发起立项审批', '生成项目空间'].map((step, index) => (
          <div key={step} className={index === 0 ? 'active' : ''}>
            <span>{index + 1}</span>
            <strong>{step}</strong>
          </div>
        ))}
      </div>

      <section className="planning-stage-panel">
        <div className="planning-stage-panel-title">来源商机选择</div>
        <div className="planning-stage-create-search">
          <div className="planning-stage-search">
            <SearchIcon className="w-4 h-4" />
            <input placeholder="搜索商机编号/名称/客户" />
          </div>
          <span>已关联策划项目或商机跟进未完成的记录置灰不可选，确保一商机一策划项目。</span>
        </div>
        <table className="planning-stage-table">
          <thead>
            <tr>
              <th style={{ width: '48px' }}></th>
              <th>商机编号</th>
              <th>商机名称</th>
              <th>客户名称</th>
              <th>预计金额</th>
              <th>客户经理</th>
              <th>四要素状态</th>
              <th>跟进状态</th>
              <th>策划关联</th>
              <th>是否可选</th>
            </tr>
          </thead>
          <tbody>
            {opportunities.map((item) => (
              <tr key={item.code} className={!item.available ? 'planning-stage-disabled-row' : ''}>
                <td>
                  <input
                    type="radio"
                    checked={selectedCode === item.code}
                    disabled={!item.available}
                    onChange={() => setSelectedCode(item.code)}
                  />
                </td>
                <td>{item.code}</td>
                <td>{item.name}</td>
                <td>{item.customer}</td>
                <td>{item.amount}</td>
                <td>{item.customerManager}</td>
                <td>{item.elementStatus}</td>
                <td>{item.followStatus}</td>
                <td>{item.planningProject}</td>
                <td>{item.available ? '可生成' : '不可生成'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="planning-stage-panel">
        <div className="planning-stage-panel-title">策划项目信息</div>
        <div className="planning-stage-create-form">
          <label>
            <span>来源商机</span>
            <input value={`${selected.code} / ${selected.name}`} readOnly />
          </label>
          <label>
            <span>客户名称</span>
            <input value={selected.customer} readOnly />
          </label>
          <label>
            <span>策划项目名称</span>
            <input defaultValue={selected.name.replace('商机', '')} />
          </label>
          <label>
            <span>策划项目编号</span>
            <input value="系统自动生成" readOnly />
          </label>
          <label>
            <span>策划负责人</span>
            <input placeholder="请选择策划负责人" defaultValue="孙梦韵" />
          </label>
          <label>
            <span>方案经理</span>
            <input placeholder="请选择方案经理" defaultValue="孙梦韵" />
          </label>
          <label>
            <span>主责部门</span>
            <input placeholder="请选择部门" defaultValue="运营中心" />
          </label>
          <label>
            <span>计划完成日期</span>
            <input defaultValue="2026-05-18" />
          </label>
        </div>
      </section>

      <section className="planning-stage-panel">
        <div className="planning-stage-panel-title">立项审批设置</div>
        <div className="planning-stage-create-approval">
          <div>
            <CheckCircleIcon className="w-4 h-4" />
            <span>创建后生成“策划项目立项审批”流程草稿，可由方案经理提交。</span>
          </div>
          <div>
            <CheckCircleIcon className="w-4 h-4" />
            <span>立项审批通过后，策划项目进入“方案策划”阶段。</span>
          </div>
          <div>
            <CheckCircleIcon className="w-4 h-4" />
            <span>立项审批未通过时，项目保持“审批退回”状态，不允许进入方案策划。</span>
          </div>
        </div>
      </section>

      <div className="planning-stage-create-footer">
        <button className="planning-stage-btn" onClick={() => navigate('/planning-stage/projects')}>
          取消
        </button>
        <button className="planning-stage-btn">保存草稿</button>
        <button className="planning-stage-primary-btn">提交立项审批</button>
      </div>
    </div>
  );
};

export default PlanningStageProjectCreatePage;
