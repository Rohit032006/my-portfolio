import { Briefcase } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import SectionHeading from "./SectionHeading";

const timeline = [
  {
    role: "Flutter Developer",
    company: "BAAP Company",
    period: "2024 – Present",
    desc: "Developing cross-platform applications for Android, iOS, and Web using Flutter with GetX. Handling API integration and seamless UI/UX implementation.",
  },
  {
    role: "HSC",
    company: "Annasaheb Awate College, Manchar",
    period: "2022 – 2023",
    desc: "Completed Higher Secondary Certificate with a focus on core subjects and initial interest in technology.",
  },
];

const ExperienceSection = () => (
  <section id="experience" className="pt-16 pb-16">
    <div className="container mx-auto px-6">
      <SectionHeading
        tag="Experience"
        title="My Journey"
        description="A timeline of my professional growth and achievements."
      />

      <div className="max-w-3xl mx-auto relative">
        {/* Vertical line */}
        <div className="absolute left-[23px] top-0 bottom-0 w-px bg-border" />

        <div className="space-y-12">
          {timeline.map((item, i) => (
            <AnimatedSection key={item.role} delay={i * 0.15}>
              <div className="flex gap-6 relative">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 relative z-10">
                  <Briefcase size={20} className="text-primary" />
                </div>
                <div className="glass rounded-2xl p-6 flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2 gap-2">
                    <h3 className="font-display font-semibold">{item.role}</h3>
                    <span className="text-xs text-primary font-medium px-3 py-1 rounded-full bg-primary/10 w-fit">
                      {item.period}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{item.company}</p>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default ExperienceSection;
