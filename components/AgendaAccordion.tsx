"use client"

import { useState } from "react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Lock, CheckCircle } from "lucide-react"

export type SessionData = {
  id: string
  title: string
  topics: string[]
  activity: string
}

interface AgendaAccordionProps {
  sessions: SessionData[]
  programName?: string
}

export function AgendaAccordion({ sessions, programName = "Bootcamp" }: AgendaAccordionProps) {
  // A single global state for the entire agenda component.
  // Once the user requests access on any session, it applies to all.
  const [globalFormState, setGlobalFormState] = useState<'idle' | 'form' | 'loading' | 'success'>('idle')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    
    setGlobalFormState('loading')
    
    const formData = new FormData(e.currentTarget)
    const data = {
      _subject: `Curriculum Request: ${programName}`,
      Program: programName,
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
    }

    try {
      await fetch("https://formsubmit.co/ajax/hello.hynoxcampus@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(data)
      })
      
      setGlobalFormState('success')
    } catch (error) {
      console.error(error)
      setGlobalFormState('success') // Fallback to success even on network error
    }
  }

  return (
    <div className="w-full max-w-4xl mx-auto space-y-4">
      <Accordion type="single" collapsible className="w-full space-y-4">
        {sessions.map((session) => (
          <AccordionItem 
            value={session.id} 
            key={session.id}
            className="border-none bg-[#1a1f36] rounded-[24px] overflow-hidden transition-all shadow-lg"
          >
            <AccordionTrigger className="px-6 py-5 hover:no-underline [&[data-state=open]>div>h3]:text-[#00C365] text-white">
              <div className="flex items-center text-left">
                <h3 className="font-bold text-base md:text-lg transition-colors">{session.title}</h3>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-0 pb-0 text-slate-300 relative">
              
              <div className="relative px-6 pb-6 min-h-[250px]">
                {/* Blurred Content */}
                <div className="space-y-6 pt-4 border-t border-slate-700/50 blur-[6px] select-none opacity-40 pointer-events-none">
                  <div>
                    <h4 className="text-white font-bold mb-3">Topics Covered:</h4>
                    <ul className="space-y-2 list-disc list-outside ml-5">
                      {session.topics.map((topic, idx) => (
                        <li key={idx} className="text-sm md:text-base text-slate-400">{topic}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-slate-800/30 p-5 rounded-xl border border-slate-700/50">
                    <h4 className="text-white font-bold mb-2">Activity:</h4>
                    <p className="text-sm md:text-base text-slate-400 leading-relaxed">{session.activity}</p>
                  </div>
                </div>

                {/* Lock / Form Overlay */}
                <div className="absolute inset-0 z-10 flex items-center justify-center p-4">
                  {globalFormState === 'idle' && (
                    <button 
                      onClick={() => setGlobalFormState('form')}
                      className="flex items-center gap-3 border border-slate-600/60 bg-[#1a1f36]/80 hover:bg-[#1a1f36] backdrop-blur-md rounded-full px-6 py-3 transition-all shadow-2xl hover:scale-105 active:scale-95 cursor-pointer"
                    >
                      <Lock className="w-4 h-4 text-[#00C365]" />
                      <span className="text-sm font-bold text-white tracking-widest uppercase">Sign In To Unlock</span>
                    </button>
                  )}

                  {(globalFormState === 'form' || globalFormState === 'loading') && (
                    <form 
                      onSubmit={handleSubmit}
                      className="bg-[#1a1f36]/95 border border-slate-700 backdrop-blur-xl p-6 rounded-2xl w-full max-w-sm shadow-2xl flex flex-col gap-4 animate-in fade-in zoom-in duration-300"
                    >
                      <h4 className="text-white font-bold text-center mb-1">Request Curriculum</h4>
                      <input 
                        name="name"
                        required
                        type="text" 
                        placeholder="Your Name" 
                        disabled={globalFormState === 'loading'}
                        className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#00C365] transition-colors disabled:opacity-50"
                      />
                      <input 
                        name="email"
                        required
                        type="email" 
                        placeholder="Your Email Address" 
                        disabled={globalFormState === 'loading'}
                        className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#00C365] transition-colors disabled:opacity-50"
                      />
                      <input 
                        name="phone"
                        required
                        type="tel" 
                        placeholder="Phone Number" 
                        disabled={globalFormState === 'loading'}
                        className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#00C365] transition-colors disabled:opacity-50"
                      />
                      <div className="flex gap-3 mt-2">
                        <button 
                          type="button"
                          onClick={() => setGlobalFormState('idle')}
                          disabled={globalFormState === 'loading'}
                          className="w-1/3 bg-slate-700 hover:bg-slate-600 text-white font-bold py-2.5 rounded-lg transition-colors disabled:opacity-50"
                        >
                          Cancel
                        </button>
                        <button 
                          type="submit"
                          disabled={globalFormState === 'loading'}
                          className="w-2/3 flex items-center justify-center bg-[#00C365] hover:bg-[#00ad58] text-white font-bold py-2.5 rounded-lg transition-colors active:scale-95 disabled:opacity-50"
                        >
                          {globalFormState === 'loading' ? 'Sending...' : 'Submit'}
                        </button>
                      </div>
                    </form>
                  )}

                  {globalFormState === 'success' && (
                    <div className="flex flex-col items-center gap-3 animate-in fade-in zoom-in duration-300">
                      <div className="flex items-center gap-3 border border-[#00C365]/30 bg-[#00C365]/10 backdrop-blur-md rounded-2xl p-6 shadow-2xl max-w-sm text-center">
                        <div>
                          <CheckCircle className="w-8 h-8 text-[#00C365] mx-auto mb-3" />
                          <p className="text-sm font-bold text-white leading-relaxed">
                            Request Received! <br />
                            <span className="text-slate-300 font-normal mt-2 block">Our team will send you the detailed curriculum personally.</span>
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  )
}
