/**
 * 策划项目空间布局组件
 */

import React from 'react';
import { Outlet } from 'react-router-dom';

const PlanningProjectLayout = () => {
  return (
    <div style={{
      width: '100%',
      minHeight: 'calc(100vh - 60px)',
      padding: '24px',
      maxWidth: '1600px',
      margin: '0 auto'
    }}>
      <Outlet />
    </div>
  );
};

export default PlanningProjectLayout;