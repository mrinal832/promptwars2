"use client";

import { useState } from "react";
import { Search, ChevronDown, ChevronUp, MessageSquare, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "How can I check if my name is in the voter list?",
    answer: "You can check your name in the electoral roll by visiting the official National Voters' Service Portal (NVSP) and entering your EPIC number or personal details like name, date of birth, and constituency."
  },
  {
    question: "Can I vote without a Voter ID card?",
    answer: "Yes, you can vote without a physical Voter ID card provided your name is in the official electoral roll. You will need to carry any one of the 12 alternative photo identity documents approved by the Election Commission, such as Aadhaar Card, PAN Card, or Passport."
  },
  {
    question: "What is Form 6 used for?",
    answer: "Form 6 is the application form for 'New Registration' of a voter. If you are 18+ and registering for the first time, or if you have moved to a new constituency, you need to fill out Form 6."
  },
  {
    question: "Can I register to vote online?",
    answer: "Absolutely. You can register online via the NVSP portal or the Voter Helpline App. You'll need to upload scanned copies of your photo, age proof, and address proof."
  },
  {
    question: "How do I find my polling booth number?",
    answer: "Your polling booth number and name are mentioned on your Voter Information Slip. You can also find it online on the electoral search portal by entering your EPIC number."
  },
  {
    question: "What should I do if I moved to a new city?",
    answer: "If you move to a new constituency, you must register there by filling out Form 6. It's important to ensure your name is deleted from your previous constituency's roll to avoid duplicate registration."
  }
];

export default function FAQPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const filteredFaqs = faqs.filter(faq => 
    faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-4 flex items-center justify-center gap-3">
            <HelpCircle className="h-10 w-10 text-primary" />
            Frequently Asked <span className="text-primary">Questions</span>
          </h1>
          <p className="text-lg text-slate-500">Find quick answers to common queries about the election process.</p>
        </div>

        <div className="relative mb-12">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search FAQs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary/20 outline-none transition-all shadow-sm"
          />
        </div>

        <div className="space-y-4">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq, index) => (
              <div 
                key={index}
                className={`border rounded-2xl transition-all ${openIndex === index ? "border-primary bg-primary/5 shadow-md" : "border-slate-200 dark:border-slate-800 hover:border-slate-300 bg-white dark:bg-slate-800"}`}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className={`font-bold text-lg ${openIndex === index ? "text-primary" : "text-slate-900 dark:text-white"}`}>
                    {faq.question}
                  </span>
                  {openIndex === index ? <ChevronUp className="h-5 w-5 text-primary" /> : <ChevronDown className="h-5 w-5 text-slate-400" />}
                </button>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 text-slate-600 dark:text-slate-400 leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))
          ) : (
            <div className="text-center py-20 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700">
              <MessageSquare className="h-12 w-12 text-slate-300 mx-auto mb-4" />
              <p className="text-slate-500 font-medium">No results found for "{searchTerm}"</p>
              <button 
                onClick={() => setSearchTerm("")}
                className="mt-4 text-primary font-bold hover:underline"
              >
                Clear search
              </button>
            </div>
          )}
        </div>

        <div className="mt-16 text-center">
          <p className="text-slate-500 mb-6">Still have questions?</p>
          <a
            href="/assistant"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-xl font-bold hover:opacity-90 transition-all shadow-lg shadow-primary/20"
          >
            Ask AI Assistant <MessageSquare className="h-5 w-5" />
          </a>
        </div>
      </div>
    </div>
  );
}
