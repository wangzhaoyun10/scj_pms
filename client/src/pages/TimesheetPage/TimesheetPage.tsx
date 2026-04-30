/**
 * 工时填报页面
 * 支持日历视图和列表视图
 * 支持批量新建工时（自动按日期范围生成多行）
 */

import React, { useState, useMemo, useCallback } from 'react';
import {
  PlusIcon,
  CalendarIcon,
  ListIcon,
  SearchIcon,
  FilterIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  RefreshCwIcon,
  DownloadIcon,
  CheckCircleIcon,
  TrashIcon,
} from 'lucide-react';
import './TimesheetPage.css';

interface TimesheetEntry {
  id: string;
  date: string;
  projectName: string;
  taskName: string;
  workType: string;
  hoursCategory: 'project' | 'manage'; // 项目工时 or 管理工时
  hours: number;
  description: string;
  status: 'draft' | 'submitted' | 'approved' | 'rejected';
}

// 新增工时弹窗中每行的数据结构
interface TimesheetRow {
  id: string;
  date: string;
  projectName: string;
  hoursCategory: 'project' | 'manage';
  hours: number;
  description: string;
}

// 项目选项
const projectOptions = [
  { value: '智慧园区综合集成项目', label: '智慧园区综合集成项目' },
  { value: '城市交通管理系统', label: '城市交通管理系统' },
];

// 工时类型选项
const hoursCategoryOptions = [
  { value: 'project', label: '项目工时' },
  { value: 'manage', label: '管理工时' },
];

// 中国法定节假日（示例，可扩展）
const HOLIDAYS_2024 = [
  '2024-01-01', // 元旦
  '2024-02-10', '2024-02-11', '2024-02-12', '2024-02-13', '2024-02-14', '2024-02-15', '2024-02-16', '2024-02-17', // 春节
  '2024-04-04', '2024-04-05', '2024-04-06', // 清明
  '2024-05-01', '2024-05-02', '2024-05-03', '2024-05-04', '2024-05-05', // 劳动节
  '2024-06-08', '2024-06-09', '2024-06-10', // 端午
  '2024-09-15', '2024-09-16', '2024-09-17', // 中秋
  '2024-10-01', '2024-10-02', '2024-10-03', '2024-10-04', '2024-10-05', '2024-10-06', '2024-10-07', // 国庆
];

const HOLIDAYS_2025 = [
  '2025-01-01', // 元旦
  '2025-01-28', '2025-01-29', '2025-01-30', '2025-01-31', '2025-02-01', '2025-02-02', '2025-02-03', '2025-02-04', // 春节
  '2025-04-04', '2025-04-05', '2025-04-06', // 清明
  '2025-05-01', '2025-05-02', '2025-05-03', '2025-05-04', '2025-05-05', // 劳动节
  '2025-05-31', '2025-06-01', '2025-06-02', // 端午
  '2025-10-01', '2025-10-02', '2025-10-03', '2025-10-04', '2025-10-05', '2025-10-06', '2025-10-07', '2025-10-08', // 国庆+中秋
];

const ALL_HOLIDAYS = [...HOLIDAYS_2024, ...HOLIDAYS_2025];

// 判断是否为工作日（排除周末和节假日）
const isWorkday = (dateStr: string): boolean => {
  const date = new Date(dateStr);
  const day = date.getDay();
  // 排除周末
  if (day === 0 || day === 6) return false;
  // 排除节假日
  if (ALL_HOLIDAYS.includes(dateStr)) return false;
  return true;
};

// 根据开始日期和结束日期生成工作日列表
const generateWorkdays = (startDate: string, endDate: string): string[] => {
  const workdays: string[] = [];
  const start = new Date(startDate);
  const end = new Date(endDate);
  if (isNaN(start.getTime()) || isNaN(end.getTime()) || start > end) return workdays;

  const current = new Date(start);
  while (current <= end) {
    const dateStr = current.toISOString().split('T')[0];
    if (isWorkday(dateStr)) {
      workdays.push(dateStr);
    }
    current.setDate(current.getDate() + 1);
  }
  return workdays;
};

// 格式化日期显示
const formatDateDisplay = (dateStr: string): string => {
  const date = new Date(dateStr);
  const weekdays = ['日', '一', '二', '三', '四', '五', '六'];
  return `${date.getMonth() + 1}/${date.getDate()} 周${weekdays[date.getDay()]}`;
};

