/**
 * 交付项目列表页面
 * 按照统一UI规范重构
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  PlusIcon,
  SearchIcon,
  FilterIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  ChevronUpIcon,
  FolderIcon,
  FileTextIcon,
  RefreshCwIcon,
  DownloadIcon,
} from 'lucide-react';
import Pagination from '../../components/common/Pagination/Pagination';
import './ProjectListPage.css';

// 项目类型
type ProjectType = 'software' | 'planning' | 'design' | 'integration' | 'hardware' | 'engineering';
type ProjectStatus = 'in_progress' | 'completed' | 'pending';

interface IProject {
  id: string;
  name: string;
  code: string;
  type: ProjectType;
  manager: string;
  managerId: string;
  status: ProjectStatus;
  currentPhase: string;
  overallProgress: number;
  isProjectSet: boolean;
  children?: IProject[];
  department?: string;
}

// Mock 数据 - 25条项目记录
const mockProjects: IProject[] = [
  // 项目集1：集成类型，包含软件/硬件/工程子项目
  {
    id: '1',
    name: '智慧园区综合集成项目',
    code: 'P2024001',
    type: 'integration',
    manager: '张伟',
    managerId: 'u001',
    status: 'in_progress',
    currentPhase: '集成实施',
    overallProgress: 65,
    isProjectSet: true,
    department: '系统集成部',
    children: [
      { id: '1-1', name: '园区管理平台软件开发', code: 'P2024001-01', type: 'software', manager: '李明', managerId: 'u002', status: 'in_progress', currentPhase: '开发测试', overallProgress: 80, isProjectSet: false, department: '软件事业部' },
      { id: '1-2', name: '安防监控硬件部署', code: 'P2024001-02', type: 'hardware', manager: '王芳', managerId: 'u003', status: 'in_progress', currentPhase: '设备安装', overallProgress: 60, isProjectSet: false, department: '硬件工程部' },
      { id: '1-3', name: '园区基础设施建设', code: 'P2024001-03', type: 'engineering', manager: '赵磊', managerId: 'u004', status: 'in_progress', currentPhase: '土建施工', overallProgress: 45, isProjectSet: false, department: '工程设计部' },
      { id: '1-4', name: '智能门禁系统集成', code: 'P2024001-04', type: 'integration', manager: '孙涛', managerId: 'u005', status: 'in_progress', currentPhase: '系统调试', overallProgress: 70, isProjectSet: false, department: '系统集成部' },
      { id: '1-5', name: '停车管理系统开发', code: 'P2024001-05', type: 'software', manager: '周雪', managerId: 'u006', status: 'in_progress', currentPhase: '需求分析', overallProgress: 35, isProjectSet: false, department: '软件事业部' },
      { id: '1-6', name: '园区网络布线工程', code: 'P2024001-06', type: 'hardware', manager: '吴刚', managerId: 'u007', status: 'completed', currentPhase: '已验收', overallProgress: 100, isProjectSet: false, department: '硬件工程部' },
      { id: '1-7', name: '智能照明控制系统', code: 'P2024001-07', type: 'engineering', manager: '郑华', managerId: 'u008', status: 'in_progress', currentPhase: '设备选型', overallProgress: 25, isProjectSet: false, department: '工程设计部' },
      { id: '1-8', name: '环境监测传感器部署', code: 'P2024001-08', type: 'hardware', manager: '钱伟', managerId: 'u009', status: 'pending', currentPhase: '采购中', overallProgress: 15, isProjectSet: false, department: '硬件工程部' },
    ],
  },
  // 项目集2
  {
    id: '2',
    name: '智慧城市交通大脑项目',
    code: 'P2024002',
    type: 'integration',
    manager: '陈静',
    managerId: 'u005',
    status: 'in_progress',
    currentPhase: '系统集成',
    overallProgress: 55,
    isProjectSet: true,
    department: '系统集成部',
    children: [
      { id: '2-1', name: '交通信号控制系统', code: 'P2024002-01', type: 'software', manager: '周杰', managerId: 'u006', status: 'in_progress', currentPhase: '联调测试', overallProgress: 75, isProjectSet: false, department: '软件事业部' },
      { id: '2-2', name: '智能信号灯硬件改造', code: 'P2024002-02', type: 'hardware', manager: '吴敏', managerId: 'u007', status: 'in_progress', currentPhase: '硬件调试', overallProgress: 50, isProjectSet: false, department: '硬件工程部' },
      { id: '2-3', name: '道路监控杆件工程', code: 'P2024002-03', type: 'engineering', manager: '孙丽', managerId: 'u008', status: 'in_progress', currentPhase: '杆件安装', overallProgress: 40, isProjectSet: false, department: '工程设计部' },
      { id: '2-4', name: '交通流量分析平台', code: 'P2024002-04', type: 'software', manager: '林峰', managerId: 'u009', status: 'in_progress', currentPhase: '算法开发', overallProgress: 65, isProjectSet: false, department: '软件事业部' },
      { id: '2-5', name: '车路协同通信设备', code: 'P2024002-05', type: 'hardware', manager: '黄强', managerId: 'u010', status: 'in_progress', currentPhase: '设备测试', overallProgress: 45, isProjectSet: false, department: '硬件工程部' },
      { id: '2-6', name: '路口基础设施改造', code: 'P2024002-06', type: 'engineering', manager: '马丽', managerId: 'u011', status: 'completed', currentPhase: '已完工', overallProgress: 100, isProjectSet: false, department: '工程设计部' },
      { id: '2-7', name: '应急指挥调度系统', code: 'P2024002-07', type: 'software', manager: '赵明', managerId: 'u012', status: 'pending', currentPhase: '方案设计', overallProgress: 20, isProjectSet: false, department: '软件事业部' },
      { id: '2-8', name: '电子警察抓拍设备', code: 'P2024002-08', type: 'hardware', manager: '刘洋', managerId: 'u013', status: 'in_progress', currentPhase: '安装调试', overallProgress: 55, isProjectSet: false, department: '硬件工程部' },
    ],
  },
  // 项目集3
  {
    id: '3',
    name: '数据中心建设项目',
    code: 'P2024003',
    type: 'integration',
    manager: '刘强',
    managerId: 'u009',
    status: 'completed',
    currentPhase: '项目验收',
    overallProgress: 100,
    isProjectSet: true,
    department: '系统集成部',
    children: [
      { id: '3-1', name: '数据中心运维平台', code: 'P2024003-01', type: 'software', manager: '郑强', managerId: 'u010', status: 'completed', currentPhase: '已交付', overallProgress: 100, isProjectSet: false, department: '软件事业部' },
      { id: '3-2', name: '服务器硬件集群', code: 'P2024003-02', type: 'hardware', manager: '杨帆', managerId: 'u011', status: 'completed', currentPhase: '已交付', overallProgress: 100, isProjectSet: false, department: '硬件工程部' },
      { id: '3-3', name: '机房装修工程', code: 'P2024003-03', type: 'engineering', manager: '黄磊', managerId: 'u012', status: 'completed', currentPhase: '已交付', overallProgress: 100, isProjectSet: false, department: '工程设计部' },
      { id: '3-4', name: '网络交换设备部署', code: 'P2024003-04', type: 'hardware', manager: '徐明', managerId: 'u013', status: 'completed', currentPhase: '已交付', overallProgress: 100, isProjectSet: false, department: '硬件工程部' },
      { id: '3-5', name: '存储系统扩容', code: 'P2024003-05', type: 'hardware', manager: '朱红', managerId: 'u014', status: 'completed', currentPhase: '已交付', overallProgress: 100, isProjectSet: false, department: '硬件工程部' },
      { id: '3-6', name: '动环监控系统', code: 'P2024003-06', type: 'software', manager: '谢军', managerId: 'u015', status: 'completed', currentPhase: '已交付', overallProgress: 100, isProjectSet: false, department: '软件事业部' },
      { id: '3-7', name: 'UPS电源系统', code: 'P2024003-07', type: 'engineering', manager: '袁芳', managerId: 'u016', status: 'completed', currentPhase: '已交付', overallProgress: 100, isProjectSet: false, department: '工程设计部' },
      { id: '3-8', name: '精密空调系统', code: 'P2024003-08', type: 'hardware', manager: '韩冰', managerId: 'u017', status: 'completed', currentPhase: '已交付', overallProgress: 100, isProjectSet: false, department: '硬件工程部' },
    ],
  },
  // 项目集4
  {
    id: '4',
    name: '深圳市智慧城市大脑升级项目',
    code: 'P2024004',
    type: 'software',
    manager: '徐明',
    managerId: 'u013',
    status: 'in_progress',
    currentPhase: '系统开发',
    overallProgress: 70,
    isProjectSet: true,
    department: '软件事业部',
    children: [
      { id: '4-1', name: '数据中台建设', code: 'P2024004-01', type: 'software', manager: '林峰', managerId: 'u014', status: 'in_progress', currentPhase: '开发测试', overallProgress: 85, isProjectSet: false, department: '软件事业部' },
      { id: '4-2', name: '可视化大屏开发', code: 'P2024004-02', type: 'software', manager: '马丽', managerId: 'u015', status: 'in_progress', currentPhase: '需求分析', overallProgress: 50, isProjectSet: false, department: '软件事业部' },
      { id: '4-3', name: 'API网关服务', code: 'P2024004-03', type: 'software', manager: '刘涛', managerId: 'u016', status: 'in_progress', currentPhase: '接口开发', overallProgress: 70, isProjectSet: false, department: '软件事业部' },
      { id: '4-4', name: '大数据分析引擎', code: 'P2024004-04', type: 'software', manager: '宋杰', managerId: 'u017', status: 'in_progress', currentPhase: '性能优化', overallProgress: 60, isProjectSet: false, department: '软件事业部' },
      { id: '4-5', name: '用户权限管理系统', code: 'P2024004-05', type: 'software', manager: '吴刚', managerId: 'u018', status: 'completed', currentPhase: '已上线', overallProgress: 100, isProjectSet: false, department: '软件事业部' },
      { id: '4-6', name: '移动端应用开发', code: 'P2024004-06', type: 'software', manager: '高峰', managerId: 'u019', status: 'pending', currentPhase: '原型设计', overallProgress: 30, isProjectSet: false, department: '软件事业部' },
    ],
  },
  // 项目集5
  {
    id: '5',
    name: '前海综合交通枢纽设计',
    code: 'P2024005',
    type: 'design',
    manager: '朱红',
    managerId: 'u016',
    status: 'completed',
    currentPhase: '项目验收',
    overallProgress: 100,
    isProjectSet: true,
    department: '工程设计部',
    children: [
      { id: '5-1', name: '地铁站厅设计', code: 'P2024005-01', type: 'design', manager: '谢军', managerId: 'u017', status: 'completed', currentPhase: '已交付', overallProgress: 100, isProjectSet: false, department: '工程设计部' },
      { id: '5-2', name: '换乘通道设计', code: 'P2024005-02', type: 'design', manager: '袁芳', managerId: 'u018', status: 'completed', currentPhase: '已交付', overallProgress: 100, isProjectSet: false, department: '工程设计部' },
      { id: '5-3', name: '出入口建筑设计', code: 'P2024005-03', type: 'design', manager: '田静', managerId: 'u019', status: 'completed', currentPhase: '已交付', overallProgress: 100, isProjectSet: false, department: '工程设计部' },
      { id: '5-4', name: '通风空调设计', code: 'P2024005-04', type: 'design', manager: '胡伟', managerId: 'u020', status: 'completed', currentPhase: '已交付', overallProgress: 100, isProjectSet: false, department: '工程设计部' },
      { id: '5-5', name: '给排水系统设计', code: 'P2024005-05', type: 'design', manager: '郭丽', managerId: 'u021', status: 'completed', currentPhase: '已交付', overallProgress: 100, isProjectSet: false, department: '工程设计部' },
      { id: '5-6', name: '电气照明设计', code: 'P2024005-06', type: 'design', manager: '马超', managerId: 'u022', status: 'completed', currentPhase: '已交付', overallProgress: 100, isProjectSet: false, department: '工程设计部' },
    ],
  },
  // 单个项目 6-25
  { id: '6', name: '福田区交通规划咨询', code: 'P2024006', type: 'planning', manager: '刘涛', managerId: 'u019', status: 'in_progress', currentPhase: '方案设计', overallProgress: 40, isProjectSet: false, department: '规划咨询部' },
  { id: '7', name: '龙华区智慧交通平台', code: 'P2024007', type: 'software', manager: '宋杰', managerId: 'u020', status: 'pending', currentPhase: '立项审批', overallProgress: 10, isProjectSet: false, department: '软件事业部' },
  { id: '8', name: '盐田区道路改造设计', code: 'P2024008', type: 'design', manager: '吴刚', managerId: 'u021', status: 'in_progress', currentPhase: '施工图设计', overallProgress: 55, isProjectSet: false, department: '工程设计部' },
  { id: '9', name: '南山区智能停车系统', code: 'P2024009', type: 'software', manager: '高峰', managerId: 'u022', status: 'in_progress', currentPhase: '系统测试', overallProgress: 75, isProjectSet: false, department: '软件事业部' },
  { id: '10', name: '宝安区城市更新规划', code: 'P2024010', type: 'planning', manager: '田静', managerId: 'u023', status: 'in_progress', currentPhase: '规划编制', overallProgress: 35, isProjectSet: false, department: '规划咨询部' },
  { id: '11', name: '龙岗区桥梁加固工程', code: 'P2024011', type: 'engineering', manager: '胡伟', managerId: 'u024', status: 'in_progress', currentPhase: '施工准备', overallProgress: 25, isProjectSet: false, department: '工程设计部' },
  { id: '12', name: '罗湖区地下管网改造', code: 'P2024012', type: 'engineering', manager: '郭丽', managerId: 'u025', status: 'pending', currentPhase: '方案评审', overallProgress: 15, isProjectSet: false, department: '工程设计部' },
  { id: '13', name: '坪山区智能公交系统', code: 'P2024013', type: 'software', manager: '马超', managerId: 'u026', status: 'in_progress', currentPhase: '系统联调', overallProgress: 60, isProjectSet: false, department: '软件事业部' },
  { id: '14', name: '光明区道路照明改造', code: 'P2024014', type: 'hardware', manager: '罗强', managerId: 'u027', status: 'in_progress', currentPhase: '设备采购', overallProgress: 30, isProjectSet: false, department: '硬件工程部' },
  { id: '15', name: '大鹏新区旅游规划', code: 'P2024015', type: 'planning', manager: '唐敏', managerId: 'u028', status: 'completed', currentPhase: '规划验收', overallProgress: 100, isProjectSet: false, department: '规划咨询部' },
  { id: '16', name: '福田中心区综合布线', code: 'P2024016', type: 'hardware', manager: '许文', managerId: 'u029', status: 'in_progress', currentPhase: '布线施工', overallProgress: 45, isProjectSet: false, department: '硬件工程部' },
  { id: '17', name: '深圳湾公园景观设计', code: 'P2024017', type: 'design', manager: '韩冰', managerId: 'u030', status: 'in_progress', currentPhase: '景观设计', overallProgress: 50, isProjectSet: false, department: '工程设计部' },
  { id: '18', name: '南山区交通仿真系统', code: 'P2024018', type: 'software', manager: '曹阳', managerId: 'u031', status: 'in_progress', currentPhase: '算法优化', overallProgress: 65, isProjectSet: false, department: '软件事业部' },
  { id: '19', name: '宝安区智慧路灯项目', code: 'P2024019', type: 'integration', manager: '彭亮', managerId: 'u032', status: 'in_progress', currentPhase: '集成测试', overallProgress: 40, isProjectSet: false, department: '系统集成部' },
  { id: '20', name: '龙岗区停车诱导系统', code: 'P2024020', type: 'hardware', manager: '邓芳', managerId: 'u033', status: 'pending', currentPhase: '方案设计', overallProgress: 20, isProjectSet: false, department: '硬件工程部' },
  { id: '21', name: '罗湖区交通信号优化', code: 'P2024021', type: 'software', manager: '冯刚', managerId: 'u034', status: 'completed', currentPhase: '项目验收', overallProgress: 100, isProjectSet: false, department: '软件事业部' },
  { id: '22', name: '南山区地下空间规划', code: 'P2024022', type: 'planning', manager: '曾丽', managerId: 'u035', status: 'in_progress', currentPhase: '规划编制', overallProgress: 35, isProjectSet: false, department: '规划咨询部' },
  { id: '23', name: '盐田区边坡治理工程', code: 'P2024023', type: 'engineering', manager: '蔡强', managerId: 'u036', status: 'in_progress', currentPhase: '施工监测', overallProgress: 70, isProjectSet: false, department: '工程设计部' },
  { id: '24', name: '宝安区智能候车亭项目', code: 'P2024024', type: 'hardware', manager: '魏红', managerId: 'u037', status: 'pending', currentPhase: '需求确认', overallProgress: 10, isProjectSet: false, department: '硬件工程部' },
  { id: '25', name: '龙华区道路拓宽工程', code: 'P2024025', type: 'engineering', manager: '贾明', managerId: 'u038', status: 'completed', currentPhase: '竣工验收', overallProgress: 100, isProjectSet: false, department: '工程设计部' },
];

const typeLabels: Record<ProjectType, string> = {
  software: '软件',
  planning: '规划',
  design: '设计',
  integration: '集成',
  hardware: '硬件',
  engineering: '工程',
};

const typeColors: Record<ProjectType, string> = {
  software: 'type-software',
  planning: 'type-planning',
  design: 'type-design',
  integration: 'type-integration',
  hardware: 'type-hardware',
  engineering: 'type-engineering',
};

const statusLabels: Record<ProjectStatus, string> = {
  in_progress: '进行中',
  completed: '已完结',
  pending: '待启动',
};

const statusColors: Record<ProjectStatus, string> = {
  in_progress: 'status-in-progress',
  completed: 'status-completed',
  pending: 'status-pending',
};

const ProjectListPage: React.FC = () => {
  const navigate = useNavigate();
  const [expandedRows, setExpandedRows] = useState<string[]>([]);
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [departmentFilter, setDepartmentFilter] = useState<string>('all');
  const [showDropdown, setShowDropdown] = useState(false);
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  
  // 分页和勾选状态
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // 处理查看详情
  const handleViewDetail = (project: IProject) => {
    localStorage.setItem('__global_pms_currentProject', JSON.stringify({
      id: project.id,
      name: project.name,
    }));
    navigate(`/delivery/projects/${project.id}/overview`);
  };

  // 展开/折叠行
  const toggleExpand = (id: string) => {
    setExpandedRows(prev =>
      prev.includes(id)
        ? prev.filter(rowId => rowId !== id)
        : [...prev, id]
    );
  };

  // 处理立项
  const handleCreateProject = (type: 'formal' | 'advance') => {
    setShowDropdown(false);
    navigate(`/delivery/setup-wizard?type=${type}`);
  };

  // 筛选数据
  const filteredData = mockProjects.filter((project) => {
    const matchSearch =
      !searchText ||
      project.name.toLowerCase().includes(searchText.toLowerCase()) ||
      project.code.toLowerCase().includes(searchText.toLowerCase());
    const matchStatus = statusFilter === 'all' || project.status === statusFilter;
    const matchDepartment = departmentFilter === 'all' || project.department === departmentFilter;
    return matchSearch && matchStatus && matchDepartment;
  });

  // 分页计算
  const totalPages = Math.ceil(filteredData.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedData = filteredData.slice(startIndex, endIndex);

  // 勾选处理
  const handleSelectAll = () => {
    if (selectedIds.length === paginatedData.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(paginatedData.map(p => p.id));
    }
  };

  const handleSelect = (id: string) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const isAllSelected = paginatedData.length > 0 && selectedIds.length === paginatedData.length;
  const isPartialSelected = selectedIds.length > 0 && selectedIds.length < paginatedData.length;

  // 渲染项目行
  const renderProjectRow = (project: IProject, level: number = 0) => {
    const hasChildren = project.isProjectSet && project.children?.length;
    const isExpanded = expandedRows.includes(project.id);
    const isSelected = selectedIds.includes(project.id);

    return (
      <React.Fragment key={project.id}>
        <tr className={`data-row ${isSelected ? 'selected' : ''}`} onClick={() => handleViewDetail(project)}>
          <td className="col-checkbox" onClick={(e) => e.stopPropagation()}>
            <input
              type="checkbox"
              checked={isSelected}
              onChange={() => handleSelect(project.id)}
              className="checkbox"
            />
          </td>
          <td className="col-name">
            <div className="project-name-cell" style={{ paddingLeft: `${level * 24 + 16}px` }}>
              {hasChildren && (
                <button
                  className="expand-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleExpand(project.id);
                  }}
                >
                  {isExpanded ? (
                    <ChevronDownIcon className="w-4 h-4" />
                  ) : (
                    <ChevronRightIcon className="w-4 h-4" />
                  )}
                </button>
              )}
              {!hasChildren && <span className="expand-placeholder" />}
              {project.isProjectSet ? (
                <FolderIcon className="project-icon project-set" />
              ) : (
                <FileTextIcon className="project-icon project-item" />
              )}
              <span className="project-name">{project.name}</span>
            </div>
          </td>
          <td className="col-code">{project.code}</td>
          <td className="col-type">
            <span className={`type-badge ${typeColors[project.type]}`}>
              {typeLabels[project.type]}
            </span>
          </td>
          <td className="col-manager">{project.manager}</td>
          <td className="col-department">{project.department || '-'}</td>
          <td className="col-phase">{project.currentPhase}</td>
          <td className="col-status">
            <span className={`status-badge ${statusColors[project.status]}`}>
              {statusLabels[project.status]}
            </span>
          </td>
          <td className="col-progress">
            <div className="progress-bar-wrapper">
              <div className="progress-bar">
                <div
                  className={`progress-fill ${project.status}`}
                  style={{ width: `${project.overallProgress}%` }}
                />
              </div>
              <span className="progress-text">{project.overallProgress}%</span>
            </div>
          </td>
        </tr>
        {hasChildren && isExpanded && project.children?.map(child => renderProjectRow(child, level + 1))}
      </React.Fragment>
    );
  };

  return (
    <div className="project-list-page">
      {/* 工具栏 */}
      <div className="toolbar">
        <div className="toolbar-left">
          <button className="action-button">
            <RefreshCwIcon className="w-4 h-4" />
            <span>刷新</span>
          </button>
          <button className="action-button">
            <DownloadIcon className="w-4 h-4" />
            <span>导出</span>
          </button>
          <div className="dropdown-wrapper">
            <button
              className="btn-primary"
              onClick={() => setShowDropdown(!showDropdown)}
            >
              <PlusIcon className="w-4 h-4" />
              <span>发起立项</span>
              <ChevronDownIcon className="w-4 h-4" />
            </button>
            {showDropdown && (
              <div className="dropdown-menu">
                <button
                  className="dropdown-item"
                  onClick={() => handleCreateProject('formal')}
                >
                  正式生产立项
                </button>
                <button
                  className="dropdown-item"
                  onClick={() => handleCreateProject('advance')}
                >
                  提前生产立项
                </button>
              </div>
            )}
          </div>
        </div>
        <div className="toolbar-right">
          <div className="search-box">
            <SearchIcon className="w-4 h-4" />
            <input
              type="text"
              placeholder="搜索项目名称或编号..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
          </div>
          <button
            className="filter-toggle-btn"
            onClick={() => setShowFilterPanel(!showFilterPanel)}
          >
            <FilterIcon className="w-4 h-4" />
            <span>过滤</span>
            {showFilterPanel ? <ChevronUpIcon className="w-3 h-3" /> : <ChevronDownIcon className="w-3 h-3" />}
          </button>
        </div>
      </div>

      {/* 可展开的过滤面板 */}
      {showFilterPanel && (
        <div className="filter-panel">
          <div className="filter-row">
            <div className="filter-item">
              <label>项目状态</label>
              <select
                className="filter-select"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">全部</option>
                <option value="in_progress">进行中</option>
                <option value="completed">已完结</option>
                <option value="pending">待启动</option>
              </select>
            </div>
            <div className="filter-item">
              <label>所属部门</label>
              <select
                className="filter-select"
                value={departmentFilter}
                onChange={(e) => setDepartmentFilter(e.target.value)}
              >
                <option value="all">全部</option>
                <option value="软件事业部">软件事业部</option>
                <option value="规划咨询部">规划咨询部</option>
                <option value="工程设计部">工程设计部</option>
                <option value="系统集成部">系统集成部</option>
                <option value="硬件工程部">硬件工程部</option>
              </select>
            </div>
            <div className="filter-item">
              <label>项目类型</label>
              <select className="filter-select">
                <option value="all">全部</option>
                <option value="software">软件开发</option>
                <option value="planning">规划咨询</option>
                <option value="design">设计服务</option>
                <option value="integration">系统集成</option>
                <option value="hardware">硬件部署</option>
                <option value="engineering">工程建设</option>
              </select>
            </div>
          </div>
          <div className="filter-actions">
            <button className="filter-btn-primary">查询</button>
            <button className="filter-btn-secondary">重置</button>
          </div>
        </div>
      )}

      {/* 数据表格 */}
      <div className="data-card">
        <div className="card-header">
          <span className="data-count">
            {selectedIds.length > 0 ? (
              <>已选<span className="count-selected">{selectedIds.length}</span>条，共{filteredData.length}条</>
            ) : (
              <>共{filteredData.length}条</>
            )}
          </span>
        </div>
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th className="col-checkbox">
                  <input
                    type="checkbox"
                    checked={isAllSelected}
                    ref={input => {
                      if (input) input.indeterminate = isPartialSelected;
                    }}
                    onChange={handleSelectAll}
                    className="checkbox"
                  />
                </th>
                <th className="col-name">项目名称</th>
                <th className="col-code">项目编号</th>
                <th className="col-type">类型</th>
                <th className="col-manager">项目经理</th>
                <th className="col-department">所属部门</th>
                <th className="col-phase">当前阶段</th>
                <th className="col-status">状态</th>
                <th className="col-progress">整体进度</th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.map(project => renderProjectRow(project))}
            </tbody>
          </table>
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
              setSelectedIds([]);
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default ProjectListPage;
