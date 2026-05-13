import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Smartphone, Globe, Database } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import SectionHeading from "./SectionHeading";

const categories = [
  {
    name: "Mobile Development",
    icon: Smartphone,
    color: "text-blue-500",
    skills: [
      { name: "Flutter", level: 95 },
      { name: "Dart", level: 90 },
      { name: "Firebase", level: 85 },
      { name: "API Integration", level: 90 },
    ],
  },
  {
    name: "Web Development",
    icon: Globe,
    color: "text-emerald-500",
    skills: [
      { name: "JavaScript", level: 88 },
      { name: "Html", level: 85 },
      { name: "CSS", level: 92 },
      { name: "Bootstrap", level: 80 },
    ],
  },
  {
    name: "Backend & Tools",
    icon: Database,
    color: "text-amber-500",
    skills: [
      { name: "Node.js", level: 82 },
      { name: "Gitlab/Hosting", level: 85 },
      { name: "Git & GitHub", level: 90 },
      { name: "postman", level: 78 },
    ],
  },
];

const SkillBar = ({ name, level, delay }: { name: string; level: number; delay: number }) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <div ref={ref} className="group/skill">
      <div className="flex justify-between items-end mb-3">
        <motion.span
          initial={{ opacity: 0, x: -10 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5, delay }}
          className="text-xs font-black uppercase tracking-widest text-slate-500 group-hover/skill:text-slate-900 transition-colors"
        >
          {name}
        </motion.span>
        <motion.span
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: delay + 0.2 }}
          className="text-[10px] font-mono font-bold text-slate-400"
        >
          {level}%
        </motion.span>
      </div>
      <div className="h-1 rounded-full bg-slate-100 overflow-hidden relative">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.5, delay: delay + 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="h-full rounded-full bg-slate-900 relative"
        >
          {/* Glowing Tip */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-primary/40 rounded-full blur-md" />
        </motion.div>
      </div>
    </div>
  );
};

const SkillsSection = () => (
  <section id="skills" className="pt-24 pb-24 relative bg-white">
    {/* Architectural grid background */}
    <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
      style={{ backgroundImage: `radial-gradient(#000 0.5px, transparent 0.5px)`, backgroundSize: '24px 24px' }} 
    />
    
    <div className="container mx-auto px-6 relative z-10">
      <SectionHeading
        tag="Expertise"
        title="Technical Stack"
        description="A specialized toolkit designed for building scalable, high-performance digital solutions."
      />

      <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {categories.map((cat, ci) => (
          <AnimatedSection key={cat.name} delay={ci * 0.1}>
            <div className="bg-card rounded-[2rem] p-10 h-full border border-border shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.08)] transition-all duration-500 group relative">
              <div className="relative z-10">
                <div className="flex flex-col items-start gap-6 mb-10">
                  <div className="p-4 rounded-2xl bg-slate-50 text-slate-900 group-hover:bg-black group-hover:text-white transition-all duration-500 shadow-sm">
                    <cat.icon />
                  </div>
                  <div>
                    <h3 className="font-display font-black text-2xl tracking-tighter text-slate-900 leading-tight">
                      {cat.name}
                    </h3>
                    <div className="h-0.5 w-8 bg-black mt-2 group-hover:w-16 transition-all duration-500" />
                  </div>
                </div>
                
                <div className="space-y-8">
                  {cat.skills.map((skill, si) => (
                    <SkillBar
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                      delay={ci * 0.1 + si * 0.05}
                    />
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default SkillsSection;
