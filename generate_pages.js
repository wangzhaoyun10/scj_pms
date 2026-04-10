const fs = require('fs');
const path = require('path');

// 需要创建的页面列表
const pages = [
  'OpportunityPage',
  'CustomerPage',
  'PlanningProjectListPage',
  'PlanningProjectOverviewPage',
  'ProjectPlanningPage',
  'ProjectBidPage',
  'PlanningQualityDocumentPage',
  'PlanningTimesheetEntryPage',
  'PlanningTimesheetApprovalPage',
  'PlanningWorkReportPage',
  'ProjectListPage',
  'ProjectOverviewPage',
  'ProjectProductionPage',
  'ProjectFinancePage',
  'ProjectBasicInfoPage',
  'ProjectMilestonePlanPage',
  'ProjectLaborBudgetPage',
  'ProjectProcurementBudgetPage',
  'ProjectExpenseBudgetPage',
  'ProjectProfitLossPage',
  'ProjectDocumentPage',
  'TimesheetPage',
  'TimesheetApprovalPage',
  'QualityPage',
  'QualityDocumentsPage',
  'WorkReportWritePage',
  'WorkReportViewPage',
  'ReportsWritePage',
  'ReportsViewPage',
  'ProductionBasicInfoPage',
  'ProductionMilestonePlanPage',
  'ProductionLaborBudgetPage',
  'ProductionProcurementBudgetPage',
  'ProductionExpenseBudgetPage',
  'ProductionProfitLossPage',
  'ProjectTypeDefinitionPage',
  'ProjectStandardsPage',
  'SettingsUsersPage',
  'SettingsRolesPage',
  'SettingsWorkflowPage',
  'SettingsDictionaryPage',
];

const pageTemplate = (name) => `/**
 * ${name} - 简化版
 * 科技蓝主题
 */

import React from 'react';
import './${name}.css';

const ${name}: React.FC = () => {
  return (
    <div className="${name.toLowerCase()}">
      <div className="page-header">
        <h1 className="page-title">${name.replace(/Page/g, '')}</h1>
      </div>
      <div className="page-content">
        <p>页面内容正在开发中...</p>
      </div>
    </div>
  );
};

export default ${name};
`;

const cssTemplate = (name) => `.${name.toLowerCase()} {
  width: 100%;
  height: 100%;
}

.page-header {
  margin-bottom: 24px;
}

.page-title {
  font-size: 24px;
  font-weight: 600;
  color: var(--color-text-primary);
}

.page-content {
  padding: 24px;
  background: var(--color-bg-primary);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
}
`;

// 创建页面
pages.forEach(pageName => {
  const dirPath = path.join(__dirname, 'client/src/pages', pageName);
  const tsxPath = path.join(dirPath, `${pageName}.tsx`);
  const cssPath = path.join(dirPath, `${pageName}.css`);
  
  // 创建目录
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
  
  // 创建TSX文件
  if (!fs.existsSync(tsxPath)) {
    fs.writeFileSync(tsxPath, pageTemplate(pageName));
    console.log(`✓ Created ${tsxPath}`);
  }
  
  // 创建CSS文件
  if (!fs.existsSync(cssPath)) {
    fs.writeFileSync(cssPath, cssTemplate(pageName));
    console.log(`✓ Created ${cssPath}`);
  }
});

console.log('\n✅ All pages created successfully!');
