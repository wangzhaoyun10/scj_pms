import { BrowserRouter as Router, Routes, Route, Navigate, useParams } from 'react-router-dom'

// 甯冨眬缁勪欢
import MainLayout from './components/layouts/MainLayout/MainLayout'
import DeliveryProjectLayout from './components/layouts/DeliveryProjectLayout/DeliveryProjectLayout'
import PlanningProjectLayout from './components/layouts/PlanningProjectLayout/PlanningProjectLayout'

// Context
import { RoleProvider } from './contexts/RoleContext'

// 椤甸潰缁勪欢
import WorkplacePage from './pages/WorkplacePage/WorkplacePage'

// 绛栧垝绠＄悊锛氬晢鏈恒€佸鎴蜂笌鍚堝悓鍏ュ彛
import OpportunityPage from './pages/OpportunityPage/OpportunityPage'
import OpportunityFormPage from './pages/OpportunityFormPage/OpportunityFormPage'
import OpportunityMonthlyReportListPage from './pages/OpportunityMonthlyReportPage/OpportunityMonthlyReportListPage'
import OpportunityMonthlyReportDetailPage from './pages/OpportunityMonthlyReportPage/OpportunityMonthlyReportDetailPage'

// 绛栧垝绠＄悊
import PlanningProjectListPage from './pages/PlanningProjectListPage/PlanningProjectListPage'
import PlanningProjectDetailPage from './pages/PlanningProjectDetailPage/PlanningProjectDetailPage'
import PlanningProjectOverviewPage from './pages/PlanningProjectOverviewPage/PlanningProjectOverviewPage'
import PlanningQualityDocumentPage from './pages/PlanningQualityDocumentPage/PlanningQualityDocumentPage'
import PlanningTimesheetEntryPage from './pages/PlanningTimesheetEntryPage/PlanningTimesheetEntryPage'
import PlanningTimesheetApprovalPage from './pages/PlanningTimesheetApprovalPage/PlanningTimesheetApprovalPage'
import BiddingProjectPage from './pages/BiddingProjectPage/BiddingProjectPage'
import ContractManagementPage from './pages/ContractManagementPage/ContractManagementPage'
import PlanningMilestonePlanPage from './pages/PlanningMilestonePlanPage/PlanningMilestonePlanPage'
import PlanningProgressTrackingPage from './pages/PlanningProgressTrackingPage/PlanningProgressTrackingPage'
import PlanningTrackingListPage from './pages/PlanningTrackingListPage/PlanningTrackingListPage'
import PlanningTrackingDetailPage from './pages/PlanningTrackingDetailPage/PlanningTrackingDetailPage'
import PlanningTaskPage from './pages/PlanningTaskPage/PlanningTaskPage'
import PlanningBudgetPage from './pages/PlanningBudgetPage/PlanningBudgetPage'
import PlanningTransferPage from './pages/PlanningTransferPage/PlanningTransferPage'
import PlanningOperationLogPage from './pages/PlanningOperationLogPage/PlanningOperationLogPage'
import PlanningStageProjectListPage from './pages/PlanningStageProjectListPage/PlanningStageProjectListPage'
import PlanningStageProjectSpacePage from './pages/PlanningStageProjectSpacePage/PlanningStageProjectSpacePage'
import PlanningStageProjectCreatePage from './pages/PlanningStageProjectCreatePage/PlanningStageProjectCreatePage'
import PlanningStageSimpleListPage from './pages/PlanningStageSimpleListPage/PlanningStageSimpleListPage'

// 浜や粯绠＄悊
import ProjectListPage from './pages/ProjectListPage/ProjectListPage'
import ProjectOverviewPage from './pages/ProjectOverviewPage/ProjectOverviewPage'
import ProjectProductionPage from './pages/ProjectProductionPage/ProjectProductionPage'

// 鐢熶骇绠＄悊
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

// 椤圭洰绌洪棿鏂板椤甸潰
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

