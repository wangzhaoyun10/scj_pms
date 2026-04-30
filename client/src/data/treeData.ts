/**
 * 树状导航的模拟数据
 */

import { FolderIcon, FileIcon, Building2Icon, UserIcon, PackageIcon, TagIcon, TrendingUpIcon } from 'lucide-react';

export interface TreeNode {
  id: string;
  name: string;
  children?: TreeNode[];
  icon?: React.ComponentType<{ className?: string }>;
  type?: 'folder' | 'file';
  data?: any;
}

// 项目分类树状数据 - 根据数据库预设
// 工程设计已从综合咨询子类提升为独立大类，排第二
export const projectCategoryTreeData: TreeNode[] = [
  {
    id: '1',
    name: '综合咨询',
    icon: FolderIcon,
    type: 'folder',
    children: [
      { id: '2', name: '规划类', icon: FileIcon, type: 'file' },
      { id: '4', name: '全过程咨询类', icon: FileIcon, type: 'file' },
      { id: '5', name: '数字化咨询类', icon: FileIcon, type: 'file' },
    ],
  },
  {
    id: '3',
    name: '工程设计',
    icon: FolderIcon,
    type: 'folder',
  },
  {
    id: '6',
    name: '智慧基建',
    icon: FolderIcon,
    type: 'folder',
    children: [
      { id: '7', name: '软件开发类', icon: FileIcon, type: 'file' },
      { id: '8', name: '工程类', icon: FileIcon, type: 'file' },
      { id: '9', name: '货物类', icon: FileIcon, type: 'file' },
      { id: '10', name: '运营/运维类', icon: FileIcon, type: 'file' },
    ],
  },
  {
    id: '11',
    name: '科研研发',
    icon: FolderIcon,
    type: 'folder',
    children: [
      { id: '12', name: '科研类', icon: FileIcon, type: 'file' },
      { id: '13', name: '研发类', icon: FileIcon, type: 'file' },
      { id: '14', name: '内部项目', icon: FileIcon, type: 'file' },
    ],
  },
];

// 物料类别树状数据
export const materialCategoryTreeData: TreeNode[] = [
  {
    id: 'material-1',
    name: '电子设备',
    icon: PackageIcon,
    type: 'folder',
    children: [
      {
        id: 'material-1-1',
        name: '计算机设备',
        icon: FolderIcon,
        type: 'folder',
        children: [
          { id: 'material-1-1-1', name: '台式电脑', icon: FileIcon, type: 'file' },
          { id: 'material-1-1-2', name: '笔记本电脑', icon: FileIcon, type: 'file' },
          { id: 'material-1-1-3', name: '服务器', icon: FileIcon, type: 'file' },
        ],
      },
      {
        id: 'material-1-2',
        name: '网络设备',
        icon: FolderIcon,
        type: 'folder',
        children: [
          { id: 'material-1-2-1', name: '路由器', icon: FileIcon, type: 'file' },
          { id: 'material-1-2-2', name: '交换机', icon: FileIcon, type: 'file' },
          { id: 'material-1-2-3', name: '防火墙', icon: FileIcon, type: 'file' },
        ],
      },
    ],
  },
  {
    id: 'material-2',
    name: '办公耗材',
    icon: PackageIcon,
    type: 'folder',
    children: [
      { id: 'material-2-1', name: '纸张', icon: FileIcon, type: 'file' },
      { id: 'material-2-2', name: '墨盒', icon: FileIcon, type: 'file' },
      { id: 'material-2-3', name: '文具', icon: FileIcon, type: 'file' },
    ],
  },
  {
    id: 'material-3',
    name: '建筑材料',
    icon: PackageIcon,
    type: 'folder',
    children: [
      { id: 'material-3-1', name: '钢材', icon: FileIcon, type: 'file' },
      { id: 'material-3-2', name: '水泥', icon: FileIcon, type: 'file' },
      { id: 'material-3-3', name: '砂石', icon: FileIcon, type: 'file' },
    ],
  },
];

