import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Smartphone } from "lucide-react";
import playSound from "@/utils/playSound";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/80 backdrop-blur-xl border-b border-slate-100 shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between py-6 px-6">
        <a 
          href="#" 
          onClick={() => {
            playSound('click');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onMouseEnter={() => playSound('hover')}
          className="flex items-center gap-3 group"
        >
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center text-white relative z-10 shadow-lg group-hover:bg-primary transition-all duration-500">
              <span className="font-black text-xs">RD.</span>
            </div>
          </div>
          <div className="flex flex-col text-left">
            <span className="font-black text-xl tracking-tighter text-slate-900 leading-tight">
              Rohit Daine
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onMouseEnter={() => playSound('hover')}
              onClick={() => playSound('click')}
              className="text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-primary transition-all"
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-4">
          <a
            href="#contact"
            onMouseEnter={() => playSound('hover')}
            onClick={() => playSound('click')}
            className="hidden sm:flex px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] bg-black text-white hover:bg-primary hover:scale-105 transition-all shadow-md shadow-black/10"
          >
            Hire Me
          </a>
          
          {/* Mobile toggle */}
          <button
            className="md:hidden text-slate-900 p-2.5 glass rounded-xl hover:bg-slate-100 transition-colors"
            onClick={() => {
              playSound('click');
              setMobileOpen(!mobileOpen);
            }}
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="absolute top-full left-0 right-0 md:hidden glass-strong border-t border-border/30 shadow-2xl z-[60] overflow-hidden"
          >
            <div className="flex flex-col gap-2 p-6 bg-white/95 backdrop-blur-2xl">
              {navLinks.map((l, i) => (
                <motion.a
                  key={l.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  href={l.href}
                  onClick={() => {
                    playSound('click');
                    setMobileOpen(false);
                  }}
                  className="text-sm font-bold uppercase tracking-widest text-slate-600 hover:text-primary transition-colors py-3 border-b border-slate-50 last:border-0"
                >
                  {l.label}
                </motion.a>
              ))}
              <motion.a
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                href="#contact"
                onClick={() => {
                  playSound('click');
                  setMobileOpen(false);
                }}
                className="mt-4 px-5 py-4 rounded-xl text-xs font-black uppercase tracking-widest bg-black text-white text-center shadow-lg shadow-black/10"
              >
                Hire Me
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
