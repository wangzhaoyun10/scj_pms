/**
 * 数据字典页面
 * 标准列表界面：快捷搜索、过滤方案、分页
 * 保持左右分栏结构
 */

import React, { useState, useMemo } from 'react';
import {
  PlusIcon,
  SearchIcon,
  EditIcon,
  Trash2Icon,
  FolderIcon,
  ListIcon,
  FilterIcon,
  ChevronDownIcon,
  GripVerticalIcon,
} from 'lucide-react';
import Pagination from '@/components/common/Pagination/Pagination';
import './SettingsDictionaryPage.css';

// 字典分类数据
const dictionaryCategories = [
  { id: '1', code: 'PROJECT_TYPE', name: '项目类型', description: '项目所属类型分类', itemCount: 4 },
  { id: '2', code: 'CONTRACT_TYPE', name: '合同类型', description: '合同签订类型', itemCount: 5 },
  { id: '3', code: 'COST_TYPE', name: '成本类型', description: '成本核算类型', itemCount: 6 },
  { id: '4', code: 'OPPORTUNITY_STATUS', name: '商机状态', description: '销售商机生命周期状态', itemCount: 8 },
  { id: '5', code: 'PROJECT_STATUS', name: '项目状态', description: '项目执行状态', itemCount: 6 },
  { id: '6', code: 'WORK_TYPE', name: '工作类型', description: '工时填报工作类型', itemCount: 5 },
  { id: '7', code: 'DOC_TYPE', name: '文档类型', description: '项目文档分类', itemCount: 7 },
  { id: '8', code: 'PRIORITY', name: '优先级', description: '任务优先级等级', itemCount: 4 },
];

// 字典项数据（按分类）
const dictionaryItems: Record<string, Array<{
  id: string;
  code: string;
  name: string;
  sort: number;
  status: 'enabled' | 'disabled';
}>> = {
  '1': [
    { id: '1-1', code: 'SOFTWARE', name: '软件开发', sort: 1, status: 'enabled' },
    { id: '1-2', code: 'PLANNING', name: '规划咨询', sort: 2, status: 'enabled' },
    { id: '1-3', code: 'DESIGN', name: '工程设计', sort: 3, status: 'enabled' },
    { id: '1-4', code: 'RESEARCH', name: '科研课题', sort: 4, status: 'enabled' },
  ],
  '2': [
    { id: '2-1', code: 'SALES', name: '销售合同', sort: 1, status: 'enabled' },
    { id: '2-2', code: 'SERVICE', name: '服务合同', sort: 2, status: 'enabled' },
    { id: '2-3', code: 'FRAMEWORK', name: '框架协议', sort: 3, status: 'enabled' },
    { id: '2-4', code: 'SUPPLEMENT', name: '补充协议', sort: 4, status: 'enabled' },
    { id: '2-5', code: 'OTHER', name: '其他合同', sort: 5, status: 'disabled' },
  ],
  '3': [
    { id: '3-1', code: 'LABOR', name: '人工成本', sort: 1, status: 'enabled' },
    { id: '3-2', code: 'PROCUREMENT', name: '采购成本', sort: 2, status: 'enabled' },
    { id: '3-3', code: 'REIMBURSE', name: '报销成本', sort: 3, status: 'enabled' },
    { id: '3-4', code: 'OTHER', name: '其他成本', sort: 4, status: 'enabled' },
    { id: '3-5', code: 'OVERHEAD', name: '管理费用', sort: 5, status: 'enabled' },
    { id: '3-6', code: 'TRAVEL', name: '差旅费用', sort: 6, status: 'enabled' },
  ],
  '4': [
    { id: '4-1', code: 'LEADS', name: '线索', sort: 1, status: 'enabled' },
    { id: '4-2', code: 'OPPORTUNITY', name: '商机', sort: 2, status: 'enabled' },
    { id: '4-3', code: 'PLANNING', name: '方案策划', sort: 3, status: 'enabled' },
    { id: '4-4', code: 'BID_PLAN', name: '投标策划', sort: 4, status: 'enabled' },
    { id: '4-5', code: 'BID_EXEC', name: '投标执行', sort: 5, status: 'enabled' },
    { id: '4-6', code: 'CONTRACT', name: '合同阶段', sort: 6, status: 'enabled' },
    { id: '4-7', code: 'LOST', name: '丢单', sort: 7, status: 'enabled' },
    { id: '4-8', code: 'CLOSED', name: '关闭', sort: 8, status: 'enabled' },
  ],
  '5': [
    { id: '5-1', code: 'DRAFT', name: '草稿', sort: 1, status: 'enabled' },
    { id: '5-2', code: 'PENDING', name: '待启动', sort: 2, status: 'enabled' },
    { id: '5-3', code: 'IN_PROGRESS', name: '进行中', sort: 3, status: 'enabled' },
    { id: '5-4', code: 'PAUSED', name: '已暂停', sort: 4, status: 'enabled' },
    { id: '5-5', code: 'COMPLETED', name: '已完成', sort: 5, status: 'enabled' },
    { id: '5-6', code: 'CANCELLED', name: '已取消', sort: 6, status: 'enabled' },
  ],
  '6': [
    { id: '6-1', code: 'RND', name: '研发', sort: 1, status: 'enabled' },
    { id: '6-2', code: 'MEETING', name: '会议', sort: 2, status: 'enabled' },
    { id: '6-3', code: 'TRAVEL', name: '出差', sort: 3, status: 'enabled' },
    { id: '6-4', code: 'MANAGE', name: '管理', sort: 4, status: 'enabled' },
    { id: '6-5', code: 'TRAIN', name: '培训', sort: 5, status: 'enabled' },
  ],
  '7': [
    { id: '7-1', code: 'REQUIREMENT', name: '需求文档', sort: 1, status: 'enabled' },
    { id: '7-2', code: 'DESIGN', name: '设计文档', sort: 2, status: 'enabled' },
    { id: '7-3', code: 'CODE', name: '代码文档', sort: 3, status: 'enabled' },
    { id: '7-4', code: 'TEST', name: '测试文档', sort: 4, status: 'enabled' },
    { id: '7-5', code: 'DEPLOY', name: '部署文档', sort: 5, status: 'enabled' },
    { id: '7-6', code: 'OPERATION', name: '运维文档', sort: 6, status: 'enabled' },
    { id: '7-7', code: 'OTHER', name: '其他文档', sort: 7, status: 'enabled' },
  ],
  '8': [
    { id: '8-1', code: 'URGENT', name: '紧急', sort: 1, status: 'enabled' },
    { id: '8-2', code: 'HIGH', name: '高', sort: 2, status: 'enabled' },
    { id: '8-3', code: 'NORMAL', name: '中', sort: 3, status: 'enabled' },
    { id: '8-4', code: 'LOW', name: '低', sort: 4, status: 'enabled' },
  ],
};

