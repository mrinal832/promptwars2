"use client";

import ChatInterface from "@/components/ChatInterface";
import { Bot, ShieldCheck, Zap, Info } from "lucide-react";
import { motion } from "framer-motion";

export default function AssistantPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-1 space-y-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
              AI Election <br />
              <span className="text-primary">Assistant</span>
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-lg leading-relaxed">
              Ask anything about the election process. Our AI is trained on official guidelines to provide you with accurate, up-to-date information.
            </p>
          </motion.div>

          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                <ShieldCheck className="h-6 w-6 text-emerald-500" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white">Accurate Information</h3>
                <p className="text-sm text-slate-500">Sourced from official election commission guidelines.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                <Zap className="h-6 w-6 text-blue-500" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white">Instant Answers</h3>
                <p className="text-sm text-slate-500">No more digging through long PDF documents.</p>
              </div>
            </div>
          </div>

          <div className="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700">
            <div className="flex items-center gap-2 mb-3 text-primary">
              <Info className="h-5 w-5" />
              <span className="font-bold">Did you know?</span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              You can ask about registration deadlines, required IDs, and even how to find your polling booth.
            </p>
          </div>
        </div>

        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <ChatInterface />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
