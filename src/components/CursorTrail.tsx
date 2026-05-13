import { useEffect, useState } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

const CursorTrail = () => {
  const [isMobile, setIsMobile] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 200 };
  const trailX = useSpring(cursorX, springConfig);
  const trailY = useSpring(cursorY, springConfig);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    window.addEventListener("mousemove", moveCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("resize", checkMobile);
    };
  }, [cursorX, cursorY]);

  if (isMobile) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999]">
      {/* Main cursor head */}
      <motion.div
        className="fixed w-4 h-4 rounded-full bg-primary mix-blend-difference"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      />

      {/* Trailing glow */}
      <motion.div
        className="fixed w-12 h-12 rounded-full border border-primary/30 blur-[2px]"
        style={{
          x: trailX,
          y: trailY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <div className="absolute inset-0 rounded-full bg-primary/10 animate-pulse" />
      </motion.div>

      {/* Laser line effect */}
      <motion.div
        className="fixed w-[1px] h-[1px] bg-primary/20 blur-[1px]"
        style={{
          x: trailX,
          y: trailY,
          width: "2px",
          height: "2px",
          translateX: "-50%",
          translateY: "-50%",
          boxShadow: "0 0 20px 2px hsl(var(--primary))",
        }}
      />
    </div>
  );
};

export default CursorTrail;
