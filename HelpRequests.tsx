
import React, { useEffect, useState } from 'react';
import { LifeBuoy, MapPin, Clock, CheckCircle, AlertCircle, ArrowRight, User, ChevronDown, X, Phone, Activity } from 'lucide-react';
import { useData } from '../context/DataContext';
import ChatButton from '../components/ChatButton';

const HelpRequests: React.FC = () => {
  const { requests, volunteers, updateRequestStatus, assignTask, fetchSuggestedVolunteers } = useData();
  const [assigningId, setAssigningId] = useState<string | null>(null);
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [suggestionError, setSuggestionError] = useState<string | null>(null);

  useEffect(() => {
    if (!assigningId) {
      setSuggestions([]);
      setSuggestionError(null);
      return;
    }

    fetchSuggestedVolunteers(Number(assigningId))
      .then((data) => {
        setSuggestions(data.suggestions || []);
      })
      .catch((err) => {
        console.error('Suggestion fetch failed', err);
        setSuggestionError('Unable to load smart assignment suggestions.');
      });
  }, [assigningId, fetchSuggestedVolunteers]);

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'Critical': return 'bg-red-100 text-red-600 border-red-200';
      case 'High': return 'bg-orange-100 text-orange-600 border-orange-200';
      default: return 'bg-blue-100 text-blue-600 border-blue-200';
    }
  };

  // Only show volunteers who are currently available for assignment
  const availableVolunteers = volunteers.filter(v => v.availability === 'Available');

  return (
    <div className="space-y-6">
       <div className="flex justify-between items-center">
         <div>
            <h1 className="text-2xl font-bold text-slate-900">Emergency Signals</h1>
            <p className="text-slate-500">Coordinate rapid response to community help signals.</p>
         </div>
         <div className="flex gap-4 items-center">
            <div className="flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-lg">
               <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
               <span className="text-xs font-bold text-slate-600 uppercase tracking-widest">{requests.filter(r => r.status === 'Pending').length} Pending</span>
            </div>
         </div>
       </div>

       {requests.length === 0 ? (
         <div className="glass-panel p-20 text-center rounded-3xl border-2 border-dashed border-slate-200 bg-white/50">
            <LifeBuoy size={64} className="mx-auto text-slate-300 mb-6" />
            <h3 className="text-xl font-bold text-slate-800">Operational Calm</h3>
            <p className="text-slate-500 mt-2">All emergency requests have been triaged and resolved.</p>
         </div>
       ) : (
         <div className="space-y-4">
            {requests.map(req => {
              const assignedTo = volunteers.find(v => v.id === req.volunteerId);
              const isCurrentlyAssigning = assigningId === req.id;
              
              return (
                <div 
                  key={req.id} 
                  className={`glass-panel p-6 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-all bg-white flex flex-col md:flex-row gap-6 items-start md:items-center relative ${isCurrentlyAssigning ? 'z-40 ring-2 ring-blue-500/20' : 'z-10'}`}
                >
                   <div className={`shrink-0 p-4 rounded-2xl flex items-center justify-center ${getUrgencyColor(req.urgency)} border`}>
                      <AlertCircle size={28} />
                   </div>
                   
                   <div className="flex-1 space-y-2 min-w-0">
                      <div className="flex items-center gap-3">
                         <h3 className="font-bold text-lg text-slate-900 truncate">{req.description}</h3>
                         <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${getUrgencyColor(req.urgency)}`}>
                           {req.urgency}
                         </span>
                         {req.status === 'Assigned' && (
                           <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-amber-100 text-amber-700 border border-amber-200">
                             Assignment Pending
                           </span>
                         )}
                      </div>
                      <div className="flex flex-wrap gap-6">
                         <div className="flex items-center gap-1.5 text-blue-600 text-sm font-extrabold uppercase tracking-tight">
                            <User size={16} /> {req.victimName || 'Unknown Victim'}
                         </div>
                         <div className="flex items-center gap-1.5 text-slate-600 text-sm font-bold bg-slate-50 px-2 py-0.5 rounded-lg">
                            <Phone size={14} className="text-blue-500" /> {req.victimPhone || 'No contact'}
                         </div>
                         <div className="flex items-center gap-1.5 text-slate-500 text-sm font-medium">
                            <MapPin size={16} className="text-slate-400" /> {req.location}
                         </div>
                         <div className="flex items-center gap-1.5 text-slate-500 text-sm font-medium">
                            <Clock size={16} className="text-slate-400" /> {new Date(req.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                         </div>
                         {assignedTo && (
                           <div className="flex items-center gap-1.5 text-indigo-600 text-sm font-bold bg-indigo-50 px-3 py-0.5 rounded-full">
                             Personnel: {assignedTo.name}
                           </div>
                         )}
                      </div>
                      {(req.volunteerNote || req.completionNote) && (
                        <div className="pt-2 space-y-1">
                          {req.volunteerNote && <p className="text-xs text-slate-400 italic">" {req.volunteerNote} "</p>}
                          {req.completionNote && <p className="text-xs text-emerald-600 font-bold">Completion Report: {req.completionNote}</p>}
                        </div>
                      )}
                   </div>

                   <div className="flex gap-2 w-full md:w-auto relative">
                      {req.status === 'Pending' ? (
                        <div className="relative w-full md:w-auto">
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              setAssigningId(isCurrentlyAssigning ? null : req.id);
                            }}
                            className={`w-full md:flex-none px-6 py-3 rounded-xl font-bold text-sm transition-all shadow-lg flex items-center justify-center gap-2 ${isCurrentlyAssigning ? 'bg-blue-600 text-white' : 'bg-slate-900 text-white hover:bg-slate-800'}`}
                          >
                            Assign Task <ChevronDown size={16} className={`transition-transform ${isCurrentlyAssigning ? 'rotate-180' : ''}`} />
                          </button>
                          
                          {isCurrentlyAssigning && (
                            <div className="absolute top-full right-0 mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-slate-200 py-3 z-50 animate-in fade-in slide-in-from-top-2">
                               <div className="px-5 py-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-50 mb-2 flex justify-between items-center">
                                 <span>Smart Match Suggestions</span>
                                 <button onClick={() => setAssigningId(null)}><X size={12}/></button>
                               </div>
                               <div className="px-4 pb-3">
                                  <button
                                    onClick={() => {
                                      if (suggestions.length > 0) {
                                        assignTask(Number(req.id), Number(suggestions[0].id));
                                        setAssigningId(null);
                                      }
                                    }}
                                    disabled={!suggestions.length}
                                    className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-900 text-white px-4 py-2 text-sm font-bold hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600"
                                  >
                                    Auto assign best match
                                    <ArrowRight size={14} />
                                  </button>
                                  {suggestionError && (
                                    <p className="mt-2 text-xs text-rose-500">{suggestionError}</p>
                                  )}
                               </div>
                               <div className="max-h-72 overflow-y-auto px-2">
                                 {suggestions.length > 0 ? (
                                   suggestions.map((suggestion) => (
                                     <button
                                       key={suggestion.id}
                                       onClick={() => {
                                         assignTask(Number(req.id), Number(suggestion.id));
                                         setAssigningId(null);
                                       }}
                                       className="w-full text-left px-4 py-3 text-sm font-bold rounded-xl transition-all hover:bg-blue-50 flex flex-col gap-2 mb-2 border border-slate-100"
                                     >
                                       <div className="flex items-center justify-between gap-2">
                                         <div>
                                           <p className="truncate text-slate-900">{suggestion.name}</p>
                                           <p className="text-[11px] text-slate-500">{suggestion.location || 'Location unknown'}</p>
                                         </div>
                                         <span className="text-[10px] uppercase font-black px-2 py-1 rounded-full bg-emerald-100 text-emerald-700">Score {suggestion.score}</span>
                                       </div>
                                       <p className="text-[11px] text-slate-500">{suggestion.reason}</p>
                                     </button>
                                   ))
                                 ) : (
                                   <div className="p-4 text-center text-xs text-slate-400 font-bold italic">
                                     Loading smart assignment suggestions...
                                   </div>
                                 )}
                               </div>
                               <div className="mt-2 pt-2 border-t border-slate-50 px-5">
                                  <p className="text-[9px] text-slate-400 font-bold italic text-center leading-tight">Matches volunteers by location, availability, and skills.</p>
                               </div>
                            </div>
                          )}
                        </div>
                      ) : req.status === 'Assigned' ? (
                        <div className="flex gap-2">
                          <div className="bg-amber-50 text-amber-700 px-6 py-3 rounded-xl font-bold text-sm border border-amber-100 flex items-center gap-2">
                            <Clock size={16} className="animate-spin-slow" /> Pending acceptance
                          </div>
                          {assignedTo && (
                            <ChatButton
                              missionId={Number(req.id)}
                              currentUserId={6} // Admin user ID (Rasik)
                              currentUserName="Admin"
                              otherUserId={assignedTo.id}
                              otherUserName={assignedTo.name}
                              className="px-4 py-3"
                            />
                          )}
                        </div>
                      ) : (
                        <div className="bg-emerald-50 text-emerald-700 px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 border border-emerald-100">
                           <CheckCircle size={16} /> Task Success
                        </div>
                      )}
                   </div>
                </div>
              );
            })}
         </div>
       )}
    </div>
  );
};

export default HelpRequests;
