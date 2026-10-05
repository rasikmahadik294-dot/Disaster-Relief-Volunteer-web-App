
import React from 'react';
import { useAuth } from '../context/AuthContext';
import AdminDashboard from './AdminDashboard';
import VolunteerDashboard from './VolunteerDashboard';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const isAdmin = user?.role === 'Admin';

  // Completely separate UI based on role
  if (isAdmin) {
    return <AdminDashboard />;
  }

  return <VolunteerDashboard />;
};

export default Dashboard;
