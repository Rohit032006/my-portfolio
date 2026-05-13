import { motion } from "framer-motion";

const Signature = () => {
  return (
    <div className="relative w-40 h-16 flex items-center justify-center opacity-70 group-hover:opacity-100 transition-opacity">
      <svg
        viewBox="0 0 200 80"
        className="w-full h-full fill-none stroke-primary"
        xmlns="http://www.w3.org/2000/svg"
      >
        <motion.path
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          transition={{ duration: 2, ease: "easeInOut" }}
          strokeWidth="2"
          strokeLinecap="round"
          d="M30 50 C 40 20, 60 20, 70 50 C 80 80, 100 80, 110 50 C 120 20, 140 20, 150 50 C 160 80, 180 80, 190 50"
        />
        {/* Simplified name-like path */}
        <motion.text
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          x="40"
          y="55"
          className="fill-primary font-serif italic text-2xl"
          style={{ fontFamily: "'Dancing Script', cursive" }}
        >
          Rohit Daine
        </motion.text>
      </svg>
    </div>
  );
};

export default Signature;
