"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, Clock, Calendar, Search, Megaphone, Vote, BarChart3, Trophy } from "lucide-react";
import { useState } from "react";

const timelineEvents = [
  {
    id: 1,
    title: "Voter Registration",
    date: "Available throughout the year",
    description: "Citizens apply to be included in the electoral roll. This is the first and most crucial step.",
    icon: Calendar,
    color: "bg-blue-500",
    details: "You can register online via the National Voters' Service Portal or offline at your local Electoral Registration Office. Ensure you have proof of age and residence."
  },
  {
    id: 2,
    title: "Verification Process",
    date: "1-2 weeks after application",
    description: "Election officials verify the details provided in the registration form.",
    icon: Search,
    color: "bg-amber-500",
    details: "A Booth Level Officer (BLO) may visit your residence for physical verification. Stay informed via SMS or the portal."
  },
  {
    id: 3,
    title: "Voter List Publication",
    date: "1 month before polling",
    description: "The final list of eligible voters is published by the election commission.",
    icon: CheckCircle,
    color: "bg-emerald-500",
    details: "Always check the final list to ensure your name is present. Even if you have a Voter ID card, your name must be in the electoral roll to vote."
  },
  {
    id: 4,
    title: "Campaign Period",
    date: "2-3 weeks before polling",
    description: "Political parties and candidates share their manifestos and reach out to voters.",
    icon: Megaphone,
    color: "bg-purple-500",
    details: "Campaigning ends 48 hours before the conclusion of polling. This period is for voters to evaluate candidates."
  },
  {
    id: 5,
    title: "Polling Day",
    date: "Election Day",
    description: "Voters go to their assigned polling booths to cast their ballots.",
    icon: Vote,
    color: "bg-red-500",
    details: "Carry your Voter ID or any other approved photo ID. Polling usually happens from 7 AM to 6 PM."
  },
  {
    id: 6,
    title: "Counting Day",
    date: "Usually a few days after polling",
    description: "Votes from all polling stations are counted under strict supervision.",
    icon: BarChart3,
    color: "bg-indigo-500",
    details: "Counting is done in several rounds. Results are updated live on official portals."
  },
  {
    id: 7,
    title: "Result Declaration",
    date: "End of Counting Day",
    description: "The winning candidates are officially declared.",
    icon: Trophy,
    color: "bg-yellow-500",
    details: "Certificates are issued to winning candidates, and the election process for the constituency concludes."
  }
];

export default function TimelinePage() {
  const [selectedEvent, setSelectedEvent] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-4">Election Process <span className="text-primary">Timeline</span></h1>
          <p className="text-slate-500 dark:text-slate-400">A step-by-step journey of the democratic process. Click on any step to learn more.</p>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-slate-200 dark:bg-slate-800" />

          <div className="space-y-12">
            {timelineEvents.map((event, index) => {
              const Icon = event.icon;
              const isEven = index % 2 === 0;

              return (
                <div key={event.id} className="relative flex items-center">
                  {/* Timeline dot */}
                  <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full border-4 border-white dark:border-slate-900 z-10 flex items-center justify-center overflow-hidden">
                    <div className={`w-full h-full ${event.color} flex items-center justify-center`}>
                      <Icon className="h-4 w-4 text-white" />
                    </div>
                  </div>

                  {/* Content card */}
                  <div className={`ml-16 md:ml-0 w-full md:w-[45%] ${isEven ? "md:mr-auto" : "md:ml-auto"}`}>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className={`p-6 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm cursor-pointer transition-all ${selectedEvent === event.id ? "ring-2 ring-primary border-transparent shadow-lg" : ""}`}
                      onClick={() => setSelectedEvent(selectedEvent === event.id ? null : event.id)}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <span className={`text-xs font-bold uppercase tracking-widest ${event.color.replace('bg-', 'text-')}`}>
                          Step {event.id}
                        </span>
                        <span className="text-xs text-slate-400 flex items-center gap-1">
                          <Clock className="h-3 w-3" /> {event.date}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{event.title}</h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{event.description}</p>
                      
                      <AnimatePresence>
                        {selectedEvent === event.id && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-700">
                              <p className="text-sm text-slate-600 dark:text-slate-300 italic leading-relaxed">
                                {event.details}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
