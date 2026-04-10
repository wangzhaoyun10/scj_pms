import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { HomeIcon } from 'lucide-react'

// 布局组件
import MainLayout from './components/layouts/MainLayout/MainLayout'
import DeliveryProjectLayout from './components/layouts/DeliveryProjectLayout/DeliveryProjectLayout'
import PlanningProjectLayout from './components/layouts/PlanningProjectLayout/PlanningProjectLayout'

// Context
import { RoleProvider } from './contexts/RoleContext'

// 页面组件
import WorkplacePage from './pages/WorkplacePage/WorkplacePage'

// 销售管理
import OpportunityPage from './pages/OpportunityPage/OpportunityPage'
import CustomerPage from './pages/CustomerPage/CustomerPage'

// 策划管理
import PlanningProjectListPage from './pages/PlanningProjectListPage/PlanningProjectListPage'
import PlanningProjectOverviewPage from './pages/PlanningProjectOverviewPage/PlanningProjectOverviewPage'
import ProjectPlanningPage from './pages/ProjectPlanningPage/ProjectPlanningPage'
import ProjectBidPage from './pages/ProjectBidPage/ProjectBidPage'
import PlanningQualityDocumentPage from './pages/PlanningQualityDocumentPage/PlanningQualityDocumentPage'
import PlanningTimesheetEntryPage from './pages/PlanningTimesheetEntryPage/PlanningTimesheetEntryPage'
import PlanningTimesheetApprovalPage from './pages/PlanningTimesheetApprovalPage/PlanningTimesheetApprovalPage'
import PlanningWorkReportPage from './pages/PlanningWorkReportPage/PlanningWorkReportPage'

// 交付管理
import ProjectListPage from './pages/ProjectListPage/ProjectListPage'
import ProjectOverviewPage from './pages/ProjectOverviewPage/ProjectOverviewPage'
import ProjectProductionPage from './pages/ProjectProductionPage/ProjectProductionPage'
import ProjectFinancePage from './pages/ProjectFinancePage/ProjectFinancePage'

// 生产管理
import ProjectBasicInfoPage from './pages/ProjectBasicInfoPage/ProjectBasicInfoPage'
import ProjectMilestonePlanPage from './pages/ProjectMilestonePlanPage/ProjectMilestonePlanPage'
import ProjectLaborBudgetPage from './pages/ProjectLaborBudgetPage/ProjectLaborBudgetPage'
import ProjectProcurementBudgetPage from './pages/ProjectProcurementBudgetPage/ProjectProcurementBudgetPage'
import ProjectExpenseBudgetPage from './pages/ProjectExpenseBudgetPage/ProjectExpenseBudgetPage'
import ProjectProfitLossPage from './pages/ProjectProfitLossPage/ProjectProfitLossPage'
import ProjectDocumentPage from './pages/ProjectDocumentPage/ProjectDocumentPage'

// 项目空间新页面
import ProjectMilestonePage from './pages/ProjectMilestonePage/ProjectMilestonePage'
import ProjectMemberPage from './pages/ProjectMemberPage/ProjectMemberPage'
import ProjectRiskPage from './pages/ProjectRiskPage/ProjectRiskPage'
import ProjectRevenuePlanPage from './pages/ProjectRevenuePlanPage/ProjectRevenuePlanPage'

// 项目空间新增页面
import ProductionSetupFormView from './pages/ProductionSetupFormPage/ProductionSetupFormView'
import StageConfirmationFormPage from './pages/StageConfirmationFormPage/StageConfirmationFormPage'
import StageConfirmationDetailPage from './pages/StageConfirmationDetailPage/StageConfirmationDetailPage'
import ExternalReviewFormPage from './pages/ExternalReviewFormPage/ExternalReviewFormPage'
import ExternalReviewDetailPage from './pages/ExternalReviewDetailPage/ExternalReviewDetailPage'
import RevenueConfirmationFormPage from './pages/RevenueConfirmationFormPage/RevenueConfirmationFormPage'
import ValueAllocationFormPage from './pages/ValueAllocationFormPage/ValueAllocationFormPage'
import ProjectValueDepartmentPage from './pages/ProjectValueDepartmentPage/ProjectValueDepartmentPage'
import ProjectContractPage from './pages/ProjectContractPage/ProjectContractPage'
import ProjectChangeRecordPage from './pages/ProjectChangeRecordPage/ProjectChangeRecordPage'

