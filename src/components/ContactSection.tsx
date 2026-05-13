import { useState, FormEvent } from "react";
import { Send, MapPin, Mail, Phone } from "lucide-react";
import { toast } from "sonner";
import AnimatedSection from "./AnimatedSection";
import SectionHeading from "./SectionHeading";

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent, method: 'whatsapp' | 'email' = 'whatsapp') => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Please fill in all fields.");
      return;
    }

    setLoading(true);

    const subject = `Portfolio Inquiry from ${form.name}`;
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`;

    if (method === 'whatsapp') {
      const whatsappUrl = `https://wa.me/918080959502?text=${encodeURIComponent(`*${subject}*\n\n${body}`)}`;
      window.open(whatsappUrl, "_blank");
      toast.success("Opening WhatsApp...");
    } else {
      const mailtoUrl = `mailto:rohitdaine420@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailtoUrl;
      toast.success("Opening your Email client...");
    }

    setLoading(false);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="pt-16 pb-16 relative">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-primary/5 blur-[150px] pointer-events-none" />
      <div className="container mx-auto px-6 relative z-10">
        <SectionHeading
          tag="Contact"
          title="Let's Work Together"
          description="Have a project in mind? Let's chat and bring your ideas to life."
        />

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <AnimatedSection delay={0.1}>
            <div className="space-y-8">
              <div>
                <h3 className="font-display text-xl font-semibold mb-4">Get in touch</h3>
                <p className="text-muted-foreground">
                  Whether you need a mobile app, web application, or full-stack solution — I'm here to help.
                </p>
              </div>

              {[
                { icon: <Mail size={18} className="text-primary" />, label: "rohitdaine420@gmail.com" },
                { 
                  icon: (
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" className="text-primary">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.937 3.672 1.43 5.661 1.43h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                    </svg>
                  ), 
                  label: "+91 8080959502" 
                },
                { icon: <MapPin size={18} className="text-primary" />, label: "Manchar, Pune Maharashtra" },
              ].map((info) => (
                <div key={info.label} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    {info.icon}
                  </div>
                  <span className="text-muted-foreground">{info.label}</span>
                </div>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 space-y-6">
              {[
                { key: "name" as const, label: "Your Name", type: "text" },
                { key: "email" as const, label: "Email Address", type: "email" },
              ].map((field) => (
                <div key={field.key}>
                  <label className="text-sm text-muted-foreground mb-2 block">{field.label}</label>
                  <input
                    type={field.type}
                    value={form[field.key]}
                    onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-secondary border border-border focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all text-foreground"
                    placeholder={field.label}
                  />
                </div>
              ))}
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">Message</label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl bg-secondary border border-border focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all text-foreground resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={(e) => handleSubmit(e, 'whatsapp')}
                  disabled={loading}
                  className="py-3.5 rounded-xl bg-emerald-500 text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-emerald-600 transition-all disabled:opacity-50 shadow-lg shadow-emerald-500/10"
                >
                  WhatsApp <Send size={14} />
                </button>
                <button
                  type="button"
                  onClick={(e) => handleSubmit(e, 'email')}
                  disabled={loading}
                  className="py-3.5 rounded-xl bg-slate-900 text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-black transition-all disabled:opacity-50 shadow-lg shadow-black/10 dark:bg-white dark:text-black"
                >
                  Email <Mail size={14} />
                </button>
              </div>
            </form>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
