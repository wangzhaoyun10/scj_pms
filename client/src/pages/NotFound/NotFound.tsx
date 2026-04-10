/**
 * 404页面
 */

import React from 'react';
import { HomeIcon } from 'lucide-react';
import './NotFound.css';

const NotFound: React.FC = () => {
  return (
    <div className="not-found-page">
      <div className="not-found-content">
        <h1 className="error-code">404</h1>
        <h2 className="error-title">页面未找到</h2>
        <p className="error-description">抱歉，您访问的页面不存在</p>
        <button 
          className="btn-primary"
          onClick={() => window.location.href = '/'}
        >
          <HomeIcon className="w-4 h-4 mr-2" />
          返回首页
        </button>
      </div>
    </div>
  );
};

export default NotFound;