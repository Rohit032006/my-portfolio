import { motion } from "framer-motion";

const CyberBackground = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden bg-background">
      {/* Mesh Glows - Inspired by the screenshot */}
      <div className="absolute top-[10%] left-[-5%] w-[50%] h-[50%] rounded-full bg-blue-400/10 blur-[130px] animate-pulse" style={{ animationDuration: '10s' }} />
      <div className="absolute bottom-[10%] right-[-5%] w-[45%] h-[45%] rounded-full bg-emerald-400/10 blur-[110px] animate-pulse" style={{ animationDuration: '15s', animationDelay: '2s' }} />
      <div className="absolute top-[40%] right-[15%] w-[25%] h-[25%] rounded-full bg-indigo-400/5 blur-[90px]" />

      {/* Fine Professional Grid */}
      <div 
        className="absolute inset-0 opacity-[0.2]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #e2e8f0 1px, transparent 1px),
            linear-gradient(to bottom, #e2e8f0 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Subtle particles */}
      {Array.from({ length: 15 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            x: Math.random() * 100 + "vw", 
            y: Math.random() * 100 + "vh", 
            opacity: Math.random() * 0.2
          }}
          animate={{
            x: [null, Math.random() * 100 + "vw"],
            y: [null, Math.random() * 100 + "vh"],
          }}
          transition={{
            duration: Math.random() * 40 + 40,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute w-[2px] h-[2px] bg-primary/20 rounded-full"
        />
      ))}
    </div>
  );
};

export default CyberBackground;
