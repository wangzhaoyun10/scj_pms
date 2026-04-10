/**
 * 生产立项向导页面
 * 支持正式生产立项和提前生产立项
 */

import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CheckIcon,
  InfoIcon,
  UsersIcon,
  CalendarIcon,
  DollarSignIcon,
  AlertTriangleIcon,
  FileTextIcon,
} from 'lucide-react';
import './ProductionSetupWizard.css';

// 步骤定义
interface Step {
  id: string;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  isConditional?: boolean;
}

const ProductionSetupWizard: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const type = searchParams.get('type') || 'formal'; // formal | advance

  // 表单数据
  const [formData, setFormData] = useState<any>({
    // 基本信息
    projectName: '',
    customerName: '',
    contractIds: [],
    planningProjectId: '',
    categoryMajorId: '',
    categoryMinorId: '',
    projectManagerId: '',
    projectLeaderId: '',
    hasSubProjects: false,
    subProjects: [],

    // 子项目信息
    subProjectDetails: [],

    // 预算
    laborBudget: [],
    expenseBudget: [],
    procurementBudget: [],
    totalBudget: 0,
    contractAmount: 0,
    expectedProfitRate: 0,
    minProfitRate: 20,

    // 提前生产立项特有字段
    estimatedContractAmount: 0,
    advanceProductionBudget: 0,

    // 里程碑
    milestones: [],

    // 成员
    members: [],

    // 风险
    risks: [],
  });

  // 当前步骤
  const [currentStep, setCurrentStep] = useState(0);

  // 步骤列表
  const steps: Step[] = [
    { id: 'basic', title: '基本信息', icon: InfoIcon },
    { id: 'subProject', title: '子项目基本信息', icon: FileTextIcon, isConditional: true },
    { id: 'budget', title: '编制预算', icon: DollarSignIcon },
    { id: 'milestone', title: '里程碑计划', icon: CalendarIcon },
    { id: 'member', title: '项目成员', icon: UsersIcon },
    { id: 'risk', title: '项目风险', icon: AlertTriangleIcon },
    { id: 'confirm', title: '核心信息确认', icon: CheckIcon },
  ];

  // 过滤条件步骤
  const visibleSteps = steps.filter(step => {
    if (step.isConditional) {
      return formData.hasSubProjects;
    }
    return true;
  });

  // 下一步
  const handleNext = () => {
    if (currentStep < visibleSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  // 上一步
  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  // 提交
  const handleSubmit = () => {
    console.log('提交立项数据:', formData);
    // TODO: 调用API创建项目
    // TODO: 提交审批流程
    navigate('/delivery/projects');
  };

  // 渲染步骤内容
  const renderStepContent = () => {
    const step = visibleSteps[currentStep];

    switch (step.id) {
      case 'basic':
        return <BasicInfoStep formData={formData} setFormData={setFormData} type={type} />;
      case 'subProject':
        return <SubProjectStep formData={formData} setFormData={setFormData} />;
      case 'budget':
        return <BudgetStep formData={formData} setFormData={setFormData} type={type} />;
      case 'milestone':
        return <MilestoneStep formData={formData} setFormData={setFormData} />;
      case 'member':
        return <MemberStep formData={formData} setFormData={setFormData} />;
      case 'risk':
        return <RiskStep formData={formData} setFormData={setFormData} />;
      case 'confirm':
        return <ConfirmStep formData={formData} type={type} />;
      default:
        return null;
    }
  };

  return (
    <div className="wizard-page">
      {/* 页面标题 */}
      <div className="wizard-header">
        <h1 className="wizard-title">
          {type === 'formal' ? '正式生产立项' : '提前生产立项'}
        </h1>
      </div>

      {/* 步骤条 */}
      <div className="steps-bar">
        {visibleSteps.map((step, index) => {
          const StepIcon = step.icon;
          return (
            <React.Fragment key={step.id}>
              <div
                className={`step-item ${index === currentStep ? 'active' : ''} ${index < currentStep ? 'completed' : ''}`}
                onClick={() => setCurrentStep(index)}
              >
                <div className="step-icon">
                  <StepIcon className="w-5 h-5" />
                </div>
                <span className="step-title">{step.title}</span>
              </div>
              {index < visibleSteps.length - 1 && (
                <ChevronRightIcon className="step-arrow w-4 h-4" />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* 步骤内容 */}
      <div className="step-content">
        {renderStepContent()}
      </div>

      {/* 操作按钮 */}
      <div className="wizard-actions">
        <button
          className="btn-secondary"
          onClick={handlePrev}
          disabled={currentStep === 0}
        >
          <ChevronLeftIcon className="w-4 h-4" />
          上一步
        </button>

        {currentStep < visibleSteps.length - 1 ? (
          <button className="btn-primary" onClick={handleNext}>
            下一步
            <ChevronRightIcon className="w-4 h-4" />
          </button>
        ) : (
          <button className="btn-success" onClick={handleSubmit}>
            <CheckIcon className="w-4 h-4" />
            确认提交
          </button>
        )}
      </div>
    </div>
  );
};

// 步骤1: 基本信息
const BasicInfoStep: React.FC<any> = ({ formData, setFormData, type }) => {
  const handleChange = (field: string, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <div className="step-panel">
      <h2>基本信息</h2>

      <div className="form-grid">
        <div className="form-item">
          <label>项目名称 *</label>
          <input
            type="text"
            value={formData.projectName}
            onChange={(e) => handleChange('projectName', e.target.value)}
            placeholder="请输入项目名称"
          />
        </div>

        <div className="form-item">
          <label>客户名称 *</label>
          <input
            type="text"
            value={formData.customerName}
            onChange={(e) => handleChange('customerName', e.target.value)}
            placeholder="请输入客户名称"
          />
        </div>

        {type === 'formal' ? (
          <div className="form-item">
            <label>关联合同 *</label>
            <select
              value={formData.contractIds[0] || ''}
              onChange={(e) => handleChange('contractIds', [e.target.value])}
            >
              <option value="">请选择合同</option>
              <option value="cont-001">合同001</option>
              <option value="cont-002">合同002</option>
            </select>
          </div>
        ) : (
          <>
            <div className="form-item">
              <label>预计合同金额 *</label>
              <input
                type="number"
                value={formData.estimatedContractAmount}
                onChange={(e) => handleChange('estimatedContractAmount', Number(e.target.value))}
                placeholder="请输入预计合同金额"
              />
            </div>
            <div className="form-item">
              <label>提前生产预算 *</label>
              <input
                type="number"
                value={formData.advanceProductionBudget}
                onChange={(e) => handleChange('advanceProductionBudget', Number(e.target.value))}
                placeholder="请输入提前生产预算"
              />
            </div>
          </>
        )}

        <div className="form-item">
          <label>关联策划项目</label>
          <select
            value={formData.planningProjectId}
            onChange={(e) => handleChange('planningProjectId', e.target.value)}
          >
            <option value="">请选择策划项目</option>
            <option value="plan-001">策划项目001</option>
            <option value="plan-002">策划项目002</option>
          </select>
        </div>

        <div className="form-item">
          <label>业务大类 *</label>
          <select
            value={formData.categoryMajorId}
            onChange={(e) => handleChange('categoryMajorId', e.target.value)}
          >
            <option value="">请选择业务大类</option>
            <option value="cat-001">软件开发类</option>
            <option value="cat-002">系统集成类</option>
            <option value="cat-003">规划设计类</option>
          </select>
        </div>

        <div className="form-item">
          <label>业务小类 *</label>
          <select
            value={formData.categoryMinorId}
            onChange={(e) => handleChange('categoryMinorId', e.target.value)}
          >
            <option value="">请选择业务小类</option>
            <option value="sub-001">智慧城市</option>
            <option value="sub-002">企业信息化</option>
            <option value="sub-003">数据中心</option>
          </select>
        </div>

        <div className="form-item">
          <label>项目经理 *</label>
          <select
            value={formData.projectManagerId}
            onChange={(e) => handleChange('projectManagerId', e.target.value)}
          >
            <option value="">请选择项目经理</option>
            <option value="emp-001">张建国</option>
            <option value="emp-002">李明华</option>
            <option value="emp-003">王芳</option>
          </select>
        </div>

        <div className="form-item">
          <label>分管领导 *</label>
          <select
            value={formData.projectLeaderId}
            onChange={(e) => handleChange('projectLeaderId', e.target.value)}
          >
            <option value="">请选择分管领导</option>
            <option value="emp-004">赵总</option>
            <option value="emp-005">钱总</option>
          </select>
        </div>

        <div className="form-item full-width">
          <label>是否有子项目</label>
          <div className="radio-group">
            <label className="radio-label">
              <input
                type="radio"
                checked={!formData.hasSubProjects}
                onChange={() => handleChange('hasSubProjects', false)}
              />
              <span>单项目</span>
            </label>
            <label className="radio-label">
              <input
                type="radio"
                checked={formData.hasSubProjects}
                onChange={() => handleChange('hasSubProjects', true)}
              />
              <span>项目集</span>
            </label>
          </div>
        </div>
      </div>

      {formData.hasSubProjects && (
        <div className="sub-project-section">
          <h3>子项目列表</h3>
          <button
            className="btn-add"
            onClick={() => {
              const newSubProject = {
                id: `sub-${Date.now()}`,
                name: '',
                categoryMinorId: '',
              };
              setFormData({
                ...formData,
                subProjects: [...formData.subProjects, newSubProject],
              });
            }}
          >
            + 添加子项目
          </button>
          <table className="data-table">
            <thead>
              <tr>
                <th>子项目名称</th>
                <th>业务小类</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {formData.subProjects.map((sub: any, index: number) => (
                <tr key={sub.id}>
                  <td>
                    <input
                      type="text"
                      value={sub.name}
                      onChange={(e) => {
                        const newSubProjects = [...formData.subProjects];
                        newSubProjects[index].name = e.target.value;
                        setFormData({ ...formData, subProjects: newSubProjects });
                      }}
                      placeholder="请输入子项目名称"
                    />
                  </td>
                  <td>
                    <select
                      value={sub.categoryMinorId}
                      onChange={(e) => {
                        const newSubProjects = [...formData.subProjects];
                        newSubProjects[index].categoryMinorId = e.target.value;
                        setFormData({ ...formData, subProjects: newSubProjects });
                      }}
                    >
                      <option value="">请选择</option>
                      <option value="sub-001">智慧城市</option>
                      <option value="sub-002">企业信息化</option>
                    </select>
                  </td>
                  <td>
                    <button
                      className="btn-delete"
                      onClick={() => {
                        const newSubProjects = formData.subProjects.filter((_: any, i: number) => i !== index);
                        setFormData({ ...formData, subProjects: newSubProjects });
                      }}
                    >
                      删除
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

// 步骤2: 子项目基本信息
const SubProjectStep: React.FC<any> = ({ formData, setFormData }) => {
  // 初始化子项目详情
  if (formData.subProjectDetails.length === 0 && formData.subProjects.length > 0) {
    const initialDetails = formData.subProjects.map((sub: any) => ({
      id: sub.id,
      name: sub.name,
      categoryMajorId: formData.categoryMajorId, // 继承父项目
      categoryMinorId: sub.categoryMinorId,
      projectManagerId: '',
      projectLeaderId: '',
      workObjective: '',
      workContent: '',
      productionBasis: '',
    }));
    setFormData({ ...formData, subProjectDetails: initialDetails });
  }

  return (
    <div className="step-panel">
      <h2>子项目基本信息</h2>
      <p className="step-tip">请为每个子项目填写基本信息</p>

      {formData.subProjects.map((sub: any, index: number) => {
        const detail = formData.subProjectDetails.find((d: any) => d.id === sub.id) || {};
        
        return (
          <div key={sub.id} className="sub-project-card">
            <h3>子项目 {index + 1}: {sub.name}</h3>
            
            <div className="form-grid">
              <div className="form-item">
                <label>项目名称</label>
                <input type="text" value={detail.name || sub.name} disabled />
              </div>

              <div className="form-item">
                <label>业务大类</label>
                <input type="text" value={formData.categoryMajorId || '软件开发类'} disabled />
                <span className="field-tip">(继承自父项目)</span>
              </div>

              <div className="form-item">
                <label>业务小类</label>
                <select
                  value={detail.categoryMinorId || ''}
                  onChange={(e) => {
                    const newDetails = [...formData.subProjectDetails];
                    newDetails[index] = { ...newDetails[index], categoryMinorId: e.target.value };
                    setFormData({ ...formData, subProjectDetails: newDetails });
                  }}
                >
                  <option value="">请选择</option>
                  <option value="sub-001">智慧城市</option>
                  <option value="sub-002">企业信息化</option>
                  <option value="sub-003">数据中心</option>
                </select>
              </div>

              <div className="form-item">
                <label>项目经理 *</label>
                <select
                  value={detail.projectManagerId || ''}
                  onChange={(e) => {
                    const newDetails = [...formData.subProjectDetails];
                    newDetails[index] = { ...newDetails[index], projectManagerId: e.target.value };
                    setFormData({ ...formData, subProjectDetails: newDetails });
                  }}
                >
                  <option value="">请选择</option>
                  <option value="emp-001">张建国</option>
                  <option value="emp-002">李明华</option>
                  <option value="emp-003">王芳</option>
                </select>
              </div>

              <div className="form-item">
                <label>分管领导 *</label>
                <select
                  value={detail.projectLeaderId || ''}
                  onChange={(e) => {
                    const newDetails = [...formData.subProjectDetails];
                    newDetails[index] = { ...newDetails[index], projectLeaderId: e.target.value };
                    setFormData({ ...formData, subProjectDetails: newDetails });
                  }}
                >
                  <option value="">请选择</option>
                  <option value="emp-004">赵总</option>
                  <option value="emp-005">钱总</option>
                </select>
              </div>
            </div>

            <div className="form-item full-width">
              <label>工作目标</label>
              <textarea
                value={detail.workObjective || ''}
                onChange={(e) => {
                  const newDetails = [...formData.subProjectDetails];
                  newDetails[index] = { ...newDetails[index], workObjective: e.target.value };
                  setFormData({ ...formData, subProjectDetails: newDetails });
                }}
                rows={3}
                placeholder="请输入工作目标"
              />
            </div>

            <div className="form-item full-width">
              <label>工作内容及要点</label>
              <textarea
                value={detail.workContent || ''}
                onChange={(e) => {
                  const newDetails = [...formData.subProjectDetails];
                  newDetails[index] = { ...newDetails[index], workContent: e.target.value };
                  setFormData({ ...formData, subProjectDetails: newDetails });
                }}
                rows={4}
                placeholder="请输入工作内容及要点"
              />
            </div>

            <div className="form-item full-width">
              <label>生产依据</label>
              <textarea
                value={detail.productionBasis || ''}
                onChange={(e) => {
                  const newDetails = [...formData.subProjectDetails];
                  newDetails[index] = { ...newDetails[index], productionBasis: e.target.value };
                  setFormData({ ...formData, subProjectDetails: newDetails });
                }}
                rows={3}
                placeholder="请输入生产依据"
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};

// 步骤3: 编制预算
const BudgetStep: React.FC<any> = ({ formData, setFormData, type }) => {
  const handleAddLabor = (subProjectId?: string) => {
    const newItem = { 
      id: `labor-${Date.now()}`, 
      subProjectId: subProjectId || 'main',
      role: '', 
      level: '', 
      count: 0, 
      unitPrice: 0, 
      amount: 0 
    };
    setFormData({ ...formData, laborBudget: [...formData.laborBudget, newItem] });
  };

  const handleAddExpense = (subProjectId?: string) => {
    const newItem = { 
      id: `expense-${Date.now()}`, 
      subProjectId: subProjectId || 'main',
      type: '', 
      description: '', 
      amount: 0 
    };
    setFormData({ ...formData, expenseBudget: [...formData.expenseBudget, newItem] });
  };

  const handleAddProcurement = (subProjectId?: string) => {
    const newItem = { 
      id: `procure-${Date.now()}`, 
      subProjectId: subProjectId || 'main',
      item: '', 
      spec: '', 
      quantity: 0, 
      unitPrice: 0, 
      amount: 0 
    };
    setFormData({ ...formData, procurementBudget: [...formData.procurementBudget, newItem] });
  };

  const calculateTotal = (subProjectId?: string) => {
    const filterByProject = (list: any[]) => 
      list.filter(item => subProjectId ? item.subProjectId === subProjectId : item.subProjectId === 'main');
    
    const laborTotal = filterByProject(formData.laborBudget).reduce((sum: number, item: any) => sum + (item.amount || 0), 0);
    const expenseTotal = filterByProject(formData.expenseBudget).reduce((sum: number, item: any) => sum + (item.amount || 0), 0);
    const procureTotal = filterByProject(formData.procurementBudget).reduce((sum: number, item: any) => sum + (item.amount || 0), 0);
    return laborTotal + expenseTotal + procureTotal;
  };

  // 渲染单个项目/子项目的预算表单
  const renderBudgetForm = (title: string, subProjectId?: string) => {
    const filterByProject = (list: any[]) => 
      list.filter(item => subProjectId ? item.subProjectId === subProjectId : item.subProjectId === 'main');

    return (
      <div className={subProjectId ? 'sub-project-card' : ''}>
        {subProjectId && <h3>{title}</h3>}
        
        {/* 人工预算 */}
        <div className="budget-section">
          {!subProjectId && <h3>人工预算</h3>}
          <button className="btn-add" onClick={() => handleAddLabor(subProjectId)}>+ 添加人工</button>
          <table className="data-table">
            <thead>
              <tr>
                <th>角色</th>
                <th>级别</th>
                <th>人数</th>
                <th>单价(元/人天)</th>
                <th>金额(元)</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {filterByProject(formData.laborBudget).map((item: any, index: number) => {
                const globalIndex = formData.laborBudget.findIndex((i: any) => i.id === item.id);
                return (
                  <tr key={item.id}>
                    <td><input type="text" value={item.role} onChange={(e) => {
                      const newList = [...formData.laborBudget];
                      newList[globalIndex].role = e.target.value;
                      setFormData({ ...formData, laborBudget: newList });
                    }} /></td>
                    <td><select value={item.level} onChange={(e) => {
                      const newList = [...formData.laborBudget];
                      newList[globalIndex].level = e.target.value;
                      setFormData({ ...formData, laborBudget: newList });
                    }}>
                      <option value="">请选择</option>
                      <option value="高级">高级</option>
                      <option value="中级">中级</option>
                      <option value="初级">初级</option>
                    </select></td>
                    <td><input type="number" value={item.count} onChange={(e) => {
                      const newList = [...formData.laborBudget];
                      newList[globalIndex].count = Number(e.target.value);
                      newList[globalIndex].amount = newList[globalIndex].count * newList[globalIndex].unitPrice;
                      setFormData({ ...formData, laborBudget: newList });
                    }} /></td>
                    <td><input type="number" value={item.unitPrice} onChange={(e) => {
                      const newList = [...formData.laborBudget];
                      newList[globalIndex].unitPrice = Number(e.target.value);
                      newList[globalIndex].amount = newList[globalIndex].count * newList[globalIndex].unitPrice;
                      setFormData({ ...formData, laborBudget: newList });
                    }} /></td>
                    <td>{item.amount.toLocaleString()}</td>
                    <td><button className="btn-delete" onClick={() => {
                      const newList = formData.laborBudget.filter((_: any, i: number) => i !== globalIndex);
                      setFormData({ ...formData, laborBudget: newList });
                    }}>删除</button></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* 费用预算 */}
        <div className="budget-section">
          {!subProjectId && <h3>费用预算</h3>}
          <button className="btn-add" onClick={() => handleAddExpense(subProjectId)}>+ 添加费用</button>
          <table className="data-table">
            <thead>
              <tr>
                <th>费用类型</th>
                <th>说明</th>
                <th>金额(元)</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {filterByProject(formData.expenseBudget).map((item: any, index: number) => {
                const globalIndex = formData.expenseBudget.findIndex((i: any) => i.id === item.id);
                return (
                  <tr key={item.id}>
                    <td><select value={item.type} onChange={(e) => {
                      const newList = [...formData.expenseBudget];
                      newList[globalIndex].type = e.target.value;
                      setFormData({ ...formData, expenseBudget: newList });
                    }}>
                      <option value="">请选择</option>
                      <option value="差旅费">差旅费</option>
                      <option value="会议费">会议费</option>
                      <option value="培训费">培训费</option>
                      <option value="其他">其他</option>
                    </select></td>
                    <td><input type="text" value={item.description} onChange={(e) => {
                      const newList = [...formData.expenseBudget];
                      newList[globalIndex].description = e.target.value;
                      setFormData({ ...formData, expenseBudget: newList });
                    }} /></td>
                    <td><input type="number" value={item.amount} onChange={(e) => {
                      const newList = [...formData.expenseBudget];
                      newList[globalIndex].amount = Number(e.target.value);
                      setFormData({ ...formData, expenseBudget: newList });
                    }} /></td>
                    <td><button className="btn-delete" onClick={() => {
                      const newList = formData.expenseBudget.filter((_: any, i: number) => i !== globalIndex);
                      setFormData({ ...formData, expenseBudget: newList });
                    }}>删除</button></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* 采购预算 */}
        <div className="budget-section">
          {!subProjectId && <h3>采购预算</h3>}
          <button className="btn-add" onClick={() => handleAddProcurement(subProjectId)}>+ 添加采购</button>
          <table className="data-table">
            <thead>
              <tr>
                <th>采购项目</th>
                <th>规格型号</th>
                <th>数量</th>
                <th>单价(元)</th>
                <th>金额(元)</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {filterByProject(formData.procurementBudget).map((item: any, index: number) => {
                const globalIndex = formData.procurementBudget.findIndex((i: any) => i.id === item.id);
                return (
                  <tr key={item.id}>
                    <td><input type="text" value={item.item} onChange={(e) => {
                      const newList = [...formData.procurementBudget];
                      newList[globalIndex].item = e.target.value;
                      setFormData({ ...formData, procurementBudget: newList });
                    }} /></td>
                    <td><input type="text" value={item.spec} onChange={(e) => {
                      const newList = [...formData.procurementBudget];
                      newList[globalIndex].spec = e.target.value;
                      setFormData({ ...formData, procurementBudget: newList });
                    }} /></td>
                    <td><input type="number" value={item.quantity} onChange={(e) => {
                      const newList = [...formData.procurementBudget];
                      newList[globalIndex].quantity = Number(e.target.value);
                      newList[globalIndex].amount = newList[globalIndex].quantity * newList[globalIndex].unitPrice;
                      setFormData({ ...formData, procurementBudget: newList });
                    }} /></td>
                    <td><input type="number" value={item.unitPrice} onChange={(e) => {
                      const newList = [...formData.procurementBudget];
                      newList[globalIndex].unitPrice = Number(e.target.value);
                      newList[globalIndex].amount = newList[globalIndex].quantity * newList[globalIndex].unitPrice;
                      setFormData({ ...formData, procurementBudget: newList });
                    }} /></td>
                    <td>{item.amount.toLocaleString()}</td>
                    <td><button className="btn-delete" onClick={() => {
                      const newList = formData.procurementBudget.filter((_: any, i: number) => i !== globalIndex);
                      setFormData({ ...formData, procurementBudget: newList });
                    }}>删除</button></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* 子项目汇总 */}
        {subProjectId && (
          <div className="budget-summary">
            <div className="form-grid">
              <div className="form-item">
                <label>子项目预算(元)</label>
                <input type="text" value={calculateTotal(subProjectId).toLocaleString()} disabled />
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="step-panel">
      <h2>编制预算</h2>

      {/* 项目集:按子项目分组 */}
      {formData.hasSubProjects ? (
        <>
          <p className="step-tip">请为每个子项目编制预算</p>
          {formData.subProjects.map((sub: any, index: number) => (
            <div key={sub.id}>
              {renderBudgetForm(`子项目 ${index + 1}: ${sub.name}`, sub.id)}
            </div>
          ))}
        </>
      ) : (
        /* 单项目:直接填写 */
        renderBudgetForm('', undefined)
      )}

      {/* 总汇总信息 */}
      <div className="budget-summary">
        <div className="form-grid">
          <div className="form-item">
            <label>总预算(元)</label>
            <input type="text" value={calculateTotal().toLocaleString()} disabled />
          </div>
          <div className="form-item">
            <label>{type === 'formal' ? '合同金额(元)' : '预计合同金额(元)'}</label>
            <input
              type="number"
              value={type === 'formal' ? formData.contractAmount : formData.estimatedContractAmount}
              onChange={(e) => {
                if (type === 'formal') {
                  setFormData({ ...formData, contractAmount: Number(e.target.value) });
                } else {
                  setFormData({ ...formData, estimatedContractAmount: Number(e.target.value) });
                }
              }}
            />
          </div>
          <div className="form-item">
            <label>预计毛利率(%)</label>
            <input
              type="number"
              value={formData.expectedProfitRate}
              onChange={(e) => setFormData({ ...formData, expectedProfitRate: Number(e.target.value) })}
            />
          </div>
          <div className="form-item">
            <label>毛利率标准(%)</label>
            <input
              type="number"
              value={formData.minProfitRate}
              onChange={(e) => setFormData({ ...formData, minProfitRate: Number(e.target.value) })}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

// 步骤4: 里程碑计划
const MilestoneStep: React.FC<any> = ({ formData, setFormData }) => {
  const handleAdd = () => {
    const newItem = {
      id: `milestone-${Date.now()}`,
      wbsCode: '',
      name: '',
      deliverable: '',
      startDate: '',
      endDate: '',
      duration: 0,
      budget: 0,
      owner: '',
      hasStageConfirmation: false,
      hasExternalReview: false,
    };
    setFormData({ ...formData, milestones: [...formData.milestones, newItem] });
  };

  return (
    <div className="step-panel">
      <h2>里程碑计划</h2>
      <button className="btn-add" onClick={handleAdd}>+ 添加里程碑</button>
      <table className="data-table">
        <thead>
          <tr>
            <th>WBS编号</th>
            <th>里程碑</th>
            <th>标的物要求</th>
            <th>开始日期</th>
            <th>结束日期</th>
            <th>工期(天)</th>
            <th>阶段预算</th>
            <th>负责人</th>
            <th>阶段确认单</th>
            <th>外部会议评审</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          {formData.milestones.map((item: any, index: number) => (
            <tr key={item.id}>
              <td><input type="text" value={item.wbsCode} onChange={(e) => {
                const newList = [...formData.milestones];
                newList[index].wbsCode = e.target.value;
                setFormData({ ...formData, milestones: newList });
              }} /></td>
              <td><input type="text" value={item.name} onChange={(e) => {
                const newList = [...formData.milestones];
                newList[index].name = e.target.value;
                setFormData({ ...formData, milestones: newList });
              }} /></td>
              <td><input type="text" value={item.deliverable} onChange={(e) => {
                const newList = [...formData.milestones];
                newList[index].deliverable = e.target.value;
                setFormData({ ...formData, milestones: newList });
              }} /></td>
              <td><input type="date" value={item.startDate} onChange={(e) => {
                const newList = [...formData.milestones];
                newList[index].startDate = e.target.value;
                setFormData({ ...formData, milestones: newList });
              }} /></td>
              <td><input type="date" value={item.endDate} onChange={(e) => {
                const newList = [...formData.milestones];
                newList[index].endDate = e.target.value;
                setFormData({ ...formData, milestones: newList });
              }} /></td>
              <td><input type="number" value={item.duration} onChange={(e) => {
                const newList = [...formData.milestones];
                newList[index].duration = Number(e.target.value);
                setFormData({ ...formData, milestones: newList });
              }} /></td>
              <td><input type="number" value={item.budget} onChange={(e) => {
                const newList = [...formData.milestones];
                newList[index].budget = Number(e.target.value);
                setFormData({ ...formData, milestones: newList });
              }} /></td>
              <td><select value={item.owner} onChange={(e) => {
                const newList = [...formData.milestones];
                newList[index].owner = e.target.value;
                setFormData({ ...formData, milestones: newList });
              }}>
                <option value="">请选择</option>
                <option value="emp-001">张建国</option>
                <option value="emp-002">李明华</option>
              </select></td>
              <td><input type="checkbox" checked={item.hasStageConfirmation} onChange={(e) => {
                const newList = [...formData.milestones];
                newList[index].hasStageConfirmation = e.target.checked;
                setFormData({ ...formData, milestones: newList });
              }} /></td>
              <td><input type="checkbox" checked={item.hasExternalReview} onChange={(e) => {
                const newList = [...formData.milestones];
                newList[index].hasExternalReview = e.target.checked;
                setFormData({ ...formData, milestones: newList });
              }} /></td>
              <td><button className="btn-delete" onClick={() => {
                const newList = formData.milestones.filter((_: any, i: number) => i !== index);
                setFormData({ ...formData, milestones: newList });
              }}>删除</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// 步骤5: 项目成员
const MemberStep: React.FC<any> = ({ formData, setFormData }) => {
  const handleAdd = () => {
    const newItem = { id: `member-${Date.now()}`, name: '', level: '', department: '' };
    setFormData({ ...formData, members: [...formData.members, newItem] });
  };

  return (
    <div className="step-panel">
      <h2>项目成员</h2>
      <button className="btn-add" onClick={handleAdd}>+ 添加成员</button>
      <table className="data-table">
        <thead>
          <tr>
            <th>成员</th>
            <th>级别</th>
            <th>部门</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          {formData.members.map((item: any, index: number) => (
            <tr key={item.id}>
              <td><select value={item.name} onChange={(e) => {
                const newList = [...formData.members];
                newList[index].name = e.target.value;
                setFormData({ ...formData, members: newList });
              }}>
                <option value="">请选择</option>
                <option value="emp-001">张建国</option>
                <option value="emp-002">李明华</option>
                <option value="emp-003">王芳</option>
              </select></td>
              <td><select value={item.level} onChange={(e) => {
                const newList = [...formData.members];
                newList[index].level = e.target.value;
                setFormData({ ...formData, members: newList });
              }}>
                <option value="">请选择</option>
                <option value="高级">高级</option>
                <option value="中级">中级</option>
                <option value="初级">初级</option>
              </select></td>
              <td><select value={item.department} onChange={(e) => {
                const newList = [...formData.members];
                newList[index].department = e.target.value;
                setFormData({ ...formData, members: newList });
              }}>
                <option value="">请选择</option>
                <option value="软件事业部">软件事业部</option>
                <option value="系统集成部">系统集成部</option>
                <option value="工程设计部">工程设计部</option>
              </select></td>
              <td><button className="btn-delete" onClick={() => {
                const newList = formData.members.filter((_: any, i: number) => i !== index);
                setFormData({ ...formData, members: newList });
              }}>删除</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// 步骤6: 项目风险
const RiskStep: React.FC<any> = ({ formData, setFormData }) => {
  const handleAdd = () => {
    const newItem = { id: `risk-${Date.now()}`, probability: '', severity: '', measure: '' };
    setFormData({ ...formData, risks: [...formData.risks, newItem] });
  };

  return (
    <div className="step-panel">
      <h2>项目风险</h2>
      <button className="btn-add" onClick={handleAdd}>+ 添加风险</button>
      <table className="data-table">
        <thead>
          <tr>
            <th>发生概率</th>
            <th>严重程度</th>
            <th>应对措施</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          {formData.risks.map((item: any, index: number) => (
            <tr key={item.id}>
              <td><select value={item.probability} onChange={(e) => {
                const newList = [...formData.risks];
                newList[index].probability = e.target.value;
                setFormData({ ...formData, risks: newList });
              }}>
                <option value="">请选择</option>
                <option value="高">高</option>
                <option value="中">中</option>
                <option value="低">低</option>
              </select></td>
              <td><select value={item.severity} onChange={(e) => {
                const newList = [...formData.risks];
                newList[index].severity = e.target.value;
                setFormData({ ...formData, risks: newList });
              }}>
                <option value="">请选择</option>
                <option value="严重">严重</option>
                <option value="较大">较大</option>
                <option value="一般">一般</option>
              </select></td>
              <td><input type="text" value={item.measure} onChange={(e) => {
                const newList = [...formData.risks];
                newList[index].measure = e.target.value;
                setFormData({ ...formData, risks: newList });
              }} /></td>
              <td><button className="btn-delete" onClick={() => {
                const newList = formData.risks.filter((_: any, i: number) => i !== index);
                setFormData({ ...formData, risks: newList });
              }}>删除</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// 步骤7: 核心信息确认
const ConfirmStep: React.FC<any> = ({ formData, type }) => {
  return (
    <div className="step-panel">
      <h2>核心信息确认</h2>
      <p className="confirm-tip">请确认以下关键信息,确认后将提交审批流程</p>

      <div className="confirm-section">
        <h3>基本信息</h3>
        <div className="confirm-grid">
          <div className="confirm-item">
            <label>项目名称:</label>
            <span>{formData.projectName || '-'}</span>
          </div>
          <div className="confirm-item">
            <label>客户名称:</label>
            <span>{formData.customerName || '-'}</span>
          </div>
          <div className="confirm-item">
            <label>业务大类:</label>
            <span>{formData.categoryMajorId || '-'}</span>
          </div>
          <div className="confirm-item">
            <label>业务小类:</label>
            <span>{formData.categoryMinorId || '-'}</span>
          </div>
          <div className="confirm-item">
            <label>项目经理:</label>
            <span>{formData.projectManagerId || '-'}</span>
          </div>
          <div className="confirm-item">
            <label>分管领导:</label>
            <span>{formData.projectLeaderId || '-'}</span>
          </div>
        </div>
      </div>

      <div className="confirm-section">
        <h3>预算信息</h3>
        <div className="confirm-grid">
          <div className="confirm-item">
            <label>总预算:</label>
            <span className="amount">
              {(() => {
                const laborTotal = formData.laborBudget.reduce((sum: number, item: any) => sum + (item.amount || 0), 0);
                const expenseTotal = formData.expenseBudget.reduce((sum: number, item: any) => sum + (item.amount || 0), 0);
                const procureTotal = formData.procurementBudget.reduce((sum: number, item: any) => sum + (item.amount || 0), 0);
                return `¥${(laborTotal + expenseTotal + procureTotal).toLocaleString()}`;
              })()}
            </span>
          </div>
          <div className="confirm-item">
            <label>{type === 'formal' ? '合同金额:' : '预计合同金额:'}</label>
            <span className="amount">
              ¥{(type === 'formal' ? formData.contractAmount : formData.estimatedContractAmount).toLocaleString()}
            </span>
          </div>
          <div className="confirm-item">
            <label>预计毛利率:</label>
            <span>{formData.expectedProfitRate}%</span>
          </div>
          <div className="confirm-item">
            <label>毛利率标准:</label>
            <span>{formData.minProfitRate}%</span>
          </div>
        </div>
      </div>

      <div className="confirm-section">
        <h3>其他信息</h3>
        <div className="confirm-grid">
          <div className="confirm-item">
            <label>里程碑数量:</label>
            <span>{formData.milestones.length} 个</span>
          </div>
          <div className="confirm-item">
            <label>项目成员:</label>
            <span>{formData.members.length} 人</span>
          </div>
          <div className="confirm-item">
            <label>项目风险:</label>
            <span>{formData.risks.length} 项</span>
          </div>
          <div className="confirm-item">
            <label>项目类型:</label>
            <span>{formData.hasSubProjects ? '项目集' : '单项目'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductionSetupWizard;
