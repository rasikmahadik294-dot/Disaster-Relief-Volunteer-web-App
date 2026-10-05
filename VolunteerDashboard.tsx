

import React, { useState, useEffect } from 'react';
import { 
  Activity, Clock, MapPin, CheckCircle2, AlertCircle, 
  User, Save, Loader2, Save as SaveIcon, LifeBuoy
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import ChatButton from '../components/ChatButton';

const SKILLS_OPTIONS = [
  'First Aid', 'Medical Professional', 'Heavy Lifting', 'Search & Rescue', 
  'Cooking', 'Driving (Heavy Vehicles)', 'Psychological Support', 'Logistics', 
  'Technical Support', 'Language Translation'
];

const VolunteerDashboard: React.FC = () => {
  const { user } = useAuth();
  const { requests, updateRequestStatus, respondToTask, claimRequest, volunteers, updateVolunteer, registerVolunteer } = useData();
  const [acceptingId, setAcceptingId] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'missions' | 'profile'>('missions');
  const [missionSubTab, setMissionSubTab] = useState<'my-tasks' | 'broadcasts'>('my-tasks');
  const [isOnline, setIsOnline] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [declineNote, setDeclineNote] = useState('');
  const [isDeclining, setIsDeclining] = useState<string | null>(null);
  const [completionNotes, setCompletionNotes] = useState<Record<string, string>>({});

  const foundVolunteer = volunteers.find(
  v => v.id === Number(user?.id)
);
  const volunteerId = Number(foundVolunteer?.id || user?.id);

  const volunteerInfo = foundVolunteer || {
    id: user?.id || '',
    name: user?.name || 'Volunteer Lead',
    email: user?.email || '',
    phone: '',
    location: '',
    skills: [] as string[]
  };

  const [profileForm, setProfileForm] = useState(volunteerInfo);

  useEffect(() => {
    if (foundVolunteer) setProfileForm(foundVolunteer);
  }, [volunteers, user?.id, user?.email]);

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      if (foundVolunteer) updateVolunteer(foundVolunteer.id, profileForm);
      else registerVolunteer({ name: profileForm.name, email: profileForm.email, phone: profileForm.phone, location: profileForm.location, skills: profileForm.skills });
      setIsSaving(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    }, 800);
    console.log("UPDATE CLICKED");
console.log("FOUND VOLUNTEER:", foundVolunteer);
console.log("PROFILE FORM:", profileForm);

  };

  const toggleSkill = (skill: string) => {
    setProfileForm(prev => ({
      ...prev,
      skills: prev.skills.includes(skill) ? prev.skills.filter(s => s !== skill) : [...prev.skills, skill]
    }));
  };
  

  const pendingAssignments = [];

  const myActiveMissions = requests.filter(
  r =>
    r.volunteerId === volunteerId &&
    (r.status === 'Active' || r.status === 'Assigned')
);

  const availableSignals = requests.filter(
  r =>
    r.status === 'Assigned' &&
    Number(r.volunteerId) === volunteerId
);

  const handleCompleteTask = (missionId: string) => {
    const note = completionNotes[missionId] || 'Task completed successfully.';
    updateRequestStatus(missionId, 'Completed', note);

  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in slide-in-from-bottom-6 duration-700">
      {/* Profile Summary Header */}
      <div className={`p-8 rounded-[40px] shadow-2xl transition-all duration-500 ${isOnline ? 'bg-blue-600 text-white shadow-blue-200' : 'bg-slate-100 text-slate-500 shadow-none'}`}>
        <div className="flex justify-between items-start mb-6">
           <div>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] mb-1 opacity-70">Field Personnel Profile</p>
              <h1 className="text-3xl font-black">{profileForm.name}</h1>
           </div>
           <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/20">
              <User size={32} />
           </div>
        </div>
        
        <div className="flex items-center justify-between pt-6 border-t border-white/10">
           <div className="flex items-center gap-3">
              <div className={`w-3 h-3 rounded-full ${isOnline ? 'bg-emerald-400 animate-pulse' : 'bg-slate-400'}`} />
              <span className="font-bold text-sm uppercase tracking-widest">{isOnline ? 'Active on Grid' : 'System Offline'}</span>
           </div>
           <button 
             onClick={() => setIsOnline(!isOnline)}
             className={`px-6 py-2.5 rounded-xl font-black text-xs uppercase tracking-wider transition-all ${isOnline ? 'bg-white text-blue-600' : 'bg-slate-800 text-white'}`}
           >
             Go {isOnline ? 'Offline' : 'Online'}
           </button>
        </div>
      </div>

      {/* Main Tab Navigation */}
      <div className="flex bg-slate-200/50 p-1.5 rounded-2xl border border-slate-200">
         <button 
           onClick={() => setActiveTab('missions')}
           className={`flex-1 py-3 px-4 text-xs font-black uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-2 ${activeTab === 'missions' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
         >
           <Activity size={16} /> Mission Center
         </button>
         <button 
           onClick={() => setActiveTab('profile')}
           className={`flex-1 py-3 px-4 text-xs font-black uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-2 ${activeTab === 'profile' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
         >
           <User size={16} /> Identity
         </button>
      </div>

      <div className="space-y-6">
        {activeTab === 'missions' ? (
          <div className="space-y-6">
            {/* Sub-Tab Navigation for Missions */}
            <div className="flex items-center gap-2 mb-2 p-1 bg-slate-100 rounded-xl w-fit mx-auto sm:mx-0">
               <button 
                 onClick={() => setMissionSubTab('my-tasks')}
                 className={`px-6 py-2 text-[10px] font-black uppercase tracking-widest rounded-lg transition-all ${missionSubTab === 'my-tasks' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'}`}
               >
                 My Missions ({myActiveMissions.length + pendingAssignments.length})
               </button>
               <button 
                 onClick={() => setMissionSubTab('broadcasts')}
                 className={`px-6 py-2 text-[10px] font-black uppercase tracking-widest rounded-lg transition-all ${missionSubTab === 'broadcasts' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'}`}
               >
                 Help Signal Feed ({availableSignals.length})
               </button>
            </div>

            {missionSubTab === 'my-tasks' ? (
              <div className="space-y-6">
                {/* Pending Direct Assignments Section */}
                {pendingAssignments.length > 0 && (
                  <div className="bg-amber-50 border-2 border-amber-200 p-6 rounded-[32px] animate-in slide-in-from-top-4">
                     <div className="flex items-center gap-3 mb-4 text-amber-800">
                        <AlertCircle size={24} />
                        <h3 className="font-black uppercase tracking-wider text-sm">Action Required: Direct Assignment</h3>
                     </div>
                     {pendingAssignments.map(task => (
                       <div key={task.id} className="bg-white p-6 rounded-2xl shadow-sm border border-amber-100 space-y-4 mb-3 last:mb-0">
                         <h4 className="font-bold text-lg text-slate-900">{task.description}</h4>
                         <p className="text-sm text-slate-500 flex items-center gap-2 font-medium"><MapPin size={16} /> {task.location}</p>
                         
                         {isDeclining === task.id ? (
                           <div className="space-y-3 pt-2">
                             <textarea 
                               value={declineNote}
                               onChange={e => setDeclineNote(e.target.value)}
                               placeholder="Reason for declining..."
                               className="w-full p-3 text-sm border rounded-xl focus:ring-2 focus:ring-red-500/20"
                             />
                             <div className="flex gap-2">
                               <button 
                                 onClick={() => {
                                   respondToTask(task.id, 'Declined', declineNote);
                                   setIsDeclining(null);
                                   setDeclineNote('');
                                 }}
                                 className="flex-1 py-2 bg-red-600 text-white rounded-xl font-bold text-xs uppercase"
                               >
                                 Confirm Decline
                               </button>
                               <button onClick={() => setIsDeclining(null)} className="px-4 py-2 text-slate-500 font-bold text-xs uppercase">Cancel</button>
                             </div>
                           </div>
                         ) : (
                           <div className="flex gap-3">
                             <button 
                               onClick={() => respondToTask(task.id, 'Accepted')}
                               className="flex-1 bg-emerald-600 text-white py-3 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100"
                             >
                               Accept Mission
                             </button>
                             <button 
                               onClick={() => setIsDeclining(task.id)}
                               className="px-6 border border-slate-200 text-slate-500 py-3 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-slate-50 transition-all"
                             >
                               Decline
                             </button>
                           </div>
                         )}
                       </div>
                     ))}
                  </div>
                )}

                {/* Active Missions Section */}
                {myActiveMissions.length === 0 && pendingAssignments.length === 0 ? (
                  <div className="py-20 text-center glass-panel rounded-[40px] border-2 border-dashed border-slate-200 bg-white/50">
                    <Activity size={64} className="mx-auto text-slate-200 mb-6" />
                    <h3 className="text-xl font-bold text-slate-800">Operational Calm</h3>
                    <p className="text-slate-500 mt-2 max-w-xs mx-auto font-medium">No active tasks assigned. Check "Help Signal Feed" to pick up help signals manually.</p>
                  </div>
                ) : (
                  myActiveMissions.map(mission => (
                    <div key={mission.id} className="glass-panel p-8 rounded-[40px] shadow-xl border border-blue-50 bg-white relative overflow-hidden animate-in zoom-in duration-300">
                       <div className="flex justify-between items-start mb-6">
                          <div className="px-4 py-1.5 bg-red-100 text-red-600 rounded-full text-[10px] font-black uppercase tracking-widest">
                            {mission.urgency} Priority
                          </div>
                          <span className="text-xs font-bold text-slate-400 flex items-center gap-1.5">
                            <Clock size={14} /> Mission Live
                          </span>
                       </div>

                       <h3 className="text-2xl font-black text-slate-900 mb-2 leading-tight">{mission.description}</h3>
                       <div className="space-y-1 mb-8">
                         <p className="text-slate-600 flex items-center gap-2 font-bold">
                           <MapPin size={18} className="text-blue-500" /> {mission.location}
                         </p>
                         <p className="text-slate-500 flex items-center gap-2 font-medium">
                           <User size={18} className="text-slate-400" /> Victim: {mission.victimName}
                         </p>
                       </div>

                       <div className="space-y-4 mb-6">
                          <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Mission Completion Report</label>
                          <textarea 
                            value={completionNotes[mission.id] || ''}
                            onChange={e => setCompletionNotes(prev => ({...prev, [mission.id]: e.target.value}))}
                            placeholder="Detail the outcome of your mission..."
                            className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:ring-2 focus:ring-blue-500/20"
                            rows={3}
                          />
                       </div>

                       <div className="flex gap-3 mb-4">
                         <ChatButton
                           missionId={Number(mission.id)}
                           currentUserId={volunteerId}
                           currentUserName={volunteerInfo.name}
                           otherUserId={1} // Admin user ID
                           otherUserName="Admin"
                           className="flex-1"
                         />
                       </div>

                       <button 
                         onClick={() => handleCompleteTask(mission.id)}
                         className="w-full bg-blue-600 text-white py-5 rounded-3xl font-black text-lg flex items-center justify-center gap-3 hover:bg-emerald-600 transition-all shadow-xl active:scale-95"
                       >
                         Submit Success Report <CheckCircle2 size={24} />
                       </button>
                    </div>
                  ))
                )}
              </div>
            ) : (
              /* Help Signal Feed Section */
              <div className="space-y-4">
                {availableSignals.length === 0 ? (
                  <div className="py-20 text-center bg-slate-50 rounded-[40px] border border-slate-200">
                    <LifeBuoy size={48} className="mx-auto text-slate-200 mb-4" />
                    <p className="font-bold text-slate-400">All signals currently triaged.</p>
                  </div>
                ) : (
                  availableSignals.map(sig => (
                    <div key={sig.id} className="p-6 bg-white border border-slate-100 rounded-[32px] shadow-sm hover:shadow-md transition-all animate-in slide-in-from-left-4">
                       <div className="flex justify-between items-start mb-4">
                          <div className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border ${sig.urgency === 'Critical' ? 'bg-red-50 text-red-600 border-red-100' : 'bg-blue-50 text-blue-600 border-blue-100'}`}>
                             {sig.urgency}
                          </div>
                          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Broadcast Signal</span>
                       </div>
                       <h4 className="font-bold text-lg text-slate-900 mb-1">{sig.description}</h4>
                       <div className="flex flex-col gap-1 mb-6">
                          <p className="text-xs text-slate-500 flex items-center gap-1 font-medium">
                            <MapPin size={12} className="text-blue-500" /> {sig.location}
                          </p>
                          <p className="text-xs text-slate-400 flex items-center gap-1 font-medium">
                            <User size={12} className="text-slate-300" /> Signal from: {sig.victimName}
                          </p>
                       </div>
                      <button
  disabled={acceptingId === sig.id}
  onClick={async () => {
    setAcceptingId(sig.id);
    await respondToTask(sig.id, 'Accepted');
    setAcceptingId(null);
    setMissionSubTab('my-tasks'); // 🔥 instant switch
  }}
  className={`w-full py-3 rounded-xl text-xs font-black uppercase tracking-widest
    ${
      acceptingId === sig.id
        ? 'bg-slate-400 cursor-not-allowed'
        : 'bg-slate-900 text-white'
    }`}
>
  {acceptingId === sig.id ? 'Deploying...' : 'Accept Mission & Deploy'}
</button>


                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        ) : (
          /* Profile Tab */
          <div className="glass-panel p-8 md:p-10 rounded-[40px] shadow-xl border border-slate-100 bg-white">
            <h2 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-3">
              <User className="text-blue-600" /> Account Identity
            </h2>
            <form onSubmit={handleUpdateProfile} className="space-y-6">
               <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                    <input type="text" value={profileForm.name} onChange={e => setProfileForm({...profileForm, name: e.target.value})} className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500/20 font-medium" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Work Email</label>
                    <input type="email" readOnly value={profileForm.email} className="w-full px-5 py-3.5 bg-slate-100 border border-slate-200 rounded-2xl text-slate-500 cursor-not-allowed font-medium" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Contact Phone</label>
                    <input type="tel" value={profileForm.phone} onChange={e => setProfileForm({...profileForm, phone: e.target.value})} className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500/20 font-medium" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Primary Base</label>
                    <input type="text" value={profileForm.location} onChange={e => setProfileForm({...profileForm, location: e.target.value})} className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500/20 font-medium" />
                  </div>
               </div>

               <div className="space-y-4">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Operational Skills</label>
                  <div className="flex flex-wrap gap-2">
                    {SKILLS_OPTIONS.map(skill => (
                      <button key={skill} type="button" onClick={() => toggleSkill(skill)} className={`px-4 py-2 rounded-xl text-sm font-bold transition-all border ${profileForm.skills.includes(skill) ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-600 border-slate-200'}`}>
                        {skill}
                      </button>
                    ))}
                  </div>
               </div>

               <button type="submit" disabled={isSaving} className={`w-full py-4 rounded-2xl font-black flex items-center justify-center gap-2 transition-all shadow-lg ${saveSuccess ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-white hover:bg-blue-600'}`}>
                 {isSaving ? <Loader2 className="animate-spin" size={20} /> : saveSuccess ? <CheckCircle2 size={20} /> : <SaveIcon size={18} />}
                 {isSaving ? 'Synchronizing...' : saveSuccess ? 'Profile Updated' : 'Save Changes'}
               </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default VolunteerDashboard;
