/**
 * 通用树状导航组件
 * 用于显示层级数据的树状结构
 */

import React, { useState } from 'react';
import { ChevronRightIcon, ChevronDownIcon, FolderIcon, FileIcon } from 'lucide-react';
import { TreeNode } from '@/data/treeData';
import './TreeNavigation.css';

interface TreeNavigationProps {
  data: TreeNode[];
  selectedId?: string;
  onSelect?: (node: TreeNode) => void;
  title?: string;
}

const TreeNavigation: React.FC<TreeNavigationProps> = ({
  data,
  selectedId,
  onSelect,
  title,
}) => {
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(new Set());

  const toggleExpand = (nodeId: string) => {
    const newExpanded = new Set(expandedNodes);
    if (newExpanded.has(nodeId)) {
      newExpanded.delete(nodeId);
    } else {
      newExpanded.add(nodeId);
    }
    setExpandedNodes(newExpanded);
  };

  const handleNodeClick = (node: TreeNode) => {
    if (node.children && node.children.length > 0) {
      toggleExpand(node.id);
    }
    if (onSelect) {
      onSelect(node);
    }
  };

  const renderTree = (nodes: TreeNode[], level: number = 0): React.ReactNode => {
    return nodes.map((node) => {
      const hasChildren = node.children && node.children.length > 0;
      const isExpanded = expandedNodes.has(node.id);
      const isSelected = selectedId === node.id;
      const Icon = node.icon || (hasChildren ? FolderIcon : FileIcon);

      return (
        <div key={node.id} className="tree-node">
          <div
            className={`tree-node-content ${isSelected ? 'selected' : ''}`}
            style={{ paddingLeft: `${level * 20 + 12}px` }}
            onClick={() => handleNodeClick(node)}
          >
            {hasChildren && (
              <span className="tree-expand-icon">
                {isExpanded ? (
                  <ChevronDownIcon className="w-4 h-4" />
                ) : (
                  <ChevronRightIcon className="w-4 h-4" />
                )}
              </span>
            )}
            {!hasChildren && <span className="tree-expand-placeholder" />}
            <Icon className={`w-4 h-4 ${node.type === 'folder' ? 'folder-icon' : 'file-icon'}`} />
            <span className="tree-node-label">{node.name}</span>
          </div>
          {hasChildren && isExpanded && (
            <div className="tree-children">
              {renderTree(node.children!, level + 1)}
            </div>
          )}
        </div>
      );
    });
  };

  return (
    <div className="tree-navigation">
      {title && <div className="tree-title">{title}</div>}
      <div className="tree-content">
        {renderTree(data)}
      </div>
    </div>
  );
};

export default TreeNavigation;
