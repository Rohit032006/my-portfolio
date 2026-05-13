import { motion } from "framer-motion";
import { Smartphone, Globe, Database, Cpu, Zap, Layers } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import SectionHeading from "./SectionHeading";

const nodes = [
  { id: "core", label: "Digital Architect", icon: Cpu, x: 50, y: 50, color: "text-primary" },
  { id: "mobile", label: "Mobile", icon: Smartphone, x: 25, y: 30, parent: "core", color: "text-blue-400" },
  { id: "web", label: "Web", icon: Globe, x: 75, y: 30, parent: "core", color: "text-emerald-400" },
  { id: "backend", label: "Backend", icon: Database, x: 50, y: 80, parent: "core", color: "text-orange-400" },
  { id: "flutter", label: "Flutter", icon: Zap, x: 15, y: 15, parent: "mobile", color: "text-blue-500" },
  { id: "react", label: "React", icon: Layers, x: 85, y: 15, parent: "web", color: "text-cyan-400" },
];

const TechTree = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-black/40">
      <div className="container mx-auto px-6">
        <SectionHeading
          tag="Neural Network"
          title="Skill Architecture"
          description="How my technologies interconnect to build complex systems."
        />

        <div className="relative h-[500px] max-w-4xl mx-auto glass rounded-3xl mt-12 bg-black/20">
          {/* Connecting Lines (SVG) */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {nodes.map((node) => {
              if (!node.parent) return null;
              const parent = nodes.find((n) => n.id === node.parent);
              if (!parent) return null;
              return (
                <motion.line
                  key={`${node.id}-line`}
                  x1={`${parent.x}%`}
                  y1={`${parent.y}%`}
                  x2={`${node.x}%`}
                  y2={`${node.y}%`}
                  stroke="hsl(var(--primary))"
                  strokeWidth="1"
                  strokeDasharray="5,5"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 0.2 }}
                  transition={{ duration: 1.5, delay: 0.5 }}
                />
              );
            })}
          </svg>

          {/* Nodes */}
          {nodes.map((node, i) => (
            <motion.div
              key={node.id}
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.1, type: "spring" }}
              whileHover={{ scale: 1.1, zIndex: 50 }}
              className="absolute group cursor-pointer"
              style={{ left: `${node.x}%`, top: `${node.y}%`, transform: "translate(-50%, -50%)" }}
            >
              <div className={`p-4 rounded-2xl glass-strong border border-primary/20 flex flex-col items-center gap-2 group-hover:border-primary/50 transition-all shadow-glow ${node.id === "core" ? "bg-primary/10" : ""}`}>
                <node.icon className={`${node.color} group-hover:animate-pulse`} size={node.id === "core" ? 32 : 24} />
                <span className="text-[10px] font-bold uppercase tracking-widest text-foreground/80">{node.label}</span>
              </div>
              
              {/* Tooltip or Label on Hover */}
              <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/80 px-2 py-1 rounded text-[8px] whitespace-nowrap border border-primary/30 z-50">
                Mastery Level: High
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechTree;
