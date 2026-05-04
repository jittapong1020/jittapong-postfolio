import React, { useEffect, useRef, useState } from 'react';
// แก้บรรทัดที่ 2 ให้เป็นแบบนี้ครับ
import { Code, Briefcase, Mail, ExternalLink, ChevronRight, Terminal, Cpu, Smartphone, Calendar, Users, Building2, GraduationCap, Award, Sparkles, Send, Star, ArrowUp, Zap } from 'lucide-react';

const App = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [showScrollTop, setShowScrollTop] = useState(false);
  const heroRef = useRef(null);

  // Parallax effect on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Mouse move effect for hero section
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Floating particles effect
  const Particles = () => {
    const particles = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      duration: `${3 + Math.random() * 5}s`,
      delay: `${Math.random() * 5}s`,
      size: `${2 + Math.random() * 4}px`,
    }));

    return (
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full bg-gradient-to-r from-blue-400 to-purple-400 opacity-20 animate-float"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              animationDuration: p.duration,
              animationDelay: p.delay,
            }}
          />
        ))}
      </div>
    );
  };

  // Glow card effect
  const GlowCard = ({ children, className = "" }) => {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const cardRef = useRef(null);

    const handleMouseMove = (e) => {
      const rect = cardRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setPosition({ x, y });
    };

    return (
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        className={`relative overflow-hidden transition-all duration-500 hover:shadow-2xl ${className}`}
        style={{
          background: `radial-gradient(circle at ${position.x}% ${position.y}%, rgba(59,130,246,0.05) 0%, rgba(255,255,255,0) 80%)`,
        }}
      >
        {children}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 text-slate-900 font-sans selection:bg-blue-200 selection:text-blue-900 overflow-x-hidden">

      {/* Interactive Background Elements */}
      <Particles />

      {/* Floating Gradient Orbs */}
      <div className="fixed top-20 -left-40 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="fixed top-40 -right-40 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="fixed bottom-20 left-1/2 w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

      {/* Navigation - Enhanced Glassmorphism */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled
        ? 'bg-white/90 backdrop-blur-xl shadow-lg border-b border-slate-200/50'
        : 'bg-white/40 backdrop-blur-md border-b border-slate-200/30'
        }`}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 sm:gap-0">
          <div className="group relative">
            <span className="font-bold text-2xl tracking-tight bg-gradient-to-r from-slate-900 to-blue-600 bg-clip-text text-transparent">
              Jittapong
            </span>
            <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 group-hover:w-full transition-all duration-500"></div>
          </div>

          <div className="flex gap-2 md:gap-6 text-sm font-medium">
            {['About', 'Projects', 'Experience', 'Education'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="relative px-3 py-2 text-slate-600 hover:text-slate-900 transition-all group"
              >
                {item}
                <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-blue-500 group-hover:w-6 group-hover:left-1/2 group-hover:-translate-x-1/2 transition-all duration-300"></span>
              </a>
            ))}
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 pt-32 pb-24 space-y-40">

        {/* Hero Section - Enhanced with Animation */}
        <section
          ref={heroRef}
          id="about"
          className="relative space-y-8 animate-fade-in-up"
          style={{
            transform: `perspective(1000px) rotateX(${(mousePosition.y - window.innerHeight / 2) * 0.01}deg) rotateY(${(mousePosition.x - window.innerWidth / 2) * 0.01}deg)`,
            transition: 'transform 0.1s ease-out',
          }}
        >
          <div className="relative inline-block">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-xl opacity-60 animate-pulse"></div>
            <h2 className="relative text-blue-600 font-semibold tracking-wide uppercase text-sm flex items-center gap-2">
              <Zap size={14} className="animate-pulse" />
              Web3.0 & AI Engineer
              <Sparkles size={14} className="text-yellow-500 animate-spin-slow" />
            </h2>
          </div>

          <h1 className="text-5xl md:text-8xl font-bold tracking-tighter">
            <span className="bg-gradient-to-r from-slate-900 via-blue-800 to-slate-900 bg-clip-text text-transparent animate-gradient">
              Building intelligent
            </span>
            <br className="hidden md:block" />
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-gradient">
              solutions for the future.
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-600 max-w-2xl leading-relaxed animate-fade-in-up animation-delay-200">
            Hi, I'm Natee. An Information Technology graduate specializing in Full-Stack Development, Web3, and Artificial Intelligence. I turn complex problems into elegant, scalable digital experiences.
          </p>

          <div className="flex flex-wrap gap-4 pt-4 animate-fade-in-up animation-delay-400">
            {/* เติม text-white เข้าไปใน className ครับ */}
            <a href="mailto:jittaphong1020@gmail.com"
              className="group relative inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white overflow-hidden transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-slate-900 to-slate-700 group-hover:scale-110 transition-transform duration-500"></div>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-r from-blue-600 to-purple-600 transition-opacity duration-500"></div>
              <Mail size={18} className="relative z-10" />
              <span className="relative z-10">Contact Me</span>
              <Send size={14} className="relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
            </a>

            <a href="https://github.com/jittapong1020" target="_blank" rel="noreferrer"
              className="group flex items-center gap-2 bg-white/80 backdrop-blur-sm text-slate-700 px-6 py-3 rounded-full font-medium border border-slate-200 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-200/50 transition-all duration-300">
              <Code size={18} className="group-hover:rotate-12 transition-transform duration-300" />
              GitHub
            </a>

            <a href="https://www.linkedin.com/in/jittapong-raksanit-8021713b7" target="_blank" rel="noreferrer"
              className="group flex items-center gap-2 bg-white/80 backdrop-blur-sm text-slate-700 px-6 py-3 rounded-full font-medium border border-slate-200 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-200/50 transition-all duration-300">
              <Briefcase size={18} className="group-hover:scale-110 transition-transform duration-300" />
              LinkedIn
            </a>
          </div>

          {/* Animated scroll indicator */}
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 animate-bounce hidden lg:block">
            <div className="w-6 h-10 border-2 border-slate-400 rounded-full flex justify-center">
              <div className="w-1 h-2 bg-slate-400 rounded-full mt-2 animate-scroll"></div>
            </div>
          </div>
        </section>

        {/* Projects Section - With Glow Effect */}
        <section id="projects" className="space-y-16">
          <div className="flex items-center gap-4">
            <div className="w-12 h-0.5 bg-gradient-to-r from-blue-500 to-transparent"></div>
            <h3 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
              Featured Projects
            </h3>
            <Sparkles size={24} className="text-yellow-500 animate-pulse" />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Project 1 - 3D Tilt Effect */}
            <GlowCard className="group bg-white/80 backdrop-blur-sm p-8 rounded-3xl border border-slate-200/50 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
                <div className="relative w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <Terminal size={28} />
                </div>
              </div>
              <h4 className="text-2xl font-bold mb-3 group-hover:text-blue-600 transition-colors duration-300">DW3 Escrow Marketplace</h4>
              <p className="text-slate-600 mb-6 line-clamp-3">
                A trustless C2C marketplace framework utilizing Smart Contracts on the blockchain to eliminate third-party intermediaries. Published in Springer Nature.
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                {['Solidity', 'React.js', 'TypeScript', 'Web3.js'].map((tag) => (
                  <span key={tag} className="px-3 py-1.5 bg-gradient-to-r from-slate-100 to-slate-50 text-slate-700 text-xs rounded-full font-medium border border-slate-200 hover:border-blue-300 transition-all duration-300">
                    {tag}
                  </span>
                ))}
              </div>
              <a href="https://www.work-management20.com/dw3marketplace/" target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 group-hover:gap-3 transition-all">
                Visit Website <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </GlowCard>

            {/* Similar enhancement for other projects... */}
            {/* Project 2 */}
            <GlowCard className="group bg-white/80 backdrop-blur-sm p-8 rounded-3xl border border-slate-200/50 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              <div className="relative w-14 h-14 bg-gradient-to-br from-emerald-500 to-teal-600 text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Cpu size={28} />
              </div>
              <h4 className="text-2xl font-bold mb-3 group-hover:text-emerald-600 transition-colors">AI Air Quality Forecasting</h4>
              <p className="text-slate-600 mb-6 line-clamp-3">
                Engineered robust data pipelines and implemented Isolation Forest algorithms to process high-frequency IoT sensor data for accurate PM2.5 predictions.
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                {['Python', 'Pandas', 'Scikit-learn', 'FastAPI'].map((tag) => (
                  <span key={tag} className="px-3 py-1.5 bg-gradient-to-r from-slate-100 to-slate-50 text-slate-700 text-xs rounded-full font-medium border border-slate-200">
                    {tag}
                  </span>
                ))}
              </div>
              <a href="https://airqualityprediction-six.vercel.app/" target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 group-hover:gap-3 transition-all">
                Live Demo <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </GlowCard>

            {/* Project 3 - Full Width with Counter Animation */}
            <GlowCard className="md:col-span-2 group bg-gradient-to-br from-white to-orange-50/30 backdrop-blur-sm p-8 rounded-3xl border border-slate-200/50 shadow-xl hover:shadow-2xl transition-all duration-500">
              <div className="grid md:grid-cols-[auto,1fr] gap-8">
                <div className="relative w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 text-white rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <Smartphone size={32} />
                </div>
                <div>
                  <h4 className="text-2xl font-bold mb-3 group-hover:text-orange-600 transition-colors">"Auntie POS" Android App</h4>
                  <p className="text-slate-600 mb-6">
                    A mobile point-of-sale solution designed specifically for Thai street vendors, featuring real-time voice-alerts for digital payments to streamline operations and prevent fraud.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {['Android', 'Kotlin', 'Material Design'].map((tag) => (
                      <span key={tag} className="px-3 py-1.5 bg-white/70 text-slate-700 text-xs rounded-full font-medium border border-slate-200">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a href="https://github.com/jittapong1020/AuntiePOS" target="_blank" rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-orange-600 group-hover:gap-3 transition-all">
                    <Code size={16} /> View Source <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </GlowCard>
          </div>
        </section>

        {/* Experience Section - Animated Timeline */}
        <section id="experience" className="space-y-16">
          <div className="flex items-center gap-4">
            <div className="w-12 h-0.5 bg-gradient-to-r from-blue-500 to-transparent"></div>
            <h3 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
              Experience & Leadership
            </h3>
          </div>

          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500 via-purple-500 to-transparent hidden md:block"></div>

            <div className="space-y-12">
              {[
                {
                  title: "HR Digital Transformation Intern",
                  company: "Caterpillar, Thailand",
                  date: "Apr 2025 - Jun 2025",
                  desc: "Streamlined corporate operations by developing automated workflows with Microsoft Power Apps and creating interactive data dashboards using Power BI to track departmental KPIs.",
                  color: "blue",
                  icon: Briefcase
                },
                {
                  title: "Project Lead & Tutor",
                  company: "KMUTNB C++ Bootcamp",
                  date: "Jul 2025 - Aug 2025",
                  desc: "Initiated and organized a comprehensive C++ programming bootcamp for over 50 junior students. Designed the curriculum and provided hands-on coding support.",
                  color: "indigo",
                  icon: Users
                },
                {
                  title: "Operations Intern",
                  company: "BYD Auto Co., Ltd., China",
                  date: "Jul 2023 - Sep 2023",
                  desc: "Gained practical insights into advanced factory operations and automated production lines. Collaborated cross-culturally leveraging HSK Level 4 Chinese proficiency.",
                  color: "emerald",
                  icon: Briefcase
                }
              ].map((exp, idx) => (
                <div key={idx} className="relative group animate-slide-in-up" style={{ animationDelay: `${idx * 150}ms` }}>
                  <div className="ml-0 md:ml-16">
                    <div className="absolute left-0 md:left-8 top-0 w-12 h-12 rounded-full bg-gradient-to-br from-white to-slate-100 border-4 border-slate-200 shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300 z-10">
                      <exp.icon size={20} className={`text-${exp.color}-500`} />
                    </div>
                    <GlowCard className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl border border-slate-200/50 shadow-xl hover:shadow-2xl transition-all duration-500 ml-4 md:ml-0">
                      <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-4">
                        <div>
                          <h4 className="text-xl font-bold text-slate-900">{exp.title}</h4>
                          <p className="text-lg font-medium text-blue-600 mt-1">{exp.company}</p>
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 bg-slate-50/80 backdrop-blur-sm px-4 py-2 rounded-full whitespace-nowrap border border-slate-200">
                          <Calendar size={14} />
                          {exp.date}
                        </span>
                      </div>
                      <p className="text-slate-600 leading-relaxed">{exp.desc}</p>
                    </GlowCard>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Education Section - 3D Cards */}
        <section id="education" className="space-y-16">
          <div className="flex items-center gap-4">
            <div className="w-12 h-0.5 bg-gradient-to-r from-blue-500 to-transparent"></div>
            <h3 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
              Education
            </h3>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <GlowCard className="md:col-span-2 bg-white/80 backdrop-blur-sm p-8 rounded-3xl border border-slate-200/50 shadow-xl hover:shadow-2xl transition-all duration-500">
              <div className="flex flex-col md:flex-row items-start gap-6">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-xl">
                  <GraduationCap size={36} className="text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-3 mb-3">
                    <h4 className="text-2xl font-bold text-slate-900">Bachelor of Industrial Technology</h4>
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-slate-500 bg-gradient-to-r from-slate-100 to-slate-50 px-4 py-2 rounded-full">
                      <Star size={14} className="text-yellow-500" />
                      Class of 2026
                    </span>
                  </div>
                  <p className="text-xl text-slate-700 font-medium mb-2">Information Technology (ITI)</p>
                  <p className="text-slate-500 flex items-center gap-2">
                    <Building2 size={16} /> King Mongkut's University of Technology North Bangkok (KMUTNB)
                  </p>
                </div>
              </div>
            </GlowCard>

            {[
              // 1. เปลี่ยนจาก color: "orange" เป็น bgClass แบบเต็มๆ
              { title: "Diploma in Technical Software", school: "Changzhou College of IT", location: "Jiangsu, China", icon: Award, bgClass: "from-orange-400 to-orange-600" },
              { title: "Diploma in Information Technology", school: "Chonburi Technical College", location: "Chonburi, Thailand", icon: Award, bgClass: "from-slate-400 to-slate-600" }
            ].map((edu, idx) => (
              <GlowCard key={idx} className="group bg-white/80 backdrop-blur-sm p-8 rounded-3xl border border-slate-200/50 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                <div className="flex items-start gap-5">
                  {/* 2. นำ edu.bgClass มาใช้ตรงนี้ครับ */}
                  <div className={`w-14 h-14 bg-gradient-to-br ${edu.bgClass} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <edu.icon size={28} className="text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 leading-tight mb-3">{edu.title}</h4>
                    <p className="text-slate-600 text-sm flex flex-col gap-2">
                      <span className="flex items-center gap-2"><Building2 size={14} /> {edu.school}</span>
                      <span className="flex items-center gap-2"><Calendar size={14} /> {edu.location}</span>
                    </p>
                  </div>
                </div>
              </GlowCard>
            ))}
          </div>
        </section>

      </main>

      {/* Floating Footer with Gradient */}
      <footer className="relative border-t border-slate-200 bg-gradient-to-b from-white to-slate-50 mt-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-100/20 via-purple-100/20 to-pink-100/20"></div>
        <div className="relative max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Jittapong Raksanit.
          </p>
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-slate-400">Built with React & Tailwind CSS</span>
            <div className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-pulse"></div>
          </div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-50 p-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full shadow-2xl hover:shadow-xl transition-all duration-300 hover:scale-110 group"
        >
          <ArrowUp size={20} className="group-hover:-translate-y-0.5 transition-transform" />
        </button>
      )}

      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slide-in-up {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); opacity: 0.3; }
          50% { transform: translateY(-20px) translateX(10px); opacity: 0.6; }
        }
        
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        @keyframes scroll {
          0% { transform: translateY(0); opacity: 1; }
          100% { transform: translateY(8px); opacity: 0; }
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }
        
        .animate-slide-in-up {
          animation: slide-in-up 0.6s ease-out forwards;
          opacity: 0;
        }
        
        .animate-blob {
          animation: blob 7s infinite;
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-gradient {
          background-size: 200% auto;
          animation: gradient 3s linear infinite;
        }
        
        .animate-scroll {
          animation: scroll 1.5s ease-in-out infinite;
        }
        
        .animate-spin-slow {
          animation: spin 3s linear infinite;
        }
        
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        .animation-delay-200 {
          animation-delay: 200ms;
        }
        
        .animation-delay-400 {
          animation-delay: 400ms;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

export default App;