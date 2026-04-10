/**
 * 骨架屏组件
 * 用于数据加载时的占位展示
 */

import React from 'react';

interface SkeletonProps {
  count?: number;
  type?: 'card' | 'list' | 'chart';
}

const Skeleton: React.FC<SkeletonProps> = ({ count = 3, type = 'list' }) => {
  if (type === 'card') {
    return (
      <div className="project-grid">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="card skeleton-card">
            <div className="skeleton-line" style={{ width: '60%', height: '20px' }}></div>
            <div className="skeleton-line" style={{ width: '100%', height: '12px' }}></div>
            <div className="skeleton-line" style={{ width: '80%', height: '12px' }}></div>
            <div className="skeleton-line" style={{ width: '90%', height: '12px' }}></div>
          </div>
        ))}
      </div>
    );
  }

  if (type === 'chart') {
    return (
      <div className="skeleton">
        <div className="stats-grid">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="stat-card">
              <div className="skeleton-line" style={{ width: '40%', height: '14px' }}></div>
              <div className="skeleton-line" style={{ width: '60%', height: '32px', marginTop: '8px' }}></div>
            </div>
          ))}
        </div>
        <div className="skeleton-line" style={{ width: '100%', height: '300px', marginTop: '16px' }}></div>
      </div>
    );
  }

  return (
    <div className="skeleton">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="skeleton-item">
          <div className="skeleton-line"></div>
          <div className="skeleton-line short"></div>
        </div>
      ))}
    </div>
  );
};

export default Skeleton;