// 项目信息页面
import ProjectInfoPage from './pages/ProjectInfoPage/ProjectInfoPage'

// 收款计划页面
import CollectionPlanPage from './pages/CollectionPlanPage/CollectionPlanPage'

// 生产立项向导
import ProductionSetupWizard from './pages/ProductionSetupWizard/ProductionSetupWizard'

// 工时与质量管理
import TimesheetPage from './pages/TimesheetPage/TimesheetPage'
import TimesheetApprovalPage from './pages/TimesheetApprovalPage/TimesheetApprovalPage'
import QualityPage from './pages/QualityPage/QualityPage'
import QualityDocumentsPage from './pages/QualityDocumentsPage/QualityDocumentsPage'

// 工作报告
import WorkReportWritePage from './pages/WorkReportWritePage/WorkReportWritePage'
import WorkReportViewPage from './pages/WorkReportViewPage/WorkReportViewPage'
import ReportsWritePage from './pages/ReportsWritePage/ReportsWritePage'
import ReportsViewPage from './pages/ReportsViewPage/ReportsViewPage'

// 生产管理独立页面
import ProductionBasicInfoPage from './pages/ProductionBasicInfoPage/ProductionBasicInfoPage'
import ProductionMilestonePlanPage from './pages/ProductionMilestonePlanPage/ProductionMilestonePlanPage'
import ProductionLaborBudgetPage from './pages/ProductionLaborBudgetPage/ProductionLaborBudgetPage'
import ProductionProcurementBudgetPage from './pages/ProductionProcurementBudgetPage/ProductionProcurementBudgetPage'
import ProductionExpenseBudgetPage from './pages/ProductionExpenseBudgetPage/ProductionExpenseBudgetPage'
import ProductionProfitLossPage from './pages/ProductionProfitLossPage/ProductionProfitLossPage'

// 项目规范标准
import ProjectTypeDefinitionPage from './pages/ProjectTypeDefinitionPage/ProjectTypeDefinitionPage'
import ProjectStandardsPage from './pages/ProjectStandardsPage/ProjectStandardsPage'
import ProjectCategoryPage from './pages/ProjectCategoryPage/ProjectCategoryPage'
import EmployeeLevelPage from './pages/EmployeeLevelPage/EmployeeLevelPage'
import MilestoneTemplatePage from './pages/MilestoneTemplatePage/MilestoneTemplatePage'
import WBSMilestonePage from './pages/WBSMilestonePage/WBSMilestonePage'
import CostItemPage from './pages/CostItemPage/CostItemPage'
import ProfitRatePage from './pages/ProfitRatePage/ProfitRatePage'
import ModuleEmptyPage from './pages/ModuleEmptyPage/ModuleEmptyPage'

// 基础设置
import SettingsUsersPage from './pages/SettingsUsersPage/SettingsUsersPage'
import SettingsRolesPage from './pages/SettingsRolesPage/SettingsRolesPage'
import SettingsWorkflowPage from './pages/SettingsWorkflowPage/SettingsWorkflowPage'
import SettingsDictionaryPage from './pages/SettingsDictionaryPage/SettingsDictionaryPage'
import DepartmentPage from './pages/DepartmentPage/DepartmentPage'
import EmployeePage from './pages/EmployeePage/EmployeePage'
import MaterialPage from './pages/MaterialPage/MaterialPage'
import ContractPage from './pages/ContractPage/ContractPage'

// 图标
import {
  FolderKanbanIcon,
  TagIcon,
  TrendingUpIcon,
  Building2Icon,
  UserIcon,
  PackageIcon,
  UsersIcon,
  FileTextIcon,
  BriefcaseIcon,
} from 'lucide-react'

// 404页面
import NotFound from './pages/NotFound/NotFound'

