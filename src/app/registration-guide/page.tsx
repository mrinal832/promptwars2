"use client";

import { FileText, Smartphone, UserCheck, AlertTriangle, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function RegistrationGuide() {
  const steps = [
    {
      title: "Check Your Eligibility",
      content: "Ensure you are 18+ and a citizen. Visit our Eligibility Checker for a quick test.",
      icon: UserCheck,
      color: "blue"
    },
    {
      title: "Gather Documents",
      content: "You'll need proof of age (like a birth certificate) and proof of residence (like a utility bill).",
      icon: FileText,
      color: "amber"
    },
    {
      title: "Fill Form 6",
      content: "Register online via the official portal or visit your nearest Electoral Registration Office.",
      icon: Smartphone,
      color: "emerald"
    },
    {
      title: "Wait for Verification",
      content: "Election officials will verify your details. You can track your status online.",
      icon: CheckCircle,
      color: "indigo"
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-4">
            Voter <span className="text-primary">Registration Guide</span>
          </h1>
          <p className="text-lg text-slate-500 dark:text-slate-400">
            A comprehensive guide to becoming a registered voter and making your voice heard.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm">1</span>
              Online Registration
            </h2>
            <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-700">
              <p className="text-slate-600 dark:text-slate-400 mb-4">
                The fastest way to register is through the National Voters' Service Portal (NVSP).
              </p>
              <ul className="space-y-3">
                {["Visit official website", "Create an account", "Fill Form 6 for new registration", "Upload scanned documents", "Submit and note reference ID"].map((step, i) => (
                  <li key={i} className="flex gap-3 text-sm text-slate-700 dark:text-slate-300">
                    <CheckCircle className="h-4 w-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                    {step}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm">2</span>
              Offline Registration
            </h2>
            <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-700">
              <p className="text-slate-600 dark:text-slate-400 mb-4">
                You can also register in person at designated centers.
              </p>
              <ul className="space-y-3">
                {["Visit nearest ERO office", "Collect Form 6", "Fill details manually", "Attach physical copies of documents", "Submit to the officer"].map((step, i) => (
                  <li key={i} className="flex gap-3 text-sm text-slate-700 dark:text-slate-300">
                    <CheckCircle className="h-4 w-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                    {step}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-700/50 p-8 rounded-3xl mb-20">
          <div className="flex items-center gap-3 mb-4">
            <AlertTriangle className="h-6 w-6 text-amber-500" />
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Common Mistakes to Avoid</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-4 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-amber-100 dark:border-amber-900/30">
              <h4 className="font-bold text-red-500 mb-1 text-sm uppercase tracking-wider">Duplicate Entry</h4>
              <p className="text-sm text-slate-600 dark:text-slate-400">Registering in more than one constituency is a legal offense. Always cancel your old registration if moving.</p>
            </div>
            <div className="p-4 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-amber-100 dark:border-amber-900/30">
              <h4 className="font-bold text-red-500 mb-1 text-sm uppercase tracking-wider">Incomplete Data</h4>
              <p className="text-sm text-slate-600 dark:text-slate-400">Ensure your address matches the proof provided exactly. Even small typos can lead to rejection.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
