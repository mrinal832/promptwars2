"use client";

import { FileCheck, CreditCard, Home, User, AlertCircle, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function DocumentsPage() {
  const documentCategories = [
    {
      title: "Proof of Identity",
      icon: User,
      color: "bg-blue-500",
      items: ["Aadhaar Card", "PAN Card", "Driving License", "Passport", "Service ID Card"]
    },
    {
      title: "Proof of Address",
      icon: Home,
      color: "bg-emerald-500",
      items: ["Utility Bills (Electric/Water)", "Bank Passbook", "Ration Card", "Rent Agreement", "Post Office Account Statement"]
    },
    {
      title: "Proof of Age",
      icon: CreditCard,
      color: "bg-purple-500",
      items: ["Birth Certificate", "10th Class Certificate", "Passport", "Aadhaar Card (if DOB is complete)"]
    },
    {
      title: "Other Requirements",
      icon: FileCheck,
      color: "bg-orange-500",
      items: ["Passport sized photos (2)", "Completed Form 6", "Declaration (for 21+ first time voters)"]
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900/50 py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-4">Required <span className="text-primary">Documents</span></h1>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">Prepare these documents beforehand to ensure a smooth registration and voting experience.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {documentCategories.map((cat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm"
            >
              <div className={`w-12 h-12 rounded-2xl ${cat.color} flex items-center justify-center mb-6`}>
                <cat.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">{cat.title}</h3>
              <ul className="space-y-3">
                {cat.items.map((item, j) => (
                  <li key={j} className="flex gap-2 text-sm text-slate-600 dark:text-slate-400">
                    <CheckCircle className="h-4 w-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 bg-blue-50 dark:bg-blue-900/10 border border-blue-200 dark:border-blue-800 p-8 rounded-3xl flex flex-col md:flex-row items-center gap-6">
          <div className="w-16 h-16 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0">
            <AlertCircle className="h-8 w-8 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Important Note on Photo IDs</h2>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              While the Voter ID (EPIC card) is the primary document, if you don't have it on polling day, you can still vote using any of the 12 alternative photo identity documents approved by the Election Commission, provided your name is in the electoral roll.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
