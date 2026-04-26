"use client";

import { useState, useEffect } from "react";
import { auth, db } from "@/lib/firebase";
import { onAuthStateChanged, User as FirebaseUser } from "firebase/auth";
import { useRouter } from "next/navigation";
import { 
  LayoutDashboard, 
  Users, 
  MessageSquare, 
  CheckSquare, 
  ArrowUpRight,
  TrendingUp,
  Clock,
  Settings,
  Bell
} from "lucide-react";
import { motion } from "framer-motion";

export default function DashboardPage() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) {
        router.push("/login");
      } else {
        setUser(currentUser);
      }
      setIsLoading(false);
    });
    return () => unsubscribe();
  }, [router]);

  const stats = [
    { title: "Total Queries", value: "1,284", icon: MessageSquare, color: "bg-blue-500", trend: "+12%" },
    { title: "Active Users", value: "856", icon: Users, color: "bg-emerald-500", trend: "+5%" },
    { title: "Checklists Completed", value: "432", icon: CheckSquare, color: "bg-purple-500", trend: "+18%" },
    { title: "Saved Topics", value: "24", icon: LayoutDashboard, color: "bg-amber-500", trend: "Stable" },
  ];

  if (isLoading) return (
    <div className="min-h-screen flex items-center justify-center">
      <Clock className="h-8 w-8 text-primary animate-spin" />
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900/50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
              Hello, {user?.displayName || "Citizen"}
            </h1>
            <p className="text-slate-500">Welcome to your election process dashboard.</p>
          </div>
          <div className="flex gap-3">
            <button className="p-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-500 hover:text-primary transition-colors relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <button className="p-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-500 hover:text-primary transition-colors">
              <Settings className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm"
            >
              <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-xl ${stat.color} bg-opacity-10`}>
                  <stat.icon className={`h-6 w-6 ${stat.color.replace('bg-', 'text-')}`} />
                </div>
                <span className={`text-xs font-bold px-2 py-1 rounded-full ${stat.trend.startsWith('+') ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-600'}`}>
                  {stat.trend}
                </span>
              </div>
              <h3 className="text-slate-500 text-sm font-medium">{stat.title}</h3>
              <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{stat.value}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 p-8 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Recent Activities</h2>
                <button className="text-primary text-sm font-bold hover:underline">View All</button>
              </div>
              <div className="space-y-6">
                {[
                  { action: "Checklist progress updated", time: "2 hours ago", icon: CheckSquare, color: "text-emerald-500" },
                  { action: "AI Assistant: Asked about Form 6", time: "5 hours ago", icon: MessageSquare, color: "text-blue-500" },
                  { action: "Eligibility check completed", time: "Yesterday", icon: Users, color: "text-purple-500" },
                ].map((act, i) => (
                  <div key={i} className="flex items-center gap-4 group cursor-pointer">
                    <div className="w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-900 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <act.icon className={`h-5 w-5 ${act.color}`} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold text-slate-700 dark:text-slate-200">{act.action}</p>
                      <p className="text-xs text-slate-400">{act.time}</p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-primary to-indigo-600 rounded-3xl p-8 text-white relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-2">Prepare for Election Day</h3>
                <p className="text-primary-foreground/80 mb-6 max-w-md">Your personalized checklist is 40% complete. Finish it today to stay ahead!</p>
                <button 
                  onClick={() => router.push("/checklist")}
                  className="px-6 py-3 bg-white text-primary rounded-xl font-bold text-sm hover:bg-slate-100 transition-colors"
                >
                  Continue Checklist
                </button>
              </div>
              <TrendingUp className="absolute right-[-20px] bottom-[-20px] h-48 w-48 text-white opacity-10 rotate-12" />
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 p-8 shadow-sm">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Popular Topics</h2>
              <div className="flex flex-wrap gap-2">
                {["Voter ID", "Form 6", "NRIs", "Polling", "Deadlines", "Documents", "Verification"].map((tag) => (
                  <span key={tag} className="px-3 py-1.5 bg-slate-50 dark:bg-slate-900 rounded-lg text-xs font-bold text-slate-500 border border-slate-200 dark:border-slate-700 hover:border-primary transition-colors cursor-pointer">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 p-8 shadow-sm text-center">
              <div className="w-16 h-16 bg-amber-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="h-8 w-8 text-amber-500" />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-2">Need Help?</h3>
              <p className="text-sm text-slate-500 mb-6">Our AI Assistant is available 24/7 to answer your queries.</p>
              <button 
                onClick={() => router.push("/assistant")}
                className="w-full py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-bold text-sm hover:opacity-90 transition-opacity"
              >
                Chat with AI
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
