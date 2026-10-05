
import React from 'react';
import { Home, Users, CheckCircle, Activity, Plus } from 'lucide-react';
import { MOCK_CAMPS } from '../constants';

const Camps: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Relief Camps</h1>
          <p className="text-slate-500">Manage shelter capacity and onsite facilities.</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-xl flex items-center gap-2 font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all">
          <Plus size={20} /> Create New Camp
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {MOCK_CAMPS.map(camp => {
          const occupancyRate = Math.round((camp.occupancy / camp.capacity) * 100);
          return (
            <div key={camp.id} className="glass-panel p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-all relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                 <Home size={120} />
              </div>
              
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900">{camp.name}</h3>
                    <p className="text-slate-500 flex items-center gap-1.5 font-medium">
                      <Activity size={14} /> {camp.location}
                    </p>
                  </div>
                  <div className={`px-4 py-1.5 rounded-full text-sm font-bold ${
                    occupancyRate > 90 ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
                  }`}>
                    {occupancyRate}% Full
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-8 mb-8">
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Occupancy</p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-bold text-slate-900">{camp.occupancy}</span>
                      <span className="text-slate-400 font-medium">/ {camp.capacity}</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-100 rounded-full mt-2 overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-1000 ${occupancyRate > 90 ? 'bg-red-500' : 'bg-blue-600'}`} 
                        style={{ width: `${occupancyRate}%` }}
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Active Facilities</p>
                    <div className="flex flex-wrap gap-2 mt-2">
                       {camp.facilities.map(f => (
                         <div key={f} className="flex items-center gap-1 bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs font-bold">
                           <CheckCircle size={10} /> {f}
                         </div>
                       ))}
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                   <button className="flex-1 bg-slate-900 text-white py-3 rounded-xl font-bold hover:bg-slate-800 transition-colors">
                     Manage Volunteers
                   </button>
                   <button className="px-6 border border-slate-200 py-3 rounded-xl font-bold text-slate-700 hover:bg-slate-50 transition-colors">
                     View Logs
                   </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Camps;
