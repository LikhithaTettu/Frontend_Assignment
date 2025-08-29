import DenseAppBar from '../../components/navBar';
import { Outlet } from 'react-router-dom';

import { Route, Routes, Link } from 'react-router-dom';

export function Dashboard() {
  return (
    <div>
      <DenseAppBar />
      <Outlet />
    </div>
  );
}

export default Dashboard;
