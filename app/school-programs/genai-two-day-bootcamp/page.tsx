"use client"

import { useEffect } from "react"
import Link from "next/link"
import SchoolHeader from "@/components/SchoolHeader"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { CheckCircle, Zap, Shield, Rocket, Download } from "lucide-react"
import { AgendaAccordion } from "@/components/AgendaAccordion"
import AOS from "aos"
import "aos/dist/aos.css"

// ── DATA ─────────────────────────────────────────────────────

const ACTS = [
  {
    act: "Day 1",
    title: "AI Foundations & Careers",
    icon: <Rocket className="w-5 h-5" />,
    color: "text-amber-700",
    bg: "bg-amber-50",
    border: "border-amber-500",
    description: "Intro to AI, real-world applications, types of AI, and exploring industry career pathways.",
  },
  {
    act: "Day 2",
    title: "GenAI & Prompting",
    icon: <Zap className="w-5 h-5" />,
    color: "text-teal-700",
    bg: "bg-teal-50",
    border: "border-teal-500",
    description: "Dive into Generative AI, master advanced prompt engineering, and understand LLM APIs.",
  },
  {
    act: "Day 2",
    title: "Project & Ethics",
    icon: <Shield className="w-5 h-5" />,
    color: "text-violet-700",
    bg: "bg-violet-50",
    border: "border-violet-500",
    description: "Team-based hands-on session to build a working AI application and learn responsible AI usage.",
  },
];

const OUTCOMES = [
  {
    title: "AI Demystified & Careers",
    color: "text-emerald-700",
    bg: "bg-emerald-50",
    border: "border-emerald-500",
    desc: "Understand Artificial Intelligence, identify its everyday applications, and explore AI-driven career paths.",
  },
  {
    title: "Advanced Prompt Mastery",
    color: "text-amber-700",
    bg: "bg-amber-50",
    border: "border-amber-500",
    desc: "Write effective prompts, apply advanced prompt engineering techniques, and observe AI outputs live.",
  },
  {
    title: "Team-Based AI Project",
    color: "text-violet-700",
    bg: "bg-violet-50",
    border: "border-violet-500",
    desc: "Build and present a working AI application in teams, and develop awareness of ethical considerations.",
  },
];

const STUDENT_BENEFITS = [
  "Live exposure to ChatGPT, Gemini and AI tools",
  "Advanced Prompt Engineering skills through live challenges",
  "Their own GenAI product built in teams",
  "Certificate of Completion with their name",
  "AI thinking skills they carry beyond the classroom",
];

const SCHOOL_BENEFITS = [
  "Zero infrastructure requirement — just a projector",
  "Fully managed session by a trained facilitator",
  "Student feedback report after every session",
  "Future-ready institution positioning",
  "Option to scale to a full week or month program",
];

const PROGRAM_DETAILS = [
  ["Duration",        "2-Days (Full Day each)", "bg-[#00C365]/5"],
  ["Audience",        "Grade 6 to Grade 12", "bg-white"],
  ["Level",           "Beginner Friendly", "bg-[#00C365]/5"],
  ["Mode",            "Offline (In-Campus)", "bg-white"],
  ["Format",          "Interactive + Activity-Based", "bg-[#00C365]/5"],
  ["Trainer",         "Industry Professional", "bg-white"],
];

const STEPS = [
  "Fill the Partnership Request Form",
  "Our team will contact you within 24h",
  "We align on session date & logistics",
  "Session delivered by facilitator",
  "Feedback report shared with school",
];

