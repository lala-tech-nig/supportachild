"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart,
  BookOpen,
  ShieldCheck,
  TrendingUp,
  Mail,
  Users,
  ArrowRight,
  CheckCircle2,
  Globe,
  Award,
  Star,
  Quote
} from 'lucide-react';
import BrandStrip from '../components/BrandStrip';

export default function RedesignedLanding() {
  const [pledge, setPledge] = useState(5000);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const supporters = [
    { name: "Aliko Dangote Foundation", role: "Primary Partner", impact: "3,000+ Students" },
    { name: "Tony Elumelu Foundation", role: "Strategic Ally", impact: "1,500+ Entrepreneurs" },
    { name: "Global Citizen", role: "Advocacy Partner", impact: "National Awareness" }
  ];

  const features = [
    {
      title: "Direct Education Funding",
      description: "100% of your pledge goes toward tuition, uniforms, and learning materials for children in underserved communities.",
      icon: <BookOpen className="w-6 h-6" />
    },
    {
      title: "Real-time Impact Tracking",
      description: "Receive monthly reports with photos and academic progress of the specific children your pledge supports.",
      icon: <TrendingUp className="w-6 h-6" />
    },
    {
      title: "Verified NGO Network",
      description: "We work with top-tier, audited local NGOs to ensure every Naira is used efficiently and transparently.",
      icon: <ShieldCheck className="w-6 h-6" />
    }
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 overflow-x-hidden">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-dark py-3' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center shadow-lg transform hover:rotate-12 transition-transform">
              <Heart className="text-white w-5 h-5" />
            </div>
            <span className={`text-2xl font-black tracking-tighter ${isScrolled ? 'text-white' : 'text-slate-900'}`}>
              SUPPORT<span className="text-emerald-500">A</span>CHILD
            </span>
          </div>
          <div className="hidden lg:flex items-center gap-10 text-sm font-bold tracking-widest uppercase">
            {['Mission', 'Impact', 'Partners', 'Pledge'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={`${isScrolled ? 'text-slate-300' : 'text-slate-600'} hover:text-emerald-500 transition-colors`}
              >
                {item}
              </a>
            ))}
            <button className="px-8 py-3 bg-emerald-600 text-white rounded-full hover:bg-emerald-700 hover:shadow-xl hover:shadow-emerald-200 transition-all active:scale-95">
              GET STARTED
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 md:pt-56 md:pb-32 px-6 overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[800px] h-[800px] bg-emerald-50 rounded-full blur-3xl -z-10 opacity-50"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[600px] h-[600px] bg-amber-50 rounded-full blur-3xl -z-10 opacity-40"></div>

        <div className="container-wide grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100/50 text-emerald-800 rounded-full text-xs font-black tracking-widest uppercase mb-8 border border-emerald-200/50">
              <Globe className="w-3 h-3" />
              Empowering Nigeria's Future
            </div>
            <h1 className="text-6xl md:text-8xl font-black leading-[0.9] tracking-tighter mb-8 text-slate-950">
              Education is a <span className="text-gradient">Right</span>, Not a Privilege.
            </h1>
            <p className="text-xl text-slate-600 mb-12 leading-relaxed max-w-xl font-medium">
              Join a movement of conscious citizens committed to ending child labour. By pledging as little as <span className="text-slate-900 font-bold underline decoration-emerald-500 decoration-4">₦1,000 monthly</span>, you provide the tuition, tools, and hope necessary to keep a child in school.
            </p>
            <div className="flex flex-col sm:flex-row gap-5 items-center">
              <button className="w-full sm:w-auto px-10 py-5 bg-slate-900 text-white rounded-2xl font-black text-lg hover:bg-black transition-all shadow-2xl shadow-slate-200 flex items-center justify-center gap-3">
                START YOUR PLEDGE <ArrowRight className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-4">
                <div className="flex -space-x-4">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-12 h-12 rounded-full border-4 border-white bg-slate-200 overflow-hidden shadow-sm">
                      <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="Supporter" />
                    </div>
                  ))}
                </div>
                <div>
                  <div className="text-sm font-black text-slate-900">8,500+ Donors</div>
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Active Community</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-[3rem] overflow-hidden shadow-[0_40px_100px_-20px_rgba(0,0,0,0.2)] border-8 border-white group">
              <img
                src="/hero.png"
                alt="Hope for the Future"
                className="w-full aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-10 left-10 right-10 p-8 glass rounded-3xl border-white/20">
                <Quote className="text-emerald-500 w-8 h-8 mb-4 opacity-50" />
                <p className="text-slate-800 text-xl font-bold italic leading-relaxed">
                  "The monthly support didn't just pay my fees; it gave my family the strength to choose my education over the street."
                </p>
                <div className="mt-6 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center font-black text-emerald-700">T.O</div>
                  <div>
                    <h4 className="text-slate-950 font-black">Taiwo Oladapo</h4>
                    <p className="text-slate-500 text-sm font-bold">Now Studying Engineering</p>
                  </div>
                </div>
              </div>
            </div>
            {/* Float badge */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-white shadow-2xl rounded-3xl p-6 flex flex-col items-center justify-center text-center animate-float hidden md:flex">
              <Award className="w-10 h-10 text-amber-500 mb-2" />
              <div className="text-xs font-black uppercase text-slate-400">Awarded</div>
              <div className="text-sm font-bold text-slate-900">Top Social Impact Platform 2025</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Brands & Partners */}
      <BrandStrip />

      {/* Impact Numbers */}
      <section className="bg-slate-950 text-white section-padding overflow-hidden relative" id="impact">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]"></div>
        <div className="container-wide relative z-10">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-4">Our Collective Reach</h2>
            <p className="text-slate-400 font-bold uppercase tracking-[0.3em] text-sm">Real Results. Direct Change.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-12">
            {[
              { label: "Children Returned to School", value: "12,400+", color: "text-emerald-400" },
              { label: "Community Centers Built", value: "18", color: "text-amber-400" },
              { label: "Volunteer Educators", value: "450+", color: "text-blue-400" },
              { label: "Success Rate", value: "98.2%", color: "text-rose-400" }
            ].map((stat, i) => (
              <div key={i} className="text-center group">
                <div className={`text-6xl font-black ${stat.color} mb-4 transition-transform group-hover:scale-110 duration-500`}>
                  {stat.value}
                </div>
                <div className="text-slate-500 text-sm font-bold uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features / Why Us */}
      <section className="section-padding bg-slate-50" id="mission">
        <div className="container-wide">
          <div className="grid lg:grid-cols-3 gap-12">
            {features.map((feature, i) => (
              <div key={i} className="p-10 rounded-[2rem] bg-white border border-slate-100 hover:shadow-2xl hover:shadow-emerald-100/50 transition-all group">
                <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-8 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-500">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-black mb-5 text-slate-950 tracking-tight">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed font-medium">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Supporters Section */}
      <section className="section-padding" id="partners">
        <div className="container-wide">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-5xl font-black tracking-tighter mb-6">Backed by the Bold</h2>
              <p className="text-xl text-slate-500 font-medium">We are honored to be supported by visionary organizations and individuals who believe in the power of education.</p>
            </div>
            <button className="px-10 py-5 bg-white border-2 border-slate-900 rounded-2xl font-black text-lg hover:bg-slate-900 hover:text-white transition-all shadow-xl shadow-slate-100">
              BECOME A PARTNER
            </button>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {supporters.map((supporter, i) => (
              <div key={i} className="p-8 rounded-3xl bg-slate-50 border border-slate-100 flex flex-col justify-between group transition-colors hover:bg-white hover:border-emerald-200">
                <div>
                  <Star className="text-amber-500 w-6 h-6 mb-6" />
                  <h4 className="text-2xl font-black text-slate-950 mb-2">{supporter.name}</h4>
                  <p className="text-emerald-600 text-sm font-black uppercase tracking-widest">{supporter.role}</p>
                </div>
                <div className="mt-8 pt-8 border-t border-slate-200 flex justify-between items-center">
                  <span className="text-slate-500 text-sm font-bold uppercase">Impact</span>
                  <span className="text-slate-950 font-black">{supporter.impact}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Redesigned Pledge Control */}
      <section className="section-padding bg-slate-950 relative overflow-hidden" id="pledge">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px]"></div>

        <div className="container-wide grid lg:grid-cols-2 gap-20 items-center">
          <div className="text-white">
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 leading-[1.1]">
              Make Your <span className="text-emerald-400">Commitment.</span>
            </h2>
            <p className="text-xl text-slate-400 leading-relaxed mb-10 font-medium">
              A pledge of ₦1,000 is a seed. Larger pledges accelerate our ability to build libraries, hire qualified teachers, and scale our reach. Every Naira is tracked and reported.
            </p>
            <ul className="space-y-6">
              {['Secure Registration', 'Flexible Monthly Pledges', 'Direct Email Updates', 'Cancel or Adjust Anytime'].map((text) => (
                <li key={text} className="flex items-center gap-4 text-slate-100 font-bold">
                  <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  {text}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white p-10 md:p-16 rounded-[4rem] shadow-2xl relative">
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-amber-400 rounded-2xl rotate-12 flex items-center justify-center shadow-xl">
              <span className="text-white font-black text-2xl">🔥</span>
            </div>

            <div className="mb-10 text-center">
              <span className="text-sm font-black text-slate-400 uppercase tracking-widest block mb-4">Monthly Commitment</span>
              <div className="text-6xl font-black text-slate-950 tracking-tighter mb-2">₦{pledge.toLocaleString()}</div>
              <p className="text-emerald-600 font-black text-sm uppercase">Impact: Supporting {Math.max(1, Math.floor(pledge / 1000))} Child{Math.floor(pledge / 1000) > 1 ? 'ren' : ''}</p>
            </div>

            <input
              type="range"
              min="1000"
              max="100000"
              step="1000"
              value={pledge}
              onChange={(e) => setPledge(parseInt(e.target.value))}
              className="w-full h-4 bg-slate-100 rounded-full appearance-none cursor-pointer accent-emerald-600 mb-12"
            />

            <div className="space-y-5">
              <button className="w-full py-6 bg-emerald-600 text-white rounded-3xl font-black text-xl hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-200 flex items-center justify-center gap-3">
                REGISTER & PLEDGE <ArrowRight className="w-6 h-6" />
              </button>
              <div className="text-center">
                <p className="text-slate-400 text-sm font-bold">Secure checkout via verified gateway coming soon.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="pt-32 pb-16 px-6 bg-slate-50 border-t border-slate-100">
        <div className="container-wide">
          <div className="grid lg:grid-cols-4 gap-16 mb-24">
            <div className="col-span-2">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                  <Heart className="text-white w-4 h-4" />
                </div>
                <span className="text-xl font-black tracking-tighter text-slate-900 uppercase">
                  Support<span className="text-emerald-500">a</span>Child
                </span>
              </div>
              <p className="text-slate-500 font-medium max-w-sm text-lg leading-relaxed">
                We believe that the future of Nigeria lies in the classrooms of today. Our platform bridges the gap between those who want to help and the children who need it most.
              </p>
            </div>
            <div>
              <h5 className="font-black text-slate-950 mb-8 uppercase tracking-widest text-sm">Quick Links</h5>
              <ul className="space-y-4 font-bold text-slate-600">
                <li><a href="#" className="hover:text-emerald-600 transition-colors">Our Story</a></li>
                <li><a href="#" className="hover:text-emerald-600 transition-colors">NGO Directory</a></li>
                <li><a href="#" className="hover:text-emerald-600 transition-colors">Impact Reports</a></li>
                <li><a href="#" className="hover:text-emerald-600 transition-colors">FAQs</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-black text-slate-950 mb-8 uppercase tracking-widest text-sm">Contact</h5>
              <ul className="space-y-4 font-bold text-slate-600">
                <li className="flex items-center gap-3"><Mail className="w-4 h-4 text-emerald-500" /> hello@supportachild.ng</li>
                <li>Lagos, Nigeria</li>
                <li>+234 800 EDU HELP</li>
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-slate-400 font-bold text-sm">© 2026 Support a Child Nigeria. Registered Foundation 00342-X.</p>
            <div className="flex gap-8 text-slate-400 font-black text-xs uppercase tracking-widest">
              <a href="#" className="hover:text-emerald-600">Privacy Policy</a>
              <a href="#" className="hover:text-emerald-600">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
