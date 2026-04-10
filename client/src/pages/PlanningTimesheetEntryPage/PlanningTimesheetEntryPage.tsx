import React, { useState } from 'react';
import { Plus, Calendar, ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { DataTable } from '@/components/ui/DataTable';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import './PlanningTimesheetEntryPage.css';

interface ITimesheetEntry {
  id: string;
  date: string;
  projectName: string;
  hours: number;
  workType: string;
  description: string;
}

const mockTimesheetData: ITimesheetEntry[] = [
  { id: '1', date: '2024-03-01', projectName: '深圳市智慧城市大脑升级项目', hours: 8, workType: '研发', description: '需求分析' },
  { id: '2', date: '2024-03-02', projectName: '智慧交通平台二期', hours: 8, workType: '研发', description: '系统设计' },
  { id: '3', date: '2024-03-03', projectName: '深圳市智慧城市大脑升级项目', hours: 6, workType: '会议', description: '项目评审' },
];

const PlanningTimesheetEntryPage: React.FC = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date(2024, 2, 1));
  const [isModalOpen, setIsModalOpen] = useState(false);

  const columns = [
    {
      key: 'date',
      title: '日期',
      width: '120px',
    },
    {
      key: 'projectName',
      title: '项目名称',
      width: '250px',
    },
    {
      key: 'hours',
      title: '工时',
      width: '80px',
    },
    {
      key: 'workType',
      title: '工作类型',
      width: '100px',
    },
    {
      key: 'description',
      title: '工作内容',
      width: '300px',
    },
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <div className="page-title">
          <Clock className="w-6 h-6" />
          <h1>策划工时录入</h1>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          新增工时
        </Button>
      </div>

      <div className="page-content">
        <div className="calendar-header">
          <Button variant="ghost" onClick={() => {}}>
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <div className="calendar-title">
            <Calendar className="w-5 h-5 mr-2" />
            {currentMonth.getFullYear()}年{currentMonth.getMonth() + 1}月
          </div>
          <Button variant="ghost" onClick={() => {}}>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>

        <DataTable
          data={mockTimesheetData}
          columns={columns}
          loading={false}
        />
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="新增工时">
        <div className="form-grid">
          <Input label="日期" type="date" required />
          <Input label="项目名称" placeholder="请输入项目名称" required />
          <Input label="工时" type="number" placeholder="请输入工时" required />
          <Input label="工作类型" placeholder="请选择工作类型" required />
          <Input label="工作内容" placeholder="请输入工作内容" required />
        </div>
        <div className="modal-footer-actions">
          <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
            取消
          </Button>
          <Button onClick={() => setIsModalOpen(false)}>
            保存
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default PlanningTimesheetEntryPage;
