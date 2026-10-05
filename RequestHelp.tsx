import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  MapPin,
  Send,
  ArrowLeft,
  ShieldAlert,
  CheckCircle2,
  User,
  Loader2,
  Activity,
  Phone
} from 'lucide-react';
import { Severity } from '../types';

const RequestHelp: React.FC = () => {
  const navigate = useNavigate();

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [gpsLoading, setGpsLoading] = useState(false);

  const [formData, setFormData] = useState({
    victimName: '',
    victimPhone: '',
    description: '',
    location: '',
    urgency: 'Medium' as Severity,
    lat: 0,
    lng: 0
  });

  /* 🔥 NEW: Manual location → lat/lng (OpenStreetMap Geocoding) */
  const geocodeLocation = async (place: string) => {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(place)}`
    );
    const data = await res.json();
    if (data && data.length > 0) {
      return {
        lat: parseFloat(data[0].lat),
        lng: parseFloat(data[0].lon)
      };
    }
    return null;
  };

  // ================== SUBMIT HELP REQUEST ==================
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      let payload = { ...formData };

      /* 🔥 FIX: If GPS not used, derive lat/lng from manual location */
      if (!payload.lat || !payload.lng) {
        const geo = await geocodeLocation(payload.location);
        if (!geo) {
          alert('Unable to detect location. Please refine address or use GPS.');
          setLoading(false);
          return;
        }
        payload.lat = geo.lat;
        payload.lng = geo.lng;
      }

      const res = await fetch("http://127.0.0.1:5000/api/help-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        alert("Failed to send help request");
        setLoading(false);
        return;
      }

      const data = await res.json();
      if (!data.success) {
        alert(data.message);
        setLoading(false);
        return;
      }

      setSubmitted(true);

    } catch (err) {
      console.error(err);
      alert("Server error");
    } finally {
      setLoading(false);
    }
  };

  // ================== GPS LOCATION ==================
  const getGeolocation = () => {
    if (!navigator.geolocation) return;

    setGpsLoading(true);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setFormData(prev => ({
          ...prev,
          location: `GPS: ${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)}`,
          lat: position.coords.latitude,
          lng: position.coords.longitude
        }));
        setGpsLoading(false);
      },
      (error) => {
        console.error(error);
        setGpsLoading(false);
        alert('Unable to retrieve location. Please enter manually.');
      }
    );
  };

  // ================== SUCCESS SCREEN ==================
  if (submitted) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="max-w-md w-full glass-panel p-10 rounded-[40px] shadow-2xl bg-white text-center space-y-6">
          <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 size={48} />
          </div>
          <h1 className="text-3xl font-bold text-slate-900">Signal Live</h1>
          <p className="text-slate-600">
            Thank you, <strong>{formData.victimName}</strong>. Your emergency signal has been broadcast.
          </p>
          <Link to="/" className="bg-slate-900 text-white px-6 py-3 rounded-xl font-bold">
            Return to Safety Portal
          </Link>
        </div>
      </div>
    );
  }

  // ================== FORM ==================
  return (
    <div className="min-h-screen bg-slate-50 py-12 px-6">
      <div className="max-w-2xl mx-auto">
        <div className="mb-10 flex items-center justify-between">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors font-bold"
          >
            <ArrowLeft size={20} /> Exit Portal
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center text-white">
              <ShieldAlert size={18} />
            </div>
            <span className="text-xl font-bold tracking-tight">Emergency Signal</span>
          </div>
        </div>

        <div className="glass-panel p-8 md:p-12 rounded-[40px] shadow-2xl bg-white space-y-8 border border-slate-200">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 bg-red-50 text-red-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
              <Activity size={14} className="animate-pulse" /> Urgent Request
            </div>
            <h1 className="text-4xl font-bold text-slate-900">Broadcast Signal</h1>
            <p className="text-slate-500 text-lg">Send your exact coordinates and contact information.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* NAME & PHONE */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Victim's Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    required
                    type="text"
                    value={formData.victimName}
                    onChange={e => setFormData({ ...formData, victimName: e.target.value })}
                    placeholder="Full Name"
                    className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500/20 transition-all font-medium"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Contact Number</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    required
                    type="tel"
                    value={formData.victimPhone}
                    onChange={e => setFormData({ ...formData, victimPhone: e.target.value })}
                    placeholder="+91XXXXXXXXXX"
                    className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500/20 transition-all font-medium"
                  />
                </div>
              </div>
            </div>

            {/* DESCRIPTION */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Current Situation</label>
              <textarea
                required
                rows={4}
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
                placeholder="Describe the emergency..."
                className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500/20 font-medium resize-none"
              />
            </div>

            {/* LOCATION & URGENCY */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Rescue Location</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    required
                    type="text"
                    value={formData.location}
                    onChange={e => setFormData({ ...formData, location: e.target.value })}
                    placeholder="Street / Area"
                    className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500/20 font-medium"
                  />
                  <button
                    type="button"
                    onClick={getGeolocation}
                    disabled={gpsLoading}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-black uppercase bg-blue-50 text-blue-600 px-3 py-1.5 rounded-xl"
                  >
                    {gpsLoading ? <Loader2 size={14} className="animate-spin" /> : 'Get GPS'}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Criticality</label>
                <select
                  value={formData.urgency}
                  onChange={e => setFormData({ ...formData, urgency: e.target.value as Severity })}
                  className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl font-bold"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Critical">Critical</option>
                </select>
              </div>
            </div>

            {/* SUBMIT */}
            <button
              disabled={loading}
              type="submit"
              className="w-full bg-red-600 text-white py-5 rounded-2xl font-black text-xl flex items-center justify-center gap-3 shadow-xl disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 size={24} className="animate-spin" /> Transmitting...
                </>
              ) : (
                <>
                  Transmit Emergency Signal <Send size={22} />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RequestHelp;