function App() {
  return (
    <RoleProvider>
      <Router>
        <Routes>
          {/* 主布局 */}
          <Route element={<MainLayout />}>
            {/* 工作台首页 */}
            <Route index element={<WorkplacePage />} />
          
          {/* 销售管理 */}
          <Route path="/sales" element={
            <ModuleEmptyPage
              moduleName="销售管理"
              menuItems={[
                { path: '/sales/opportunity', label: '商机管理', icon: BriefcaseIcon },
                { path: '/sales/customer', label: '客户管理', icon: UserIcon },
              ]}
            />
          } />
          <Route path="/sales/opportunity" element={<OpportunityPage />} />
          <Route path="/sales/customer" element={<CustomerPage />} />

          {/* 策划管理 - 项目列表 */}
          <Route path="/planning" element={
            <ModuleEmptyPage
              moduleName="策划管理"
              menuItems={[
                { path: '/planning/projects', label: '策划项目列表', icon: BriefcaseIcon },
              ]}
            />
          } />
          <Route path="/planning/projects" element={<PlanningProjectListPage />} />

          {/* 交付管理 - 项目列表 */}
          <Route path="/delivery" element={
            <ModuleEmptyPage
              moduleName="交付管理"
              menuItems={[
                { path: '/delivery/projects', label: '交付项目列表', icon: FolderKanbanIcon },
              ]}
            />
          } />
          <Route path="/delivery/projects" element={<ProjectListPage />} />

          {/* 生产立项向导 */}
          <Route path="/delivery/setup-wizard" element={<ProductionSetupWizard />} />
          
          {/* 质量管理 */}
          <Route path="/quality" element={<QualityPage />} />
          <Route path="/quality/documents" element={<QualityDocumentsPage />} />
          
          {/* 工时管理 */}
          <Route path="/timesheet" element={<TimesheetPage />} />
          <Route path="/timesheet/entry" element={<TimesheetPage />} />
          <Route path="/timesheet/approval" element={<TimesheetApprovalPage />} />
          
          {/* 独立工作报告路由 */}
          <Route path="/reports/write" element={<ReportsWritePage />} />
          <Route path="/reports/view" element={<ReportsViewPage />} />
          
          {/* 生产管理独立路由 */}
          <Route path="/production/basic-info" element={<ProductionBasicInfoPage />} />
          <Route path="/production/milestone-plan" element={<ProductionMilestonePlanPage />} />
          <Route path="/production/labor-budget" element={<ProductionLaborBudgetPage />} />
          <Route path="/production/procurement-budget" element={<ProductionProcurementBudgetPage />} />
          <Route path="/production/expense-budget" element={<ProductionExpenseBudgetPage />} />
          <Route path="/production/profit-loss" element={<ProductionProfitLossPage />} />
          
          {/* 项目规范标准 */}
          <Route path="/standards" element={
            <ModuleEmptyPage
              moduleName="项目规范标准"
              menuItems={[
                { path: '/standards/project-categories', label: '项目分类', icon: FolderKanbanIcon },
                { path: '/standards/employee-levels', label: '员工级别', icon: UserIcon },
                { path: '/standards/milestone-templates', label: 'WBS里程碑', icon: FileTextIcon },
                { path: '/standards/cost-items', label: '成本项目', icon: TagIcon },
                { path: '/standards/profit-rates', label: '标准毛利率', icon: TrendingUpIcon },
              ]}
            />
          } />
          <Route path="/standards/types" element={<ProjectTypeDefinitionPage />} />
          <Route path="/standards/wbs" element={<ProjectStandardsPage />} />
          <Route path="/standards/project-categories" element={<ProjectCategoryPage />} />
          <Route path="/standards/employee-levels" element={<EmployeeLevelPage />} />
          <Route path="/standards/milestone-templates" element={<WBSMilestonePage />} />
          <Route path="/standards/wbs-milestones" element={<WBSMilestonePage />} />
          <Route path="/standards/cost-items" element={<CostItemPage />} />
          <Route path="/standards/profit-rates" element={<ProfitRatePage />} />

          {/* 基础设置 */}
          <Route path="/settings" element={
            <ModuleEmptyPage
              moduleName="基础设置"
              menuItems={[
                { path: '/settings/departments', label: '部门管理', icon: Building2Icon },
                { path: '/settings/employees', label: '员工管理', icon: UsersIcon },
                { path: '/settings/materials', label: '物料管理', icon: PackageIcon },
                { path: '/settings/customers', label: '客户管理', icon: UserIcon },
                { path: '/settings/contracts', label: '合同管理', icon: FileTextIcon },
                { path: '/settings/users', label: '用户管理', icon: UsersIcon },
                { path: '/settings/roles', label: '角色权限', icon: TagIcon },
              ]}
            />
          } />
          <Route path="/settings/users" element={<SettingsUsersPage />} />
          <Route path="/settings/roles" element={<SettingsRolesPage />} />
          <Route path="/settings/workflow" element={<SettingsWorkflowPage />} />
          <Route path="/settings/dictionary" element={<SettingsDictionaryPage />} />
          <Route path="/settings/departments" element={<DepartmentPage />} />
          <Route path="/settings/employees" element={<EmployeePage />} />
          <Route path="/settings/materials" element={<MaterialPage />} />
          <Route path="/settings/customers" element={<CustomerPage />} />
          <Route path="/settings/contracts" element={<ContractPage />} />
          
          {/* 交付项目空间 - 使用嵌套路由和布局组件 */}
          <Route path="/delivery/projects/:id" element={<DeliveryProjectLayout />}>
            <Route index element={<ProjectOverviewPage />} />
            <Route path="overview" element={<ProjectOverviewPage />} />
            <Route path="overview/dashboard" element={<ProjectOverviewPage />} />
            <Route path="production" element={<ProjectProductionPage />} />
            
            {/* 项目信息页面 - 合并多个页面 */}
            <Route path="production/project-info" element={<ProjectInfoPage />} />
            
            <Route path="production/basic-info" element={<ProjectBasicInfoPage />} />
            <Route path="production/milestone-plan" element={<ProjectMilestonePlanPage />} />
            <Route path="production/milestone" element={<ProjectMilestonePage />} />
            <Route path="production/labor-budget" element={<ProjectLaborBudgetPage />} />
            <Route path="production/procurement-budget" element={<ProjectProcurementBudgetPage />} />
            <Route path="production/expense-budget" element={<ProjectExpenseBudgetPage />} />
            <Route path="production/profit-loss" element={<ProjectProfitLossPage />} />
            <Route path="production/members" element={<ProjectMemberPage />} />
            <Route path="production/risks" element={<ProjectRiskPage />} />
            <Route path="production/revenue-plans" element={<ProjectRevenuePlanPage />} />
            <Route path="production/collection-plans" element={<CollectionPlanPage />} />
            
            {/* 生产管理新增路由 */}
            <Route path="production/setup-forms" element={<ProductionSetupFormView />} />
            <Route path="production/stage-confirmations" element={<StageConfirmationFormPage />} />
            <Route path="production/stage-confirmations/:id" element={<StageConfirmationDetailPage />} />
            <Route path="production/external-reviews" element={<ExternalReviewFormPage />} />
            <Route path="production/external-reviews/:id" element={<ExternalReviewDetailPage />} />
            <Route path="production/revenue-confirmations" element={<RevenueConfirmationFormPage />} />
            <Route path="production/value-allocations" element={<ValueAllocationFormPage />} />
            <Route path="production/value-departments" element={<ProjectValueDepartmentPage />} />
            <Route path="production/contracts" element={<ProjectContractPage />} />
            <Route path="production/change-records" element={<ProjectChangeRecordPage />} />
            
            <Route path="quality/documents" element={<ProjectDocumentPage />} />
            <Route path="timesheet/entry" element={<TimesheetPage />} />
            <Route path="timesheet/approval" element={<TimesheetApprovalPage />} />
            <Route path="reports/write" element={<WorkReportWritePage />} />
            <Route path="reports/view" element={<WorkReportViewPage />} />
          </Route>
          
          {/* 策划项目空间 - 使用嵌套路由和布局组件 */}
          <Route path="/planning/projects/:id" element={<PlanningProjectLayout />}>
            <Route index element={<PlanningProjectOverviewPage />} />
            <Route path="overview" element={<PlanningProjectOverviewPage />} />
            <Route path="planning" element={<ProjectPlanningPage />} />
            <Route path="bid" element={<ProjectBidPage />} />
            <Route path="contract" element={<ProjectFinancePage />} />
            <Route path="finance" element={<ProjectFinancePage />} />
            <Route path="quality/documents" element={<PlanningQualityDocumentPage />} />
            <Route path="timesheet/entry" element={<PlanningTimesheetEntryPage />} />
            <Route path="timesheet/approval" element={<PlanningTimesheetApprovalPage />} />
            <Route path="reports/write" element={<WorkReportWritePage />} />
            <Route path="reports/view" element={<WorkReportViewPage />} />
          </Route>
        </Route>
        
        {/* 404页面 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  </RoleProvider>
  )
}

export default App