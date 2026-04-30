import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronDownIcon,
  DownloadIcon,
  FilterIcon,
  PlusIcon,
  RefreshCwIcon,
  SearchIcon,
  Trash2Icon,
} from 'lucide-react';
import Pagination from '../../components/common/Pagination/Pagination';
import type { IAssignmentRecord, IFollowRecord, IOperationRecord, IOpportunity } from './opportunityData';
import './OpportunityPage.css';

interface IFilters {
  keyword: string;
  code: string;
  stage: string;
  currentStatus: string;
  currentManager: string;
  riskLevel: string;
  closeDateStart: string;
  closeDateEnd: string;
}

const RAW_STATUS = {
  waitAssign: 'WAIT_ASSIGN',
  waitFollow: 'WAIT_FOLLOW',
  following: 'FOLLOWING',
  converted: 'CONVERTED',
  closed: 'CLOSED',
  overdue: 'OVERDUE',
} as const;

const RAW_RISK = {
  low: 'LOW',
  medium: 'MEDIUM',
  high: 'HIGH',
} as const;

const STAGE_OPTIONS = ['初步接触', '需求沟通', '方案交流', '商务谈判', '立项准备', '转化评审', '终止评审'];
const MANAGER_OPTIONS = ['张伟', '李玲', '赵宁', '陈杰', '吴鹏', '刘澜', '谢婷', '王琛'];
const CONVERT_BUSINESS_MAJOR_OPTIONS = ['智慧交通开发应用'];
const CONVERT_BUSINESS_MINOR_OPTIONS = ['智能信号优化', '交通数字化', '智能路口协同', '客流分析平台'];
const CONVERT_REGION_OPTIONS = ['光明', '南山', '福田', '罗湖', '龙华', '坪山', '宝安', '前海'];
const COOPERATION_OPTIONS = ['是', '否'];
const FALLBACK_USER = '测试环境管理员';

const defaultFilters: IFilters = {
  keyword: '',
  code: '',
  stage: 'all',
  currentStatus: 'all',
  currentManager: 'all',
  riskLevel: 'all',
  closeDateStart: '',
  closeDateEnd: '',
};