// 椤圭洰淇℃伅椤甸潰
import ProjectInfoPage from './pages/ProjectInfoPage/ProjectInfoPage'

// 鏀舵璁″垝椤甸潰
import CollectionPlanPage from './pages/CollectionPlanPage/CollectionPlanPage'

// 鐢熶骇绔嬮」鍚戝
import ProductionSetupWizard from './pages/ProductionSetupWizard/ProductionSetupWizard'

// 工时与质量管理
import TimesheetPage from './pages/TimesheetPage/TimesheetPage'
import TimesheetApprovalPage from './pages/TimesheetApprovalPage/TimesheetApprovalPage'
import QualityPage from './pages/QualityPage/QualityPage'
import QualityDocumentsPage from './pages/QualityDocumentsPage/QualityDocumentsPage'

// 宸ヤ綔鎶ュ憡
import WorkReportWritePage from './pages/WorkReportWritePage/WorkReportWritePage'
import WorkReportViewPage from './pages/WorkReportViewPage/WorkReportViewPage'
import ReportsWritePage from './pages/ReportsWritePage/ReportsWritePage'
import ReportsViewPage from './pages/ReportsViewPage/ReportsViewPage'

// 鐢熶骇绠＄悊鐙珛椤甸潰
import ProductionBasicInfoPage from './pages/ProductionBasicInfoPage/ProductionBasicInfoPage'
import ProductionMilestonePlanPage from './pages/ProductionMilestonePlanPage/ProductionMilestonePlanPage'
import ProductionLaborBudgetPage from './pages/ProductionLaborBudgetPage/ProductionLaborBudgetPage'
import ProductionProcurementBudgetPage from './pages/ProductionProcurementBudgetPage/ProductionProcurementBudgetPage'
import ProductionExpenseBudgetPage from './pages/ProductionExpenseBudgetPage/ProductionExpenseBudgetPage'
import ProductionProfitLossPage from './pages/ProductionProfitLossPage/ProductionProfitLossPage'

// 椤圭洰瑙勮寖鏍囧噯
import ProjectStandardsPage from './pages/ProjectStandardsPage/ProjectStandardsPage'
import ProjectCategoryPage from './pages/ProjectCategoryPage/ProjectCategoryPage'
import EmployeeLevelPage from './pages/EmployeeLevelPage/EmployeeLevelPage'
import WBSMilestonePage from './pages/WBSMilestonePage/WBSMilestonePage'
import CostItemPage from './pages/CostItemPage/CostItemPage'
import ProfitRatePage from './pages/ProfitRatePage/ProfitRatePage'
import ModuleEmptyPage from './pages/ModuleEmptyPage/ModuleEmptyPage'

// 鍩虹璁剧疆
import SettingsUsersPage from './pages/SettingsUsersPage/SettingsUsersPage'
import SettingsRolesPage from './pages/SettingsRolesPage/SettingsRolesPage'
import SettingsWorkflowPage from './pages/SettingsWorkflowPage/SettingsWorkflowPage'
import SettingsDictionaryPage from './pages/SettingsDictionaryPage/SettingsDictionaryPage'
import DepartmentPage from './pages/DepartmentPage/DepartmentPage'
import EmployeePage from './pages/EmployeePage/EmployeePage'
import MaterialPage from './pages/MaterialPage/MaterialPage'
import CustomerPage from './pages/CustomerPage/CustomerPage'

// 鍥炬爣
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

// 404椤甸潰
import NotFound from './pages/NotFound/NotFound'

const LegacyOpportunityRedirect = () => {
  const { id } = useParams()
  return <Navigate to={`/planning/opportunity/${id}`} replace />
}

const LegacyContractRedirect = () => {
  const { id } = useParams()
  return <Navigate to={`/planning/contracts/${id}`} replace />
}

