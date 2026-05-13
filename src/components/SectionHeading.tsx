import AnimatedSection from "./AnimatedSection";

interface Props {
  tag: string;
  title: string;
  description?: string;
}

const SectionHeading = ({ tag, title, description }: Props) => (
  <AnimatedSection className="text-center mb-16">
    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl bg-white shadow-sm border border-slate-200 mb-6 relative group overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-800 relative z-10">
        {tag}
      </span>
    </div>
    <h2 className="font-display text-4xl md:text-6xl font-black mb-6 text-balance tracking-tighter text-slate-900 leading-none">{title}</h2>
    {description && (
      <p className="text-muted-foreground max-w-2xl mx-auto text-balance">{description}</p>
    )}
  </AnimatedSection>
);

export default SectionHeading;
