/**
 * 待办列表组件
 */

import React from 'react';
import { Clock } from 'lucide-react';
import type { TodoListProps, TodoItem as TodoItemType, UrgencyLevel } from '@/types/workbench';
import Skeleton from '@/components/Skeleton';
import EmptyState from '@/components/EmptyState';
import './TodoList.css';

/**
 * 紧急程度标签组件
 */
const UrgencyBadge: React.FC<{ urgency: UrgencyLevel }> = ({ urgency }) => {
  const config = {
    high: { label: '紧急', className: 'tag-error' },
    medium: { label: '一般', className: 'tag-warning' },
    low: { label: '低', className: 'tag-normal' },
  };

  const { label, className } = config[urgency];
  return <span className={`tag ${className}`}>{label}</span>;
};

/**
 * 待办项组件
 */
const TodoItem: React.FC<{
  item: TodoItemType;
  onProcess?: (item: TodoItemType) => void;
}> = ({ item, onProcess }) => {
  const handleProcess = () => {
    if (onProcess) {
      onProcess(item);
    } else {
      // 默认处理逻辑：跳转到审批页面
      console.log('处理待办:', item.id);
    }
  };

  return (
    <div className="todo-item">
      <div className="todo-content">
        <div className="todo-header">
          <span className="todo-type">
            【{item.initiator}】的【{item.type}】需要您审批
          </span>
          <UrgencyBadge urgency={item.urgency} />
        </div>
        <p className="todo-description">{item.description}</p>
        {item.projectName && (
          <p className="todo-project">项目：{item.projectName}</p>
        )}
      </div>
      <div className="todo-actions">
        <div className="todo-info">
          <div className="todo-type-tag">{item.type}</div>
          <div className="todo-time-detail">
            <Clock className="w-3 h-3" />
            <span>{item.time}</span>
          </div>
          {item.amount && (
            <div className="todo-amount-detail">
              ￥{Math.floor(Number(item.amount) / 10000)}万元
            </div>
          )}
        </div>
        <button className="todo-process-btn" onClick={handleProcess}>
          处理
        </button>
      </div>
    </div>
  );
};

/**
 * 待办列表组件
 */
const TodoList: React.FC<TodoListProps> = ({ data, loading, onProcess }) => {
  if (loading) {
    return <Skeleton count={3} type="list" />;
  }

  if (!data || data.length === 0) {
    return <EmptyState message="暂无待办事项" />;
  }

  return (
    <div className="todo-list">
      {data.map((item) => (
        <TodoItem key={item.id} item={item} onProcess={onProcess} />
      ))}
    </div>
  );
};

export default TodoList;
