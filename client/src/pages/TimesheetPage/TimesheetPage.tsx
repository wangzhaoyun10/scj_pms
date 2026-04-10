/**
 * 工时填报页面
 * 支持日历视图和列表视图
 * 支持批量新建工时
 */

import React, { useState, useMemo } from 'react';
import {
  ClockIcon,
  PlusIcon,
  CalendarIcon,
  ListIcon,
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
  hours: number;
  description: string;
  status: 'draft' | 'submitted' | 'approved' | 'rejected';
}

const mockTimesheetData: TimesheetEntry[] = [
  { id: '1', date: '2024-03-25', projectName: '智慧园区综合集成项目', taskName: '需求分析', workType: '研发', hours: 4, description: '完成需求分析文档编写', status: 'approved' },
  { id: '2', date: '2024-03-25', projectName: '智慧园区综合集成项目', taskName: '系统设计', workType: '研发', hours: 4, description: '系统架构设计', status: 'submitted' },
  { id: '3', date: '2024-03-26', projectName: '智慧园区综合集成项目', taskName: '开发实施', workType: '研发', hours: 8, description: '前端页面开发', status: 'draft' },
  { id: '4', date: '2024-03-27', projectName: '城市交通管理系统', taskName: '需求调研', workType: '会议', hours: 2, description: '项目需求讨论会', status: 'submitted' },
  { id: '5', date: '2024-03-27', projectName: '城市交通管理系统', taskName: '文档编写', workType: '文档', hours: 6, description: '编写技术文档', status: 'draft' },
];

