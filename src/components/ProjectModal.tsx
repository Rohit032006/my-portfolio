import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Github, CheckCircle2 } from "lucide-react";

interface ProjectModalProps {
  project: {
    title: string;
    desc: string;
    tags: string[];
    image?: string;
    color: string;
  } | null;
  isOpen: boolean;
  onClose: () => void;
}

const ProjectModal = ({ project, isOpen, onClose }: ProjectModalProps) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 md:p-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-md"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-4xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh] border border-slate-100"
          >
            {/* Close Button */}
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 z-50 p-2 bg-white/10 backdrop-blur-md rounded-full text-white md:text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition-all shadow-xl"
            >
              <X size={24} />
            </button>

            {/* Left: Image/Banner */}
            <div className={`w-full md:w-1/2 h-64 md:h-auto bg-gradient-to-br ${project.color} relative overflow-hidden`}>
              <div className="absolute inset-0 opacity-20 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]" />
              {project.image ? (
                <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-8xl font-black text-slate-900/10 uppercase tracking-tighter">{project.title[0]}</span>
                </div>
              )}
            </div>

            {/* Right: Content */}
            <div className="w-full md:w-1/2 p-8 md:p-12 overflow-y-auto">
              <div className="mb-8">
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary mb-3 block">Featured Project</span>
                <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 tracking-tight">{project.title}</h2>
                <p className="text-slate-500 leading-relaxed font-medium">
                  {project.desc}
                </p>
              </div>

              <div className="space-y-8">
                <div>
                  <h4 className="text-xs font-black uppercase tracking-widest text-slate-900 mb-4">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="px-4 py-2 rounded-xl bg-slate-50 border border-slate-100 text-xs font-bold text-slate-600 uppercase tracking-wider">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-black uppercase tracking-widest text-slate-900 mb-4">Key Features</h4>
                  <ul className="grid grid-cols-1 gap-3">
                    {["Premium UI/UX Design", "High Performance", "Fully Responsive", "Clean Codebase"].map((feature) => (
                      <li key={feature} className="flex items-center gap-3 text-sm text-slate-600 font-medium">
                        <CheckCircle2 size={16} className="text-emerald-500" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-4 pt-4">
                  <a href="#" className="flex-1 flex items-center justify-center gap-2 bg-slate-900 text-white px-6 py-4 rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-black transition-all">
                    View Project <ExternalLink size={14} />
                  </a>
                  <a href="#" className="flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-900 px-6 py-4 rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-slate-50 transition-all">
                    Github <Github size={14} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