let rowIdCounter = 0;
const generateRowId = () => `row-${++rowIdCounter}`;

const mockTimesheetData: TimesheetEntry[] = [
  { id: '1', date: '2024-03-25', projectName: '智慧园区综合集成项目', taskName: '需求分析', workType: '研发', hoursCategory: 'project', hours: 4, description: '完成需求分析文档编写', status: 'approved' },
  { id: '2', date: '2024-03-25', projectName: '智慧园区综合集成项目', taskName: '系统设计', workType: '研发', hoursCategory: 'project', hours: 4, description: '系统架构设计', status: 'submitted' },
  { id: '3', date: '2024-03-26', projectName: '智慧园区综合集成项目', taskName: '开发实施', workType: '研发', hoursCategory: 'project', hours: 8, description: '前端页面开发', status: 'draft' },
  { id: '4', date: '2024-03-27', projectName: '城市交通管理系统', taskName: '需求调研', workType: '会议', hoursCategory: 'manage', hours: 2, description: '项目需求讨论会', status: 'submitted' },
  { id: '5', date: '2024-03-27', projectName: '城市交通管理系统', taskName: '文档编写', workType: '文档', hoursCategory: 'project', hours: 6, description: '编写技术文档', status: 'draft' },
];

const TimesheetPage: React.FC = () => {
  const [viewMode, setViewMode] = useState<'calendar' | 'list'>('calendar');
  const [currentDate, setCurrentDate] = useState(new Date(2024, 2, 1)); // 2024年3月
  const [entries, setEntries] = useState<TimesheetEntry[]>(mockTimesheetData);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [selectedEntries, setSelectedEntries] = useState<string[]>([]);

  // 新增工时弹窗状态
  const [showAddModal, setShowAddModal] = useState(false);
  const [addFormProject, setAddFormProject] = useState('');
  const [addFormStartDate, setAddFormStartDate] = useState('');
  const [addFormEndDate, setAddFormEndDate] = useState('');
  const [addFormRows, setAddFormRows] = useState<TimesheetRow[]>([]);

  // 详情弹窗状态
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [detailEntry, setDetailEntry] = useState<TimesheetEntry | null>(null);

  // 获取当前月份的日历数据
  const calendarData = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startWeekday = firstDay.getDay();

    const days: { date: string; entries: TimesheetEntry[]; isCurrentMonth: boolean }[] = [];

    // 上个月的日期
    for (let i = startWeekday - 1; i >= 0; i--) {
      const date = new Date(year, month, -i);
      const dateStr = date.toISOString().split('T')[0];
      days.push({
        date: dateStr,
        entries: entries.filter(e => e.date === dateStr),
        isCurrentMonth: false,
      });
    }

    // 当前月的日期
    for (let i = 1; i <= daysInMonth; i++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
      days.push({
        date: dateStr,
        entries: entries.filter(e => e.date === dateStr),
        isCurrentMonth: true,
      });
    }

    // 下个月的日期（补齐6行）
    const remainingDays = 42 - days.length;
    for (let i = 1; i <= remainingDays; i++) {
      const date = new Date(year, month + 1, i);
      const dateStr = date.toISOString().split('T')[0];
      days.push({
        date: dateStr,
        entries: entries.filter(e => e.date === dateStr),
        isCurrentMonth: false,
      });
    }

    return days;
  }, [currentDate, entries]);



  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const handleSelectEntry = (id: string) => {
    setSelectedEntries(prev =>
      prev.includes(id) ? prev.filter(e => e !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedEntries.length === filteredEntries.length) {
      setSelectedEntries([]);
    } else {
      setSelectedEntries(filteredEntries.map(e => e.id));
    }
  };

  const handleSubmit = () => {
    console.log('提交工时', selectedEntries);
    setSelectedEntries([]);
  };

  const handleDelete = () => {
    console.log('删除工时', selectedEntries);
    setSelectedEntries([]);
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case 'approved': return 'status-approved';
      case 'submitted': return 'status-submitted';
      case 'rejected': return 'status-rejected';
      default: return 'status-draft';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'approved': return '已审批';
      case 'submitted': return '待审批';
      case 'rejected': return '已驳回';
      default: return '草稿';
    }
  };

  const weekdays = ['日', '一', '二', '三', '四', '五', '六'];

  // ========== 新增工时弹窗逻辑 ==========

  // 打开新增工时弹窗
  const handleOpenAddModal = () => {
    const today = new Date();
    const todayStr = today.toISOString().split('T')[0];
    setAddFormProject('');
    setAddFormStartDate(todayStr);
    setAddFormEndDate(todayStr);
    // 默认生成今天一行
    setAddFormRows([{
      id: generateRowId(),
      date: todayStr,
      projectName: '',
      hoursCategory: 'project',
      hours: 8,
      description: '',
    }]);
    setShowAddModal(true);
  };

  // 日期范围变化时自动生成行
  const handleDateRangeChange = useCallback((startDate: string, endDate: string, projectName: string) => {
    if (!startDate || !endDate) return;
    const workdays = generateWorkdays(startDate, endDate);
    if (workdays.length === 0) {
      setAddFormRows([]);
      return;
    }
    const newRows: TimesheetRow[] = workdays.map(date => ({
      id: generateRowId(),
      date,
      projectName: projectName || '',
      hoursCategory: 'project' as const,
      hours: 8,
      description: '',
    }));
    setAddFormRows(newRows);
  }, []);

  const handleStartDateChange = (value: string) => {
    setAddFormStartDate(value);
    if (value && addFormEndDate) {
      handleDateRangeChange(value, addFormEndDate, addFormProject);
    }
  };

  const handleEndDateChange = (value: string) => {
    setAddFormEndDate(value);
    if (addFormStartDate && value) {
      handleDateRangeChange(addFormStartDate, value, addFormProject);
    }
  };

  const handleProjectChange = (value: string) => {
    setAddFormProject(value);
    // 同步更新所有行的项目
    setAddFormRows(prev => prev.map(row => ({ ...row, projectName: value })));
  };

  // 更新某一行
  const handleRowChange = (rowId: string, field: keyof TimesheetRow, value: string | number) => {
    setAddFormRows(prev => prev.map(row =>
      row.id === rowId ? { ...row, [field]: value } : row
    ));
  };

  // 自行新增一行（同一天可以有多行）
  const handleAddRow = (afterRowId?: string) => {
    const newRow: TimesheetRow = {
      id: generateRowId(),
      date: addFormStartDate || new Date().toISOString().split('T')[0],
      projectName: addFormProject || '',
      hoursCategory: 'project',
      hours: 0,
      description: '',
    };
    if (afterRowId) {
      setAddFormRows(prev => {
        const idx = prev.findIndex(r => r.id === afterRowId);
        const newRows = [...prev];
        newRows.splice(idx + 1, 0, newRow);
        return newRows;
      });
    } else {
      setAddFormRows(prev => [...prev, newRow]);
    }
  };

  // 删除某一行
  const handleDeleteRow = (rowId: string) => {
    setAddFormRows(prev => prev.filter(r => r.id !== rowId));
  };

  // 保存新增工时
  const handleSaveAdd = () => {
    const newEntries: TimesheetEntry[] = addFormRows
      .filter(row => row.projectName && row.hours > 0)
      .map((row, idx) => ({
        id: `new-${Date.now()}-${idx}`,
        date: row.date,
        projectName: row.projectName,
        taskName: '',
        workType: row.hoursCategory === 'project' ? '研发' : '管理',
        hoursCategory: row.hoursCategory,
        hours: row.hours,
        description: row.description,
        status: 'draft' as const,
      }));
    if (newEntries.length > 0) {
      setEntries(prev => [...prev, ...newEntries]);
    }
    setShowAddModal(false);
  };

  // ========== 详情弹窗逻辑 ==========

  const handleShowDetail = (entry: TimesheetEntry) => {
    setDetailEntry(entry);
    setShowDetailModal(true);
  };

  // 日历视图点击某一天
  const handleCalendarDayClick = (date: string, entry?: TimesheetEntry) => {
    if (entry) {
      handleShowDetail(entry);
    } else {
      // 点击空白日期，打开新增弹窗并预填日期
      setAddFormProject('');
      setAddFormStartDate(date);
      setAddFormEndDate(date);
      setAddFormRows([{
        id: generateRowId(),
        date,
        projectName: '',
        hoursCategory: 'project',
        hours: 8,
        description: '',
      }]);
      setShowAddModal(true);
    }
  };

  // 计算某天工时总和（用于校验）
  const getDayTotalHours = (date: string): number => {
    return addFormRows
      .filter(r => r.date === date)
      .reduce((sum, r) => sum + (r.hours || 0), 0);
  };

  const filteredEntries = entries.filter((entry) =>
    [entry.date, entry.projectName, entry.taskName, entry.description, getStatusText(entry.status)].some((text) => text.includes(searchKeyword.trim())),
  );

  return (
    <div className="timesheet-page">
      <div className="standard-list-toolbar">
        <div className="standard-list-toolbar-left">
          <button className="standard-list-btn" onClick={() => console.log('刷新')}>
            <RefreshCwIcon className="w-4 h-4" />刷新
          </button>
          <button className="standard-list-btn" onClick={() => console.log('导出')}>
            <DownloadIcon className="w-4 h-4" />导出
          </button>
          <button className="standard-list-primary-btn" onClick={handleOpenAddModal}>
            <PlusIcon className="w-4 h-4" />新增工时
          </button>
        </div>
        <div className="standard-list-toolbar-right">
          <div className="standard-list-search">
            <SearchIcon className="w-4 h-4" />
            <input placeholder="搜索项目、任务或工作内容..." value={searchKeyword} onChange={(event) => setSearchKeyword(event.target.value)} />
          </div>
          <button className={`standard-list-btn standard-list-filter-btn ${showFilterPanel ? 'active' : ''}`} onClick={() => setShowFilterPanel(!showFilterPanel)}>
            <FilterIcon className="w-4 h-4" />过滤<ChevronDownIcon className="w-4 h-4" />
          </button>
        </div>
      </div>

      {showFilterPanel && (
        <div className="standard-list-filter-panel">
          <div className="standard-list-filter-grid">
            <div className="standard-list-filter-item"><label>项目名称</label><input placeholder="请输入项目名称" /></div>
            <div className="standard-list-filter-item"><label>工时类型</label><select><option>全部</option><option>项目工时</option><option>管理工时</option></select></div>
            <div className="standard-list-filter-item"><label>状态</label><select><option>全部</option><option>草稿</option><option>已提交</option><option>已审核</option></select></div>
            <div className="standard-list-filter-item"><label>工作日期</label><input type="date" /></div>
          </div>
          <div className="standard-list-filter-actions">
            <button className="standard-list-primary-btn">查询</button>
            <button className="standard-list-btn" onClick={() => setSearchKeyword('')}>重置</button>
          </div>
        </div>
      )}

      {/* 视图切换 */}
      <div className="view-toggle-bar">
        <div className="view-toggle">
          <button
            className={`toggle-btn ${viewMode === 'calendar' ? 'active' : ''}`}
            onClick={() => setViewMode('calendar')}
          >
            <CalendarIcon className="w-4 h-4" />日历视图
          </button>
          <button
            className={`toggle-btn ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
          >
            <ListIcon className="w-4 h-4" />列表视图
          </button>
        </div>

        {viewMode === 'calendar' && (
          <div className="month-nav">
            <button className="nav-btn" onClick={handlePrevMonth}>
              <ChevronLeftIcon className="w-5 h-5" />
            </button>
            <span className="current-month">
              {currentDate.getFullYear()}年{currentDate.getMonth() + 1}月
            </span>
            <button className="nav-btn" onClick={handleNextMonth}>
              <ChevronRightIcon className="w-5 h-5" />
            </button>
          </div>
        )}

        {viewMode === 'list' && selectedEntries.length > 0 && (
          <div className="batch-actions">
            <span className="selected-count">已选择 {selectedEntries.length} 条</span>
            <button className="action-btn primary" onClick={handleSubmit}>
              <CheckCircleIcon className="w-4 h-4" />提交
            </button>
            <button className="action-btn danger" onClick={handleDelete}>
              <TrashIcon className="w-4 h-4" />删除
            </button>
          </div>
        )}
      </div>

      {/* 日历视图 */}
      {viewMode === 'calendar' && (
        <div className="calendar-view">
          <div className="calendar-header">
            {weekdays.map(day => (
              <div key={day} className="weekday-cell">{day}</div>
            ))}
          </div>
          <div className="calendar-body">
            {calendarData.map((day, index) => (
              <div
                key={index}
                className={`calendar-cell ${day.isCurrentMonth ? '' : 'other-month'}`}
                onClick={() => handleCalendarDayClick(day.date)}
              >
                <div className="cell-date">{new Date(day.date).getDate()}</div>
                <div className="cell-entries">
                  {day.entries.slice(0, 3).map(entry => (
                    <div
                      key={entry.id}
                      className={`entry-item ${entry.status === 'approved' ? 'status-approved' : 'status-pending'}`}
                      title={`${entry.projectName} - ${entry.hours}小时 - ${entry.hoursCategory === 'project' ? '项目工时' : '管理工时'}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCalendarDayClick(day.date, entry);
                      }}
                    >
                      <span className="entry-project">{entry.projectName.length > 4 ? entry.projectName.slice(0, 4) + '...' : entry.projectName}</span>
                      <span className="entry-hours">{entry.hours}h</span>
                    </div>
                  ))}
                  {day.entries.length > 3 && (
                    <div className="more-entries">+{day.entries.length - 3}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 列表视图 */}
      {viewMode === 'list' && (
        <div className="list-view standard-list-card">
          <div className="standard-list-card-header"><span className="standard-list-count">共 {filteredEntries.length} 条工时记录</span></div>
          <div className="standard-list-table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th className="checkbox-col">
                  <input
                    type="checkbox"
                  checked={filteredEntries.length > 0 && selectedEntries.length === filteredEntries.length}
                  onChange={handleSelectAll}
                  />
                </th>
                <th>日期</th>
                <th>项目名称</th>
                <th>任务名称</th>
                <th>工时类型</th>
                <th>工时</th>
                <th>工作内容</th>
                <th>状态</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {filteredEntries.map(entry => (
                <tr
                  key={entry.id}
                  className="clickable-row"
                  onClick={() => handleShowDetail(entry)}
                >
                  <td className="checkbox-col" onClick={e => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      checked={selectedEntries.includes(entry.id)}
                      onChange={() => handleSelectEntry(entry.id)}
                    />
                  </td>
                  <td>{entry.date}</td>
                  <td>{entry.projectName}</td>
                  <td>{entry.taskName}</td>
                  <td>
                    <span className={`type-badge ${entry.hoursCategory === 'project' ? 'type-project' : 'type-manage'}`}>
                      {entry.hoursCategory === 'project' ? '项目工时' : '管理工时'}
                    </span>
                  </td>
                  <td>{entry.hours}小时</td>
                  <td className="description-cell">{entry.description}</td>
                  <td>
                    <span className={`status-badge ${getStatusClass(entry.status)}`}>
                      {getStatusText(entry.status)}
                    </span>
                  </td>
                  <td onClick={e => e.stopPropagation()}>
                    <div className="row-actions">
                      <button className="row-btn" onClick={() => handleShowDetail(entry)}>查看</button>
                      <button className="row-btn danger" onClick={() => console.log('删除', entry.id)}>删除</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
          <div className="standard-list-pagination">
            <span className="pagination-text">共{filteredEntries.length}条</span>
            <div className="pagination"><span className="pagination-text">共1页</span><span className="pagination-text">第</span><input className="pagination-input" value="1" readOnly /><span className="pagination-text">页</span><button className="pagination-btn" disabled>|&lt;</button><button className="pagination-btn" disabled>&lt;</button><button className="pagination-btn" disabled>&gt;</button><button className="pagination-btn" disabled>&gt;|</button><select className="pagination-select" defaultValue={20}><option value={20}>20条/页</option></select></div>
          </div>
        </div>
      )}

      {/* 新增工时弹窗 */}
      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal-content large add-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>新增工时</h2>
              <button className="close-btn" onClick={() => setShowAddModal(false)}>×</button>
            </div>
            <div className="modal-body">
              {/* 顶部：选择项目、开始日期、结束日期 */}
              <div className="add-form-top">
                <div className="form-item">
                  <label>项目 *</label>
                  <select value={addFormProject} onChange={e => handleProjectChange(e.target.value)}>
                    <option value="">请选择项目</option>
                    {projectOptions.map(opt => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                </div>
                <div className="form-item">
                  <label>开始日期 *</label>
                  <input type="date" value={addFormStartDate} onChange={e => handleStartDateChange(e.target.value)} />
                </div>
                <div className="form-item">
                  <label>结束日期 *</label>
                  <input type="date" value={addFormEndDate} onChange={e => handleEndDateChange(e.target.value)} />
                </div>
              </div>

              {/* 工时行列表 */}
              <div className="add-form-rows">
                <div className="rows-header">
                  <span className="row-col-date">日期</span>
                  <span className="row-col-project">项目</span>
                  <span className="row-col-category">工时类型</span>
                  <span className="row-col-hours">工时</span>
                  <span className="row-col-desc">工作内容</span>
                  <span className="row-col-action">操作</span>
                </div>
                {addFormRows.length === 0 && (
                  <div className="rows-empty">请选择开始日期和结束日期，系统将自动生成工作日行</div>
                )}
                {addFormRows.map((row) => {
                  const dayTotal = getDayTotalHours(row.date);
                  const isOverHours = dayTotal > 8;
                  // 检查同一天是否有多行
                  const sameDayRows = addFormRows.filter(r => r.date === row.date);
                  const isLastRowOfSameDay = sameDayRows[sameDayRows.length - 1]?.id === row.id;
                  return (
                    <div key={row.id} className="timesheet-row">
                      <div className="row-col-date">
                        <span className="row-date-text">{formatDateDisplay(row.date)}</span>
                      </div>
                      <div className="row-col-project">
                        <select
                          value={row.projectName}
                          onChange={e => handleRowChange(row.id, 'projectName', e.target.value)}
                        >
                          <option value="">选择项目</option>
                          {projectOptions.map(opt => (
                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                          ))}
                        </select>
                      </div>
                      <div className="row-col-category">
                        <select
                          value={row.hoursCategory}
                          onChange={e => handleRowChange(row.id, 'hoursCategory', e.target.value)}
                        >
                          {hoursCategoryOptions.map(opt => (
                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                          ))}
                        </select>
                      </div>
                      <div className="row-col-hours">
                        <input
                          type="number"
                          min={0}
                          max={24}
                          value={row.hours}
                          onChange={e => handleRowChange(row.id, 'hours', Number(e.target.value))}
                        />
                      </div>
                      <div className="row-col-desc">
                        <input
                          type="text"
                          placeholder="工作内容"
                          value={row.description}
                          onChange={e => handleRowChange(row.id, 'description', e.target.value)}
                        />
                      </div>
                      <div className="row-col-action">
                        <button className="row-add-btn" title="新增一行" onClick={() => handleAddRow(row.id)}>+</button>
                        {addFormRows.length > 1 && (
                          <button className="row-del-btn" title="删除此行" onClick={() => handleDeleteRow(row.id)}>−</button>
                        )}
                      </div>
                      {/* 当天工时合计提示 */}
                      {isLastRowOfSameDay && (
                        <div className={`day-total-hint ${isOverHours ? 'over-hours' : ''}`}>
                          当日合计: {dayTotal}h{isOverHours && ' (超出8h)'}{dayTotal < 8 && sameDayRows.length > 0 && ` (不足8h)`}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* 底部新增行按钮 */}
              <div className="add-form-footer-actions">
                <button className="add-row-btn" onClick={() => handleAddRow()}>
                  <PlusIcon className="w-4 h-4" />新增一行
                </button>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn secondary" onClick={() => setShowAddModal(false)}>取消</button>
              <button className="btn primary" onClick={handleSaveAdd}>保存</button>
            </div>
          </div>
        </div>
      )}

      {/* 详情弹窗 */}
      {showDetailModal && detailEntry && (
        <div className="modal-overlay" onClick={() => setShowDetailModal(false)}>
          <div className="modal-content detail-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>工时详情</h2>
              <button className="close-btn" onClick={() => setShowDetailModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="detail-grid">
                <div className="detail-item">
                  <label>日期</label>
                  <span>{detailEntry.date}</span>
                </div>
                <div className="detail-item">
                  <label>项目</label>
                  <span>{detailEntry.projectName}</span>
                </div>
                <div className="detail-item">
                  <label>工时类型</label>
                  <span className={`type-badge ${detailEntry.hoursCategory === 'project' ? 'type-project' : 'type-manage'}`}>
                    {detailEntry.hoursCategory === 'project' ? '项目工时' : '管理工时'}
                  </span>
                </div>
                <div className="detail-item">
                  <label>工时</label>
                  <span>{detailEntry.hours}小时</span>
                </div>
                <div className="detail-item full-width">
                  <label>工作内容</label>
                  <span>{detailEntry.description || '—'}</span>
                </div>
                <div className="detail-item">
                  <label>状态</label>
                  <span className={`status-badge ${getStatusClass(detailEntry.status)}`}>
                    {getStatusText(detailEntry.status)}
                  </span>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn secondary" onClick={() => setShowDetailModal(false)}>关闭</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TimesheetPage;
