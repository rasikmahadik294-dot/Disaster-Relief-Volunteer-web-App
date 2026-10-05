
import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  MapPin, 
  Users, 
  Package, 
  LifeBuoy, 
  LogOut,
  ChevronRight,
  Shield,
  Activity,
  User
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar: React.FC = () => {
  const { logout, user } = useAuth();
  const isAdmin = user?.role === 'Admin';

  const adminItems = [
    { icon: <LayoutDashboard size={20} />, label: 'Command Center', path: '/admin' },
    { icon: <MapPin size={20} />, label: 'Affected Areas', path: '/admin/areas' },
    { icon: <Users size={20} />, label: 'Personnel', path: '/admin/volunteers' },
    { icon: <Package size={20} />, label: 'Logistics', path: '/admin/resources' },
    { icon: <LifeBuoy size={20} />, label: 'Emergency Feed', path: '/admin/requests' },
  ];

  const volunteerItems = [
    { icon: <Activity size={20} />, label: 'Mission Center', path: '/admin' },
    { icon: <MapPin size={20} />, label: 'Field Map', path: '/admin/areas' },
  ];

  const navItems = isAdmin ? adminItems : volunteerItems;

  return (
    <div className="w-64 bg-slate-900 text-slate-300 h-screen sticky top-0 flex flex-col border-r border-slate-800 shrink-0">
      <div className="p-6">
        <h1 className="text-xl font-bold text-white flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
            <Shield size={20} />
          </div>
          ResQHub
        </h1>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/admin'}
            className={({ isActive }) => 
              `flex items-center justify-between px-3 py-2.5 rounded-xl transition-all duration-200 group ${
                isActive 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' 
                  : 'hover:bg-slate-800 hover:text-white'
              }`
            }
          >
            <div className="flex items-center gap-3">
              {item.icon}
              <span className="font-semibold text-sm">{item.label}</span>
            </div>
            <ChevronRight size={14} className={`opacity-0 group-hover:opacity-100 transition-opacity`} />
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="bg-slate-800/50 rounded-2xl p-4 mb-4">
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Active Session</p>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-white">
              <User size={16} />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold text-white truncate">{user?.name}</p>
              <p className="text-[10px] text-blue-400 font-bold uppercase">{user?.role}</p>
            </div>
          </div>
        </div>
        <button 
          onClick={logout}
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl hover:bg-red-900/20 hover:text-red-400 transition-colors font-bold text-sm"
        >
          <LogOut size={20} />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
