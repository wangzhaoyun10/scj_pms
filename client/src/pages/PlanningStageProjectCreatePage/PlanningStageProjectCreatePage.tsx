import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../PlanningStageProjectListPage/PlanningStageProjectListPage.css';
import './PlanningStageProjectCreatePage.css';

const PlanningStageProjectCreatePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="planning-stage-create-page">
      <div className="planning-stage-create-mask">
        <section className="planning-stage-create-dialog">
          <div className="planning-stage-create-dialog-head">
            <strong>新增策划项目</strong>
            <button onClick={() => navigate('/planning-stage/projects')}>×</button>
          </div>

          <div className="planning-stage-kd-form">
            <label className="required">
              <span>项目名称</span>
              <input />
            </label>

            <label className="required">
              <span>客户</span>
              <input />
            </label>

            <label className="required">
              <span>期望开始日期</span>
              <input defaultValue="2026-04-30" />
            </label>

            <label className="required">
              <span>期望完成日期</span>
              <input />
            </label>

            <label>
              <span>业务类型(大类)</span>
              <strong>智慧交通开发应用</strong>
            </label>

            <label className="required">
              <span>业务类型(小类)</span>
              <select defaultValue="">
                <option value="">请选择</option>
                <option>咨询服务</option>
                <option>平台建设</option>
                <option>专项研究</option>
              </select>
            </label>

            <label className="required">
              <span>所属战区</span>
              <input />
            </label>

            <label className="required">
              <span>项目负责人</span>
              <input />
            </label>

            <label>
              <span>客户经理</span>
              <input defaultValue="测试环境管理员" />
            </label>

            <label className="required">
              <span>主导部门</span>
              <input />
            </label>

            <label className="required">
              <span>预计合同金额(元)</span>
              <input inputMode="decimal" />
            </label>

            <label className="required">
              <span>是否有合作单位</span>
              <select defaultValue="">
                <option value="">请选择</option>
                <option>是</option>
                <option>否</option>
              </select>
            </label>

            <label>
              <span>我方合同金额(元)</span>
              <input inputMode="decimal" />
            </label>

            <label className="readonly">
              <span>项目预算金额限制</span>
              <strong>500,000.00</strong>
            </label>
          </div>

          <div className="planning-stage-create-dialog-foot">
            <button className="planning-stage-primary-btn" onClick={() => navigate('/planning-stage/projects/ps-003/overview')}>
              确认
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default PlanningStageProjectCreatePage;