// 部门树状数据
export const departmentTreeData: TreeNode[] = [
  {
    id: 'dept-1',
    name: '公司总部',
    icon: Building2Icon,
    type: 'folder',
    children: [
      {
        id: 'dept-1-1',
        name: '研发中心',
        icon: Building2Icon,
        type: 'folder',
        children: [
          { id: 'dept-1-1-1', name: '软件开发部', icon: Building2Icon, type: 'folder' },
          { id: 'dept-1-1-2', name: '测试部', icon: Building2Icon, type: 'folder' },
          { id: 'dept-1-1-3', name: '运维部', icon: Building2Icon, type: 'folder' },
        ],
      },
      {
        id: 'dept-1-2',
        name: '市场中心',
        icon: Building2Icon,
        type: 'folder',
        children: [
          { id: 'dept-1-2-1', name: '销售部', icon: Building2Icon, type: 'folder' },
          { id: 'dept-1-2-2', name: '市场部', icon: Building2Icon, type: 'folder' },
          { id: 'dept-1-2-3', name: '客服部', icon: Building2Icon, type: 'folder' },
        ],
      },
      {
        id: 'dept-1-3',
        name: '运营中心',
        icon: Building2Icon,
        type: 'folder',
        children: [
          { id: 'dept-1-3-1', name: '项目管理部', icon: Building2Icon, type: 'folder' },
          { id: 'dept-1-3-2', name: '质量管理部', icon: Building2Icon, type: 'folder' },
          { id: 'dept-1-3-3', name: '人力资源部', icon: Building2Icon, type: 'folder' },
        ],
      },
    ],
  },
  {
    id: 'dept-2',
    name: '深圳分公司',
    icon: Building2Icon,
    type: 'folder',
    children: [
      { id: 'dept-2-1', name: '项目部A', icon: Building2Icon, type: 'folder' },
      { id: 'dept-2-2', name: '项目部B', icon: Building2Icon, type: 'folder' },
    ],
  },
  {
    id: 'dept-3',
    name: '上海分公司',
    icon: Building2Icon,
    type: 'folder',
    children: [
      { id: 'dept-3-1', name: '项目部C', icon: Building2Icon, type: 'folder' },
      { id: 'dept-3-2', name: '项目部D', icon: Building2Icon, type: 'folder' },
    ],
  },
];

// 成本项目树状数据
export const costItemTreeData: TreeNode[] = [
  {
    id: 'cost-1',
    name: '人工成本',
    icon: TagIcon,
    type: 'folder',
    children: [
      { id: 'cost-1-1', name: '项目经理', icon: FileIcon, type: 'file' },
      { id: 'cost-1-2', name: '系统分析师', icon: FileIcon, type: 'file' },
      { id: 'cost-1-3', name: '软件工程师', icon: FileIcon, type: 'file' },
      { id: 'cost-1-4', name: '测试工程师', icon: FileIcon, type: 'file' },
    ],
  },
  {
    id: 'cost-2',
    name: '费用成本',
    icon: TagIcon,
    type: 'folder',
    children: [
      { id: 'cost-2-1', name: '差旅费', icon: FileIcon, type: 'file' },
      { id: 'cost-2-2', name: '招待费', icon: FileIcon, type: 'file' },
      { id: 'cost-2-3', name: '办公费', icon: FileIcon, type: 'file' },
    ],
  },
  {
    id: 'cost-3',
    name: '采购成本',
    icon: TagIcon,
    type: 'folder',
    children: [
      { id: 'cost-3-1', name: '设备采购', icon: FileIcon, type: 'file' },
      { id: 'cost-3-2', name: '软件采购', icon: FileIcon, type: 'file' },
      { id: 'cost-3-3', name: '服务采购', icon: FileIcon, type: 'file' },
    ],
  },
];

// 工时成本树状数据
export const employeeLevelTreeData: TreeNode[] = [
  {
    id: 'level-1',
    name: '管理层',
    icon: UserIcon,
    type: 'folder',
    children: [
      { id: 'level-1-1', name: '总经理', icon: FileIcon, type: 'file' },
      { id: 'level-1-2', name: '副总经理', icon: FileIcon, type: 'file' },
      { id: 'level-1-3', name: '部门经理', icon: FileIcon, type: 'file' },
    ],
  },
  {
    id: 'level-2',
    name: '技术层',
    icon: UserIcon,
    type: 'folder',
    children: [
      { id: 'level-2-1', name: '技术总监', icon: FileIcon, type: 'file' },
      { id: 'level-2-2', name: '架构师', icon: FileIcon, type: 'file' },
      { id: 'level-2-3', name: '高级工程师', icon: FileIcon, type: 'file' },
      { id: 'level-2-4', name: '中级工程师', icon: FileIcon, type: 'file' },
      { id: 'level-2-5', name: '初级工程师', icon: FileIcon, type: 'file' },
    ],
  },
  {
    id: 'level-3',
    name: '执行层',
    icon: UserIcon,
    type: 'folder',
    children: [
      { id: 'level-3-1', name: '项目经理', icon: FileIcon, type: 'file' },
      { id: 'level-3-2', name: '业务分析师', icon: FileIcon, type: 'file' },
      { id: 'level-3-3', name: '测试工程师', icon: FileIcon, type: 'file' },
    ],
  },
];

// 标准毛利率树状数据（使用项目分类）
export const profitRateTreeData: TreeNode[] = projectCategoryTreeData.map(node => ({
  ...node,
  children: node.children?.map(child => ({
    ...child,
    children: child.children?.map(grandchild => ({
      ...grandchild,
      icon: TrendingUpIcon,
    })),
  })),
}));
