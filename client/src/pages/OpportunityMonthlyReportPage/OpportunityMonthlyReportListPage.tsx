import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronDownIcon,
  DownloadIcon,
  FilterIcon,
  PlusIcon,
  RefreshCwIcon,
  SearchIcon,
} from 'lucide-react';
import Pagination from '@/components/common/Pagination/Pagination';
import { getMonthlyReportSummary, monthlyReports, type MonthlyReport } from './monthlyReportData';
import './OpportunityMonthlyReportPage.css';

interface ReportFilters {
  keyword: string;
  reportMonth: string;
  manager: string;
  department: string;
  status: string;
}

const defaultFilters: ReportFilters = {
  keyword: '',
  reportMonth: 'all',
  manager: 'all',
  department: 'all',
  status: 'all',
};

const OpportunityMonthlyReportListPage: React.FC = () => {
  const navigate = useNavigate();
  const [filters, setFilters] = useState<ReportFilters>(defaultFilters);
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const reportMonthOptions = useMemo(
    () => Array.from(new Set(monthlyReports.map((item) => item.reportMonth))),
    [],
  );

  const managerOptions = useMemo(
    () => Array.from(new Set(monthlyReports.map((item) => item.manager))),
    [],
  );

  const departmentOptions = useMemo(
    () => Array.from(new Set(monthlyReports.map((item) => item.department))),
    [],
  );

  const statusOptions = useMemo(
    () => Array.from(new Set(monthlyReports.map((item) => item.status))),
    [],
  );

  const filteredData = useMemo(() => {
    const keyword = filters.keyword.trim().toLowerCase();

    return monthlyReports.filter((report) => {
      const summary = getMonthlyReportSummary(report);
      const matchKeyword =
        !keyword ||
        report.code.toLowerCase().includes(keyword) ||
        report.manager.toLowerCase().includes(keyword) ||
        report.department.toLowerCase().includes(keyword) ||
        report.monthlySummary.toLowerCase().includes(keyword) ||
        report.detailLines.some(
          (line) =>
            line.opportunityName.toLowerCase().includes(keyword) ||
            line.customerName.toLowerCase().includes(keyword) ||
            line.opportunityCode.toLowerCase().includes(keyword),
        );

      const matchMonth = filters.reportMonth === 'all' || report.reportMonth === filters.reportMonth;
      const matchManager = filters.manager === 'all' || report.manager === filters.manager;
      const matchDepartment = filters.department === 'all' || report.department === filters.department;
      const matchStatus = filters.status === 'all' || report.status === filters.status;

      return (
        matchKeyword &&
        matchMonth &&
        matchManager &&
        matchDepartment &&
        matchStatus &&
        summary.opportunityCount >= 0
      );
    });
  }, [filters]);

  const totalPages = Math.max(1, Math.ceil(filteredData.length / pageSize));
  const paginatedData = filteredData.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const handleResetFilters = () => {
    setFilters(defaultFilters);
    setCurrentPage(1);
  };

  const handleRefresh = () => {
    setCurrentPage(1);
  };

  const handleCreate = () => {
    const draftReport = monthlyReports.find((item) => item.status === '草稿') ?? monthlyReports[0];
    if (draftReport) {
      navigate(`/planning/opportunity/monthly-reports/${draftReport.id}`);
    }
  };

  const handleExport = () => {
    const lines = [
      ['月报编号', '报告月份', '客户经理', '所属部门', '商机数量', '已转策划数量', '状态', '提交时间'].join(','),
      ...filteredData.map((report) => {
        const summary = getMonthlyReportSummary(report);
        return [
          report.code,
          report.reportMonth,
          report.manager,
          report.department,
          String(summary.opportunityCount),
          String(summary.convertedCount),
          report.status,
          report.submitTime || '-',
        ]
          .map((value) => `"${String(value).replace(/"/g, '""')}"`)
          .join(',');
      }),
    ];

    const blob = new Blob([`\uFEFF${lines.join('\n')}`], { type: 'text/csv;charset=utf-8;' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = '商机跟进月报列表.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  const openDetail = (report: MonthlyReport) => {
    navigate(`/planning/opportunity/monthly-reports/${report.id}`);
  };

  return (
    <div className="monthly-report-page">
      <section className="monthly-sheet monthly-list-card">
        <div className="monthly-list-toolbar">
          <div className="monthly-list-toolbar-left">
            <button type="button" className="monthly-list-primary-btn" onClick={handleCreate}>
              <PlusIcon className="w-4 h-4" />
              新增
            </button>
            <button type="button" className="monthly-list-btn" onClick={handleExport}>
              <DownloadIcon className="w-4 h-4" />
              导出
            </button>
            <button type="button" className="monthly-list-btn" onClick={handleRefresh}>
              <RefreshCwIcon className="w-4 h-4" />
              刷新
            </button>
          </div>
          <div className="monthly-list-toolbar-right">
            <div className="monthly-list-search">
              <SearchIcon className="w-4 h-4" />
              <input
                value={filters.keyword}
                onChange={(event) => setFilters((prev) => ({ ...prev, keyword: event.target.value }))}
                placeholder="搜索月报编号、客户经理、商机名称、客户名称"
              />
            </div>
            <button
              type="button"
              className={`monthly-list-btn monthly-list-filter-btn ${showFilterPanel ? 'active' : ''}`}
              onClick={() => setShowFilterPanel((prev) => !prev)}
            >
              <FilterIcon className="w-4 h-4" />
              过滤
              <ChevronDownIcon className="w-4 h-4" />
            </button>
          </div>
        </div>

        {showFilterPanel && (
          <div className="monthly-list-filter-panel">
            <div className="monthly-list-filter-grid">
              <div className="query-item">
                <label>报告月份</label>
                <select
                  value={filters.reportMonth}
                  onChange={(event) => setFilters((prev) => ({ ...prev, reportMonth: event.target.value }))}
                >
                  <option value="all">全部</option>
                  {reportMonthOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
              <div className="query-item">
                <label>客户经理</label>
                <select
                  value={filters.manager}
                  onChange={(event) => setFilters((prev) => ({ ...prev, manager: event.target.value }))}
                >
                  <option value="all">全部</option>
                  {managerOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
              <div className="query-item">
                <label>所属部门</label>
                <select
                  value={filters.department}
                  onChange={(event) => setFilters((prev) => ({ ...prev, department: event.target.value }))}
                >
                  <option value="all">全部</option>
                  {departmentOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
              <div className="query-item">
                <label>月报状态</label>
                <select
                  value={filters.status}
                  onChange={(event) => setFilters((prev) => ({ ...prev, status: event.target.value }))}
                >
                  <option value="all">全部</option>
                  {statusOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="monthly-list-filter-actions">
              <button type="button" className="monthly-list-btn" onClick={handleResetFilters}>
                <RefreshCwIcon className="w-4 h-4" />
                重置
              </button>
              <button type="button" className="monthly-list-primary-btn" onClick={() => setCurrentPage(1)}>
                查询
              </button>
            </div>
          </div>
        )}
      </section>

      <div className="monthly-list-table-header">
        <div className="monthly-list-count">当前筛选共 {filteredData.length} 条</div>
        <div className="monthly-list-pagination">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            pageSize={pageSize}
            totalItems={filteredData.length}
            onPageChange={setCurrentPage}
            onPageSizeChange={(size) => {
              setPageSize(size);
              setCurrentPage(1);
            }}
          />
        </div>
      </div>

      <div className="monthly-table-wrap">
        <table className="monthly-table monthly-standard-table">
          <thead>
            <tr>
              <th>月报编号</th>
              <th>报告月份</th>
              <th>客户经理</th>
              <th>所属部门</th>
              <th>商机数量</th>
              <th>已转策划数量</th>
              <th>状态</th>
              <th>提交时间</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.length === 0 ? (
              <tr>
                <td colSpan={8} className="empty-row">
                  暂无符合条件的数据
                </td>
              </tr>
            ) : (
              paginatedData.map((report) => {
                const summary = getMonthlyReportSummary(report);
                return (
                  <tr key={report.id}>
                    <td>
                      <button type="button" className="table-link" onClick={() => openDetail(report)}>
                        {report.code}
                      </button>
                    </td>
                    <td>{report.reportMonth}</td>
                    <td>{report.manager}</td>
                    <td>{report.department}</td>
                    <td>{summary.opportunityCount}</td>
                    <td>{summary.convertedCount}</td>
                    <td>{report.status}</td>
                    <td>{report.submitTime || '-'}</td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OpportunityMonthlyReportListPage;
