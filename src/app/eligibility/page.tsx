"use client";

import EligibilityForm from "@/components/EligibilityForm";
import { ShieldCheck, Info } from "lucide-react";

export default function EligibilityPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900/50 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-4">
            Am I Eligible to <span className="text-primary">Vote?</span>
          </h1>
          <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            Answer a few quick questions to determine your eligibility and get personalized next steps for registration.
          </p>
        </div>

        <EligibilityForm />

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 flex gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-500/20 flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="h-6 w-6 text-blue-500" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-1">Standard Requirements</h3>
              <p className="text-sm text-slate-500">Generally, you must be 18+ and a citizen of the country to be eligible for voting.</p>
            </div>
          </div>
          <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 flex gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-100 dark:bg-amber-500/20 flex items-center justify-center flex-shrink-0">
              <Info className="h-6 w-6 text-amber-500" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-1">Special Cases</h3>
              <p className="text-sm text-slate-500">Overseas citizens and service voters may have different registration processes.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
