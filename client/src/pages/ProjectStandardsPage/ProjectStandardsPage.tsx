/**
 * WBS里程碑设置页面
 * 使用统一UI规范，移除飞书组件
 */

import React, { useState } from 'react';
import { FileTextIcon, CheckCircle2Icon, CircleIcon } from 'lucide-react';
import './ProjectStandardsPage.css';

interface Milestone {
  name: string;
  entry: string;
  exit: string;
  optional?: boolean;
  remark?: string;
}

interface ProjectType {
  category: string;
  type: string;
}

// 模拟数据
const mockProjectTypes: ProjectType[] = [
  { category: '软件开发类', type: '智慧城市' },
  { category: '软件开发类', type: '企业信息化' },
  { category: '系统集成类', type: '数据中心' },
  { category: '规划设计类', type: '城市规划' },
  { category: '规划设计类', type: '交通规划' },
  { category: '工程实施类', type: '市政工程' },
  { category: '工程实施类', type: '交通工程' },
  { category: '咨询服务类', type: '管理咨询' },
  { category: '咨询服务类', type: '技术咨询' },
];

const mockMilestones: Record<string, Milestone[]> = {
  '智慧城市': [
    {
      name: '项目启动',
      entry: '项目立项批准,团队组建完成',
      exit: '项目启动会议纪要,项目章程',
    },
    {
      name: '需求分析',
      entry: '项目启动完成,需求收集完成',
      exit: '需求规格说明书,用户确认书',
    },
    {
      name: '系统设计',
      entry: '需求分析完成,设计评审通过',
      exit: '系统设计文档,数据库设计文档',
    },
    {
      name: '开发实施',
      entry: '系统设计完成,开发环境搭建',
      exit: '系统代码,单元测试报告',
      optional: true,
    },
    {
      name: '测试验收',
      entry: '开发完成,测试用例准备',
      exit: '测试报告,用户验收报告',
    },
  ],
  '企业信息化': [
    {
      name: '项目启动',
      entry: '项目立项批准,需求调研完成',
      exit: '项目启动会议纪要,项目计划',
    },
    {
      name: '系统分析',
      entry: '项目启动完成,业务流程梳理',
      exit: '系统分析文档,流程图',
    },
    {
      name: '系统设计',
      entry: '系统分析完成,技术方案确定',
      exit: '系统设计文档,接口设计文档',
    },
    {
      name: '开发实施',
      entry: '系统设计完成,开发准备就绪',
      exit: '系统代码,测试报告',
    },
  ],
};

const ProjectStandardsPage: React.FC = () => {
  const [selectedType, setSelectedType] = useState<string>('');

  // 按大类分组的项目类型
  const groupedTypes = mockProjectTypes.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, ProjectType[]>);

  // 获取选中的项目类型的里程碑数据
  const milestones = selectedType ? mockMilestones[selectedType] || [] : [];

  const handleTypeChange = (type: string) => {
    setSelectedType(type);
  };

  return (
    <div className="project-standards-page base-data-page">
      {/* 页面头部 */}
      <div className="page-header">
        <div className="header-left">
          <FileTextIcon className="w-5 h-5" />
          <div>
            <h2>WBS里程碑设置</h2>
            <p className="header-subtitle">配置不同项目类型的WBS里程碑及准入准出标准</p>
          </div>
        </div>
      </div>

      {/* 页面内容 */}
      <div className="page-content">
        {/* 项目类型选择 */}
        <div className="form-section">
          <h3 className="section-title">
            <FileTextIcon className="w-4 h-4" />
            选择项目类型
          </h3>
          <div className="form-group">
            <label>项目类型</label>
            <select
              value={selectedType}
              onChange={(e) => handleTypeChange(e.target.value)}
            >
              <option value="">请选择项目类型</option>
              {Object.entries(groupedTypes).map(([category, types]) => (
                <optgroup key={category} label={category}>
                  {types.map((item) => (
                    <option key={item.type} value={item.type}>
                      {item.type}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>
        </div>

        {/* 里程碑列表 */}
        {selectedType && (
          <div className="form-section">
            <h3 className="section-title">
              <FileTextIcon className="w-4 h-4" />
              {selectedType} - WBS里程碑标准
            </h3>
            {milestones.length > 0 ? (
              <table className="data-table">
                <thead>
                  <tr>
                    <th style={{ width: '60px' }}>序号</th>
                    <th>WBS里程碑</th>
                    <th>准入条件</th>
                    <th>准出条件（标的物）</th>
                    <th>备注</th>
                  </tr>
                </thead>
                <tbody>
                  {milestones.map((milestone, index) => (
                    <tr key={milestone.name}>
                      <td>{index + 1}</td>
                      <td>
                        <div className="milestone-name">
                          <span>{milestone.name}</span>
                          {milestone.optional && (
                            <span className="badge-optional">可选</span>
                          )}
                        </div>
                      </td>
                      <td>
                        <div className="milestone-condition">
                          {milestone.entry || '-'}
                        </div>
                      </td>
                      <td>
                        <div className="milestone-condition">
                          {milestone.exit || '-'}
                        </div>
                      </td>
                      <td>
                        {milestone.remark ? (
                          <span className="badge-remark">{milestone.remark}</span>
                        ) : '-'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="empty-state">
                <CircleIcon className="w-12 h-12" />
                <p>该类型暂未配置里程碑标准</p>
              </div>
            )}
          </div>
        )}

        {/* 说明区域 */}
        <div className="info-section">
          <h3 className="section-title">说明</h3>
          <div className="info-items">
            <div className="info-item">
              <CheckCircle2Icon className="w-4 h-4 icon-success" />
              <div className="info-content">
                <strong>准入条件：</strong>进入该里程碑前必须完成的条件和交付物
              </div>
            </div>
            <div className="info-item">
              <CheckCircle2Icon className="w-4 h-4 icon-success" />
              <div className="info-content">
                <strong>准出条件：</strong>完成该里程碑必须产出的交付物和成果
              </div>
            </div>
            <div className="info-item">
              <CircleIcon className="w-4 h-4 icon-muted" />
              <div className="info-content">
                <strong>可选里程碑：</strong>根据项目实际情况可选择是否执行的阶段
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectStandardsPage;
