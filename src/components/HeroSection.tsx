import { motion } from "framer-motion";
import { Mail, ArrowUpRight, Smartphone, FileDown } from "lucide-react";
import ParticleField from "./ParticleField";

const HeroSection = () => {
  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden bg-background pt-20">
      <ParticleField />
      
      {/* Dynamic Background Elements */}
      <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-400/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-slate-100 bg-slate-50/50 mb-8"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">Available for projects</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-6xl lg:text-7xl font-black mb-8 leading-[1.1] tracking-tighter text-slate-900"
            >
              I Build <br />
              <span className="gradient-text">Digital</span> <br />
              Experiences
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-lg md:text-xl text-slate-500 mb-12 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium"
            >
              Hi, I'm <span className="text-slate-900 font-bold">Rohit Daine</span> — a dedicated <span className="text-primary font-bold">Flutter Developer</span> at BAAP Company. I specialize in building high-performance cross-platform applications with Flutter and GetX.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-6 mb-12"
            >
              <a href="#projects" className="group flex items-center gap-2 bg-black text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest transition-all hover:scale-105 active:scale-95 shadow-xl shadow-black/10">
                Recent Projects 
                <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                  <ArrowUpRight size={16} className="rotate-45" />
                </div>
              </a>
              <a href="#contact" className="group flex items-center gap-2 px-8 py-4 rounded-2xl font-bold border border-black transition-all hover:bg-black hover:text-white active:scale-95">
                Get In Touch
                <ArrowUpRight size={20} className="rotate-45 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="flex items-center justify-center lg:justify-start gap-8"
            >
              {[
                { 
                  Icon: (
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                    </svg>
                  ), 
                  href: "https://github.com/Rohit032006" 
                },
                { 
                  Icon: (
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.238 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                    </svg>
                  ), 
                  href: "https://www.linkedin.com/in/rohit-daine-009258329/" 
                },
                { 
                  Icon: (
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                    </svg>
                  ), 
                  href: "mailto:rohitdaine420@gmail.com" 
                },
              ].map(({ Icon, href }, i) => (
                <a 
                  key={i} 
                  href={href} 
                  target="_blank"
                  className="text-slate-900 hover:text-primary transition-all hover:-translate-y-1"
                >
                  {Icon}
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="flex-shrink-0 relative lg:-mt-16"
          >
            {/* Architectural Grid Background for Photo */}
            <div className="absolute inset-0 -m-12 opacity-[0.03] pointer-events-none" 
              style={{ backgroundImage: `radial-gradient(#000 1px, transparent 1px)`, backgroundSize: '32px 32px' }} 
            />
            
            <div className="relative">
              {/* Decorative Rings */}
              <div className="absolute -inset-4 rounded-[3rem] bg-gradient-to-tr from-primary/20 via-blue-400/20 to-accent/20 blur-2xl animate-pulse" />
              <div className="absolute -inset-1 rounded-[2.5rem] border border-slate-100 bg-white shadow-sm" />
              
              <div className="relative w-[300px] h-[350px] md:w-[400px] md:h-[480px] rounded-[2rem] overflow-hidden border-2 border-white shadow-2xl group cursor-pointer">
                <img 
                  src="/rohit-profile.png" 
                  alt="Rohit Daine" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  onError={(e) => {
                    e.currentTarget.src = "https://ui-avatars.com/api/?name=Rohit+Daine&background=020617&color=fff&size=500";
                  }}
                />
                {/* Visual Scanner Overlay */}
                <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent top-0 opacity-0 group-hover:opacity-100 animate-[scan_3s_linear_infinite]" />
              </div>

              {/* Status Badge */}
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] border border-slate-50 flex items-center gap-4 animate-float">
                <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center text-white">
                  <Smartphone size={24} />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-black tracking-widest text-slate-400">Specialization</p>
                  <p className="text-sm font-bold text-slate-900 tracking-tight">Flutter Developer</p>
                </div>
              </div>

              {/* Resume Download Button */}
              <a 
                href="/resume" 
                target="_blank"
                className="absolute -top-6 -right-6 w-16 h-16 rounded-3xl bg-white shadow-xl flex items-center justify-center border border-slate-100 animate-bounce hover:scale-110 transition-transform cursor-pointer group z-20" 
                style={{ animationDuration: '4s' }}
              >
                <div className="absolute inset-0 bg-primary/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <img 
                  src="/resume-logo.png" 
                  alt="Resume" 
                  className="w-12 h-12 object-contain" 
                />
                
                {/* Tooltip */}
                <div className="absolute bottom-full mb-3 px-3 py-1 bg-black/80 backdrop-blur-md rounded-lg text-[10px] text-white font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0 whitespace-nowrap pointer-events-none">
                  Download Resume
                </div>
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