function App() {
  return (
    <RoleProvider>
      <Router>
        <Routes>
          {/* 涓诲竷灞€ */}
          <Route element={<MainLayout />}>
            {/* 宸ヤ綔鍙伴椤?*/}
            <Route index element={<WorkplacePage />} />
          
          {/* 鏃ч攢鍞叆鍙ｉ噸瀹氬悜鍒扮瓥鍒掔鐞?*/}
          <Route path="/sales" element={<Navigate to="/planning/opportunity" replace />} />
          <Route path="/sales/opportunity" element={<Navigate to="/planning/opportunity" replace />} />
          <Route path="/sales/opportunity/create" element={<Navigate to="/planning/opportunity/create" replace />} />
          <Route path="/sales/opportunity/:id" element={<LegacyOpportunityRedirect />} />

          <Route path="/planning-stage" element={<Navigate to="/planning-stage/opportunities" replace />} />
          <Route path="/planning-stage/clues" element={<Navigate to="/planning-stage/opportunities" replace />} />
          <Route path="/planning-stage/opportunities" element={<PlanningStageSimpleListPage type="opportunities" />} />
          <Route path="/planning-stage/opportunities/:id" element={<PlanningStageSimpleListPage type="opportunities" />} />
          <Route path="/planning-stage/projects" element={<PlanningStageProjectListPage />} />
          <Route path="/planning-stage/projects/create" element={<PlanningStageProjectCreatePage />} />
          <Route path="/planning-stage/projects/:id/*" element={<PlanningStageProjectSpacePage />} />
          <Route path="/planning-stage/tracking" element={<PlanningStageSimpleListPage type="tracking" />} />
          <Route path="/planning-stage/bidding" element={<PlanningStageSimpleListPage type="bidding" />} />
          <Route path="/planning-stage/contracts" element={<PlanningStageSimpleListPage type="contracts" />} />
          <Route path="/planning-stage/contracts/:id" element={<PlanningStageSimpleListPage type="contracts" />} />

          {/* 绛栧垝绠＄悊 - 椤圭洰鍒楄〃 */}
          <Route path="/planning" element={
            <ModuleEmptyPage
              moduleName="绛栧垝绠＄悊"
              menuItems={[
                { path: '/planning/opportunity', label: '线索/商机', icon: BriefcaseIcon },
                { path: '/planning/projects', label: '策划项目列表', icon: BriefcaseIcon },
                { path: '/bidding/projects', label: '投标管理', icon: FileTextIcon },
                { path: '/planning/contracts/ledger', label: '合同管理', icon: FileTextIcon },
              ]}
            />
          } />
          <Route path="/planning/opportunity" element={<OpportunityPage />} />
          <Route path="/planning/opportunity/create" element={<OpportunityFormPage />} />
          <Route path="/planning/opportunity/monthly-reports" element={<OpportunityMonthlyReportListPage />} />
          <Route path="/planning/opportunity/monthly-reports/:id" element={<OpportunityMonthlyReportDetailPage />} />
          <Route path="/planning/opportunity/:id" element={<OpportunityFormPage />} />
          <Route path="/planning/projects" element={<PlanningProjectListPage />} />
          <Route path="/planning/tracking" element={<Navigate to="/planning/tracking/list" replace />} />
          <Route path="/planning/tracking/list" element={<PlanningTrackingListPage />} />
          <Route path="/planning/tracking/:id" element={<PlanningTrackingDetailPage />} />
          <Route path="/planning/projects/create" element={<PlanningProjectDetailPage />} />
          <Route path="/bidding" element={<BiddingProjectPage />} />
          <Route path="/bidding/projects" element={<BiddingProjectPage />} />
          <Route path="/bidding/planning" element={<BiddingProjectPage />} />
          <Route path="/bidding/approval" element={<BiddingProjectPage />} />
          <Route path="/bidding/file-approval" element={<BiddingProjectPage />} />
          <Route path="/bidding/result" element={<BiddingProjectPage />} />
          <Route path="/bidding/projects/create" element={<BiddingProjectPage />} />
          <Route path="/bidding/projects/:id" element={<BiddingProjectPage />} />
          <Route path="/planning/contracts" element={<ContractManagementPage />} />
          <Route path="/planning/contracts/ledger" element={<ContractManagementPage />} />
          <Route path="/planning/contracts/change" element={<ContractManagementPage />} />
          <Route path="/planning/contracts/billing" element={<ContractManagementPage />} />
          <Route path="/planning/contracts/payment" element={<ContractManagementPage />} />
          <Route path="/planning/contracts/revenue" element={<ContractManagementPage />} />
          <Route path="/planning/contracts/create" element={<ContractManagementPage />} />
          <Route path="/planning/contracts/:id" element={<ContractManagementPage />} />
          <Route path="/contracts" element={<Navigate to="/planning/contracts/ledger" replace />} />
          <Route path="/contracts/ledger" element={<Navigate to="/planning/contracts/ledger" replace />} />
          <Route path="/contracts/change" element={<Navigate to="/planning/contracts/change" replace />} />
          <Route path="/contracts/billing" element={<Navigate to="/planning/contracts/billing" replace />} />
          <Route path="/contracts/payment" element={<Navigate to="/planning/contracts/payment" replace />} />
          <Route path="/contracts/revenue" element={<Navigate to="/planning/contracts/revenue" replace />} />
          <Route path="/contracts/create" element={<Navigate to="/planning/contracts/create" replace />} />
          <Route path="/contracts/:id" element={<LegacyContractRedirect />} />

          {/* 浜や粯绠＄悊 - 椤圭洰鍒楄〃 */}
          <Route path="/delivery" element={
            <ModuleEmptyPage
              moduleName="浜や粯绠＄悊"
              menuItems={[
                { path: '/delivery/projects', label: '浜や粯椤圭洰鍒楄〃', icon: FolderKanbanIcon },
              ]}
            />
          } />
          <Route path="/delivery/projects" element={<ProjectListPage />} />

          {/* 鐢熶骇绔嬮」鍚戝 */}
          <Route path="/delivery/setup-wizard" element={<ProductionSetupWizard />} />
          
          {/* 璐ㄩ噺绠＄悊 */}
          <Route path="/quality" element={<QualityPage />} />
          <Route path="/quality/documents" element={<QualityDocumentsPage />} />
          
          {/* 宸ユ椂绠＄悊 */}
          <Route path="/timesheet" element={<TimesheetPage />} />
          <Route path="/timesheet/entry" element={<TimesheetPage />} />
          <Route path="/timesheet/approval" element={<TimesheetApprovalPage />} />
          
          {/* 鐙珛宸ヤ綔鎶ュ憡璺敱 */}
          <Route path="/reports/write" element={<ReportsWritePage />} />
          <Route path="/reports/view" element={<ReportsViewPage />} />
          
          {/* 鐢熶骇绠＄悊鐙珛璺敱 */}
          <Route path="/production/basic-info" element={<ProductionBasicInfoPage />} />
          <Route path="/production/milestone-plan" element={<ProductionMilestonePlanPage />} />
          <Route path="/production/labor-budget" element={<ProductionLaborBudgetPage />} />
          <Route path="/production/procurement-budget" element={<ProductionProcurementBudgetPage />} />
          <Route path="/production/expense-budget" element={<ProductionExpenseBudgetPage />} />
          <Route path="/production/profit-loss" element={<ProductionProfitLossPage />} />
          
          {/* 椤圭洰瑙勮寖鏍囧噯 */}
          <Route path="/standards" element={
            <ModuleEmptyPage
              moduleName="椤圭洰瑙勮寖鏍囧噯"
              menuItems={[
                { path: '/standards/project-categories', label: '椤圭洰鍒嗙被', icon: FolderKanbanIcon },
                { path: '/standards/milestone-templates', label: 'WBS里程碑', icon: FileTextIcon },
                { path: '/standards/employee-levels', label: '宸ユ椂鎴愭湰', icon: UserIcon },
                { path: '/standards/cost-items', label: '鎴愭湰椤圭洰', icon: TagIcon },
                { path: '/standards/profit-rates', label: '标准毛利率', icon: TrendingUpIcon },
              ]}
            />
          } />
          <Route path="/standards/wbs" element={<ProjectStandardsPage />} />
          <Route path="/standards/project-categories" element={<ProjectCategoryPage />} />
          <Route path="/standards/employee-levels" element={<EmployeeLevelPage />} />
          <Route path="/standards/milestone-templates" element={<WBSMilestonePage />} />
          <Route path="/standards/wbs-milestones" element={<WBSMilestonePage />} />
          <Route path="/standards/cost-items" element={<CostItemPage />} />
          <Route path="/standards/profit-rates" element={<ProfitRatePage />} />

          {/* 鍩虹璁剧疆 */}
          <Route path="/settings" element={
            <ModuleEmptyPage
              moduleName="鍩虹璁剧疆"
              menuItems={[
                { path: '/settings/departments', label: '閮ㄩ棬绠＄悊', icon: Building2Icon },
                { path: '/settings/employees', label: '鍛樺伐绠＄悊', icon: UsersIcon },
                { path: '/settings/materials', label: '鐗╂枡绠＄悊', icon: PackageIcon },
                { path: '/settings/customers', label: '瀹㈡埛绠＄悊', icon: UserIcon },
                { path: '/settings/users', label: '鐢ㄦ埛绠＄悊', icon: UsersIcon },
                { path: '/settings/roles', label: '瑙掕壊鏉冮檺', icon: TagIcon },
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
          
          {/* 浜や粯椤圭洰绌洪棿 - 浣跨敤宓屽璺敱鍜屽竷灞€缁勪欢 */}
          <Route path="/delivery/projects/:id" element={<DeliveryProjectLayout />}>
            <Route index element={<ProjectOverviewPage />} />
            <Route path="overview" element={<ProjectOverviewPage />} />
            <Route path="overview/dashboard" element={<ProjectOverviewPage />} />
            <Route path="production" element={<ProjectProductionPage />} />
            
            {/* 椤圭洰淇℃伅椤甸潰 - 鍚堝苟澶氫釜椤甸潰 */}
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
            
            {/* 鐢熶骇绠＄悊鏂板璺敱 */}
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
          
          {/* 绛栧垝椤圭洰绌洪棿 - 浣跨敤宓屽璺敱鍜屽竷灞€缁勪欢 */}
          <Route path="/planning/projects/:id" element={<PlanningProjectLayout />}>
            <Route index element={<PlanningProjectOverviewPage />} />
            <Route path="overview" element={<PlanningProjectOverviewPage />} />
            <Route path="detail" element={<PlanningProjectDetailPage />} />
            <Route path="planning" element={<Navigate to="detail?tab=basic-info" replace />} />
            <Route path="tasks" element={<PlanningTaskPage />} />
            <Route path="milestone-plan" element={<PlanningMilestonePlanPage />} />
            <Route path="progress-tracking" element={<PlanningProgressTrackingPage />} />
            <Route path="documents" element={<PlanningQualityDocumentPage />} />
            <Route path="budget" element={<PlanningBudgetPage />} />
            <Route path="bidding" element={<BiddingProjectPage />} />
            <Route path="contracts" element={<ContractManagementPage />} />
            <Route path="transfer" element={<PlanningTransferPage />} />
            <Route path="logs" element={<PlanningOperationLogPage />} />
            <Route path="value-allocation" element={<ValueAllocationFormPage />} />
            <Route path="quality/documents" element={<PlanningQualityDocumentPage />} />
            <Route path="timesheet/entry" element={<PlanningTimesheetEntryPage />} />
            <Route path="timesheet/approval" element={<PlanningTimesheetApprovalPage />} />
            <Route path="reports/write" element={<WorkReportWritePage />} />
            <Route path="reports/view" element={<WorkReportViewPage />} />
          </Route>
        </Route>
        
        {/* 404椤甸潰 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  </RoleProvider>
  )
}

export default App

