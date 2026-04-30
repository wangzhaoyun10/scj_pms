/**
 * 项目基本信息页面
 * 表单布局(无指标卡)
 */

import React, { useState, useEffect } from 'react';
import {
  RefreshCwIcon,
  DownloadIcon,
  FileTextIcon,
  BriefcaseIcon,
  UploadIcon,
  PlusIcon,
  CheckCircleIcon,
  PauseCircleIcon,
  XCircleIcon,
  PlayCircleIcon,
} from 'lucide-react';
import { readCurrentProject } from '@/utils/storage';
import './ProjectBasicInfoPage.css';

interface ProjectBasicInfo {
  id: string;
  projectId: string;
  projectCode: string;
  projectName: string;
  categoryMajorId: string;
  categoryMajorName: string;
  categoryMinorId: string;
  categoryMinorName: string;
  customerId: string;
  customerName: string;
  contractIds: string[];
  planningProjectId: string;
  planningProjectName: string;
  projectManagerId: string;
  projectManagerName: string;
  projectLeaderId: string;
  projectLeaderName: string;
  totalBudget: number;
  expectedProfitRate: number;
  minProfitRate: number;
  workObjective: string;
  workContent: string;
  productionBasis: string;
  attachments: string[];
}

interface SubProject {
  id: string;
  name: string;
  manager: string;
  type: string;
  status: string;
  budget: number;
  progress: number;
}

