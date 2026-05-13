import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, Play, Maximize2 } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import SectionHeading from "./SectionHeading";
import ProjectModal from "./ProjectModal";

const projects = [
  {
    title: "Janhit-App",
    desc: "Citizen Grievance System featuring complaint registration, real-time tracking, and role-based access for citizens and admin. Integrated APIs for seamless lifecycle management.",
    tags: ["Flutter", "Firebase", "API Integration"],
    category: "Mobile",
    color: "from-blue-500/20 to-cyan-500/20",
    image: "/janhit.png",
  },
  {
    title: "Real Estate App",
    desc: "Property Management System with virtual tours, booking requests, and role-based access (Buyer, Seller, Admin). Enabled real-time updates and inquiry handling.",
    tags: ["Flutter", "Firebase", "GetX"],
    category: "Mobile",
    color: "from-emerald-500/20 to-teal-500/20",
    image: "/realestate.png",
  },
  {
    title: "E-Commerce App",
    desc: "Cross-platform application featuring user authentication, product listings, cart management, and payment gateway integration.",
    tags: ["Flutter", "Firebase", "javascript"],
    category: "Mobile",
    color: "from-primary/20 to-accent/20",
    image: "/taskflow.png",
  },
  {
    title: "MediCare App",
    desc: "Healthcare appointment booking app with doctor profiles, video consultation, and prescription management.",
    tags: ["Flutter", "REST API", "Firebase"],
    category: "Mobile",
    color: "from-teal-600/20 to-emerald-500/20",
    image: "/medicare.png",
  },
  {
    title: "DevBlog CMS",
    desc: "Markdown-based blogging platform with SEO tools, analytics, and customizable themes for developers.",
    tags: ["Next.js", "dart", "flutter"],
    category: "Web",
    color: "from-lime-600/20 to-green-500/20",
    image: "/devblog_minimal.png",
  },
  {
    title: "CloudNotes",
    desc: "Cross-platform note-taking app with offline support, rich text editor, and cloud sync across devices.",
    tags: ["Flutter", "dart", "Firebase"],
    category: "Mobile",
    color: "from-emerald-500/20 to-lime-400/20",
    image: "/cloudnotes_new.png",
  },
];

const ProjectsSection = () => {
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openProject = (project: any) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  return (
    <section id="projects" className="pt-16 pb-16 relative">
      <div className="container mx-auto px-6">
        <SectionHeading
          tag="Projects"
          title="Featured Work"
          description="A selection of projects that showcase my skills and expertise."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {projects.map((p, i) => (
            <AnimatedSection key={p.title} delay={i * 0.1}>
              <div
                onClick={() => openProject(p)}
                className="glass rounded-[2.5rem] overflow-hidden group hover:border-primary/30 transition-all duration-500 h-full flex flex-col hover:-translate-y-2 hover:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] relative border border-slate-100 cursor-pointer"
              >
                {/* Visual Scanner Overlay */}
                <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-700 z-30 overflow-hidden">
                  <div className="absolute inset-0 bg-primary/[0.02]" />
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent animate-[scan_3s_linear_infinite]" />

                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      whileHover={{ scale: 1 }}
                      className="px-6 py-3 rounded-2xl bg-white text-slate-900 font-bold text-[10px] uppercase tracking-widest shadow-2xl flex items-center gap-2"
                    >
                      View Details <Maximize2 size={14} />
                    </motion.div>
                  </div>
                </div>

                <div className={`h-60 bg-gradient-to-br ${p.color} flex items-center justify-center relative overflow-hidden`}>
                  {p.image ? (
                    <img
                      src={p.image}
                      alt={p.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  ) : (
                    <span className="font-display text-6xl font-black text-slate-900/10 uppercase tracking-tighter group-hover:scale-110 transition-transform duration-700">{p.title[0]}</span>
                  )}

                  <div className="absolute top-6 left-6 flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/30">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[8px] font-black text-white tracking-[0.2em] uppercase">{p.category}</span>
                  </div>
                </div>

                <div className="p-10 flex-1 flex flex-col relative z-20">
                  <h3 className="font-display font-black text-2xl mb-4 group-hover:text-primary transition-colors tracking-tight">{p.title}</h3>
                  <p className="text-sm text-slate-500 mb-8 flex-1 leading-relaxed font-medium line-clamp-2">{p.desc}</p>

                  <div className="flex items-center justify-between mt-auto">
                    <div className="flex gap-2 flex-wrap">
                      {p.tags.slice(0, 2).map((t) => (
                        <span key={t} className="text-[9px] px-3 py-1.5 rounded-xl bg-slate-50 text-slate-500 border border-slate-100 uppercase tracking-wider font-bold">
                          {t}
                        </span>
                      ))}
                      {p.tags.length > 2 && (
                        <span className="text-[9px] px-3 py-1.5 rounded-xl bg-primary/5 text-primary border border-primary/10 font-bold">
                          +{p.tags.length - 2}
                        </span>
                      )}
                    </div>

                    <div className="w-10 h-10 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                      <Maximize2 size={18} />
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
};

export default ProjectsSection;