const SettingsDictionaryPage: React.FC = () => {
  // 左侧分类状态
  const [selectedCategory, setSelectedCategory] = useState<string>('1');
  const [categorySearchText, setCategorySearchText] = useState('');
  const [categoryCurrentPage, setCategoryCurrentPage] = useState(1);
  const [categoryPageSize, setCategoryPageSize] = useState(5);

  // 右侧字典项状态
  const [itemSearchText, setItemSearchText] = useState('');
  const [itemStatusFilter, setItemStatusFilter] = useState('all');
  const [showItemFilterPanel, setShowItemFilterPanel] = useState(false);
  const [itemCurrentPage, setItemCurrentPage] = useState(1);
  const [itemPageSize, setItemPageSize] = useState(10);

  // 过滤分类
  const filteredCategories = useMemo(() => {
    return dictionaryCategories.filter(cat =>
      cat.name.includes(categorySearchText) || cat.code.includes(categorySearchText)
    );
  }, [categorySearchText]);

  // 分类分页
  const categoryTotalPages = Math.ceil(filteredCategories.length / categoryPageSize);
  const paginatedCategories = useMemo(() => {
    const start = (categoryCurrentPage - 1) * categoryPageSize;
    return filteredCategories.slice(start, start + categoryPageSize);
  }, [filteredCategories, categoryCurrentPage, categoryPageSize]);

  // 当前分类的字典项
  const currentItems = dictionaryItems[selectedCategory] || [];

  // 过滤字典项
  const filteredItems = useMemo(() => {
    return currentItems.filter(item => {
      const matchSearch = !itemSearchText ||
        item.code.toLowerCase().includes(itemSearchText.toLowerCase()) ||
        item.name.toLowerCase().includes(itemSearchText.toLowerCase());
      const matchStatus = itemStatusFilter === 'all' || item.status === itemStatusFilter;
      return matchSearch && matchStatus;
    });
  }, [currentItems, itemSearchText, itemStatusFilter]);

  // 字典项分页
  const itemTotalPages = Math.ceil(filteredItems.length / itemPageSize);
  const paginatedItems = useMemo(() => {
    const start = (itemCurrentPage - 1) * itemPageSize;
    return filteredItems.slice(start, start + itemPageSize);
  }, [filteredItems, itemCurrentPage, itemPageSize]);

  const selectedCategoryName = dictionaryCategories.find(c => c.id === selectedCategory)?.name || '';

  return (
    <div className="dictionary-page">
      {/* 页面头部 */}
      <div className="page-header">
        <h1 className="page-title">数据字典</h1>
        <p className="page-desc">管理系统枚举值和分类数据</p>
      </div>

      {/* 左右分栏布局 */}
      <div className="dictionary-layout">
        {/* 左侧：字典分类 */}
        <div className="category-panel">
          <div className="panel-header">
            <div className="panel-title">
              <FolderIcon className="w-5 h-5" />
              <span>字典分类</span>
            </div>
            <button className="btn-primary btn-sm">
              <PlusIcon className="w-4 h-4" />
              新增
            </button>
          </div>

          {/* 搜索 */}
          <div className="panel-search">
            <SearchIcon className="w-4 h-4" />
            <input
              type="text"
              placeholder="搜索字典..."
              value={categorySearchText}
              onChange={(e) => { setCategorySearchText(e.target.value); setCategoryCurrentPage(1); }}
            />
          </div>

          {/* 分类表格 */}
          <div className="panel-table">
            <table className="data-table">
              <thead>
                <tr>
                  <th>编码</th>
                  <th>名称</th>
                  <th>项数</th>
                  <th>操作</th>
                </tr>
              </thead>
              <tbody>
                {paginatedCategories.map(cat => (
                  <tr
                    key={cat.id}
                    className={cat.id === selectedCategory ? 'selected' : ''}
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      setItemCurrentPage(1);
                      setItemSearchText('');
                    }}
                  >
                    <td><code className="code-badge">{cat.code}</code></td>
                    <td>{cat.name}</td>
                    <td><span className="count-badge">{cat.itemCount}</span></td>
                    <td>
                      <div className="action-buttons">
                        <button className="btn-icon" onClick={(e) => { e.stopPropagation(); }} title="编辑">
                          <EditIcon className="w-4 h-4" />
                        </button>
                        <button className="btn-icon btn-danger" onClick={(e) => { e.stopPropagation(); }} title="删除">
                          <Trash2Icon className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 分类分页 */}
          <div className="panel-pagination">
            <Pagination
              currentPage={categoryCurrentPage}
              totalPages={categoryTotalPages}
              pageSize={categoryPageSize}
              totalItems={filteredCategories.length}
              onPageChange={setCategoryCurrentPage}
              onPageSizeChange={(size) => { setCategoryPageSize(size); setCategoryCurrentPage(1); }}
            />
          </div>
        </div>

        {/* 右侧：字典项管理 */}
        <div className="item-panel">
          <div className="panel-header">
            <div className="panel-title">
              <ListIcon className="w-5 h-5" />
              <span>{selectedCategoryName ? `${selectedCategoryName} - 字典项` : '字典项'}</span>
            </div>
            <button className="btn-primary btn-sm">
              <PlusIcon className="w-4 h-4" />
              新增
            </button>
          </div>

          {/* 工具栏 */}
          <div className="toolbar">
            <div className="toolbar-left">
              <div className="search-box">
                <SearchIcon className="w-4 h-4" />
                <input
                  type="text"
                  placeholder="搜索选项编码或名称..."
                  value={itemSearchText}
                  onChange={(e) => { setItemSearchText(e.target.value); setItemCurrentPage(1); }}
                />
              </div>
              <button
                className={`filter-btn ${showItemFilterPanel ? 'active' : ''}`}
                onClick={() => setShowItemFilterPanel(!showItemFilterPanel)}
              >
                <FilterIcon className="w-4 h-4" />
                <span>过滤</span>
                <ChevronDownIcon className="w-3 h-3" />
              </button>
            </div>
            <div className="toolbar-right">
              <span className="data-count">共 {filteredItems.length} 条</span>
            </div>
          </div>

          {/* 过滤面板 */}
          {showItemFilterPanel && (
            <div className="filter-panel">
              <div className="filter-item">
                <label>状态</label>
                <select
                  value={itemStatusFilter}
                  onChange={(e) => { setItemStatusFilter(e.target.value); setItemCurrentPage(1); }}
                >
                  <option value="all">全部</option>
                  <option value="enabled">启用</option>
                  <option value="disabled">禁用</option>
                </select>
              </div>
              <button
                className="reset-btn"
                onClick={() => { setItemStatusFilter('all'); setItemSearchText(''); setItemCurrentPage(1); }}
              >
                重置
              </button>
            </div>
          )}

          {/* 字典项表格 */}
          <div className="panel-table">
            <table className="data-table">
              <thead>
                <tr>
                  <th>排序</th>
                  <th>选项编码</th>
                  <th>选项名称</th>
                  <th>状态</th>
                  <th>操作</th>
                </tr>
              </thead>
              <tbody>
                {paginatedItems.length === 0 ? (
                  <tr><td colSpan={5} className="empty-cell">暂无数据</td></tr>
                ) : (
                  paginatedItems.map(item => (
                    <tr key={item.id}>
                      <td>
                        <div className="sort-cell">
                          <GripVerticalIcon className="w-4 h-4" />
                          <span>{item.sort}</span>
                        </div>
                      </td>
                      <td><code className="code-badge">{item.code}</code></td>
                      <td>{item.name}</td>
                      <td>
                        <span className={`status-badge ${item.status}`}>
                          {item.status === 'enabled' ? '启用' : '禁用'}
                        </span>
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button className="btn-icon" title="编辑">
                            <EditIcon className="w-4 h-4" />
                          </button>
                          <button className="btn-icon btn-danger" title="删除">
                            <Trash2Icon className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* 字典项分页 */}
          <div className="panel-pagination">
            <Pagination
              currentPage={itemCurrentPage}
              totalPages={itemTotalPages}
              pageSize={itemPageSize}
              totalItems={filteredItems.length}
              onPageChange={setItemCurrentPage}
              onPageSizeChange={(size) => { setItemPageSize(size); setItemCurrentPage(1); }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsDictionaryPage;
