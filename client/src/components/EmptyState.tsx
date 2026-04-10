/**
 * 空状态组件
 * 用于无数据时的友好提示
 */

import React from 'react';
import { Inbox } from 'lucide-react';

interface EmptyStateProps {
  message?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
}

const EmptyState: React.FC<EmptyStateProps> = ({
  message = '暂无数据',
  icon,
  action,
}) => {
  return (
    <div className="empty-state">
      {icon || <Inbox className="empty-icon" />}
      <p>{message}</p>
      {action && <div style={{ marginTop: '16px' }}>{action}</div>}
    </div>
  );
};

export default EmptyState;
