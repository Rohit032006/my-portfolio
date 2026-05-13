import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import SectionHeading from "./SectionHeading";

const CodeSVG = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </svg>
);

const RocketSVG = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
    <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
    <path d="M9 12H4s.5-1 1-4c2 0 3 .5 3 .5" />
    <path d="M15 11v5c0 3.5-1 4-4 4 0-2 .5-3 .5-3" />
  </svg>
);

const UserSVG = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const ZapSVG = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);

const highlights = [
  { icon: CodeSVG, title: "Clean Code", desc: "Writing maintainable, scalable code that teams love." },
  { icon: RocketSVG, title: "Fast Delivery", desc: "Shipping quality products on time, every time." },
  { icon: UserSVG, title: "User-Centric", desc: "Designing experiences that delight real users." },
  { icon: ZapSVG, title: "Performance", desc: "Optimizing every millisecond for the best experience." },
];

const AboutSection = () => (
  <section id="about" className="pt-16 pb-16 relative">
    {/* Background accent */}
    <div className="absolute top-1/4 right-0 w-64 h-64 bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
    
    <div className="container mx-auto px-6">
      <SectionHeading
        tag="About"
        title="Turning Ideas Into Reality"
        description="I'm a passionate developer who blends design thinking with technical expertise to build impactful digital products."
      />

      <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
        <AnimatedSection delay={0.1}>
          <div className="space-y-6">
            <p className="text-muted-foreground leading-relaxed text-lg">
              With 2+ years of experience in <span className="text-primary font-medium">Flutter</span>, and full-stack development, 
              I specialize in building cross-platform mobile apps and modern web applications 
              that are both beautiful and performant.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              My approach combines clean architecture principles with pixel-perfect design, 
              ensuring every product I build is scalable, maintainable, and delightful to use.
            </p>
            <motion.a
              whileHover={{ x: 5 }}
              href="#contact"
              className="inline-flex items-center gap-2 text-primary hover:text-accent font-bold tracking-tight transition-colors"
            >
              Let's work together <span className="text-xl">→</span>
            </motion.a>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-2 gap-4">
          {highlights.map((h, i) => (
            <AnimatedSection key={h.title} delay={0.1 + i * 0.1}>
              <motion.div 
                whileHover={{ y: -5 }}
                className="glass rounded-3xl p-6 hover:bg-primary/5 transition-all group border border-white/5 relative overflow-hidden"
              >
                {/* Subtle shine effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-500 relative z-10 shadow-lg shadow-black/20">
                  <h.icon />
                </div>
                <h3 className="font-display font-bold mb-2 relative z-10 group-hover:text-primary transition-colors">{h.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed relative z-10">{h.desc}</p>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
