import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, X, User, Sparkles, Mic, Calendar, Sliders } from "lucide-react";

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

const ROHIT_INFO = {
  name: "Rohit Daine",
  role: "Flutter Developer at Baap Company",
  education: "Pursuing Bachelor of Computer Applications (BCA)",
  experience: "Flutter Developer at Baap Company (Manchar, Pune). Expert in cross-platform apps (Android, iOS, Web) using Flutter with GetX and Node.js.",
  professionalSummary: "Dedicated Flutter developer with hands-on experience in developing high-quality applications. Eager to apply skills to real-world projects and continue growing as a software developer.",
  projects: [
    {
      title: "Janhit App (Citizen Grievance System)",
      description: "Complaint registration, real-time tracking, officer management, and notifications. Role-based access (Citizen, Officer, Admin). Integrated APIs for seamless complaint management."
    },
    {
      title: "Real Estate App (Property Management System)",
      description: "Modules like property listing, search filters, agent management, and favorites. Intuitive UI for buyers and sellers."
    },
    {
      title: "E-Commerce App (Digital Marketplace)",
      description: "User authentication, product catalogs, cart management, and payment gateway integration. Smooth shopping experience."
    }
  ],
  contact: {
    whatsapp: "+91 8080959502",
    email: "rohitdaine420@gmail.com",
    location: "Manchar, Pune Maharashtra"
  }
};

const AIChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [personality, setPersonality] = useState<"professional" | "friendly" | "hacker">("friendly");
  const [isListening, setIsListening] = useState(false);
  const [pos, setPos] = useState(() => {
    const saved = localStorage.getItem("ai-chatbot-pos");
    return saved ? JSON.parse(saved) : { x: 0, y: 0 };
  });

  useEffect(() => {
    localStorage.setItem("ai-chatbot-pos", JSON.stringify(pos));
  }, [pos]);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Namaste! I'm Rohit's AI Assistant. How can I help you today?",
      isBot: true,
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const toggleSpeech = () => {
    if (!('webkitSpeechRecognition' in window)) {
      alert("Voice recognition not supported in this browser.");
      return;
    }
    // @ts-ignore
    const recognition = new webkitSpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInputValue(transcript);
      handleSend(transcript);
    };
    recognition.start();
  };

  const handleSend = async (overrideInput?: string) => {
    const text = overrideInput || inputValue;
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: text,
      isBot: false,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    try {
      const response = await fetchGroqResponse(text);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response,
        isBot: true,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
       setMessages((prev) => [...prev, {
         id: Date.now().toString(),
         text: "I'm having trouble connecting to my brain right now. Please try again later!",
         isBot: true,
         timestamp: new Date()
       }]);
    } finally {
      setIsTyping(false);
    }
  };

  const fetchGroqResponse = async (userQuery: string) => {
    const apiKey = import.meta.env.VITE_GROQ_API_KEY;
    const systemPrompt = `
      You are "Rohit AI ChatBot", the official AI representative of Rohit Daine.
      Your name is "Rohit AI ChatBot".
      Rohit Daine is your creator and the professional you represent.
      
      IMPORTANT: You are NOT Rohit Daine. You are his AI Assistant named "Rohit AI ChatBot".
      Do NOT confuse your name with Rohit's location (Manchar).
      
      CONTEXT ABOUT ROHIT:
      - Role: ${ROHIT_INFO.role}
      - Location: ${ROHIT_INFO.contact.location}
      - Education: ${ROHIT_INFO.education}
      - Summary: ${ROHIT_INFO.professionalSummary}
      - Key Projects: ${JSON.stringify(ROHIT_INFO.projects)}
      - Contact: WhatsApp ${ROHIT_INFO.contact.whatsapp}, Email ${ROHIT_INFO.contact.email}
      
      PERSONALITY: ${personality}
      - If professional: Be concise, corporate, and formal.
      - If friendly: Be warm, enthusiastic, and helpful. Use emojis.
      - If hacker: Use technical jargon, be slightly mysterious, and use terminal-like style.
      
      INSTRUCTIONS:
      - BE CONCISE. Do not write long paragraphs.
      - DO NOT USE EMOJIS. Use only plain text.
      - Answer ONLY what is asked. Do not volunteer extra information.
      - If a user sends a greeting (like 'hi'), reply with a short greeting.
      - Answer in the language the user uses (English, Hindi, or Marathi).
    `;

    try {
      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "llama-3.1-8b-instant",
          messages: [
            { role: "system", content: systemPrompt },
            ...messages.slice(-6).map(m => ({
              role: m.isBot ? "assistant" : "user",
              content: m.text
            })),
            { role: "user", content: userQuery }
          ],
          temperature: 0.7,
          max_tokens: 500
        })
      });

      const data = await response.json();

      if (!response.ok) {
        console.error("Groq API Error Details:", data);
        return `API Error: ${data.error?.message || "Unknown error occurred"}. Please check your API key or usage limits.`;
      }

      return data.choices?.[0]?.message?.content || "I received an empty response from my AI engine. Please try again.";
    } catch (error) {
      console.error("Fetch Error:", error);
      throw error;
    }
  };

  return (
    <>
      <motion.div
        drag
        dragMomentum={false}
        onDragEnd={(e, info) => setPos({ x: pos.x + info.offset.x, y: pos.y + info.offset.y })}
        className="fixed bottom-28 right-4 md:right-8 z-[100] group cursor-grab active:cursor-grabbing select-none"
        style={{ x: pos.x, y: pos.y }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
      >
        <div className="relative pointer-events-none">
          <div className="hidden md:block absolute right-full mr-4 top-1/2 -translate-y-1/2 px-4 py-2 bg-black/80 backdrop-blur-md rounded-xl text-white text-[10px] font-bold uppercase tracking-widest whitespace-nowrap opacity-0 group-hover:opacity-100 group-hover:-translate-x-2 transition-all duration-500 pointer-events-none border border-white/10">
            Ask Rohit AI
          </div>

          <div
            onClick={() => setIsOpen(!isOpen)}
            className="w-16 h-16 rounded-full bg-white shadow-2xl flex items-center justify-center relative overflow-hidden border-2 border-primary/20 group-hover:scale-110 active:scale-95 transition-all duration-300 pointer-events-auto cursor-pointer"
          >
            <div className="absolute inset-0 bg-primary/5" />
            <img 
              src="/chatbot.png" 
              alt="ChatBot" 
              draggable="false"
              className="w-full h-full object-cover relative z-10 scale-105 select-none"
            />
            <div className="absolute top-4 right-4 w-2.5 h-2.5 bg-green-500 border border-white/20 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.6)] z-20" />
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-0 md:bottom-24 left-0 md:left-auto md:right-6 w-full md:w-[400px] h-full md:h-[600px] max-h-[100dvh] md:max-h-[calc(100vh-140px)] bg-card border-t md:border border-border rounded-t-2xl md:rounded-2xl shadow-2xl z-[110] flex flex-col overflow-hidden glass-strong"
          >
            <div className="p-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white flex flex-col gap-2 shadow-lg shrink-0">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-1 px-2 bg-white rounded-lg">
                    <img src="/chatbot.png" alt="ChatBot" draggable="false" className="w-8 h-8 object-contain" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-sm text-white">Rohit AI ChatBot</h3>
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-300 animate-pulse" />
                      <span className="text-[10px] text-white/80 uppercase tracking-wider">Online</span>
                    </div>
                  </div>
                </div>
                <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors text-white">
                  <X size={22} />
                </button>
              </div>

              <div className="flex items-center gap-2 mt-2 bg-white/10 p-1.5 rounded-lg overflow-x-auto scrollbar-none backdrop-blur-sm">
                <Sliders size={12} className="text-white/60 shrink-0" />
                {(["professional", "friendly", "hacker"] as const).map((p) => (
                  <button
                    key={p}
                    onClick={() => setPersonality(p)}
                    className={`text-[9px] px-2 py-1 rounded-md capitalize transition-all whitespace-nowrap ${
                      personality === p ? "bg-white text-blue-600 font-bold shadow-md" : "text-white/60 hover:text-white"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-slate-50/80 to-white/50 scroll-smooth">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.isBot ? "justify-start" : "justify-end"}`}>
                  <div className={`flex gap-2 max-w-[85%] ${msg.isBot ? "flex-row" : "flex-row-reverse"}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 overflow-hidden ${
                      msg.isBot ? "bg-white border border-blue-500/20" : "bg-blue-600 text-white"
                    }`}>
                      {msg.isBot ? <img src="/chatbot.png" alt="bot" draggable="false" className="w-6 h-6 object-contain" /> : <User size={16} />}
                    </div>
                    <div className={`p-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
                      msg.isBot ? "bg-white text-slate-800 border border-slate-100" : "bg-blue-600 text-white shadow-lg shadow-blue-900/20"
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex gap-2 bg-white/80 border border-slate-100 p-3 rounded-2xl shadow-sm">
                    {[0, 0.2, 0.4].map((d) => (
                      <motion.div key={d} animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 0.6, delay: d }} className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    ))}
                    <span className="text-[10px] text-muted-foreground ml-2 italic">AI is thinking...</span>
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 border-t border-slate-100 bg-white/90 backdrop-blur-md pb-safe">
              <div className="flex gap-2">
                <button
                  onClick={toggleSpeech}
                  className={`p-2 rounded-xl transition-all ${isListening ? "bg-red-500 text-white animate-pulse" : "bg-slate-100 text-slate-500 hover:text-blue-500"}`}
                >
                  <Mic size={18} />
                </button>
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Ask me something..."
                  className="flex-1 bg-slate-100/50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40 transition-all text-slate-900"
                />
                <button
                  onClick={() => handleSend()}
                  disabled={!inputValue.trim() || isTyping}
                  className="p-2 bg-blue-600 text-white rounded-xl disabled:opacity-50 hover:bg-blue-500 transition-all shadow-lg shadow-blue-900/20"
                >
                  <Send size={18} />
                </button>
              </div>
              <div className="mt-3 flex gap-4 justify-center">
                <button onClick={() => handleSend("Tell me about your tech stack")} className="text-[10px] text-blue-400/70 hover:text-blue-400 transition-colors flex items-center gap-1">
                  <Sparkles size={10} /> Tech Stack
                </button>
                <button onClick={() => handleSend("Show me your latest projects")} className="text-[10px] text-blue-400/70 hover:text-blue-400 transition-colors flex items-center gap-1">
                  <Calendar size={10} /> Work Experience
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIChatBot;