const AGENDA_SESSIONS = [
  {
    id: "session-1",
    title: "Session 1 | Introduction to Artificial Intelligence (60 mins)",
    topics: [
      "What is Artificial Intelligence? — real vs movie AI",
      "Human intelligence vs Machine intelligence",
      "How AI works: data, patterns and predictions",
      "Input → Processing → Output concept with live examples"
    ],
    activity: "Discussion: If you could build a smart machine, what problem in your school would you solve?"
  },
  {
    id: "session-2",
    title: "Session 2 | AI in Real Life — It's Already Around You (45 mins)",
    topics: [
      "Voice assistants — Alexa, Siri, Google Assistant",
      "Recommendation systems — YouTube, Netflix, Swiggy",
      "Face recognition — phones, security cameras",
      "Navigation and traffic prediction — Google Maps",
      "Chatbots — customer service, WhatsApp bots"
    ],
    activity: "Students list 5 AI features they have used in the last 24 hours — compare lists with the class."
  },
  {
    id: "session-3",
    title: "Session 3 | Types of AI — Rule-Based vs Learning-Based (60 mins)",
    topics: [
      "Rule-Based AI — If-Then logic with real examples",
      "4 types: Simple, Decision Tree, Expert Systems, Logic-Based",
      "Learning-Based AI — AI that improves with data",
      "Supervised, Unsupervised, and Reinforcement Learning examples"
    ],
    activity: "Students write 3 If-Then rules for school situations. Then guess which type of learning matches how they learn from teachers, patterns and rewards."
  },
  {
    id: "session-4",
    title: "Session 4 | AI & Careers — Industry Applications (45 mins)",
    topics: [
      "How AI is transforming industries — healthcare, gaming, finance, agriculture, entertainment",
      "A day in the life of an AI professional — real industry stories",
      "Emerging career paths — AI Engineer, Data Scientist, Prompt Engineer, AI Product Manager",
      "Skills students can start building today to prepare for an AI-driven future"
    ],
    activity: "Career Mapping — students match their personal interests (art, sports, science, storytelling) to an AI-powered career path and share with the class."
  },
  {
    id: "session-5",
    title: "Session 5 | Introduction to Generative AI (45 mins)",
    topics: [
      "What is Generative AI? — AI that creates new content",
      "Text, Images, Music and Video generation",
      "The next-word prediction concept made simple",
      "How ChatGPT, Gemini and Claude are different from search engines",
      "Live demo: AI writes a poem about the school"
    ],
    activity: "Students shout out words — trainer types live on ChatGPT — class watches AI complete the story in real time."
  },
  {
    id: "session-6",
    title: "Session 6 | GenAI Tools Demonstration + Prompt Engineering (60 mins)",
    topics: [
      "Live text generation demo",
      "Live image generation demo",
      "What is a prompt? Good prompt vs bad prompt comparison live",
      "Prompt Engineering — how to get better results from AI",
      "Role prompting, tone setting, instruction clarity"
    ],
    activity: "Prompt Battle — students compete to get the best output from ChatGPT for a given task. Best prompt wins."
  },
  {
    id: "session-7",
    title: "Session 7 | Advanced Prompt Engineering & LLM APIs (45 mins)",
    topics: [
      "Multi-step prompting and chaining instructions",
      "Giving AI context, examples and constraints for better output",
      "What is an LLM API? — how applications connect to AI models, explained simply",
      "Where AI fits inside a real app — from prompt to product"
    ],
    activity: "Students work in pairs to redesign a weak prompt from Day 1's Prompt Battle into a strong, structured prompt using what they've learned."
  },
  {
    id: "session-8",
    title: "Session 8 | Mini Project — Build an AI Application + Responsible AI (90 mins)",
    topics: [
      "Live guided build: AI Story Generator OR AI Homework Helper OR AI Announcement Generator",
      "Team-based build — students suggest inputs and see live outputs",
      "Responsible AI — AI is powerful but not perfect",
      "Do not share personal data, always verify, use responsibly"
    ],
    activity: "Teams pick a project option, work with the trainer to build it live, then present their mini project to the class. Certificates awarded during the closing showcase."
  }
];

// ── COMPONENT ────────────────────────────────────────────────

