
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Users, Heart, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const SLIDES = [
  {
    image: "https://images.unsplash.com/photo-1547619292-243423b1638b?auto=format&fit=crop&q=80&w=2000",
    title: "Flood Rescue.",
    subtitle: "Deploying rapid response water rescue units and emergency logistical chains in critical flood zones.",
    accent: "Active Response",
    bgColor: "bg-blue-900"
  },
  {
    image: "https://images.unsplash.com/photo-1618123069754-cd64c210d169?auto=format&fit=crop&q=80&w=2000",
    title: "Search & Save.",
    subtitle: "Strategic search and rescue operations in seismic disaster areas, extracting survivors from structural collapse.",
    accent: "Rescue Mission",
    bgColor: "bg-slate-900"
  },
  {
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=2000",
    title: "Helping Hands.",
    subtitle: "Coordinating thousands of volunteers to provide food, medicine, and emotional support to displaced families.",
    accent: "Humanitarian Aid",
    bgColor: "bg-amber-950"
  }
];

const Landing: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2 bg-white/95 backdrop-blur-md px-5 py-2.5 rounded-2xl border border-slate-200 shadow-xl">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
            <Shield size={20} />
          </div>
          <span className="text-xl font-black tracking-tight text-slate-900">ResQHub</span>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/login" className="text-slate-600 hover:text-blue-600 font-bold text-sm bg-white/95 backdrop-blur-md px-6 py-2.5 rounded-xl border border-slate-200 shadow-lg transition-all">Log In</Link>
          <Link to="/register" className="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-black text-sm hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/20">
            Enlist as Volunteer
          </Link>
        </div>
      </nav>

      {/* Hero Section with Slider */}
      <section className="relative h-screen w-full overflow-hidden flex items-center bg-slate-900">
        {SLIDES.map((slide, index) => (
          <div 
            key={index}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out transform ${
              index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
            }`}
          >
            {/* Background color backstop for loading */}
            <div className={`absolute inset-0 ${slide.bgColor} opacity-40`} />
            
            <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/50 to-transparent z-10" />
            
            <img 
              src={slide.image} 
              alt={slide.title}
              className="w-full h-full object-cover z-0 opacity-80"
              loading={index === 0 ? "eager" : "lazy"}
            />
            
            {index === currentSlide && (
              <div className="absolute inset-0 z-20 flex items-center px-6 md:px-20 max-w-7xl mx-auto">
                <div className="max-w-3xl space-y-8">
                  <div className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg text-xs font-black uppercase tracking-widest animate-slide-left">
                    {slide.accent}
                  </div>
                  <h1 className="text-6xl md:text-8xl font-black text-white leading-tight animate-slide-left delay-100">
                    {slide.title}
                  </h1>
                  <p className="text-xl md:text-2xl text-slate-200 leading-relaxed max-w-xl animate-slide-left delay-200">
                    {slide.subtitle}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-5 pt-6 animate-slide-bottom delay-300">
                    <Link to="/login" className="bg-white text-slate-900 px-10 py-5 rounded-2xl font-black text-lg hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center gap-3 shadow-2xl">
                      Command Center <ArrowRight size={22} />
                    </Link>
                    <Link to="/request-help" className="bg-red-600 text-white px-10 py-5 rounded-2xl font-black text-lg hover:bg-red-700 transition-all flex items-center justify-center gap-3 group shadow-2xl shadow-red-600/20">
                      Emergency SOS <Heart size={22} className="group-hover:scale-125 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}

        {/* Slider Controls */}
        <div className="absolute bottom-12 left-0 right-0 z-30 flex flex-col items-center gap-8">
          <div className="flex items-center gap-6">
            <button onClick={prevSlide} className="w-14 h-14 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl text-white flex items-center justify-center hover:bg-white/30 transition-all hover:scale-110 active:scale-95">
              <ChevronLeft size={28} />
            </button>
            <div className="flex gap-3">
              {SLIDES.map((_, i) => (
                <button 
                  key={i} 
                  onClick={() => setCurrentSlide(i)}
                  className={`w-12 h-1.5 rounded-full transition-all duration-700 ${i === currentSlide ? 'bg-blue-500 w-20' : 'bg-white/20 hover:bg-white/40'}`}
                />
              ))}
            </div>
            <button onClick={nextSlide} className="w-14 h-14 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl text-white flex items-center justify-center hover:bg-white/30 transition-all hover:scale-110 active:scale-95">
              <ChevronRight size={28} />
            </button>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="bg-slate-900 py-24 text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-blue-600 opacity-5 blur-[100px] -translate-x-1/2 rounded-full" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            <div>
              <p className="text-5xl font-black mb-2 text-blue-500">24/7</p>
              <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Monitoring</p>
            </div>
            <div>
              <p className="text-5xl font-black mb-2 text-emerald-500">1.2k</p>
              <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Active Agents</p>
            </div>
            <div>
              <p className="text-5xl font-black mb-2 text-red-500">15s</p>
              <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Response Time</p>
            </div>
            <div>
              <p className="text-5xl font-black mb-2 text-amber-500">100%</p>
              <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Encrypted</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Markers */}
      <section className="bg-white py-32 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-16">
            {[
              { icon: <Shield className="text-blue-600" />, title: 'Tactical Integrity', desc: 'Secure encryption protocols for high-stakes field communication and data protection.' },
              { icon: <Users className="text-blue-600" />, title: 'Real-time Deployment', desc: 'Instant dispatch synchronization between regional HQ and active ground units.' },
              { icon: <Heart className="text-blue-600" />, title: 'Life First Mission', desc: 'Every resource allocation is optimized for maximum life-saving potential and impact.' },
            ].map((f, i) => (
              <div key={i} className="space-y-6 group">
                <div className="w-20 h-20 bg-slate-50 rounded-[2rem] shadow-sm border border-slate-100 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                  {/* Fix: Added explicit cast to React.ReactElement<any> to resolve prop mismatch in React.cloneElement */}
                  {React.cloneElement(f.icon as React.ReactElement<any>, { size: 32 })}
                </div>
                <h3 className="text-3xl font-black text-slate-900">{f.title}</h3>
                <p className="text-slate-500 leading-relaxed font-semibold text-lg">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
