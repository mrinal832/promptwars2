"use client";

import { useState, useEffect } from "react";
import { ListChecks, CheckCircle2, Circle, Save, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ChecklistItem {
  id: number;
  text: string;
  completed: boolean;
}

const initialItems: ChecklistItem[] = [
  { id: 1, text: "Check your name in the final electoral roll", completed: false },
  { id: 2, text: "Locate your assigned polling booth", completed: false },
  { id: 3, text: "Verify polling booth timings (usually 7 AM - 6 PM)", completed: false },
  { id: 4, text: "Carry your Voter ID (EPIC) card", completed: false },
  { id: 5, text: "Keep an alternative photo ID ready (just in case)", completed: false },
  { id: 6, text: "Download your Voter Information Slip", completed: false },
  { id: 7, text: "Plan your travel to the polling station", completed: false },
  { id: 8, text: "Check for any local holiday declarations", completed: false },
];

export default function ChecklistPage() {
  const [items, setItems] = useState<ChecklistItem[]>([]);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("voting_checklist");
    if (saved) {
      setItems(JSON.parse(saved));
    } else {
      setItems(initialItems);
    }
  }, []);

  const toggleItem = (id: number) => {
    const updated = items.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    );
    setItems(updated);
    setIsSaved(false);
  };

  const saveChecklist = () => {
    localStorage.setItem("voting_checklist", JSON.stringify(items));
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const resetChecklist = () => {
    setItems(initialItems);
    localStorage.removeItem("voting_checklist");
  };

  const completedCount = items.filter(i => i.completed).length;
  const progress = (completedCount / items.length) * 100;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900/50 py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-200 dark:border-slate-700 shadow-xl">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-3">
                <ListChecks className="h-8 w-8 text-primary" />
                Voting Day Checklist
              </h1>
              <p className="mt-2 text-slate-500">Stay prepared for a smooth voting experience.</p>
            </div>
            <div className="text-right">
              <span className="text-2xl font-bold text-primary">{Math.round(progress)}%</span>
              <p className="text-xs text-slate-400 uppercase font-bold">Progress</p>
            </div>
          </div>

          <div className="w-full h-2 bg-slate-100 dark:bg-slate-700 rounded-full mb-10 overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="h-full bg-primary"
            />
          </div>

          <div className="space-y-4">
            {items.map((item) => (
              <button
                key={item.id}
                onClick={() => toggleItem(item.id)}
                className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all text-left ${
                  item.completed 
                    ? "bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/30" 
                    : "bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 hover:border-slate-200"
                }`}
              >
                {item.completed ? (
                  <CheckCircle2 className="h-6 w-6 text-emerald-500 flex-shrink-0" />
                ) : (
                  <Circle className="h-6 w-6 text-slate-300 flex-shrink-0" />
                )}
                <span className={`flex-1 font-medium ${item.completed ? "text-slate-500 line-through" : "text-slate-700 dark:text-slate-200"}`}>
                  {item.text}
                </span>
              </button>
            ))}
          </div>

          <div className="mt-12 flex flex-col sm:flex-row gap-4 border-t border-slate-100 dark:border-slate-700 pt-8">
            <button
              onClick={saveChecklist}
              className="flex-1 py-4 bg-primary text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-all active:scale-95"
            >
              <Save className="h-5 w-5" /> {isSaved ? "Saved!" : "Save Progress"}
            </button>
            <button
              onClick={resetChecklist}
              className="px-6 py-4 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-red-50 hover:text-red-500 transition-colors"
            >
              <Trash2 className="h-5 w-5" /> Reset
            </button>
          </div>

          <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-900/10 rounded-2xl text-center">
            <p className="text-sm text-blue-600 dark:text-blue-400">
              Your progress is saved locally on your device.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
