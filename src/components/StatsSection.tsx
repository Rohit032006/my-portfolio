import { useEffect, useState, useRef } from "react";
import { motion, useInView, useSpring, useTransform } from "framer-motion";

const Counter = ({ value, label }: { value: number; label: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const spring = useSpring(0, { mass: 1, stiffness: 100, damping: 30 });
  const displayValue = useTransform(spring, (current) => Math.round(current));

  useEffect(() => {
    if (isInView) {
      spring.set(value);
    }
  }, [isInView, value, spring]);

  return (
    <div ref={ref} className="flex flex-col items-center p-8 bg-white/50 backdrop-blur-md rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
      <div className="text-5xl font-black text-slate-900 mb-2 flex items-center">
        <motion.span>{displayValue}</motion.span>
        <span className="text-primary">+</span>
      </div>
      <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 text-center">
        {label}
      </span>
    </div>
  );
};

const StatsSection = () => {
  const stats = [
    { value: 5, label: "Projects Completed" },
    { value: 2, label: "Years Experience" },
    { value: 12, label: "Tech Stack Tools" },
    { value: 30, label: "Github Contributions" },
  ];

  return (
    <section className="py-20 relative overflow-hidden bg-slate-50/30">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Counter value={stat.value} label={stat.label} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
