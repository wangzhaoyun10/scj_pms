/**
 * 带有树状导航的页面布局组件
 * 用于基础数据管理页面，左侧显示树状导航，右侧显示内容
 */

import React from 'react';
import TreeNavigation from '@/components/TreeNavigation/TreeNavigation';
import { TreeNode } from '@/data/treeData';
import './TreeLayout.css';

interface TreeLayoutProps {
  title: string;
  treeData: TreeNode[];
  selectedNodeId?: string;
  onNodeSelect?: (node: TreeNode) => void;
  treeTitle?: string;
  children: React.ReactNode;
  actionButton?: React.ReactNode;
}

const TreeLayout: React.FC<TreeLayoutProps> = ({
  title,
  treeData,
  selectedNodeId,
  onNodeSelect,
  treeTitle = '分类',
  children,
  actionButton,
}) => {
  return (
    <div className="tree-layout">
      {/* 页面标题栏 */}
      <div className="tree-layout-header">
        <h1 className="tree-layout-title">{title}</h1>
        {actionButton && <div className="tree-layout-actions">{actionButton}</div>}
      </div>

      {/* 主要内容区域 */}
      <div className="tree-layout-main">
        {/* 左侧树状导航 */}
        <div className="tree-layout-sidebar">
          <TreeNavigation
            data={treeData}
            selectedId={selectedNodeId}
            onSelect={onNodeSelect}
            title={treeTitle}
          />
        </div>

        {/* 右侧内容区域 */}
        <div className="tree-layout-content">
          <div className="tree-layout-content-inner">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TreeLayout;
