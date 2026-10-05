
import React, { useState } from 'react';
import { Package, Plus, Search, AlertTriangle, Send, Save, X, Edit2, ChevronRight } from 'lucide-react';
import { useData } from '../context/DataContext';
import { Resource } from '../types';

const Resources: React.FC = () => {
  const { resources, allocateResource, updateResource, addResource } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [isEditMode, setIsEditMode] = useState(false);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState<number>(0);

  const [newItem, setNewItem] = useState<Omit<Resource, 'id'>>({
    name: '',
    category: 'Food',
    unit: 'Units',
    available: 0,
    required: 100
  });

  const filteredResources = resources.filter(r => 
    r.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    r.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleStartEditing = (id: string, current: number) => {
    setEditingId(id);
    setEditValue(current);
  };

  const handleSaveStockUpdate = (id: string) => {
    updateResource(id, { available: editValue });
    setEditingId(null);
  };

  const handleAddNew = (e: React.FormEvent) => {
    e.preventDefault();
    addResource(newItem);
    setIsAddingNew(false);
    setNewItem({
      name: '',
      category: 'Food',
      unit: 'Units',
      available: 0,
      required: 100
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Logistics & Resources</h1>
          <p className="text-slate-500">Inventory tracking for mission-critical supplies.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setIsAddingNew(true)}
            className="px-5 py-2.5 bg-blue-600 text-white rounded-xl flex items-center gap-2 font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all"
          >
            <Plus size={20} /> Add New Supply
          </button>
          <button 
            onClick={() => {
              setIsEditMode(!isEditMode);
              setEditingId(null);
            }}
            className={`px-5 py-2.5 rounded-xl flex items-center gap-2 font-bold shadow-lg transition-all ${
              isEditMode 
                ? 'bg-slate-900 text-white shadow-slate-200' 
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {isEditMode ? <><X size={20} /> Exit Edit Mode</> : <><Edit2 size={20} /> Adjust Inventory</>}
          </button>
        </div>
      </div>

      <div className="mb-8">
        <div className="relative max-w-2xl">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search global inventory..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-11 pr-4 py-3.5 bg-white border border-slate-200 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
          />
        </div>
      </div>

      {isAddingNew && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-lg rounded-[32px] shadow-2xl overflow-hidden animate-in zoom-in duration-300">
            <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50">
               <h3 className="text-xl font-bold text-slate-900">Register New Supply Line</h3>
               <button onClick={() => setIsAddingNew(false)} className="p-2 hover:bg-white rounded-full transition-colors"><X size={20} /></button>
            </div>
            <form onSubmit={handleAddNew} className="p-8 space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Item Label</label>
                <input 
                  required
                  type="text" 
                  value={newItem.name}
                  onChange={e => setNewItem({...newItem, name: e.target.value})}
                  placeholder="e.g. Oxygen Tanks"
                  className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500/20 transition-all font-medium"
                />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Category</label>
                  <select 
                    value={newItem.category}
                    onChange={e => setNewItem({...newItem, category: e.target.value as any})}
                    className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500/20 transition-all font-bold"
                  >
                    <option value="Food">Food</option>
                    <option value="Water">Water</option>
                    <option value="Medicine">Medicine</option>
                    <option value="Clothing">Clothing</option>
                    <option value="Equipment">Equipment</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Metric Unit</label>
                  <input 
                    required
                    type="text" 
                    value={newItem.unit}
                    onChange={e => setNewItem({...newItem, unit: e.target.value})}
                    placeholder="Units, Liters, KG"
                    className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500/20 transition-all font-medium"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Starting Quantity</label>
                  <input 
                    required
                    type="number" 
                    value={newItem.available}
                    onChange={e => setNewItem({...newItem, available: Number(e.target.value)})}
                    className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500/20 transition-all font-bold"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Critical Goal</label>
                  <input 
                    required
                    type="number" 
                    value={newItem.required}
                    onChange={e => setNewItem({...newItem, required: Number(e.target.value)})}
                    className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500/20 transition-all font-bold"
                  />
                </div>
              </div>
              <button type="submit" className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black text-lg hover:bg-blue-600 transition-all shadow-xl flex items-center justify-center gap-2">
                Register Supply <ChevronRight size={20} />
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResources.map(res => {
          const percentage = Math.round((res.available / res.required) * 100);
          const isCritical = percentage < 30;
          const isCurrentlyEditing = editingId === res.id;

          return (
            <div key={res.id} className={`glass-panel p-6 rounded-3xl shadow-sm hover:shadow-lg transition-all border flex flex-col relative overflow-hidden ${isEditMode ? 'ring-2 ring-blue-500/20 border-blue-200' : 'bg-white border-slate-100'}`}>
              
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-2xl ${isCritical ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'}`}>
                    <Package size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 leading-tight">{res.name}</h3>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">{res.category}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  {isCritical && !isEditMode && <AlertTriangle className="text-red-500 animate-pulse" size={20} />}
                </div>
              </div>

              <div className="space-y-4 flex-1">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500 font-medium">Available</span>
                  {isCurrentlyEditing ? (
                    <div className="flex items-center gap-2">
                       <input 
                         type="number" 
                         value={editValue}
                         autoFocus
                         onChange={(e) => setEditValue(Number(e.target.value))}
                         className="w-24 px-2 py-1 bg-white border border-blue-500 rounded-lg text-right font-bold focus:ring-4 focus:ring-blue-500/10"
                       />
                       <span className="text-xs text-slate-400 font-bold">{res.unit}</span>
                    </div>
                  ) : (
                    <span className="font-bold text-slate-900">{res.available.toLocaleString()} {res.unit}</span>
                  )}
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500 font-medium">Target Stock</span>
                  <span className="font-semibold text-slate-400">{res.required.toLocaleString()} {res.unit}</span>
                </div>
                
                <div className="space-y-1.5 pt-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Supply Health</span>
                    <span className={`text-[10px] font-bold ${isCritical ? 'text-red-600' : 'text-blue-600'}`}>{percentage}%</span>
                  </div>
                  <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-700 rounded-full shadow-sm ${isCritical ? 'bg-red-500' : 'bg-blue-600'}`}
                      style={{ width: `${Math.min(percentage, 100)}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-8 flex gap-2">
                 {isEditMode ? (
                   isCurrentlyEditing ? (
                     <>
                      <button 
                        onClick={() => setEditingId(null)}
                        className="flex-1 bg-slate-100 text-slate-600 py-3 rounded-xl font-bold text-sm hover:bg-slate-200 transition-all flex items-center justify-center gap-2"
                      >
                        Cancel
                      </button>
                      <button 
                        onClick={() => handleSaveStockUpdate(res.id)}
                        className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-bold text-sm hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-100"
                      >
                        <Save size={16} /> Save Changes
                      </button>
                     </>
                   ) : (
                     <button 
                       onClick={() => handleStartEditing(res.id, res.available)}
                       className="w-full bg-slate-900 text-white py-3 rounded-xl font-bold text-sm hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
                     >
                       <Edit2 size={16} /> Update Level
                     </button>
                   )
                 ) : (
                   <button 
                     onClick={() => allocateResource(res.id, 100)}
                     disabled={res.available < 100}
                     className="w-full bg-slate-900 text-white py-3 rounded-xl font-bold text-sm hover:bg-slate-800 transition-all flex items-center justify-center gap-2 disabled:opacity-30"
                   >
                     <Send size={16} /> Allocate 100 Units
                   </button>
                 )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Resources;
