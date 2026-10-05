import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Shield,
  User,
  Mail,
  Lock,
  Phone,
  MapPin,
  ChevronRight,
  CheckCircle2,
  ArrowLeft
} from 'lucide-react';

const SKILLS_OPTIONS = [
  'First Aid',
  'Medical Professional',
  'Heavy Lifting',
  'Search & Rescue',
  'Cooking',
  'Driving (Heavy Vehicles)',
  'Psychological Support',
  'Logistics',
  'Technical Support',
  'Language Translation'
];

const RegisterVolunteer: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    location: '',
    skills: [] as string[]
  });

  const toggleSkill = (skill: string) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill]
    }));
  };

  /* ================= VALIDATION (NEW) ================= */
  const validateForm = () => {
    const phoneRegex = /^[0-9]{10}$/;

    if (!formData.email.includes('@')) {
      alert('Email must contain @');
      return false;
    }

    if (!phoneRegex.test(formData.phone)) {
      alert('Phone number must be exactly 10 digits');
      return false;
    }

    if (formData.password.length < 6 || formData.password.length > 8) {
      alert('Password must be between 6 and 8 characters');
      return false;
    }

    return true;
  };

  // ✅ REAL BACKEND SUBMIT
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // 🔥 VALIDATION CHECK
    if (!validateForm()) return;

    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          fullName: formData.name,
          email: formData.email,
          password: formData.password,
          phone: formData.phone,
          location: formData.location,
          skills: formData.skills
        })
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || 'Registration failed');
        setLoading(false);
        return;
      }

      setSuccess(true);
    } catch (error) {
      console.error(error);
      alert('Server error');
    } finally {
      setLoading(false);
    }
  };

  /* ================= SUCCESS SCREEN ================= */
  if (success) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="max-w-md w-full glass-panel p-10 rounded-[40px] shadow-2xl bg-white text-center space-y-6">
          <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 size={48} />
          </div>
          <h1 className="text-3xl font-bold text-slate-900">Registration Complete</h1>
          <p className="text-slate-600 leading-relaxed">
            Welcome to the force, {formData.name}.
          </p>
          <div className="pt-4">
            <Link
              to="/login"
              className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all inline-block"
            >
              Go to Login
            </Link>
          </div>
        </div>
      </div>
    );
  }

  /* ================= FORM ================= */
  return (
    <div className="min-h-screen bg-slate-50 py-12 px-6">
      <div className="max-w-3xl mx-auto">
        <button
          onClick={() => navigate('/')}
          className="mb-8 flex items-center gap-2 text-slate-500 hover:text-blue-600 font-bold transition-colors"
        >
          <ArrowLeft size={20} /> Back to Home
        </button>

        <div className="text-center mb-12">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white">
              <Shield size={24} />
            </div>
            <span className="text-2xl font-bold tracking-tight">ResQHub</span>
          </Link>
          <h1 className="text-4xl font-black text-slate-900">Volunteer Enlistment</h1>
          <p className="text-slate-500 mt-2">Join our rapid response network and save lives.</p>
        </div>

        <div className="glass-panel p-8 md:p-12 rounded-[40px] shadow-2xl bg-white border border-slate-200">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid md:grid-cols-2 gap-6">
              <input required placeholder="Full Name"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })} />

              <input required type="email" placeholder="Email"
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })} />

              <input required type="password" placeholder="Password"
                value={formData.password}
                onChange={e => setFormData({ ...formData, password: e.target.value })} />

              <input required placeholder="Phone"
                value={formData.phone}
                onChange={e => setFormData({ ...formData, phone: e.target.value })} />

              <input required placeholder="Location"
                value={formData.location}
                onChange={e => setFormData({ ...formData, location: e.target.value })} />
            </div>

            <div className="flex flex-wrap gap-3">
              {SKILLS_OPTIONS.map(skill => (
                <button
                  key={skill}
                  type="button"
                  onClick={() => toggleSkill(skill)}
                  className={`px-4 py-2 rounded-xl text-sm font-bold border ${
                    formData.skills.includes(skill)
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-slate-600'
                  }`}
                >
                  {skill}
                </button>
              ))}
            </div>

            <button
              type="submit"
              disabled={loading || formData.skills.length === 0}
              className="bg-slate-900 text-white px-10 py-4 rounded-2xl font-black text-lg hover:bg-blue-600 transition-all"
            >
              {loading ? 'Processing...' : <>Join ResQHub <ChevronRight size={20} /></>}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RegisterVolunteer;