const ProjectBasicInfoPage: React.FC = () => {
  const [basicInfo, setBasicInfo] = useState<ProjectBasicInfo | null>(null);
  const [subProjects, setSubProjects] = useState<SubProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);

  // 获取当前项目ID
  const currentProject = readCurrentProject();
  const projectId = currentProject.id || 'proj-001';

  useEffect(() => {
    fetchBasicInfo();
  }, [projectId]);

  const fetchBasicInfo = async () => {
    try {
      setLoading(true);
      // TODO: 调用后端API获取数据
      // const response = await fetch(`/api/projects/${projectId}/basic-info`);
      // const data = await response.json();
      // setBasicInfo(data);

      // 模拟数据
      const mockData: ProjectBasicInfo = {
        id: 'pbi-001',
        projectId: projectId,
        projectCode: 'PRJ-2024-001',
        projectName: '深圳市智慧园区综合集成项目',
        categoryMajorId: 'cat-001',
        categoryMajorName: '软件开发类',
        categoryMinorId: 'cat-002',
        categoryMinorName: '智慧城市',
        customerId: 'cust-001',
        customerName: '深圳市智慧城市管理局',
        contractIds: ['cont-001', 'cont-002'],
        planningProjectId: 'proj-002',
        planningProjectName: '智慧城市总体规划项目',
        projectManagerId: 'emp-001',
        projectManagerName: '张建国',
        projectLeaderId: 'emp-002',
        projectLeaderName: '李明华',
        totalBudget: 5800000,
        expectedProfitRate: 25.5,
        minProfitRate: 20.0,
        workObjective: '为深圳市智慧园区提供一站式综合管理解决方案，实现园区管理的数字化、智能化转型，提升管理效率30%以上。',
        workContent: '1. 智能安防系统开发与集成\n2. 能源管理系统开发\n3. 停车管理系统开发\n4. 物业管理系统开发\n5. 数据中台建设\n6. 移动APP开发',
        productionBasis: '1. 深圳市智慧城市建设规划纲要\n2. 智慧园区建设标准规范\n3. 项目可行性研究报告\n4. 客户需求调研报告',
        attachments: ['项目立项书.pdf', '可行性研究报告.docx', '需求调研报告.pdf'],
      };
      setBasicInfo(mockData);

      // 模拟子项目数据
      const mockSubProjects: SubProject[] = [
        { id: 'sp-001', name: '园区管理平台软件开发', manager: '张三', type: '软件', status: '进行中', budget: 1800000, progress: 80 },
        { id: 'sp-002', name: '安防监控硬件部署', manager: '李四', type: '工程', status: '进行中', budget: 1200000, progress: 60 },
        { id: 'sp-003', name: '园区基础设施建设', manager: '王五', type: '设计', status: '进行中', budget: 1500000, progress: 45 },
      ];
      setSubProjects(mockSubProjects);
    } catch (error) {
      console.error('获取基本信息失败:', error);
    } finally {
      setLoading(false);
    }
  };

  // 操作按钮
  const handleEdit = () => {
    setEditMode(!editMode);
  };

  const handleSave = () => {
    console.log('保存基本信息');
    setEditMode(false);
    // TODO: 实现保存逻辑
  };

  const handleComplete = () => {
    console.log('完成项目');
    // TODO: 实现完成逻辑
  };

  const handlePause = () => {
    console.log('暂停项目');
    // TODO: 实现暂停逻辑
  };

  const handleTerminate = () => {
    console.log('终止项目');
    // TODO: 实现终止逻辑
  };

  const handleResume = () => {
    console.log('恢复项目');
    // TODO: 实现恢复逻辑
  };

  const handleRefresh = () => {
    fetchBasicInfo();
  };

  const handleExport = () => {
    console.log('导出基本信息');
    // TODO: 实现导出逻辑
  };

  const handleAddSubProject = () => {
    console.log('增加子项目');
    // TODO: 实现增加子项目逻辑
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case '进行中': return 'status-in-progress';
      case '已完成': return 'status-completed';
      case '已暂停': return 'status-paused';
      case '已终止': return 'status-terminated';
      default: return '';
    }
  };

  if (loading) {
    return <div className="loading">加载中...</div>;
  }

  if (!basicInfo) {
    return <div className="loading">暂无数据</div>;
  }

  return (
    <div className="project-basic-info-page">
      {/* 页面标题 */}
      <div className="page-header">
        <h1 className="page-title">基本信息</h1>
        <div className="action-buttons">
          {editMode ? (
            <button className="action-button primary" onClick={handleSave}>
              <FileTextIcon className="w-4 h-4" />
              保存
            </button>
          ) : (
            <button className="action-button primary" onClick={handleEdit}>
              <FileTextIcon className="w-4 h-4" />
              编辑
            </button>
          )}
          <button className="action-button" onClick={handleComplete}>
            <CheckCircleIcon className="w-4 h-4" />
            完成
          </button>
          <button className="action-button" onClick={handlePause}>
            <PauseCircleIcon className="w-4 h-4" />
            暂停
          </button>
          <button className="action-button" onClick={handleTerminate}>
            <XCircleIcon className="w-4 h-4" />
            终止
          </button>
          <button className="action-button" onClick={handleResume}>
            <PlayCircleIcon className="w-4 h-4" />
            恢复
          </button>
          <button className="action-button" onClick={handleRefresh}>
            <RefreshCwIcon className="w-4 h-4" />
            刷新
          </button>
          <button className="action-button" onClick={handleExport}>
            <DownloadIcon className="w-4 h-4" />
            导出
          </button>
        </div>
      </div>

      {/* 基本信息表单 */}
      <div className="info-form-section">
        <div className="form-card">
          <div className="card-header">
            <BriefcaseIcon className="w-5 h-5" />
            <h2>项目基本信息</h2>
          </div>
          <div className="card-content">
            <div className="form-grid">
              <div className="form-item">
                <label>项目编号</label>
                <input type="text" value={basicInfo.projectCode} disabled={!editMode} />
              </div>
              <div className="form-item">
                <label>项目名称</label>
                <input type="text" value={basicInfo.projectName} disabled={!editMode} />
              </div>
              <div className="form-item">
                <label>项目大类</label>
                <input type="text" value={basicInfo.categoryMajorName} disabled={!editMode} />
              </div>
              <div className="form-item">
                <label>项目小类</label>
                <input type="text" value={basicInfo.categoryMinorName} disabled={!editMode} />
              </div>
              <div className="form-item">
                <label>客户名称</label>
                <input type="text" value={basicInfo.customerName} disabled={!editMode} />
              </div>
              <div className="form-item">
                <label>关联合同</label>
                <input type="text" value={`${basicInfo.contractIds.length}个合同`} disabled />
              </div>
              <div className="form-item">
                <label>关联策划项目</label>
                <input type="text" value={basicInfo.planningProjectName} disabled={!editMode} />
              </div>
              <div className="form-item">
                <label>项目经理</label>
                <input type="text" value={basicInfo.projectManagerName} disabled={!editMode} />
              </div>
              <div className="form-item">
                <label>项目分管领导</label>
                <input type="text" value={basicInfo.projectLeaderName} disabled={!editMode} />
              </div>
              <div className="form-item">
                <label>项目总预算</label>
                <input 
                  type="text" 
                  value={`¥${basicInfo.totalBudget.toLocaleString()}`} 
                  disabled={!editMode} 
                />
              </div>
              <div className="form-item">
                <label>预计毛利率</label>
                <input type="text" value={`${basicInfo.expectedProfitRate}%`} disabled={!editMode} />
              </div>
              <div className="form-item">
                <label>最低毛利率要求</label>
                <input type="text" value={`${basicInfo.minProfitRate}%`} disabled={!editMode} />
              </div>
            </div>
          </div>
        </div>

        {/* 子项目列表 */}
        <div className="form-card subproject-section">
          <div className="card-header">
            <BriefcaseIcon className="w-5 h-5" />
            <h2>子项目列表</h2>
            <button className="add-subproject-button" onClick={handleAddSubProject}>
              <PlusIcon className="w-4 h-4" />
              增加子项目
            </button>
          </div>
          <div className="card-content">
            <table className="subproject-table">
              <thead>
                <tr>
                  <th>子项目名称</th>
                  <th>项目经理</th>
                  <th>类型</th>
                  <th>状态</th>
                  <th>预算</th>
                  <th>进度</th>
                </tr>
              </thead>
              <tbody>
                {subProjects.map((sp) => (
                  <tr key={sp.id}>
                    <td>{sp.name}</td>
                    <td>{sp.manager}</td>
                    <td>{sp.type}</td>
                    <td><span className={`status-badge ${getStatusClass(sp.status)}`}>{sp.status}</span></td>
                    <td>¥{sp.budget.toLocaleString()}</td>
                    <td>
                      <div className="progress-cell">
                        <div className="progress-bar">
                          <div className="progress-fill" style={{ width: `${sp.progress}%` }}></div>
                        </div>
                        <span className="progress-text">{sp.progress}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="form-card">
          <div className="card-header">
            <FileTextIcon className="w-5 h-5" />
            <h2>工作目标</h2>
          </div>
          <div className="card-content">
            <textarea 
              value={basicInfo.workObjective} 
              disabled={!editMode}
              rows={4}
            />
          </div>
        </div>

        <div className="form-card">
          <div className="card-header">
            <FileTextIcon className="w-5 h-5" />
            <h2>工作内容及要点</h2>
          </div>
          <div className="card-content">
            <textarea 
              value={basicInfo.workContent} 
              disabled={!editMode}
              rows={6}
            />
          </div>
        </div>

        <div className="form-card">
          <div className="card-header">
            <FileTextIcon className="w-5 h-5" />
            <h2>生产依据</h2>
          </div>
          <div className="card-content">
            <textarea 
              value={basicInfo.productionBasis} 
              disabled={!editMode}
              rows={4}
            />
          </div>
        </div>

        <div className="form-card">
          <div className="card-header">
            <UploadIcon className="w-5 h-5" />
            <h2>附件</h2>
          </div>
          <div className="card-content">
            <div className="attachments-list">
              {basicInfo.attachments.map((file, index) => (
                <div key={index} className="attachment-item">
                  <FileTextIcon className="w-4 h-4" />
                  <span>{file}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectBasicInfoPage;
