import React from 'react';
import VolunteerSidebar from '../components/Sidebar';

const VolunteerLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen flex bg-slate-50">
      
      {/* 🔵 BLUE SIDEBAR */}
      <VolunteerSidebar />

      {/* MAIN CONTENT */}
      <main className="flex-1 p-6 md:p-10">
        {children}
      </main>
    </div>
  );
};

export default VolunteerLayout;
