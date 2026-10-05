import socket from "../services/socket";
import React, { useState, useEffect } from 'react';
import { 
  AlertTriangle, Users, Package, TrendingUp, Cpu, RefreshCw, 
  Target, ShieldCheck, User, Activity, CheckCircle2, Clock
} from 'lucide-react';
import StatsCard from '../components/StatsCard';
import { useData } from '../context/DataContext';
import { getReliefInsights } from '../services/gemini';
import { Link } from 'react-router-dom';


const AdminDashboard: React.FC = () => {
  const { areas, resources, volunteers, requests } = useData();

  // 🔥 NEW STATE (REAL-TIME DATA)
  const [liveRequests, setLiveRequests] = useState(requests);

  const [aiInsight, setAiInsight] = useState<string>("Initializing strategic analysis...");
  const [loadingAi, setLoadingAi] = useState(false);

  const fetchInsights = async () => {
    setLoadingAi(true);
    const insight = await getReliefInsights(areas, resources);
    setAiInsight(insight || "System ready for deployment.");
    setLoadingAi(false);
  };

  useEffect(() => {
    fetchInsights();
  }, [areas, resources]);

  // 🔥 REAL-TIME SOCKET LISTENERS (IMPORTANT PART)
  useEffect(() => {
    // New SOS
    socket.on("new_sos", (data) => {
      setLiveRequests(prev => [data, ...prev]);
    });

    // Status update
    socket.on("status_updated", (data) => {
      setLiveRequests(prev =>
        prev.map(item =>
          item.id === data.requestId
            ? { ...item, status: data.status }
            : item
        )
      );
    });

    // Task assigned
    socket.on("task_assigned", (data) => {
      setLiveRequests(prev =>
        prev.map(item =>
          item.id === data.requestId
            ? { ...item, volunteerId: data.volunteerId, status: "Assigned" }
            : item
        )
      );
    });

    return () => {
      socket.off("new_sos");
      socket.off("status_updated");
      socket.off("task_assigned");
    };
  }, []);

  // 🔥 USE LIVE DATA INSTEAD OF STATIC
  const recentRequests = liveRequests.filter(r => r.status === 'Pending').slice(0, 3);
  const activeMissions = liveRequests.filter(r => r.status === 'Active');
  const completedMissions = liveRequests.filter(r => r.status === 'Resolved');

  const totalSupplyUnits = resources.reduce((acc, r) => acc + r.available, 0);

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Command Center</h1>
          <p className="text-slate-500 font-medium">Global operational overview and real-time response grid.</p>
        </div>
        <div className="flex gap-4 w-full md:w-auto">
          <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-2xl border border-slate-100 shadow-sm flex-1 md:flex-none">
             <Activity className="text-blue-600 animate-pulse" size={20} />
             <span className="font-bold text-slate-900">{volunteers.length} Active Personnel</span>
          </div>
          <button 
            onClick={fetchInsights}
            className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-xl hover:bg-blue-600 transition-all font-bold shadow-lg"
          >
            <RefreshCw size={18} className={loadingAi ? 'animate-spin' : ''} />
            Recalculate Strategics
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard 
          label="Impact Zones" 
          value={areas.length} 
          icon={<AlertTriangle size={24} />} 
          color="bg-red-500"
          trend="Real-time"
          trendType="down"
        />
        <StatsCard 
          label="Field Personnel" 
          value={volunteers.length} 
          icon={<Users size={24} />} 
          color="bg-blue-500"
          trend={`${Math.round((volunteers.filter(v => v.availability === 'Assigned').length / volunteers.length) * 100 || 0)}% Busy`}
          trendType="up"
        />
        <StatsCard 
          label="Global Stock" 
          value={`${(totalSupplyUnits / 1000).toFixed(1)}k Units`} 
          icon={<Package size={24} />} 
          color="bg-amber-500"
        />
        <StatsCard 
          label="Active SOS Signals" 
          value={liveRequests.filter(r => r.status === 'Pending').length} 
          icon={<TrendingUp size={24} />} 
          color="bg-emerald-500"
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 space-y-8">
           <div className="glass-panel p-8 rounded-[40px] bg-white border border-slate-100">
              <div className="flex justify-between items-center mb-8">
                 <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
                   <Target size={20} className="text-red-500" /> Critical SOS Feed
                 </h3>
                 <Link to="/admin/requests" className="text-blue-600 font-bold text-sm bg-blue-50 px-3 py-1 rounded-full">Explore All</Link>
              </div>
              <div className="space-y-4">
                 {recentRequests.length === 0 ? (
                   <div className="p-10 text-center bg-slate-50 rounded-3xl border border-dashed border-slate-200">
                      <p className="font-bold text-slate-400 uppercase tracking-widest text-xs">No pending emergency signals</p>
                   </div>
                 ) : (
                   recentRequests.map(req => (
                     <div key={req.id} className="p-5 bg-white border border-slate-200 rounded-3xl flex items-center justify-between group hover:border-red-200 transition-all hover:shadow-xl hover:shadow-red-50 animate-in slide-in-from-left-4 duration-300">
                       <div className="flex items-center gap-4 min-w-0">
                         <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border shrink-0 ${req.urgency === 'Critical' ? 'bg-red-50 text-red-600 border-red-100' : 'bg-orange-50 text-orange-600 border-orange-100'}`}>
                           <AlertTriangle size={20} className={req.urgency === 'Critical' ? 'animate-pulse' : ''} />
                         </div>
                         <div className="min-w-0">
                           <h4 className="font-bold text-slate-900 truncate">{req.description}</h4>
                           <p className="text-xs text-slate-500 font-medium truncate flex items-center gap-2">
                             <User size={12} className="text-blue-600" /> {req.victimName} • {req.location}
                           </p>
                         </div>
                       </div>
                       <Link to="/admin/requests" className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-blue-600 transition-all">
                         Respond
                       </Link>
                     </div>
                   ))
                 )}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;