const createId = (): string => `${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;

const todayToDateInput = (date: Date = new Date()): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const nowToDateTimeInput = (date: Date = new Date()): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hour = String(date.getHours()).padStart(2, '0');
  const minute = String(date.getMinutes()).padStart(2, '0');
  return `${year}-${month}-${day}T${hour}:${minute}`;
};

const nowToText = (date: Date = new Date()): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hour = String(date.getHours()).padStart(2, '0');
  const minute = String(date.getMinutes()).padStart(2, '0');
  return `${year}-${month}-${day} ${hour}:${minute}`;
};

const toDateOnly = (value: string): Date | null => {
  if (!value) {
    return null;
  }
  const parsed = new Date(`${value}T00:00:00`);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
};

const isDateBeforeToday = (value: string): boolean => {
  const compareDate = toDateOnly(value);
  if (!compareDate) {
    return false;
  }
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return compareDate < today;
};

const isDateTodayOrBefore = (value: string): boolean => {
  const compareDate = toDateOnly(value);
  if (!compareDate) {
    return false;
  }
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return compareDate <= today;
};

const toDisplayDateTime = (value: string): string => {
  if (!value) {
    return '-';
  }
  if (value.includes('T')) {
    const [date, time] = value.split('T');
    return `${date} ${time.slice(0, 5)}`;
  }
  return value;
};

const statusLabelMap: Record<string, string> = {
  [RAW_STATUS.waitAssign]: '待分配',
  [RAW_STATUS.waitFollow]: '待跟进',
  [RAW_STATUS.following]: '跟进中',
  [RAW_STATUS.converted]: '已转策划',
  [RAW_STATUS.closed]: '已关闭',
  [RAW_STATUS.overdue]: '已超期',
};

const riskLabelMap: Record<string, string> = {
  [RAW_RISK.low]: '低',
  [RAW_RISK.medium]: '中',
  [RAW_RISK.high]: '高',
};

const statusToneMap: Record<string, 'gray' | 'blue' | 'green' | 'yellow' | 'red' | 'purple'> = {
  [RAW_STATUS.waitAssign]: 'gray',
  [RAW_STATUS.waitFollow]: 'blue',
  [RAW_STATUS.following]: 'green',
  [RAW_STATUS.converted]: 'purple',
  [RAW_STATUS.closed]: 'gray',
  [RAW_STATUS.overdue]: 'red',
};

const getStatusLabel = (status: string) => statusLabelMap[status] || status;
const getRiskLabel = (risk: string) => riskLabelMap[risk] || risk;

const getDisplayFollowStatus = (item: IOpportunity): string => {
  if (
    item.currentStatus === (RAW_STATUS.converted as IOpportunity['currentStatus']) ||
    item.currentStatus === (RAW_STATUS.closed as IOpportunity['currentStatus'])
  ) {
    return item.currentStatus as string;
  }
  if (item.nextFollowTime && isDateBeforeToday(item.nextFollowTime)) {
    return RAW_STATUS.overdue;
  }
  return item.currentStatus as string;
};

const inferBusinessMajor = (opportunity: IOpportunity): string => {
  if ((opportunity.industry || '').includes('交通')) {
    return '智慧交通开发应用';
  }
  return opportunity.industry || CONVERT_BUSINESS_MAJOR_OPTIONS[0];
};

const inferRegion = (opportunity: IOpportunity): string => {
  const sourceText = `${opportunity.name} ${opportunity.customerAddress || ''}`;
  const matchedRegion = CONVERT_REGION_OPTIONS.find((region) => sourceText.includes(region));
  return matchedRegion || '';
};

const createOpportunity = (
  partial: Partial<IOpportunity> & Pick<IOpportunity, 'id' | 'code' | 'name' | 'customerName'>,
): IOpportunity => ({
  amountWan: 0,
  probability: 0,
  stage: '初步接触',
  expectedCloseDate: '',
  currentManager: '',
  assignmentTime: '',
  lastFollowTime: '',
  nextFollowTime: '',
  followStatus: RAW_STATUS.waitAssign as IOpportunity['followStatus'],
  riskLevel: RAW_RISK.low as IOpportunity['riskLevel'],
  currentStatus: RAW_STATUS.waitAssign as IOpportunity['currentStatus'],
  department: '',
  customerType: '',
  industry: '',
  customerAddress: '',
  assignmentRecords: [],
  followRecords: [],
  operationLogs: [],
  contacts: [],
  ...partial,
});

const initialOpportunities: IOpportunity[] = [
  createOpportunity({
    id: 'opp-001',
    code: 'OPP-2026-001',
    name: '深南大道信号协同优化项目',
    customerName: '深圳市交通运输局',
    amountWan: 980,
    probability: 75,
    stage: '商务谈判',
    expectedCloseDate: '2026-05-15',
    currentManager: '张伟',
    assignmentTime: '2026-04-05 10:20',
    lastFollowTime: '2026-04-20 16:30',
    nextFollowTime: '2026-04-29',
    followStatus: RAW_STATUS.following as IOpportunity['followStatus'],
    riskLevel: RAW_RISK.medium as IOpportunity['riskLevel'],
    currentStatus: RAW_STATUS.following as IOpportunity['currentStatus'],
    department: '智慧交通事业部',
    customerType: '政府机关',
    industry: '智慧交通',
    customerAddress: '深圳市福田区',
  }),
  createOpportunity({
    id: 'opp-002',
    code: 'OPP-2026-002',
    name: '轨道站点客流分析平台',
    customerName: '深圳地铁集团',
    amountWan: 1500,
    probability: 60,
    stage: '方案交流',
    expectedCloseDate: '2026-06-10',
    currentManager: '',
    followStatus: RAW_STATUS.waitAssign as IOpportunity['followStatus'],
    riskLevel: RAW_RISK.low as IOpportunity['riskLevel'],
    currentStatus: RAW_STATUS.waitAssign as IOpportunity['currentStatus'],
    department: '轨道交通事业部',
    customerType: '国有企业',
    industry: '轨道交通',
    customerAddress: '深圳市南山区',
  }),
  createOpportunity({
    id: 'opp-003',
    code: 'OPP-2026-003',
    name: '前海综合交通数字孪生项目',
    customerName: '前海管理局',
    amountWan: 2200,
    probability: 40,
    stage: '需求沟通',
    expectedCloseDate: '2026-07-20',
    currentManager: '李玲',
    assignmentTime: '2026-03-28 09:45',
    lastFollowTime: '2026-04-10 11:00',
    nextFollowTime: '2026-04-18',
    followStatus: RAW_STATUS.following as IOpportunity['followStatus'],
    riskLevel: RAW_RISK.high as IOpportunity['riskLevel'],
    currentStatus: RAW_STATUS.following as IOpportunity['currentStatus'],
    department: '智慧城市事业部',
    customerType: '政府机关',
    industry: '数字城市',
    customerAddress: '深圳市前海合作区',
  }),
  createOpportunity({
    id: 'opp-004',
    code: 'OPP-2026-004',
    name: '低空经济监管一体化平台',
    customerName: '深圳市低空经济专班',
    amountWan: 3000,
    probability: 85,
    stage: '立项准备',
    expectedCloseDate: '2026-05-30',
    currentManager: '陈杰',
    assignmentTime: '2026-04-08 14:15',
    lastFollowTime: '2026-04-24 09:20',
    nextFollowTime: '2026-05-02',
    followStatus: RAW_STATUS.following as IOpportunity['followStatus'],
    riskLevel: RAW_RISK.medium as IOpportunity['riskLevel'],
    currentStatus: RAW_STATUS.following as IOpportunity['currentStatus'],
    department: '低空经济事业部',
    customerType: '政府机关',
    industry: '低空经济',
    customerAddress: '深圳市福田区',
  }),
];

const OpportunityPage: React.FC = () => {
  const navigate = useNavigate();
  const [opportunities, setOpportunities] = useState<IOpportunity[]>(initialOpportunities);
  const [filters, setFilters] = useState<IFilters>(defaultFilters);
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const [assignModal, setAssignModal] = useState<{ open: boolean; ids: string[]; title: string }>({
    open: false,
    ids: [],
    title: '',
  });
  const [assignForm, setAssignForm] = useState({
    manager: '',
    reason: '',
    firstFollowTime: todayToDateInput(),
    remark: '',
  });

  const [followModal, setFollowModal] = useState<{ open: boolean; id: string | null; title: string }>({
    open: false,
    id: null,
    title: '',
  });
  const [followForm, setFollowForm] = useState<{
    followTime: string;
    method: string;
    content: string;
    riskLevel: string;
    nextFollowTime: string;
    promoteStage: boolean;
    nextStage: string;
  }>({
    followTime: nowToDateTimeInput(),
    method: '电话沟通',
    content: '',
    riskLevel: RAW_RISK.medium,
    nextFollowTime: todayToDateInput(),
    promoteStage: false,
    nextStage: '',
  });

  const [convertModal, setConvertModal] = useState<{ open: boolean; opportunity: IOpportunity | null }>({
    open: false,
    opportunity: null,
  });
  const [convertForm, setConvertForm] = useState({
    projectName: '',
    projectCode: '',
    sourceOpportunityCode: '',
    customerName: '',
    businessTypeMajor: '智慧交通开发应用',
    businessTypeMinor: '',
    region: '',
    customerManager: '',
    projectLeader: '',
    leadDepartment: '',
    estimatedContractAmount: '',
    hasCooperationUnit: '',
    ourContractAmount: '',
    modifier: '测试环境管理员',
    budgetLimit: '500,000.00',
    plannedStartDate: todayToDateInput(),
    plannedEndDate: '',
  });

  const filteredData = useMemo(() => {
    return opportunities.filter((item) => {
      const keyword = filters.keyword.trim().toLowerCase();
      const matchKeyword =
        !keyword || item.name.toLowerCase().includes(keyword) || item.customerName.toLowerCase().includes(keyword);
      const matchCode = !filters.code || item.code.toLowerCase().includes(filters.code.toLowerCase());
      const matchStage = filters.stage === 'all' || item.stage === filters.stage;
      const matchCurrentStatus = filters.currentStatus === 'all' || item.currentStatus === filters.currentStatus;
      const matchManager =
        filters.currentManager === 'all' ||
        (filters.currentManager === '__none__' && !item.currentManager) ||
        item.currentManager === filters.currentManager;
      const matchRiskLevel = filters.riskLevel === 'all' || item.riskLevel === filters.riskLevel;
      const closeDate = toDateOnly(item.expectedCloseDate);
      const startDate = toDateOnly(filters.closeDateStart);
      const endDate = toDateOnly(filters.closeDateEnd);
      const matchCloseDateStart = !startDate || (closeDate && closeDate >= startDate);
      const matchCloseDateEnd = !endDate || (closeDate && closeDate <= endDate);

      return (
        matchKeyword &&
        matchCode &&
        matchStage &&
        matchCurrentStatus &&
        matchManager &&
        matchRiskLevel &&
        Boolean(matchCloseDateStart) &&
        Boolean(matchCloseDateEnd)
      );
    });
  }, [filters, opportunities]);

  const totalPages = Math.max(1, Math.ceil(filteredData.length / pageSize));
  const paginatedData = filteredData.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const firstSelectedOpportunity = opportunities.find((item) => item.id === selectedIds[0]);
  const selectedCountOnPage = paginatedData.filter((item) => selectedIds.includes(item.id)).length;
  const isAllSelectedOnPage = paginatedData.length > 0 && selectedCountOnPage === paginatedData.length;
  const isPartialSelectedOnPage = selectedCountOnPage > 0 && selectedCountOnPage < paginatedData.length;

  const handleSelectAllOnPage = () => {
    if (isAllSelectedOnPage) {
      setSelectedIds((prev) => prev.filter((id) => !paginatedData.some((item) => item.id === id)));
      return;
    }
    const merged = new Set(selectedIds);
    paginatedData.forEach((item) => merged.add(item.id));
    setSelectedIds(Array.from(merged));
  };

  const handleSelectOne = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((value) => value !== id) : [...prev, id]));
  };

  const openOpportunityDetail = (item: IOpportunity) => {
    navigate(`/planning/opportunity/${item.id}`, { state: { opportunity: item } });
  };

  const resetFilters = () => {
    setFilters(defaultFilters);
    setCurrentPage(1);
  };

  const openAssignDialog = (ids: string[], title: string) => {
    if (ids.length === 0) {
      window.alert('请先选择待分配的商机。');
      return;
    }
    setAssignModal({ open: true, ids, title });
    setAssignForm({
      manager: MANAGER_OPTIONS[0],
      reason: '',
      firstFollowTime: todayToDateInput(),
      remark: '',
    });
  };

  const closeAssignDialog = () => setAssignModal({ open: false, ids: [], title: '' });

  const handleAssignSubmit = () => {
    if (!assignForm.manager || !assignForm.reason || !assignForm.firstFollowTime) {
      window.alert('请完整填写客户经理、分配原因和预计首次跟进时间。');
      return;
    }
    const assignTime = nowToText();
    const followStatusAfterAssign = isDateTodayOrBefore(assignForm.firstFollowTime)
      ? RAW_STATUS.following
      : RAW_STATUS.waitFollow;

    setOpportunities((prev) =>
      prev.map((item) => {
        if (!assignModal.ids.includes(item.id)) {
          return item;
        }

        const fromManager = item.currentManager || '未分配';
        const assignmentRecord: IAssignmentRecord = {
          id: createId(),
          time: assignTime,
          manager: assignForm.manager,
          reason: assignForm.reason,
          firstFollowTime: assignForm.firstFollowTime,
          remark: assignForm.remark,
          operator: '销售管理员',
          fromManager,
        };
        const operationRecord: IOperationRecord = {
          id: createId(),
          time: assignTime,
          operator: '销售管理员',
          action: item.currentManager ? '重新分配' : '分配商机',
          detail: `${fromManager} -> ${assignForm.manager}`,
        };

        return {
          ...item,
          currentManager: assignForm.manager,
          assignmentTime: assignTime,
          nextFollowTime: assignForm.firstFollowTime,
          followStatus: followStatusAfterAssign as IOpportunity['followStatus'],
          currentStatus: followStatusAfterAssign as IOpportunity['currentStatus'],
          assignmentRecords: [...item.assignmentRecords, assignmentRecord],
          operationLogs: [...item.operationLogs, operationRecord],
        };
      }),
    );

    closeAssignDialog();
  };

  const openFollowDialog = (opportunity: IOpportunity) => {
    setFollowModal({
      open: true,
      id: opportunity.id,
      title: `跟进登记 - ${opportunity.name}`,
    });
    setFollowForm({
      followTime: nowToDateTimeInput(),
      method: '电话沟通',
      content: '',
      riskLevel: (opportunity.riskLevel as string) || RAW_RISK.medium,
      nextFollowTime: todayToDateInput(),
      promoteStage: false,
      nextStage: '',
    });
  };

  const closeFollowDialog = () => setFollowModal({ open: false, id: null, title: '' });

  const handleFollowSubmit = () => {
    if (!followModal.id) {
      return;
    }
    if (!followForm.followTime || !followForm.method || !followForm.content || !followForm.nextFollowTime) {
      window.alert('请完整填写跟进登记信息。');
      return;
    }

    const followTimeText = toDisplayDateTime(followForm.followTime);

    setOpportunities((prev) =>
      prev.map((item) => {
        if (item.id !== followModal.id) {
          return item;
        }

        const stageAfterFollow = followForm.promoteStage && followForm.nextStage ? followForm.nextStage : item.stage;
        const followStatusAfterFollow = isDateBeforeToday(followForm.nextFollowTime)
          ? RAW_STATUS.overdue
          : RAW_STATUS.following;

        const followRecord: IFollowRecord = {
          id: createId(),
          followTime: followTimeText,
          method: followForm.method,
          content: followForm.content,
          riskLevel: followForm.riskLevel as IOpportunity['riskLevel'],
          nextFollowTime: followForm.nextFollowTime,
          operator: item.currentManager || '客户经理',
          promotedStage: followForm.promoteStage,
          stageAfterFollow,
        };
        const operationRecord: IOperationRecord = {
          id: createId(),
          time: nowToText(),
          operator: item.currentManager || '客户经理',
          action: '跟进登记',
          detail: `风险:${getRiskLabel(followForm.riskLevel)}，下次跟进:${followForm.nextFollowTime}`,
        };

        return {
          ...item,
          stage: stageAfterFollow,
          riskLevel: followForm.riskLevel as IOpportunity['riskLevel'],
          lastFollowTime: followTimeText,
          nextFollowTime: followForm.nextFollowTime,
          followStatus: followStatusAfterFollow as IOpportunity['followStatus'],
          currentStatus: RAW_STATUS.following as IOpportunity['currentStatus'],
          followRecords: [followRecord, ...item.followRecords],
          operationLogs: [...item.operationLogs, operationRecord],
        };
      }),
    );

    closeFollowDialog();
  };

  const openConvertDialog = (opportunity: IOpportunity) => {
    if ((opportunity.currentStatus as string) === RAW_STATUS.converted) {
      navigate('/planning/projects');
      return;
    }

    setConvertModal({ open: true, opportunity });
    setConvertForm({
      projectName: opportunity.name,
      projectCode: `PLN-${opportunity.code.replace('OPP-', '')}`,
      sourceOpportunityCode: opportunity.code,
      customerName: opportunity.customerName,
      businessTypeMajor: inferBusinessMajor(opportunity),
      businessTypeMinor: '',
      region: inferRegion(opportunity),
      customerManager: opportunity.currentManager || FALLBACK_USER,
      projectLeader: '',
      leadDepartment: opportunity.department || '',
      estimatedContractAmount: opportunity.amountWan ? String(opportunity.amountWan * 10000) : '',
      hasCooperationUnit: '',
      ourContractAmount: '',
      modifier: FALLBACK_USER,
      budgetLimit: '500,000.00',
      plannedStartDate: todayToDateInput(),
      plannedEndDate: opportunity.expectedCloseDate,
    });
  };

  const closeConvertDialog = () => setConvertModal({ open: false, opportunity: null });

  const handleConvertSubmit = () => {
    if (!convertModal.opportunity) {
      return;
    }
    if (
      !convertForm.projectName.trim() ||
      !convertForm.projectCode.trim() ||
      !convertForm.projectLeader.trim() ||
      !convertForm.plannedStartDate ||
      !convertForm.plannedEndDate ||
      !convertForm.businessTypeMinor.trim() ||
      !convertForm.region.trim() ||
      !convertForm.leadDepartment.trim() ||
      !convertForm.estimatedContractAmount.trim() ||
      !convertForm.hasCooperationUnit.trim()
    ) {
      window.alert('请完整填写项目名称、计划日期、业务类型、所属战区、项目负责人、主导部门、预计合同金额和是否有合作单位。');
      return;
    }

    const convertTime = nowToText();
    const planningProjectCode = convertForm.projectCode.trim();
    const sourceOpportunity = convertModal.opportunity;

    setOpportunities((prev) =>
      prev.map((item) => {
        if (item.id !== sourceOpportunity.id) {
          return item;
        }

        const operationRecord: IOperationRecord = {
          id: createId(),
          time: convertTime,
          operator: item.currentManager || '销售管理员',
          action: '转策划立项',
          detail: `生成策划项目 ${planningProjectCode}`,
        };

        return {
          ...item,
          followStatus: RAW_STATUS.converted as IOpportunity['followStatus'],
          currentStatus: RAW_STATUS.converted as IOpportunity['currentStatus'],
          planningProjectCode,
          operationLogs: [...item.operationLogs, operationRecord],
        };
      }),
    );

    closeConvertDialog();
    navigate('/planning/projects/create', {
      state: {
        fromOpportunity: true,
        opportunityData: {
          ...sourceOpportunity,
          planningProjectCode,
        },
        convertForm,
      },
    });
  };

  const closeOpportunity = (ids: string[]) => {
    if (ids.length === 0) {
      window.alert('请先选择要关闭的商机。');
      return;
    }
    const confirmed = window.confirm(`确认关闭已选的 ${ids.length} 条商机吗？`);
    if (!confirmed) {
      return;
    }

    const closeTime = nowToText();
    setOpportunities((prev) =>
      prev.map((item) => {
        if (!ids.includes(item.id)) {
          return item;
        }

        const operationRecord: IOperationRecord = {
          id: createId(),
          time: closeTime,
          operator: item.currentManager || '销售管理员',
          action: '关闭商机',
          detail: '手动关闭',
        };

        return {
          ...item,
          followStatus: RAW_STATUS.closed as IOpportunity['followStatus'],
          currentStatus: RAW_STATUS.closed as IOpportunity['currentStatus'],
          operationLogs: [...item.operationLogs, operationRecord],
        };
      }),
    );
    setSelectedIds((prev) => prev.filter((id) => !ids.includes(id)));
  };

  const openBatchAssign = () => {
    const candidates = selectedIds.filter((id) => {
      const current = opportunities.find((item) => item.id === id);
      return (
        current &&
        current.currentStatus !== (RAW_STATUS.closed as IOpportunity['currentStatus']) &&
        current.currentStatus !== (RAW_STATUS.converted as IOpportunity['currentStatus'])
      );
    });
    openAssignDialog(candidates, '批量分配');
  };

  const handleExport = () => {
    window.alert(`已导出 ${filteredData.length} 条商机数据。`);
  };

  const renderTag = (text: string, tone: 'gray' | 'blue' | 'green' | 'yellow' | 'red' | 'purple') => {
    return <span className={`tag tag-${tone}`}>{text}</span>;
  };

  return (
    <div className="opportunity-page">
      <div className="opportunity-breadcrumb">
        <span>策划管理</span>
        <span>/</span>
        <span>商机管理</span>
        <span>/</span>
        <strong>商机列表</strong>
      </div>

      <div className="standard-list-toolbar">
        <div className="standard-list-toolbar-left">
          <button className="standard-list-btn" onClick={() => navigate('/planning/opportunity/create')}>
            <PlusIcon className="w-4 h-4" />
            新增
          </button>
          <button className="standard-list-btn" disabled={!firstSelectedOpportunity}>
            提交
          </button>
          <button className="standard-list-btn" disabled={!firstSelectedOpportunity}>
            审核
          </button>
          <button className="standard-list-primary-btn" onClick={openBatchAssign} disabled={selectedIds.length === 0}>
            分配
          </button>
          <button
            className="standard-list-btn"
            disabled={!firstSelectedOpportunity}
            onClick={() => firstSelectedOpportunity && openFollowDialog(firstSelectedOpportunity)}
          >
            跟进登记
          </button>
          <button
            className="standard-list-btn"
            disabled={!firstSelectedOpportunity}
            onClick={() => firstSelectedOpportunity && openConvertDialog(firstSelectedOpportunity)}
          >
            转策划立项
          </button>
          <button className="standard-list-danger-btn" onClick={() => closeOpportunity(selectedIds)} disabled={selectedIds.length === 0}>
            <Trash2Icon className="w-4 h-4" />
            批量关闭
          </button>
          <button className="standard-list-btn" onClick={handleExport}>
            <DownloadIcon className="w-4 h-4" />
            导出
          </button>
        </div>

        <div className="standard-list-toolbar-right">
          <div className="standard-list-search">
            <SearchIcon className="w-4 h-4" />
            <input
              value={filters.keyword}
              onChange={(event) => setFilters((prev) => ({ ...prev, keyword: event.target.value }))}
              placeholder="搜索商机名称、客户名称"
            />
          </div>
          <button
            className={`standard-list-btn standard-list-filter-btn ${showFilterPanel ? 'active' : ''}`}
            onClick={() => setShowFilterPanel((prev) => !prev)}
          >
            <FilterIcon className="w-4 h-4" />
            过滤
            <ChevronDownIcon className="w-4 h-4" />
          </button>
          <button className="standard-list-btn" onClick={() => setCurrentPage(1)}>
            <RefreshCwIcon className="w-4 h-4" />
            刷新
          </button>
        </div>
      </div>

      {showFilterPanel && (
        <div className="standard-list-filter-panel">
          <div className="standard-list-filter-grid">
            <div className="query-item">
              <label>商机名称/客户名称</label>
              <input
                value={filters.keyword}
                onChange={(event) => setFilters((prev) => ({ ...prev, keyword: event.target.value }))}
                placeholder="输入关键字"
              />
            </div>
            <div className="query-item">
              <label>商机编号</label>
              <input
                value={filters.code}
                onChange={(event) => setFilters((prev) => ({ ...prev, code: event.target.value }))}
                placeholder="输入编号"
              />
            </div>
            <div className="query-item">
              <label>商机阶段</label>
              <select value={filters.stage} onChange={(event) => setFilters((prev) => ({ ...prev, stage: event.target.value }))}>
                <option value="all">全部</option>
                {STAGE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
            <div className="query-item">
              <label>当前状态</label>
              <select
                value={filters.currentStatus}
                onChange={(event) => setFilters((prev) => ({ ...prev, currentStatus: event.target.value }))}
              >
                <option value="all">全部</option>
                <option value={RAW_STATUS.waitAssign}>待分配</option>
                <option value={RAW_STATUS.waitFollow}>待跟进</option>
                <option value={RAW_STATUS.following}>跟进中</option>
                <option value={RAW_STATUS.converted}>已转策划</option>
                <option value={RAW_STATUS.closed}>已关闭</option>
              </select>
            </div>
            <div className="query-item">
              <label>客户经理</label>
              <select
                value={filters.currentManager}
                onChange={(event) => setFilters((prev) => ({ ...prev, currentManager: event.target.value }))}
              >
                <option value="all">全部</option>
                <option value="__none__">未分配</option>
                {MANAGER_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
            <div className="query-item">
              <label>风险等级</label>
              <select value={filters.riskLevel} onChange={(event) => setFilters((prev) => ({ ...prev, riskLevel: event.target.value }))}>
                <option value="all">全部</option>
                <option value={RAW_RISK.low}>低</option>
                <option value={RAW_RISK.medium}>中</option>
                <option value={RAW_RISK.high}>高</option>
              </select>
            </div>
            <div className="query-item query-item-range">
              <label>预计成交时间区间</label>
              <div className="range-inputs">
                <input
                  type="date"
                  value={filters.closeDateStart}
                  onChange={(event) => setFilters((prev) => ({ ...prev, closeDateStart: event.target.value }))}
                />
                <span>至</span>
                <input
                  type="date"
                  value={filters.closeDateEnd}
                  onChange={(event) => setFilters((prev) => ({ ...prev, closeDateEnd: event.target.value }))}
                />
              </div>
            </div>
          </div>
          <div className="standard-list-filter-actions">
            <button className="standard-list-btn" onClick={resetFilters}>
              重置
            </button>
            <button className="standard-list-primary-btn" onClick={() => setCurrentPage(1)}>
              查询
            </button>
          </div>
        </div>
      )}

      <div className="standard-list-table-header">
        <div className="standard-list-count">
          {selectedIds.length > 0 ? (
            <span>
              已选择 <strong>{selectedIds.length}</strong> 条，当前筛选共 {filteredData.length} 条
            </span>
          ) : (
            <span>当前筛选共 {filteredData.length} 条</span>
          )}
        </div>
        <div className="standard-list-pagination">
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

      <div className="standard-list-table-wrap">
        <table className="opportunity-table standard-list-table">
          <thead>
            <tr>
              <th className="col-checkbox">
                <input
                  type="checkbox"
                  checked={isAllSelectedOnPage}
                  ref={(input) => {
                    if (input) {
                      input.indeterminate = isPartialSelectedOnPage;
                    }
                  }}
                  onChange={handleSelectAllOnPage}
                />
              </th>
              <th>商机编号</th>
              <th>商机名称</th>
              <th>客户名称</th>
              <th>预计金额(万元)</th>
              <th>成交概率(%)</th>
              <th>商机阶段</th>
              <th>分配时间</th>
              <th>最近跟进时间</th>
              <th>下次跟进时间</th>
              <th>当前状态</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.length === 0 ? (
              <tr>
                <td colSpan={11} className="empty-row">
                  暂无符合条件的数据
                </td>
              </tr>
            ) : (
              paginatedData.map((item) => {
                const displayFollowStatus = getDisplayFollowStatus(item);
                const isOverdue = displayFollowStatus === RAW_STATUS.overdue;
                const displayStatus = isOverdue ? RAW_STATUS.overdue : String(item.currentStatus);

                return (
                  <tr key={item.id} className={isOverdue ? 'row-overdue' : ''}>
                    <td className="col-checkbox">
                      <input type="checkbox" checked={selectedIds.includes(item.id)} onChange={() => handleSelectOne(item.id)} />
                    </td>
                    <td>{item.code}</td>
                    <td>
                      <button type="button" className="text-link" onClick={() => openOpportunityDetail(item)}>
                        {item.name}
                      </button>
                    </td>
                    <td>{item.customerName}</td>
                    <td>{item.amountWan.toLocaleString()}</td>
                    <td>{item.probability}%</td>
                    <td>{item.stage}</td>
                    <td>{item.assignmentTime || '-'}</td>
                    <td>{item.lastFollowTime || '-'}</td>
                    <td>{item.nextFollowTime || '-'}</td>
                    <td>{renderTag(getStatusLabel(displayStatus), statusToneMap[displayStatus] || 'gray')}</td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

{convertModal.open && convertModal.opportunity && (
        <div className="modal-overlay" onClick={closeConvertDialog}>
          <div className="modal-content convert-modal" onClick={(event) => event.stopPropagation()}>
            <div className="modal-header">
              <h3>转策划立项</h3>
              <p>{`商机：${convertModal.opportunity.name}`}</p>
            </div>
            <div className="modal-body">
              <div className="convert-form-grid">
                <div className="convert-form-row">
                  <label className="required">项目名称</label>
                  <input
                    value={convertForm.projectName}
                    onChange={(event) => setConvertForm((prev) => ({ ...prev, projectName: event.target.value }))}
                    placeholder="请输入项目名称"
                  />
                </div>
                <div className="convert-form-row">
                  <label className="required">客户</label>
                  <input value={convertForm.customerName} readOnly className="readonly-input" />
                </div>
                <div className="convert-form-row">
                  <label className="required">期望开始日期</label>
                  <input
                    type="date"
                    value={convertForm.plannedStartDate}
                    onChange={(event) => setConvertForm((prev) => ({ ...prev, plannedStartDate: event.target.value }))}
                  />
                </div>
                <div className="convert-form-row">
                  <label className="required">期望完成日期</label>
                  <input
                    type="date"
                    value={convertForm.plannedEndDate}
                    onChange={(event) => setConvertForm((prev) => ({ ...prev, plannedEndDate: event.target.value }))}
                  />
                </div>
                <div className="convert-form-row">
                  <label>业务类型(大类)</label>
                  <input value={convertForm.businessTypeMajor} readOnly className="readonly-input" />
                </div>
                <div className="convert-form-row">
                  <label className="required">业务类型(小类)</label>
                  <select
                    value={convertForm.businessTypeMinor}
                    onChange={(event) => setConvertForm((prev) => ({ ...prev, businessTypeMinor: event.target.value }))}
                  >
                    <option value="">请选择业务类型(小类)</option>
                    {CONVERT_BUSINESS_MINOR_OPTIONS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="convert-form-row">
                  <label className="required">所属战区</label>
                  <select
                    value={convertForm.region}
                    onChange={(event) => setConvertForm((prev) => ({ ...prev, region: event.target.value }))}
                  >
                    <option value="">请选择所属战区</option>
                    {CONVERT_REGION_OPTIONS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="convert-form-row">
                  <label className="required">项目负责人</label>
                  <select
                    value={convertForm.projectLeader}
                    onChange={(event) => setConvertForm((prev) => ({ ...prev, projectLeader: event.target.value }))}
                  >
                    <option value="">请选择项目负责人</option>
                    {[FALLBACK_USER, ...MANAGER_OPTIONS].map((manager) => (
                      <option key={`leader-${manager}`} value={manager}>
                        {manager}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="convert-form-row">
                  <label>客户经理</label>
                  <select
                    value={convertForm.customerManager}
                    onChange={(event) => setConvertForm((prev) => ({ ...prev, customerManager: event.target.value }))}
                  >
                    <option value="">请选择客户经理</option>
                    {[FALLBACK_USER, ...MANAGER_OPTIONS].map((manager) => (
                      <option key={`customer-${manager}`} value={manager}>
                        {manager}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="convert-form-row">
                  <label className="required">主导部门</label>
                  <input
                    value={convertForm.leadDepartment}
                    onChange={(event) => setConvertForm((prev) => ({ ...prev, leadDepartment: event.target.value }))}
                    placeholder="请输入主导部门"
                  />
                </div>
                <div className="convert-form-row">
                  <label className="required">预计合同金额(元)</label>
                  <input
                    value={convertForm.estimatedContractAmount}
                    onChange={(event) => setConvertForm((prev) => ({ ...prev, estimatedContractAmount: event.target.value }))}
                    placeholder="请输入预计合同金额"
                  />
                </div>
                <div className="convert-form-row">
                  <label className="required">是否有合作单位</label>
                  <select
                    value={convertForm.hasCooperationUnit}
                    onChange={(event) => setConvertForm((prev) => ({ ...prev, hasCooperationUnit: event.target.value }))}
                  >
                    <option value="">请选择</option>
                    {COOPERATION_OPTIONS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="convert-form-row">
                  <label>我方合同金额(元)</label>
                  <input
                    value={convertForm.ourContractAmount}
                    onChange={(event) => setConvertForm((prev) => ({ ...prev, ourContractAmount: event.target.value }))}
                    placeholder="请输入我方合同金额"
                  />
                </div>
                <div className="convert-form-row">
                  <label>修改人</label>
                  <input
                    value={convertForm.modifier}
                    onChange={(event) => setConvertForm((prev) => ({ ...prev, modifier: event.target.value }))}
                    placeholder="请输入修改人"
                  />
                </div>
                <div className="convert-form-row">
                  <label>项目预算金额限制</label>
                  <input
                    value={convertForm.budgetLimit}
                    onChange={(event) => setConvertForm((prev) => ({ ...prev, budgetLimit: event.target.value }))}
                    placeholder="请输入项目预算金额限制"
                  />
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-outline" onClick={closeConvertDialog}>
                取消
              </button>
              <button className="btn-primary" onClick={handleConvertSubmit}>
                确认转策划立项
              </button>
            </div>
          </div>
        </div>
      )}

      {assignModal.open && (
        <div className="modal-overlay" onClick={closeAssignDialog}>
          <div className="modal-content assign-modal" onClick={(event) => event.stopPropagation()}>
            <div className="modal-header">
              <h3>{assignModal.title}</h3>
              <p>{`共 ${assignModal.ids.length} 条商机待分配`}</p>
            </div>
            <div className="modal-body">
              <div className="form-item">
                <label>客户经理</label>
                <select value={assignForm.manager} onChange={(event) => setAssignForm((prev) => ({ ...prev, manager: event.target.value }))}>
                  <option value="">请选择客户经理</option>
                  {MANAGER_OPTIONS.map((manager) => (
                    <option key={manager} value={manager}>
                      {manager}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-item">
                <label>分配原因</label>
                <textarea
                  value={assignForm.reason}
                  onChange={(event) => setAssignForm((prev) => ({ ...prev, reason: event.target.value }))}
                  placeholder="请填写分配原因"
                  rows={3}
                />
              </div>
              <div className="form-item">
                <label>预计首次跟进时间</label>
                <input
                  type="date"
                  value={assignForm.firstFollowTime}
                  onChange={(event) => setAssignForm((prev) => ({ ...prev, firstFollowTime: event.target.value }))}
                />
              </div>
              <div className="form-item">
                <label>备注</label>
                <textarea
                  value={assignForm.remark}
                  onChange={(event) => setAssignForm((prev) => ({ ...prev, remark: event.target.value }))}
                  placeholder="可填写协同部门、重点关注事项等"
                  rows={3}
                />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-outline" onClick={closeAssignDialog}>
                取消
              </button>
              <button className="btn-primary" onClick={handleAssignSubmit}>
                确认分配
              </button>
            </div>
          </div>
        </div>
      )}

      {followModal.open && (
        <div className="modal-overlay" onClick={closeFollowDialog}>
          <div className="modal-content follow-modal" onClick={(event) => event.stopPropagation()}>
            <div className="modal-header">
              <h3>{followModal.title}</h3>
              <p>登记本次跟进情况并更新下次跟进计划</p>
            </div>
            <div className="modal-body">
              <div className="form-grid-two">
                <div className="form-item">
                  <label>跟进时间</label>
                  <input
                    type="datetime-local"
                    value={followForm.followTime}
                    onChange={(event) => setFollowForm((prev) => ({ ...prev, followTime: event.target.value }))}
                  />
                </div>
                <div className="form-item">
                  <label>跟进方式</label>
                  <select value={followForm.method} onChange={(event) => setFollowForm((prev) => ({ ...prev, method: event.target.value }))}>
                    <option value="电话沟通">电话沟通</option>
                    <option value="现场拜访">现场拜访</option>
                    <option value="视频会议">视频会议</option>
                    <option value="邮件往来">邮件往来</option>
                  </select>
                </div>
              </div>
              <div className="form-item">
                <label>跟进内容</label>
                <textarea
                  value={followForm.content}
                  onChange={(event) => setFollowForm((prev) => ({ ...prev, content: event.target.value }))}
                  placeholder="请输入本次跟进内容"
                  rows={4}
                />
              </div>
              <div className="form-grid-two">
                <div className="form-item">
                  <label>风险等级</label>
                  <select
                    value={followForm.riskLevel}
                    onChange={(event) => setFollowForm((prev) => ({ ...prev, riskLevel: event.target.value }))}
                  >
                    <option value={RAW_RISK.low}>低</option>
                    <option value={RAW_RISK.medium}>中</option>
                    <option value={RAW_RISK.high}>高</option>
                  </select>
                </div>
                <div className="form-item">
                  <label>下次跟进时间</label>
                  <input
                    type="date"
                    value={followForm.nextFollowTime}
                    onChange={(event) => setFollowForm((prev) => ({ ...prev, nextFollowTime: event.target.value }))}
                  />
                </div>
              </div>
              <div className="checkbox-item">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={followForm.promoteStage}
                    onChange={(event) =>
                      setFollowForm((prev) => ({
                        ...prev,
                        promoteStage: event.target.checked,
                        nextStage: event.target.checked ? prev.nextStage : '',
                      }))
                    }
                  />
                  推进商机阶段
                </label>
              </div>
              {followForm.promoteStage && (
                <div className="form-item">
                  <label>推进后阶段</label>
                  <select value={followForm.nextStage} onChange={(event) => setFollowForm((prev) => ({ ...prev, nextStage: event.target.value }))}>
                    <option value="">请选择阶段</option>
                    {STAGE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
            <div className="modal-footer">
              <button className="btn-outline" onClick={closeFollowDialog}>
                取消
              </button>
              <button className="btn-primary" onClick={handleFollowSubmit}>
                确认登记
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OpportunityPage;
