import { Github, Linkedin, Mail, Twitter } from "lucide-react";
import Signature from "./Signature";

const Footer = () => (
  <footer className="border-t border-slate-100 pt-20 pb-10 bg-slate-50">
    <div className="container mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* Brand Column */}
        <div className="flex flex-col items-start space-y-4">
          <Signature />
          <span className="font-display text-2xl font-bold gradient-text tracking-tighter uppercase">Rohit Daine.</span>
          <p className="text-sm text-slate-500 max-w-[240px] leading-relaxed">
            Digital Architect specializing in high-performance Flutter and Web applications for global clients.
          </p>
          <div className="flex items-center gap-3 pt-2">
            {[
              { Icon: Github, href: "https://github.com/Rohit032006" },
              { Icon: Linkedin, href: "https://www.linkedin.com/in/rohit-daine-009258329/" },
              { Icon: Mail, href: "mailto:rohitdaine420@gmail.com" }
            ].map(({ Icon, href }, i) => (
              <a
                key={i}
                href={href}
                target="_blank"
                className="w-9 h-9 rounded-lg glass flex items-center justify-center text-slate-600 hover:text-primary transition-all hover:-translate-y-1 shadow-sm"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="space-y-6">
          <h4 className="font-bold text-sm uppercase tracking-widest text-slate-900">Explore</h4>
          <ul className="space-y-3">
            {["About", "Skills", "Projects", "Experience", "Contact"].map((link) => (
              <li key={link}>
                <a href={`#${link.toLowerCase()}`} className="text-sm text-slate-500 hover:text-primary transition-colors flex items-center gap-2 group">
                  <span className="w-1.5 h-[1px] bg-slate-300 group-hover:w-3 group-hover:bg-primary transition-all" />
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div className="space-y-6">
          <h4 className="font-bold text-sm uppercase tracking-widest text-slate-900">Specialization</h4>
          <ul className="space-y-3">
            {["Mobile Development", "Web Architecture", "UI/UX Systems", "Cloud Integration"].map((service) => (
              <li key={service} className="text-sm text-slate-500 flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-slate-300" />
                {service}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-6">
          <h4 className="font-bold text-sm uppercase tracking-widest text-slate-900">Quick Contact</h4>
          <div className="space-y-4">
            <a href="mailto:rohitdaine@gmail.com" className="group flex items-center gap-3 text-sm text-slate-500 hover:text-primary transition-colors">
              <div className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center border border-slate-100 group-hover:border-primary/30 transition-colors">
                <Mail size={14} className="text-slate-400 group-hover:text-primary" />
              </div>
              rohitdaine@gmail.com
            </a>
            <div className="flex items-baseline gap-3 text-sm text-slate-500">
              <div className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center border border-slate-100">
                <span className="text-[10px] font-bold text-slate-400">LOC</span>
              </div>
              Manchar,Pune, IN
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="pt-10 border-t border-slate-200/60 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-[11px] text-slate-400 font-mono tracking-wider">
          © {new Date().getFullYear()} ROHIT DAINE. HANDCRAFTED WITH PRECISION.
        </p>
        <div className="flex items-center gap-8">
          <a href="#" className="text-[11px] text-slate-400 hover:text-primary uppercase tracking-widest transition-colors">Privacy Policy</a>
          <a href="#" className="text-[11px] text-slate-400 hover:text-primary uppercase tracking-widest transition-colors">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