const GenAITwoDayBootcamp = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true, easing: "ease-out-cubic" })
  }, [])

  return (
    <div className="flex flex-col min-h-screen bg-white font-poppins overflow-x-hidden">
      <SchoolHeader />

      <main className="relative z-10 flex-grow">
        
        {/* ── HERO ───────────────────────────────────────── */}
        <section className="pt-32 pb-16 px-4 flex items-center justify-center relative overflow-hidden bg-white">
           <div 
            className="absolute inset-0 z-0 pointer-events-none opacity-[0.2]"
            style={{
              backgroundImage: `linear-gradient(rgba(226, 232, 240, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(226, 232, 240, 0.5) 1px, transparent 1px)`,
              backgroundSize: '40px 40px'
            }}
          />
          <div className="w-full max-w-4xl bg-[#0f111a] border border-slate-800 rounded-[32px] p-8 md:p-14 text-center relative shadow-2xl overflow-hidden" data-aos="zoom-in-up">
            <div className="relative z-10">
              <span className="text-[10px] font-bold tracking-[0.4em] text-[#00C365] uppercase mb-6 block" data-aos="fade-up">Two-Day Program</span>
              <h1 className="text-[28px] md:text-[48px] font-bold text-white leading-[1.2] mb-6">
                GenAI Two-Day Bootcamp <br />for <span className="text-[#00C365]">School Students</span>
              </h1>
              <p className="text-[#94a3b8] text-base md:text-xl font-medium mb-10 max-w-xl mx-auto" data-aos="fade-up" data-aos-delay="400">
                Two Days. Hands-on AI. Real Careers. <br />
                A deeper dive into AI, designed for curious minds.
              </p>
              <div data-aos="fade-up" data-aos-delay="600" className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact">
                  <Button className="h-12 px-8 rounded-xl bg-[#00C365] hover:bg-[#00ad58] text-white font-bold text-base transition-all active:scale-95 shadow-lg shadow-[#00C365]/20">
                    Request a Session
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ── WHAT IS THIS PROGRAM ───────────────────────── */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-6 max-w-3xl text-center" data-aos="fade-up">
            <h2 className="text-2xl md:text-3xl font-bold text-[#0F172A] mb-8">What is This <span className="text-[#00C365]">Program?</span></h2>
            <div className="space-y-4 text-slate-600 text-base md:text-lg leading-relaxed font-medium">
              <p>
                An extended, classroom-based AI awareness and skill session for students from Grade 6 to Grade 12.
                Delivered by a trained facilitator using just a projector — <span className="text-[#0F172A] font-bold">no student laptops needed.</span>
              </p>
              <p>
                With an additional day to explore careers, advanced prompting, and a full team-based project showcase, students gain a richer, hands-on understanding of AI.
              </p>
            </div>
          </div>
        </section>

        {/* ── 3-ACT FORMAT ───────────────────────────────── */}
        <section className="py-16 bg-slate-50 relative overflow-hidden">
          <div className="container mx-auto px-6 max-w-5xl relative z-10">
            <div className="text-center mb-12" data-aos="fade-up">
              <h2 className="text-2xl md:text-3xl font-bold text-[#0F172A] mb-3">The Learning Format</h2>
              <p className="text-slate-500 text-base font-medium">Designed to keep every student engaged throughout the two days.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {ACTS.map((a, i) => (
                <div
                  key={i}
                  data-aos="fade-up"
                  data-aos-delay={i * 200}
                  className={`bg-white border-b-4 ${a.border} rounded-[24px] p-6 shadow-lg transition-all duration-500 hover:-translate-y-1`}
                >
                  <div className={`w-10 h-10 ${a.bg} ${a.color} rounded-lg flex items-center justify-center mb-4`}>
                    {a.icon}
                  </div>
                  <span className={`text-[9px] font-black uppercase tracking-widest ${a.color} block mb-2`}>{a.act}</span>
                  <h3 className="text-lg font-bold text-[#0F172A] mb-3">{a.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed font-medium">{a.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── OUTCOMES ──────────────────────────────────────── */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-6 max-w-5xl">
            <div className="text-center mb-10" data-aos="fade-up">
              <h2 className="text-2xl md:text-3xl font-bold text-[#0F172A] mb-3">Student Outcomes</h2>
              <p className="text-slate-500 text-base font-medium">What students will achieve by the end of the bootcamp.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {OUTCOMES.map((o, i) => (
                <div
                  key={i}
                  data-aos="zoom-in"
                  data-aos-delay={i * 200}
                  className={`border border-slate-100 rounded-[24px] p-6 flex flex-col gap-4 shadow-xl transition-all hover:bg-slate-50/50`}
                >
                  <h3 className={`text-xl font-bold ${o.color}`}>{o.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed font-medium">{o.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── BENEFITS ───────────────────────────────────── */}
        <section className="py-16 bg-slate-900 text-white overflow-hidden relative">
          <div className="container mx-auto px-6 max-w-5xl relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div data-aos="fade-right">
                <h2 className="text-2xl md:text-3xl font-bold mb-8 text-white">What <span className="text-[#00C365]">Students Get</span></h2>
                <ul className="space-y-4">
                  {STUDENT_BENEFITS.map((item, j) => (
                    <li key={j} className="flex items-start gap-3 text-slate-300 text-base font-medium group">
                      <div className="w-5 h-5 rounded-full bg-[#00C365]/20 flex items-center justify-center text-[#00C365] flex-shrink-0 mt-0.5 transition-all group-hover:scale-110">
                        <CheckCircle className="w-3.5 h-3.5" />
                      </div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div data-aos="fade-left">
                <h2 className="text-2xl md:text-3xl font-bold mb-8 text-white">What <span className="text-[#00C365]">Schools Get</span></h2>
                <ul className="space-y-4">
                  {SCHOOL_BENEFITS.map((item, j) => (
                    <li key={j} className="flex items-start gap-3 text-slate-300 text-base font-medium group">
                      <div className="w-5 h-5 rounded-full bg-[#00C365]/20 flex items-center justify-center text-[#00C365] flex-shrink-0 mt-0.5 transition-all group-hover:scale-110">
                        <CheckCircle className="w-3.5 h-3.5" />
                      </div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-[#00C365] rounded-full blur-[120px] opacity-10" />
        </section>

        {/* ── INSIDE THE PROGRAM (AGENDA) ────────────────── */}
        <section className="py-16 bg-white relative">
          <div className="container mx-auto px-6 max-w-5xl">
            <div className="text-center mb-12" data-aos="fade-up">
              <h2 className="text-2xl md:text-4xl font-black text-[#0F172A] mb-3">Inside the <span className="text-[#00C365]">Program</span></h2>
              <p className="text-slate-500 text-base font-medium">Detailed session-by-session breakdown.</p>
            </div>
            
            <div data-aos="fade-up" data-aos-delay="200">
              <AgendaAccordion sessions={AGENDA_SESSIONS} programName="GenAI Two-Day Bootcamp" />
            </div>
          </div>
        </section>

        {/* ── PROGRAM DETAILS ────────────────────────────── */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-6 max-w-2xl">
            <h2 className="text-2xl md:text-3xl font-bold text-[#0F172A] mb-8 text-center" data-aos="fade-up">Program <span className="text-[#00C365]">Details</span></h2>
            <div className="rounded-[24px] overflow-hidden border border-slate-100 shadow-xl" data-aos="fade-up">
              {PROGRAM_DETAILS.map(([label, value, bg], i) => (
                <div
                  key={i}
                  className={`grid grid-cols-1 md:grid-cols-3 p-5 md:p-6 items-center gap-2 ${bg} border-b border-slate-50 last:border-0`}
                >
                  <span className="text-[10px] font-black uppercase text-[#00C365] tracking-widest">{label}</span>
                  <span className="md:col-span-2 text-[#0F172A] font-bold text-base md:text-lg">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── HOW TO GET STARTED ─────────────────────────── */}
        <section className="py-16 bg-slate-50 relative">
          <div className="container mx-auto px-6 max-w-3xl text-center mb-10" data-aos="fade-up">
            <h2 className="text-2xl md:text-3xl font-bold text-[#0F172A] mb-3">How to Get Started</h2>
            <p className="text-slate-500 text-base font-medium">Simple 5-step process to transform your classroom.</p>
          </div>
          
          <div className="container mx-auto px-6 max-w-3xl space-y-3">
            {STEPS.map((step, i) => (
              <div
                key={i}
                data-aos="fade-up"
                data-aos-delay={i * 100}
                className="flex items-center gap-5 bg-white p-5 md:p-6 rounded-[24px] border border-slate-100 shadow-md hover:shadow-lg transition-all group"
              >
                <div className="w-10 h-10 bg-[#00C365] text-white rounded-xl flex items-center justify-center font-black text-lg shadow-md shadow-[#00C365]/20 group-hover:scale-110 transition-transform">
                  {i + 1}
                </div>
                <p className="text-slate-700 font-bold text-base md:text-lg">{step}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── CTA ────────────────────────────────────────── */}
        <section className="py-16 bg-white px-4">
          <div className="max-w-4xl mx-auto bg-[#00C365] rounded-[40px] p-10 md:p-16 text-center text-white relative shadow-2xl overflow-hidden shadow-[#00C365]/30" data-aos="zoom-in">
            <div className="relative z-10">
              <h2 className="text-2xl md:text-4xl font-black leading-tight mb-6">
                Ready to Bring GenAI to <br />Your Students?
              </h2>
              <p className="text-white/80 text-base md:text-xl font-medium mb-10 max-w-xl mx-auto">
                No laptops. No complexity. Just an extended session that your students will never forget.
              </p>
              <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
                <Link href="/contact">
                  <Button className="h-14 px-10 rounded-xl bg-white text-[#00C365] hover:bg-slate-50 font-black text-lg shadow-xl shadow-black/10 transition-all active:scale-95">
                    Request a Session
                  </Button>
                </Link>
                <Link href="/contact" className="flex items-center gap-2 group text-white/90 hover:text-white transition-colors font-bold text-base">
                  <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
                  <span>Download Overview</span>
                </Link>
              </div>
            </div>
            <div className="absolute -top-20 -left-20 w-48 h-48 bg-white/20 rounded-full blur-[80px]" />
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
};

export default GenAITwoDayBootcamp;
