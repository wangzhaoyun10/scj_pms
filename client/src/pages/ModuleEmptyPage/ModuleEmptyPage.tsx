/**
 * 模块空状态页面
 * 当用户访问模块根路径时显示，引导用户选择左侧菜单
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FileTextIcon, ChevronRightIcon } from 'lucide-react';
import './ModuleEmptyPage.css';

interface ModuleEmptyPageProps {
  moduleName: string;
  menuItems: { path: string; label: string; icon: React.ComponentType }[];
}

const ModuleEmptyPage: React.FC<ModuleEmptyPageProps> = ({ moduleName, menuItems }) => {
  const navigate = useNavigate();

  return (
    <div className="module-empty-page">
      <div className="empty-content">
        <div className="empty-icon">
          <FileTextIcon className="w-16 h-16" />
        </div>
        <h2 className="empty-title">{moduleName}</h2>
        <p className="empty-description">请从左侧菜单选择要管理的页面</p>

        <div className="menu-cards">
          {menuItems.map((item, index) => (
            <div key={index} className="menu-card" onClick={() => navigate(item.path)}>
              <div className="card-icon">
                <item.icon className="w-8 h-8" />
              </div>
              <div className="card-content">
                <h3 className="card-title">{item.label}</h3>
                <p className="card-description">点击进入{item.label}页面</p>
              </div>
              <ChevronRightIcon className="card-arrow" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ModuleEmptyPage;
