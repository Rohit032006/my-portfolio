import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, FileDown, X, Mail, LayoutGrid } from "lucide-react";
import playSound from "@/utils/playSound";

const FloatingActions = () => {
  const [open, setOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [pos, setPos] = useState(() => {
    const saved = localStorage.getItem("floating-pos");
    return saved ? JSON.parse(saved) : { x: 0, y: 0 };
  });
  const dragRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    localStorage.setItem("floating-pos", JSON.stringify(pos));
  }, [pos]);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const actions = [
    { 
      icon: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
          <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
        </svg>
      ), 
      label: "GitHub", 
      href: "https://github.com/Rohit032006", 
      color: "bg-white shadow-lg border border-slate-100" 
    },
    { 
      icon: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.238 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
        </svg>
      ), 
      label: "LinkedIn", 
      href: "https://www.linkedin.com/in/rohit-daine-009258329/", 
      color: "bg-white shadow-lg border border-slate-100" 
    },
    { 
      icon: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
        </svg>
      ), 
      label: "Email", 
      href: "mailto:rohitdaine420@gmail.com", 
      color: "bg-white shadow-lg border border-slate-100" 
    },
    { 
      icon: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.937 3.672 1.43 5.661 1.43h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
      ), 
      label: "WhatsApp", 
      href: "https://wa.me/918080959502", 
      color: "bg-[#25D366]" 
    },
    { 
      icon: <img src="/resume-logo.png" alt="Resume" className="w-10 h-10 object-contain" />, 
      label: "Resume", 
      href: "/resume", 
      color: "bg-white shadow-lg border border-slate-100" 
    },
  ];

  return (
    <motion.div
      ref={dragRef}
      drag
      dragMomentum={false}
      dragElastic={0.1}
      onDragEnd={(e, info) => setPos({ x: pos.x + info.offset.x, y: pos.y + info.offset.y })}
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center pointer-events-auto cursor-grab active:cursor-grabbing"
      style={{ x: pos.x, y: pos.y }}
    >
      <div className="relative flex items-center justify-center">
        {/* Radial Menu Buttons */}
        <AnimatePresence>
          {open && actions.map((action, i) => (
            <motion.a
              key={i}
              initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
              animate={{ 
                opacity: 1, 
                scale: 1, 
                x: -Math.cos((i * (90 / (actions.length - 1))) * (Math.PI / 180)) * 80,
                y: -Math.sin((i * (90 / (actions.length - 1))) * (Math.PI / 180)) * 80
              }}
              exit={{ opacity: 0, scale: 0, x: 0, y: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 20, delay: i * 0.05 }}
              href={action.href}
              target="_blank"
              onMouseEnter={() => playSound('hover')}
              onClick={() => playSound('click')}
              className={`absolute w-12 h-12 rounded-full ${action.color} text-slate-950 flex items-center justify-center shadow-xl hover:scale-110 transition-transform border border-white/20`}
            >
              {action.icon}
              <span className="absolute right-full mr-3 px-2 py-1 bg-black/80 rounded text-[8px] font-bold uppercase tracking-widest text-white opacity-0 group-hover:opacity-100 whitespace-nowrap pointer-events-none">
                {action.label}
              </span>
            </motion.a>
          ))}
        </AnimatePresence>

        {/* Main Button with Progress Ring */}
        <div className="relative group">
          {/* Scroll Progress SVG Ring */}
          <svg className="absolute inset-0 w-20 h-20 -m-2 -rotate-90 pointer-events-none overflow-visible">
            <circle
              cx="40"
              cy="40"
              r="34"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-primary/10"
            />
            <motion.circle
              cx="40"
              cy="40"
              r="34"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className="text-amber-500"
              style={{
                pathLength: scrollProgress / 100,
                filter: "drop-shadow(0 0 8px currentColor)"
              }}
            />
          </svg>

          {/* Glow & Pulsing */}
          <div className="absolute inset-0 rounded-full bg-primary/20 blur-xl animate-pulse group-hover:bg-primary/40 transition-all duration-500 scale-125" />

          <motion.button
            whileTap={{ scale: 0.9 }}
            onMouseEnter={() => playSound('hover')}
            onClick={() => {
              playSound('click');
              setOpen(!open);
            }}
            className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#0f172a] via-[#1e293b] to-[#334155] text-amber-500 shadow-2xl flex items-center justify-center relative z-10 border border-white/10 group-hover:scale-105 transition-all duration-300 overflow-hidden"
          >
            {/* Holographic scanner effect */}
            <div className="absolute inset-0 bg-amber-500/10 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-t from-transparent via-amber-200/5 to-transparent -translate-y-full group-hover:animate-[scan_2s_linear_infinite]" />
            
            <AnimatePresence mode="wait">
              {open ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                >
                  <X size={28} />
                </motion.div>
              ) : (
                <motion.div
                  key="open"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                >
                  <LayoutGrid size={28} />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Notification Dot */}
            <div className="absolute top-4 right-4 w-2.5 h-2.5 bg-amber-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(245,158,11,0.6)] border border-white/20" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default FloatingActions;
