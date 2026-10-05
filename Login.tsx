import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Shield,
  Lock,
  Mail,
  ArrowRight,
  UserCircle,
  CheckCircle2,
  User,
  ArrowLeft
} from 'lucide-react';
import { UserRole } from '../types';
import { useAuth } from '../context/AuthContext';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('Admin');

  const navigate = useNavigate();

  // 🔥 IMPORTANT: both kept, nothing removed
  const { login, loginWithUser } = useAuth();

  // ================== LOGIN SUBMIT ==================
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const url =
        role === 'Volunteer'
          ? 'http://127.0.0.1:5000/api/auth/volunteer-login'
          : 'http://127.0.0.1:5000/api/auth/admin-login';

      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        alert(data.message || 'Login failed');
        return;
      }

      const backendRole = data.user.role.toLowerCase();

      // ✅ FIX STARTS HERE
      if (backendRole === 'volunteer') {
        // 🔥 USE DB USER DIRECTLY
        loginWithUser({
          id: data.user.id,              // REAL DB ID
          name: data.user.full_name,
          email: data.user.email,
          role: 'Volunteer'
        });

        navigate('/volunteer-dashboard');
      } else {
        // ✅ ADMIN stays same
        login(
          'Admin',
          data.user.full_name,
          data.user.email,
          data.user.id
        );

        navigate('/admin');
      }
      // ✅ FIX ENDS HERE

    } catch (error) {
      console.error('Login error:', error);
      alert('Server error. Try again.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md">
        <button
          onClick={() => navigate('/')}
          className="mb-8 flex items-center gap-2 text-slate-500 hover:text-blue-600 font-bold transition-colors"
        >
          <ArrowLeft size={20} /> Back to Home
        </button>

        <div className="text-center mb-10">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white">
              <Shield size={24} />
            </div>
            <span className="text-2xl font-bold tracking-tight text-slate-900">
              ResQHub
            </span>
          </Link>
          <h1 className="text-3xl font-bold text-slate-900">
            Operational Sign-In
          </h1>
          <p className="text-slate-500 mt-2">
            Access the disaster management command center.
          </p>
        </div>

        <div className="glass-panel p-8 rounded-3xl shadow-xl space-y-6 bg-white border border-slate-200">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">
              Select Access Level
            </label>
            <div className="flex p-1 bg-slate-100 rounded-xl">
              <button
                type="button"
                onClick={() => setRole('Admin')}
                className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${
                  role === 'Admin'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {role === 'Admin' && <CheckCircle2 size={16} />} Administrator
              </button>
              <button
                type="button"
                onClick={() => setRole('Volunteer')}
                className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${
                  role === 'Volunteer'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {role === 'Volunteer' && <CheckCircle2 size={16} />} Volunteer
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {role === 'Volunteer' && (
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700 ml-1">
                  Identifier (Optional if Registered)
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 ml-1">
                Work Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 ml-1">
                Security Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3.5 rounded-xl font-bold flex items-center justify-center gap-2"
            >
              Login as {role} <ArrowRight size={18} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
