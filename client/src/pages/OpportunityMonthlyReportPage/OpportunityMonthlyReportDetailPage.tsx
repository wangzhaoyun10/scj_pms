import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getMonthlyReportById, getMonthlyReportSummary } from './monthlyReportData';
import './OpportunityMonthlyReportPage.css';

const statusClassNameMap: Record<string, string> = {
  草稿: 'draft',
  已提交: 'submitted',
  已退回: 'returned',
  已确认: 'confirmed',
};

const OpportunityMonthlyReportDetailPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const report = getMonthlyReportById(id);

  if (!report) {
    return (
      <div className="monthly-report-page">
        <section className="monthly-sheet monthly-detail-toolbar-sheet">
          <div className="monthly-header monthly-header-actions-only">
            <div className="monthly-actions">
              <button
                type="button"
                className="text-button"
                onClick={() => navigate('/planning/opportunity/monthly-reports')}
              >
                列表
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const summary = getMonthlyReportSummary(report);

  return (
    <div className="monthly-report-page monthly-detail-page">
      <section className="monthly-sheet monthly-detail-toolbar-sheet">
        <div className="monthly-header monthly-header-actions-only">
          <div className="monthly-actions">
            <button type="button" className="text-button">
              保存
            </button>
            <button type="button" className="text-button primary">
              提交
            </button>
            <button type="button" className="text-button">
              审核
            </button>
            <button
              type="button"
              className="text-button"
              onClick={() => navigate('/planning/opportunity/monthly-reports')}
            >
              列表
            </button>
            <button type="button" className="text-button" onClick={() => navigate(-1)}>
              退出
            </button>
          </div>
        </div>
      </section>

      <section className="monthly-sheet monthly-detail-section">
        <div className="sheet-title">基本信息</div>
        <div className="field-table">
          <div className="field-row">
            <div className="field-cell">
              <span>月报编号</span>
              <strong>{report.code}</strong>
            </div>
            <div className="field-cell">
              <span>报告月份</span>
              <strong>{report.reportMonth}</strong>
            </div>
            <div className="field-cell">
              <span>客户经理</span>
              <strong>{report.manager}</strong>
            </div>
            <div className="field-cell">
              <span>所属部门</span>
              <strong>{report.department}</strong>
            </div>
          </div>
          <div className="field-row">
            <div className="field-cell">
              <span>填报日期</span>
              <strong>{report.reportDate}</strong>
            </div>
            <div className="field-cell">
              <span>状态</span>
              <strong>
                <span className={`monthly-status-tag ${statusClassNameMap[report.status] ?? 'draft'}`}>{report.status}</span>
              </strong>
            </div>
            <div className="field-cell">
              <span>本月商机总数</span>
              <strong>{summary.opportunityCount}</strong>
            </div>
            <div className="field-cell">
              <span>本月转策划数量</span>
              <strong>{summary.convertedCount}</strong>
            </div>
          </div>
          <div className="field-row">
            <div className="field-cell">
              <span>本月关闭商机数量</span>
              <strong>{summary.closedCount}</strong>
            </div>
            <div className="field-cell">
              <span>整体风险评级</span>
              <strong>{report.riskSummary}</strong>
            </div>
            <div className="field-cell span-2">
              <span>本月总结</span>
              <strong>{report.monthlySummary}</strong>
            </div>
          </div>
          <div className="field-row">
            <div className="field-cell span-4">
              <span>下月计划</span>
              <strong>{report.nextMonthSummary}</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="monthly-sheet monthly-detail-section">
        <div className="sheet-title">商机跟进明细分录表</div>
        <div className="monthly-detail-table-wrap">
          <table className="monthly-table monthly-detail-table monthly-entry-table">
            <thead>
              <tr>
                <th style={{ width: '64px' }}>序号</th>
                <th>商机编号</th>
                <th>商机名称</th>
                <th>客户名称</th>
                <th>当前阶段</th>
                <th>当前状态</th>
                <th>本月跟进次数</th>
                <th>最近跟进时间</th>
                <th>本月关键进展</th>
                <th>当前问题</th>
                <th>风险等级</th>
                <th>下月行动计划</th>
                <th>是否建议转策划</th>
                <th>预计转化时间</th>
                <th>备注</th>
              </tr>
            </thead>
            <tbody>
              {report.detailLines.map((line, index) => (
                <tr key={line.opportunityId}>
                  <td className="monthly-order-cell">{index + 1}</td>
                  <td>{line.opportunityCode}</td>
                  <td>{line.opportunityName}</td>
                  <td>{line.customerName}</td>
                  <td>{line.currentStage}</td>
                  <td>{line.currentStatus}</td>
                  <td>{line.followCount}</td>
                  <td>{line.lastFollowTime}</td>
                  <td>{line.monthlyProgress}</td>
                  <td>{line.currentIssue}</td>
                  <td>{line.riskLevel}</td>
                  <td>{line.nextMonthPlan}</td>
                  <td>{line.suggestPlanning}</td>
                  <td>{line.expectedConversionDate}</td>
                  <td>{line.remark || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default OpportunityMonthlyReportDetailPage;
