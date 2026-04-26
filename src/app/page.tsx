"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { 
  MessageSquare, 
  CheckCircle, 
  Calendar, 
  FileText, 
  MapPin, 
  ListChecks, 
  HelpCircle,
  ArrowRight
} from "lucide-react";
import FeatureCard from "@/components/FeatureCard";

export default function Home() {
  const features = [
    {
      title: "Voter Registration Guide",
      description: "Learn the step-by-step process to register as a voter in your state.",
      icon: FileText,
      href: "/registration-guide",
      color: "bg-blue-500",
    },
    {
      title: "Eligibility Checker",
      description: "Check if you meet the requirements to vote in upcoming elections.",
      icon: CheckCircle,
      href: "/eligibility",
      color: "bg-emerald-500",
    },
    {
      title: "Election Timeline",
      description: "Stay updated with important dates for registration, polling, and results.",
      icon: Calendar,
      href: "/timeline",
      color: "bg-purple-500",
    },
    {
      title: "Required Documents",
      description: "Find out exactly which documents you need for registration and voting.",
      icon: ListChecks,
      href: "/documents",
      color: "bg-orange-500",
    },
    {
      title: "Polling Booth Finder",
      description: "Locate your nearest polling booth with our interactive map guide.",
      icon: MapPin,
      href: "/polling-booth",
      color: "bg-red-500",
    },
    {
      title: "FAQ Assistant",
      description: "Get instant answers to common questions from our AI-powered assistant.",
      icon: MessageSquare,
      href: "/faq",
      color: "bg-indigo-500",
    },
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-primary/10 rounded-full blur-3xl opacity-50 -z-10 animate-pulse"></div>
      <div className="absolute top-40 -right-4 w-80 h-80 bg-accent/10 rounded-full blur-3xl opacity-50 -z-10 animate-pulse delay-700"></div>

      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold tracking-wide mb-6">
            Empowering Democratic Participation
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-8">
            Your Personal <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
              Election Process Assistant
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-slate-500 dark:text-slate-400 mb-10 leading-relaxed">
            Navigate the voting process with ease. From registration to the polling booth, we guide you every step of the way with AI-powered clarity.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/assistant"
              className="px-8 py-4 bg-primary text-white rounded-xl font-bold text-lg hover:shadow-xl hover:shadow-primary/30 transition-all flex items-center justify-center gap-2 group"
            >
              Start Assistant <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/eligibility"
              className="px-8 py-4 bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl font-bold text-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-all shadow-sm"
            >
              Check Eligibility
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Explore Features</h2>
            <p className="mt-2 text-slate-500 dark:text-slate-400">Everything you need to know about the voting process.</p>
          </div>
          <Link href="/faq" className="text-primary font-semibold hover:underline hidden sm:block">
            View all FAQs &rarr;
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto bg-gradient-to-br from-primary to-indigo-700 rounded-3xl p-8 md:p-16 text-center text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to make your voice heard?</h2>
            <p className="text-xl text-primary-foreground/80 mb-10 max-w-2xl mx-auto">
              Join thousands of citizens who use VoteWise to stay informed and ready for election day.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/signup"
                className="px-10 py-4 bg-white text-primary rounded-xl font-bold text-lg hover:bg-slate-100 transition-colors shadow-lg shadow-black/10"
              >
                Create Account
              </Link>
              <Link
                href="/checklist"
                className="px-10 py-4 bg-indigo-800 text-white border border-indigo-500/50 rounded-xl font-bold text-lg hover:bg-indigo-900 transition-colors"
              >
                Get Voting Checklist
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