const TimesheetPage: React.FC = () => {
  const [viewMode, setViewMode] = useState<'calendar' | 'list'>('calendar');
  const [currentDate, setCurrentDate] = useState(new Date(2024, 2, 1)); // 2024年3月
  const [entries, setEntries] = useState<TimesheetEntry[]>(mockTimesheetData);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showBatchModal, setShowBatchModal] = useState(false);
  const [selectedEntries, setSelectedEntries] = useState<string[]>([]);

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

  // 计算统计指标
  const metrics = useMemo(() => {
    const monthEntries = entries.filter(e => {
      const entryDate = new Date(e.date);
      return entryDate.getMonth() === currentDate.getMonth() &&
             entryDate.getFullYear() === currentDate.getFullYear();
    });
    return {
      totalHours: monthEntries.reduce((sum, e) => sum + e.hours, 0),
      submittedCount: monthEntries.filter(e => e.status === 'submitted').length,
      approvedCount: monthEntries.filter(e => e.status === 'approved').length,
      draftCount: monthEntries.filter(e => e.status === 'draft').length,
    };
  }, [entries, currentDate]);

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
    if (selectedEntries.length === entries.length) {
      setSelectedEntries([]);
    } else {
      setSelectedEntries(entries.map(e => e.id));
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

  return (
    <div className="timesheet-page">
      <div className="page-header">
        <div className="action-buttons">
          <button className="action-button primary" onClick={() => setShowAddModal(true)}>
            <PlusIcon className="w-4 h-4" />新增工时
          </button>
          <button className="action-button" onClick={() => setShowBatchModal(true)}>
            <PlusIcon className="w-4 h-4" />批量新增
          </button>
          <button className="action-button" onClick={() => console.log('刷新')}>
            <RefreshCwIcon className="w-4 h-4" />刷新
          </button>
          <button className="action-button" onClick={() => console.log('导出')}>
            <DownloadIcon className="w-4 h-4" />导出
          </button>
        </div>
      </div>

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
              >
                <div className="cell-date">{new Date(day.date).getDate()}</div>
                <div className="cell-entries">
                  {day.entries.slice(0, 3).map(entry => (
                    <div
                      key={entry.id}
                      className={`entry-item ${getStatusClass(entry.status)}`}
                      title={`${entry.projectName} - ${entry.hours}小时`}
                    >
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
        <div className="list-view">
          <table className="data-table">
            <thead>
              <tr>
                <th className="checkbox-col">
                  <input
                    type="checkbox"
                    checked={selectedEntries.length === entries.length}
                    onChange={handleSelectAll}
                  />
                </th>
                <th>日期</th>
                <th>项目名称</th>
                <th>任务名称</th>
                <th>工作类型</th>
                <th>工时</th>
                <th>工作内容</th>
                <th>状态</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {entries.map(entry => (
                <tr key={entry.id}>
                  <td className="checkbox-col">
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
                    <span className={`type-badge type-${entry.workType}`}>{entry.workType}</span>
                  </td>
                  <td>{entry.hours}小时</td>
                  <td className="description-cell">{entry.description}</td>
                  <td>
                    <span className={`status-badge ${getStatusClass(entry.status)}`}>
                      {getStatusText(entry.status)}
                    </span>
                  </td>
                  <td>
                    <div className="row-actions">
                      <button className="row-btn" onClick={() => console.log('编辑', entry.id)}>编辑</button>
                      <button className="row-btn danger" onClick={() => console.log('删除', entry.id)}>删除</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* 新增工时弹窗 */}
      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>新增工时</h2>
              <button className="close-btn" onClick={() => setShowAddModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-grid">
                <div className="form-item">
                  <label>日期 *</label>
                  <input type="date" defaultValue="2024-03-28" />
                </div>
                <div className="form-item">
                  <label>项目名称 *</label>
                  <select defaultValue="">
                    <option value="">请选择项目</option>
                    <option value="1">智慧园区综合集成项目</option>
                    <option value="2">城市交通管理系统</option>
                  </select>
                </div>
                <div className="form-item">
                  <label>任务名称 *</label>
                  <input type="text" placeholder="请输入任务名称" />
                </div>
                <div className="form-item">
                  <label>工作类型 *</label>
                  <select defaultValue="">
                    <option value="">请选择类型</option>
                    <option value="研发">研发</option>
                    <option value="会议">会议</option>
                    <option value="文档">文档</option>
                    <option value="测试">测试</option>
                  </select>
                </div>
                <div className="form-item">
                  <label>工时 *</label>
                  <input type="number" placeholder="请输入工时" defaultValue="8" />
                </div>
                <div className="form-item full-width">
                  <label>工作内容</label>
                  <textarea placeholder="请输入工作内容" rows={3} />
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn secondary" onClick={() => setShowAddModal(false)}>取消</button>
              <button className="btn primary" onClick={() => setShowAddModal(false)}>保存</button>
            </div>
          </div>
        </div>
      )}

      {/* 批量新增弹窗 */}
      {showBatchModal && (
        <div className="modal-overlay" onClick={() => setShowBatchModal(false)}>
          <div className="modal-content large" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>批量新增工时</h2>
              <button className="close-btn" onClick={() => setShowBatchModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="batch-form">
                <div className="batch-row">
                  <div className="form-item">
                    <label>开始日期 *</label>
                    <input type="date" defaultValue="2024-03-25" />
                  </div>
                  <div className="form-item">
                    <label>结束日期 *</label>
                    <input type="date" defaultValue="2024-03-29" />
                  </div>
                  <div className="form-item">
                    <label>排除周末</label>
                    <input type="checkbox" defaultChecked />
                  </div>
                </div>
                <div className="batch-row">
                  <div className="form-item">
                    <label>项目名称 *</label>
                    <select defaultValue="">
                      <option value="">请选择项目</option>
                      <option value="1">智慧园区综合集成项目</option>
                      <option value="2">城市交通管理系统</option>
                    </select>
                  </div>
                  <div className="form-item">
                    <label>任务名称 *</label>
                    <input type="text" placeholder="请输入任务名称" />
                  </div>
                  <div className="form-item">
                    <label>工作类型 *</label>
                    <select defaultValue="">
                      <option value="">请选择类型</option>
                      <option value="研发">研发</option>
                      <option value="会议">会议</option>
                      <option value="文档">文档</option>
                    </select>
                  </div>
                </div>
                <div className="batch-row">
                  <div className="form-item">
                    <label>每天工时 *</label>
                    <input type="number" placeholder="请输入工时" defaultValue="8" />
                  </div>
                  <div className="form-item full-width">
                    <label>工作内容</label>
                    <input type="text" placeholder="请输入工作内容" />
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn secondary" onClick={() => setShowBatchModal(false)}>取消</button>
              <button className="btn primary" onClick={() => setShowBatchModal(false)}>批量创建</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TimesheetPage;
