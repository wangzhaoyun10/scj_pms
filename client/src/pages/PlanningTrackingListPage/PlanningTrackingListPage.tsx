import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Filter, Plus, RefreshCw, Search, Send } from 'lucide-react';
import { planningTrackingList } from '../PlanningTrackingPage/planningTrackingData';
import './PlanningTrackingListPage.css';

const statusClassMap: Record<string, string> = {
  草稿: 'badge-gray',
  已提交: 'badge-blue',
  审核中: 'badge-orange',
  已审核: 'badge-green',
};

const PlanningTrackingListPage: React.FC = () => {
  const navigate = useNavigate();
  const [keyword, setKeyword] = useState('');
  const [showFilter, setShowFilter] = useState(false);
  const [stage, setStage] = useState('全部');
  const [status, setStatus] = useState('全部');

  const filteredList = useMemo(() => {
    return planningTrackingList.filter((item) => {
      const matchKeyword =
        !keyword.trim() ||
        [item.code, item.title, item.projectName, item.customerName, item.customerManager].some((text) =>
          text.toLowerCase().includes(keyword.trim().toLowerCase()),
        );
      const matchStage = stage === '全部' || item.planningStage === stage;
      const matchStatus = status === '全部' || item.status === status;
      return matchKeyword && matchStage && matchStatus;
    });
  }, [keyword, stage, status]);

  const openDetail = (id: string) => {
    navigate(`/planning/tracking/${id}`);
  };

  return (
    <div className="planning-tracking-list-page">
      <div className="toolbar">
        <div className="toolbar-left">
          <button className="primary-create-btn" onClick={() => navigate('/planning/tracking/track-001')}>
            <Plus className="w-4 h-4" />
            新增
          </button>
          <button className="toolbar-btn">
            <Send className="w-4 h-4" />
            提交
          </button>
          <button className="toolbar-btn">转投标策划</button>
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
              placeholder="搜索跟踪编号/标题/项目/客户/客户经理"
            />
          </div>
          <button className={`toolbar-btn ${showFilter ? 'active' : ''}`} onClick={() => setShowFilter((value) => !value)}>
            <Filter className="w-4 h-4" />
            过滤
          </button>
        </div>
      </div>

      {showFilter && (
        <div className="filter-panel">
          <div className="filter-row">
            <div className="filter-item">
              <label>策划阶段</label>
              <select value={stage} onChange={(event) => setStage(event.target.value)}>
                <option value="全部">全部</option>
                <option value="商机培育阶段">商机培育阶段</option>
                <option value="方案策划阶段">方案策划阶段</option>
                <option value="立项策划阶段">立项策划阶段</option>
              </select>
            </div>
            <div className="filter-item">
              <label>状态</label>
              <select value={status} onChange={(event) => setStatus(event.target.value)}>
                <option value="全部">全部</option>
                <option value="草稿">草稿</option>
                <option value="已提交">已提交</option>
                <option value="审核中">审核中</option>
                <option value="已审核">已审核</option>
              </select>
            </div>
            <div className="filter-item">
              <label>客户经理</label>
              <input placeholder="请输入客户经理" />
            </div>
            <div className="filter-item">
              <label>所属部门</label>
              <input placeholder="请输入所属部门" />
            </div>
          </div>
          <div className="filter-actions">
            <button className="filter-btn-primary">查询</button>
            <button
              className="reset-btn"
              onClick={() => {
                setKeyword('');
                setStage('全部');
                setStatus('全部');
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
          <div className="pagination-info">显示 1-{filteredList.length} 条，共 {filteredList.length} 条</div>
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
            <table className="data-table planning-tracking-table">
            <thead>
              <tr>
                <th style={{ width: '46px' }}>
                  <input type="checkbox" />
                </th>
                <th style={{ width: '132px' }}>跟踪编号</th>
                <th style={{ width: '260px' }}>跟踪标题</th>
                <th style={{ width: '240px' }}>所属项目</th>
                <th style={{ width: '180px' }}>政企客户</th>
                <th style={{ width: '120px' }}>策划阶段</th>
                <th style={{ width: '100px' }}>客户经理</th>
                <th style={{ width: '100px' }}>策划负责人</th>
                <th style={{ width: '120px' }}>所属部门</th>
                <th style={{ width: '140px' }}>最新进展</th>
                <th style={{ width: '110px' }}>状态</th>
                <th style={{ width: '110px' }}>更新时间</th>
              </tr>
            </thead>
            <tbody>
              {filteredList.map((item) => (
                <tr key={item.id}>
                  <td>
                    <input type="checkbox" />
                  </td>
                  <td>
                    <span className="project-no-link" onClick={() => openDetail(item.id)}>
                      {item.code}
                    </span>
                  </td>
                  <td>
                    <span className="project-name-link" onClick={() => openDetail(item.id)}>
                      {item.title}
                    </span>
                    <div className="sub-line">下步计划：{item.nextPlan}</div>
                  </td>
                  <td>
                    <strong>{item.projectName}</strong>
                    <div className="sub-line">项目编号：{item.projectCode}</div>
                  </td>
                  <td>{item.customerName}</td>
                  <td>{item.planningStage}</td>
                  <td>{item.customerManager}</td>
                  <td>{item.projectLeader}</td>
                  <td>{item.department}</td>
                  <td>{item.latestProgress}</td>
                  <td>
                    <span className={`status-badge ${statusClassMap[item.status] || 'badge-gray'}`}>{item.status}</span>
                  </td>
                  <td>{item.updatedAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PlanningTrackingListPage;
