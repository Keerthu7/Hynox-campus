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
    title: "AI Foundations & GenAI",
    icon: <Rocket className="w-5 h-5" />,
    color: "text-amber-700",
    bg: "bg-amber-50",
    border: "border-amber-500",
    description: "Intro to AI, identifying AI in real life, Rule-Based vs Learning-Based AI, and mastering prompt engineering.",
  },
  {
    act: "Day 2",
    title: "LLMs, APIs & Project",
    icon: <Zap className="w-5 h-5" />,
    color: "text-teal-700",
    bg: "bg-teal-50",
    border: "border-teal-500",
    description: "Deep dive into Large Language Models, Transformer architecture, APIs, and building a mini AI project.",
  },
  {
    act: "Day 3",
    title: "Careers & Showcase",
    icon: <Shield className="w-5 h-5" />,
    color: "text-violet-700",
    bg: "bg-violet-50",
    border: "border-violet-500",
    description: "Explore AI productivity tools, map out AI career pathways, and present the final capstone project.",
  },
];

const OUTCOMES = [
  {
    title: "Deep AI & LLM Knowledge",
    color: "text-emerald-700",
    bg: "bg-emerald-50",
    border: "border-emerald-500",
    desc: "Understand AI foundations, how Generative AI, LLMs, and Transformer models work under the hood.",
  },
  {
    title: "Advanced Prompting & APIs",
    color: "text-amber-700",
    bg: "bg-amber-50",
    border: "border-amber-500",
    desc: "Write and optimize advanced prompts, and understand how APIs connect applications to AI models.",
  },
  {
    title: "Project Portfolio & Careers",
    color: "text-violet-700",
    bg: "bg-violet-50",
    border: "border-violet-500",
    desc: "Build a complete AI-powered app, explore AI career pathways, and leave with a real project and certification.",
  },
];

const STUDENT_BENEFITS = [
  "Deep exposure to LLMs, Transformers, and APIs",
  "A real AI project built and presented by the student",
  "AI Career Map — personalised next steps guide",
  "Certificate of Completion with their name",
  "AI thinking skills they carry beyond the classroom",
];

const SCHOOL_BENEFITS = [
  "Zero infrastructure requirement — just a projector",
  "Fully managed session by a trained facilitator",
  "Student feedback report after every session",
  "Future-ready institution positioning",
  "Comprehensive 3-day deep immersion program",
];

