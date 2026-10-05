
import React, { useState } from 'react';
import { Users, Search, Mail, Phone, MapPin, Briefcase, ChevronDown, Check, X, AlertCircle, User } from 'lucide-react';
import { useData } from '../context/DataContext';
import { Volunteer } from '../types';

const Volunteers: React.FC = () => {
  const { volunteers, areas, assignVolunteer } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [assigningId, setAssigningId] = useState<string | null>(null);

  const filteredVolunteers = volunteers.filter(v => 
    v.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    v.skills.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleAssign = (volId: string, areaId: string | undefined) => {
    assignVolunteer(volId, areaId);
    setAssigningId(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Field Personnel</h1>
          <p className="text-slate-500">Monitor and coordinate active volunteer assignments.</p>
        </div>
        <div className="flex items-center gap-2 bg-white border border-slate-200 p-2 rounded-2xl w-full md:w-auto shadow-sm">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Search agents..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 w-full md:w-72 bg-transparent focus:outline-none text-sm font-medium"
            />
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
        {filteredVolunteers.map(vol => {
          const assignedArea = areas.find(a => a.id === vol.assignedAreaId);
          
          return (
            <div key={vol.id} className="glass-panel p-7 rounded-[32px] shadow-sm border border-slate-200/60 hover:border-blue-300 transition-all hover:shadow-2xl flex flex-col group bg-white relative">
              <div className="flex items-center gap-5 mb-8">
                <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 border border-slate-200 group-hover:bg-blue-50 transition-colors">
                  <User size={32} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl font-bold text-slate-900 leading-tight truncate">{vol.name}</h3>
                  <div className="flex items-center gap-1.5 text-slate-400 text-sm font-medium mt-1 truncate">
                    <MapPin size={14} className="text-blue-500" /> {vol.location}
                  </div>
                </div>
              </div>

              <div className="space-y-6 flex-1">
                <div className="flex gap-2">
                   <span className={`text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full border ${
                    vol.availability === 'Available' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-blue-50 text-blue-700 border-blue-200'
                  }`}>
                    {vol.availability}
                  </span>
                </div>

                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-3 tracking-[0.2em]">Expertise</p>
                  <div className="flex flex-wrap gap-2">
                    {vol.skills.map(skill => (
                      <span key={skill} className="px-3 py-1.5 bg-slate-50 text-slate-700 text-xs font-bold rounded-xl border border-slate-100">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="relative">
                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-3 tracking-[0.2em]">Assignment</p>
                  {vol.assignedAreaId ? (
                    <div className="p-4 bg-blue-600 rounded-2xl shadow-lg shadow-blue-100 flex items-center gap-4 relative group/area">
                       <div className="p-2.5 bg-white/20 rounded-xl text-white">
                         <Briefcase size={22} />
                       </div>
                       <div className="flex-1 min-w-0">
                         <p className="text-white font-bold text-sm leading-tight truncate">{assignedArea?.name || 'Assigned Zone'}</p>
                         <p className="text-blue-100 text-[11px] font-medium mt-0.5 uppercase tracking-wider">Active Mission</p>
                       </div>
                       <button 
                         onClick={() => handleAssign(vol.id, undefined)}
                         className="absolute right-3 top-3 p-1.5 text-white/50 hover:text-white transition-colors"
                       >
                         <X size={16} />
                       </button>
                    </div>
                  ) : (
                    <div className="p-4 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 flex items-center gap-4 text-slate-400 font-bold text-sm">
                      <div className="p-2.5 bg-slate-200/50 rounded-xl">
                        <AlertCircle size={22} />
                      </div>
                      <span>Standby</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 flex justify-between items-center">
                <div className="flex gap-2">
                  <button className="w-10 h-10 rounded-xl bg-slate-50 text-slate-500 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all">
                    <Phone size={18} />
                  </button>
                  <button className="w-10 h-10 rounded-xl bg-slate-50 text-slate-500 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all">
                    <Mail size={18} />
                  </button>
                </div>

                <div className="relative">
                  <button 
                    onClick={() => setAssigningId(assigningId === vol.id ? null : vol.id)}
                    className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-2xl text-sm font-bold hover:bg-blue-600 transition-all shadow-lg active:scale-95"
                  >
                    {vol.assignedAreaId ? 'Reassign' : 'Deploy'} <ChevronDown size={16} className={`transition-transform duration-300 ${assigningId === vol.id ? 'rotate-180' : ''}`} />
                  </button>

                  {assigningId === vol.id && (
                    <div className="absolute bottom-full right-0 mb-4 w-64 bg-white rounded-[24px] shadow-2xl border border-slate-100 py-3 z-30">
                       <div className="px-5 py-2 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] border-b border-slate-50 mb-2">Target Zone</div>
                       <div className="max-h-60 overflow-y-auto custom-scrollbar px-2">
                         {areas.map(area => (
                           <button 
                             key={area.id}
                             onClick={() => handleAssign(vol.id, area.id)}
                             className={`w-full text-left px-4 py-3 text-sm font-bold rounded-xl transition-all flex items-center justify-between mb-1 ${
                               vol.assignedAreaId === area.id ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50'
                             }`}
                           >
                             <span className="truncate">{area.name}</span>
                             {vol.assignedAreaId === area.id && <Check size={16} className="text-blue-600" />}
                           </button>
                         ))}
                       </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Volunteers;
