
import React, { useState } from 'react';
import { MapPin, AlertCircle, CheckCircle2, MoreVertical, Plus, X, Eye, Trash2, Activity, ShieldAlert, Globe, Compass } from 'lucide-react';
import { useData } from '../context/DataContext';
import { AffectedArea } from '../types';

const AffectedAreas: React.FC = () => {
  const { areas, deleteArea } = useData();
  const [selectedArea, setSelectedArea] = useState<AffectedArea | null>(null);
  const [activeTab, setActiveTab] = useState<'list' | 'map'>('list');

  const handleAreaClick = (area: AffectedArea) => {
    setSelectedArea(area);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Affected Zones</h1>
          <p className="text-slate-500">Global status monitoring for active disaster impacts.</p>
        </div>
        <div className="flex bg-slate-200/50 p-1.5 rounded-2xl border border-slate-200 shadow-sm">
           <button 
             onClick={() => setActiveTab('list')}
             className={`px-5 py-2 text-xs font-bold uppercase tracking-wider rounded-xl transition-all ${activeTab === 'list' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
           >
             List View
           </button>
           <button 
             onClick={() => setActiveTab('map')}
             className={`px-5 py-2 text-xs font-bold uppercase tracking-wider rounded-xl transition-all ${activeTab === 'map' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
           >
             Telemetry Map
           </button>
        </div>
      </div>

      {activeTab === 'list' ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
          {areas.map(area => (
            <div key={area.id} className="glass-panel p-6 rounded-3xl shadow-sm border border-slate-200/60 hover:shadow-xl transition-all group bg-white relative overflow-hidden">
              <div className={`absolute top-0 left-0 w-1.5 h-full ${
                area.severity === 'Critical' ? 'bg-red-500' : 
                area.severity === 'High' ? 'bg-orange-500' : 'bg-yellow-500'
              }`} />
              
              <div className="flex justify-between items-start mb-4">
                <div className={`p-2.5 rounded-xl ${
                  area.severity === 'Critical' ? 'bg-red-50 text-red-600' : 
                  area.severity === 'High' ? 'bg-orange-50 text-orange-600' : 'bg-yellow-50 text-yellow-600'
                }`}>
                  <ShieldAlert size={20} />
                </div>
                <div className="flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                   <button onClick={() => handleAreaClick(area)} className="p-2 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-100 transition-colors"><Eye size={18} /></button>
                   <button onClick={() => deleteArea(area.id)} className="p-2 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-colors"><Trash2 size={18} /></button>
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{area.name}</h3>
              <p className="text-slate-500 text-sm flex items-center gap-1.5 mt-1 font-medium">
                <MapPin size={14} className="text-blue-500" /> {area.location}
              </p>

              <div className="mt-6 space-y-3.5">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Impact Type</span>
                  <span className="px-3 py-1 bg-slate-100 rounded-lg text-xs font-bold text-slate-700">{area.impact}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Zone Status</span>
                  <span className={`flex items-center gap-1.5 text-xs font-bold ${
                    area.status === 'Resolved' ? 'text-green-600' : 'text-blue-600'
                  }`}>
                    <div className={`w-2 h-2 rounded-full ${area.status === 'Resolved' ? 'bg-green-500' : 'bg-blue-500'}`} />
                    {area.status}
                  </span>
                </div>
              </div>

              <div className="mt-8 flex gap-2">
                <button 
                  onClick={() => handleAreaClick(area)}
                  className="flex-1 bg-slate-900 text-white text-sm font-bold py-3 rounded-2xl hover:bg-slate-800 transition-all shadow-md group-hover:shadow-blue-100"
                >
                  View Map & Details
                </button>
              </div>
            </div>
          ))}
          <button className="border-3 border-dashed border-slate-200 rounded-3xl p-8 flex flex-col items-center justify-center gap-4 hover:border-blue-400 hover:bg-blue-50 transition-all text-slate-400 hover:text-blue-600 group">
             <div className="w-14 h-14 bg-slate-50 rounded-full flex items-center justify-center group-hover:bg-blue-100 shadow-sm transition-colors">
                <Plus size={28} />
             </div>
             <div className="text-center">
               <span className="font-bold text-lg block">Log New Area</span>
               <span className="text-xs font-medium text-slate-400">Add an active impact report</span>
             </div>
          </button>
        </div>
      ) : (
        <div className="glass-panel w-full h-[600px] rounded-[40px] overflow-hidden relative shadow-2xl bg-slate-900 border-4 border-white animate-in zoom-in duration-300">
          {/* Simulated High-Tech Map Background */}
          <div className="absolute inset-0 bg-[#0f172a]">
             <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
             <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 via-transparent to-purple-500/10" />
             {/* Grid lines */}
             <div className="absolute inset-0" style={{backgroundImage: 'linear-gradient(#ffffff05 1px, transparent 1px), linear-gradient(90deg, #ffffff05 1px, transparent 1px)', backgroundSize: '40px 40px'}} />
          </div>
          
          <div className="absolute top-8 left-8 z-10 bg-slate-900/80 backdrop-blur-xl p-6 rounded-[32px] border border-white/10 shadow-2xl space-y-4">
             <div className="flex items-center gap-2 mb-2">
                <Globe size={18} className="text-blue-400 animate-spin-slow" />
                <h4 className="text-sm font-bold text-white uppercase tracking-widest">Live Telemetry</h4>
             </div>
             <div className="space-y-3">
                <div className="flex items-center gap-3 text-xs font-bold text-slate-400">
                   <div className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]" /> Critical Severity
                </div>
                <div className="flex items-center gap-3 text-xs font-bold text-slate-400">
                   <div className="w-2.5 h-2.5 rounded-full bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.5)]" /> High Severity
                </div>
                <div className="flex items-center gap-3 text-xs font-bold text-slate-400">
                   <div className="w-2.5 h-2.5 rounded-full bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.5)]" /> Medium Severity
                </div>
             </div>
          </div>

          {areas.map((area, i) => {
            const topPos = 25 + (i * 15) % 50;
            const leftPos = 20 + (i * 22) % 60;
            return (
              <div 
                key={area.id} 
                className="absolute group cursor-pointer transform -translate-x-1/2 -translate-y-1/2 hover:z-20 transition-transform hover:scale-110"
                style={{ top: `${topPos}%`, left: `${leftPos}%` }}
                onClick={() => handleAreaClick(area)}
              >
                <div className="relative">
                  <div className={`w-12 h-12 rounded-full animate-ping opacity-20 absolute -inset-2 ${area.severity === 'Critical' ? 'bg-red-500' : area.severity === 'High' ? 'bg-orange-500' : 'bg-yellow-500'}`} />
                  <div className={`w-8 h-8 rounded-full shadow-[0_0_20px_rgba(0,0,0,0.5)] border-2 border-white/50 flex items-center justify-center transition-all ${area.severity === 'Critical' ? 'bg-red-500' : area.severity === 'High' ? 'bg-orange-500' : 'bg-yellow-500'}`}>
                     <Compass size={16} className="text-white" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Area Detail Modal with Real Map */}
      {selectedArea && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/80 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-6xl rounded-[40px] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.5)] overflow-hidden animate-in zoom-in slide-in-from-bottom-8 duration-400">
            <div className="flex flex-col md:flex-row h-[750px]">
              {/* Left: Real OpenStreetMap Integration */}
              <div className="md:w-3/5 bg-slate-100 relative group overflow-hidden border-r border-slate-100">
                 <iframe 
                   title="Area Map"
                   width="100%" 
                   height="100%" 
                   frameBorder="0" 
                   scrolling="no" 
                   marginHeight={0} 
                   marginWidth={0} 
                   src={`https://www.openstreetmap.org/export/embed.html?bbox=${selectedArea.lng - 0.01}%2C${selectedArea.lat - 0.01}%2C${selectedArea.lng + 0.01}%2C${selectedArea.lat + 0.01}&layer=mapnik&marker=${selectedArea.lat}%2C${selectedArea.lng}`}
                   className="grayscale-[0.5] contrast-[1.1]"
                 />
                 <div className="absolute top-8 left-8 flex items-center gap-3 pointer-events-none">
                    <div className={`p-4 rounded-2xl text-white shadow-2xl ${selectedArea.severity === 'Critical' ? 'bg-red-600' : 'bg-orange-500'}`}>
                       <ShieldAlert size={32} />
                    </div>
                    <div className="bg-white/80 backdrop-blur px-4 py-2 rounded-2xl shadow-lg border border-white">
                       <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-0.5">Tactical Ground View</p>
                       <h2 className="text-2xl font-extrabold text-slate-900">{selectedArea.name}</h2>
                    </div>
                 </div>

                 <div className="absolute bottom-8 left-8 bg-slate-900/90 backdrop-blur-xl text-white p-4 rounded-2xl border border-white/10 flex items-center gap-4">
                    <div className="flex flex-col">
                       <span className="text-[10px] font-black uppercase text-blue-400 tracking-widest">Lat / Lng</span>
                       <span className="text-sm font-bold font-mono">{selectedArea.lat}, {selectedArea.lng}</span>
                    </div>
                    <div className="w-px h-8 bg-white/10" />
                    <div className="flex flex-col">
                       <span className="text-[10px] font-black uppercase text-blue-400 tracking-widest">Status</span>
                       <span className="text-sm font-bold">{selectedArea.status}</span>
                    </div>
                 </div>
              </div>

              {/* Right: Data Section */}
              <div className="md:w-2/5 p-10 md:p-12 overflow-y-auto custom-scrollbar flex flex-col">
                <div className="flex justify-between items-start mb-10">
                   <div>
                      <div className="flex items-center gap-2 text-blue-600 font-extrabold text-xl mb-1">
                        <MapPin size={24} /> {selectedArea.location}
                      </div>
                      <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">Active Operations Center</p>
                   </div>
                   <button onClick={() => setSelectedArea(null)} className="w-12 h-12 bg-slate-100 text-slate-500 rounded-2xl flex items-center justify-center hover:bg-slate-200 transition-colors transform active:scale-90">
                     <X size={24} />
                   </button>
                </div>
                
                <div className="space-y-10 flex-1">
                  <div>
                    <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">Situation Analysis</h4>
                    <p className="text-slate-600 font-medium leading-relaxed text-lg">
                      Sector currently facing <span className="text-slate-900 font-bold">{selectedArea.impact.toLowerCase()}</span> risks. 
                      Strategic map indicates potential infrastructure bottleneck. Priority is on medical support and food distribution.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-6">
                    <div className="bg-slate-50 p-6 rounded-[32px] border border-slate-100">
                       <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Zone Severity Rating</p>
                       <div className="flex items-baseline gap-2 mb-2">
                          <span className={`text-4xl font-extrabold ${selectedArea.severity === 'Critical' ? 'text-red-600' : 'text-orange-500'}`}>{selectedArea.severity}</span>
                       </div>
                       <p className="text-xs text-slate-500">Immediate ground intervention required by specialized units.</p>
                    </div>
                  </div>
                </div>

                <div className="mt-12 flex flex-col gap-4 pt-8 border-t border-slate-100">
                   <button className="w-full bg-blue-600 text-white py-4 rounded-[20px] font-bold text-lg hover:bg-blue-700 transition-all shadow-2xl shadow-blue-200">
                     Deploy Rescue Units
                   </button>
                   <button onClick={() => setSelectedArea(null)} className="w-full text-slate-500 font-bold py-2 hover:text-slate-700 transition-colors">
                     Return to Command Center
                   </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AffectedAreas;