const PROGRAM_DETAILS = [
  ["Duration",        "3-Days (1 Full, 2 Half Days)", "bg-[#00C365]/5"],
  ["Audience",        "Grade 6 to Grade 9", "bg-white"],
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
    title: "Session 1 | What is AI? — Beyond Science Fiction",
    topics: [
      "What is AI really vs what movies show",
      "Human intelligence vs Machine intelligence — who wins where",
      "How AI works: data, patterns, predictions",
      "Input → Processing → Output model — live demonstration",
      "A brief history: from chess computers to ChatGPT"
    ],
    activity: "Discussion: Which jobs do you think AI will change the most? Students vote and debate."
  },
  {
    id: "session-2",
    title: "Session 2 | AI is Already Running Your Life",
    topics: [
      "Voice assistants — how they understand what you say",
      "Recommendation engines — why YouTube always knows what to show",
      "Face recognition — accuracy, speed, controversy",
      "Navigation AI — Google Maps predicting traffic",
      "Chatbots — how they decide what to reply"
    ],
    activity: "Students trace their morning routine and identify every point where AI was involved."
  },
  {
    id: "session-3",
    title: "Session 3 | Rule-Based AI vs Learning-Based AI",
    topics: [
      "Rule-Based AI — If-Then logic, decision trees, expert systems",
      "Learning-Based AI — supervised, unsupervised, reinforcement learning",
      "Real classroom examples for each type",
      "Industry example: how banks use rules AND learning together",
      "When to use which type"
    ],
    activity: "Class creates a rule-based grading system on the board. Then trainer shows how ML would do the same thing differently."
  },
  {
    id: "session-4",
    title: "Session 4 | Introduction to Generative AI",
    topics: [
      "What Generative AI is and is not",
      "Text, image, audio, video generation",
      "The next-word prediction concept — how LLMs actually think",
      "GPT vs Gemini vs Claude — what is different",
      "Live demo: AI writes, draws and speaks"
    ],
    activity: "Students shout out a topic — trainer creates AI content on it live — class votes best output."
  },
  {
    id: "session-5",
    title: "Session 5 | Prompt Engineering — The Most Valuable Skill of 2025",
    topics: [
      "What is a prompt?",
      "Bad prompt vs good prompt — live comparison",
      "Role prompting, chain-of-thought, few-shot examples",
      "Industry use: how companies write system prompts for their AI tools",
      "Prompt templates for study, writing and productivity"
    ],
    activity: "Prompt Battle Championship — 4 rounds, students compete in teams to get the best AI output for a challenge. Winner announced."
  },
  {
    id: "session-6",
    title: "Session 6 | Large Language Models — How They Actually Work",
    topics: [
      "What is an LLM — why 'Large'?",
      "Training data — what an LLM has read",
      "Tokens — the building blocks of LLM thinking",
      "Probability and next-token prediction simplified",
      "Why LLMs hallucinate — and what to do about it"
    ],
    activity: "Students guess the next word in 5 different sentences. Compare their predictions to ChatGPT. Who is more accurate?"
  },
  {
    id: "session-7",
    title: "Session 7 | Transformer Architecture — The Engine Inside ChatGPT",
    topics: [
      "What is a Transformer model — simplified visual explanation",
      "Attention mechanism — how AI decides what is important in a sentence",
      "Encoder vs Decoder — simply explained",
      "Why Transformers changed everything in 2017",
      "Industry context: every major AI tool uses Transformers"
    ],
    activity: "Trainer draws the Transformer on the whiteboard step by step. Students label the parts and explain in their own words."
  },
  {
    id: "session-8",
    title: "Session 8 | APIs — The Bridge Between AI and Applications",
    topics: [
      "What is an API? — The restaurant analogy",
      "Request and Response model explained simply",
      "How your app sends a message to an AI model and gets a reply",
      "REST APIs — what they are, how they work",
      "Live demo: calling the OpenAI API and seeing the raw response"
    ],
    activity: "Students draw the flow: User → App → API → AI Model → Response → User. Each student explains one step."
  },
  {
    id: "session-9",
    title: "Session 9 | Mini Project Day — Build a Real AI Application (90 mins)",
    topics: [
      "Project briefing — 3 options to choose from",
      "AI Story Generator — takes a theme and generates a full story",
      "AI Homework Helper — explains concepts in simple language",
      "AI Exam Prep Bot — generates practice questions on any topic",
      "Trainer demonstrates the build step by step using live code"
    ],
    activity: "Students choose their project, observe the build, suggest inputs and test outputs live. Each group presents their project output to the class in 2 minutes."
  },
  {
    id: "session-10",
    title: "Session 10 | Responsible AI, Ethics and Safety (30 mins)",
    topics: [
      "AI is powerful — but not always right",
      "Hallucinations, bias and misinformation in AI",
      "Privacy — what not to share with AI tools",
      "Deepfakes — how to spot them",
      "Real cases where AI caused harm and what was learned"
    ],
    activity: "Spot the deepfake — trainer shows 6 images, students write real or fake. Class discusses how to verify AI content."
  },
  {
    id: "session-11",
    title: "Session 11 | AI Tools for Productivity — Use AI Like a Pro (45 mins)",
    topics: [
      "AI for writing — drafting emails, essays, reports",
      "AI for research — finding and summarising information faster",
      "AI for studying — creating flashcards, practice tests, summaries",
      "AI for creativity — designing posters, writing stories, making music",
      "Industry workflow: how a professional uses AI in one workday"
    ],
    activity: "Each student picks one task they do every week and explores how to use AI to do it 3x faster. Share with class."
  },
  {
    id: "session-12",
    title: "Session 12 | AI Career Landscape — Your Future in AI (60 mins)",
    topics: [
      "AI roles in 2025 and beyond — the full career map",
      "Prompt Engineer — what they do, what they earn",
      "AI Product Manager — bridging AI and business",
      "ML Engineer vs Data Scientist — what is the difference",
      "AI in non-tech careers — law, medicine, design, education",
      "What to learn now to be ready: Python, math, tools"
    ],
    activity: "Each student writes their AI career vision: 'In 5 years I want to work as ___ using AI to ___.' Share and discuss."
  },
  {
    id: "session-13",
    title: "Session 13 | Capstone Project Showcase + Certification (75 mins)",
    topics: [
      "Student groups present their AI project from Day 2",
      "Trainer and peers give structured feedback",
      "Best project announced — winner recognition",
      "Key learnings recap — what each day covered",
      "What to explore next — resources, courses, communities"
    ],
    activity: "Each group gets 3 minutes to present. Class votes on Best Project, Most Creative Idea and Most Practical Use Case. Certificates distributed."
  },
  {
    id: "session-14",
    title: "Session 14 | Q&A with Industry Expert — Ask Anything About AI (30 mins)",
    topics: [
      "Open Q&A with the industry trainer",
      "Students ask real questions about AI careers, tools and the future",
      "Trainer shares personal industry stories — what AI looks like from the inside",
      "Resources to continue the learning journey",
      "Hynox Campus community and next programs"
    ],
    activity: "Rapid fire round — students ask one question each. Trainer answers in 60 seconds per question. High energy close to the workshop."
  }
];

// ── COMPONENT ────────────────────────────────────────────────

const GenAIThreeDayBootcamp = () => {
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
              <span className="text-[10px] font-bold tracking-[0.4em] text-[#00C365] uppercase mb-6 block" data-aos="fade-up">Three-Day Program</span>
              <h1 className="text-[28px] md:text-[48px] font-bold text-white leading-[1.2] mb-6">
                GenAI Three-Day Bootcamp <br />for <span className="text-[#00C365]">School Students</span>
              </h1>
              <p className="text-[#94a3b8] text-base md:text-xl font-medium mb-10 max-w-xl mx-auto" data-aos="fade-up" data-aos-delay="400">
                Three Days. Deep AI Immersion. Real Portfolios. <br />
                The ultimate AI experience designed for curious minds.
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
                A comprehensive 3-day AI immersion for students from Grade 6 to Grade 9.
                Delivered by a trained industry professional using just a projector — <span className="text-[#0F172A] font-bold">no student laptops needed.</span>
              </p>
              <p>
                Students walk away having built their own AI product, explored real-world career paths, and developed a deep understanding of LLMs and Transformers.
              </p>
            </div>
          </div>
        </section>

        {/* ── 3-ACT FORMAT ───────────────────────────────── */}
        <section className="py-16 bg-slate-50 relative overflow-hidden">
          <div className="container mx-auto px-6 max-w-5xl relative z-10">
            <div className="text-center mb-12" data-aos="fade-up">
              <h2 className="text-2xl md:text-3xl font-bold text-[#0F172A] mb-3">The Learning Format</h2>
              <p className="text-slate-500 text-base font-medium">Designed to deeply engage students over three immersive days.</p>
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
              <AgendaAccordion sessions={AGENDA_SESSIONS} programName="GenAI Three-Day Bootcamp" />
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
                No laptops. No complexity. Just a deep immersion session that your students will never forget.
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

export default GenAIThreeDayBootcamp;
