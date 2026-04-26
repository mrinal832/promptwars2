import Link from "next/link";
import { Vote, Globe, Share2, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-50 dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-800 mt-20">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <Vote className="h-8 w-8 text-primary" />
              <span className="font-bold text-xl bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                VoteWise
              </span>
            </Link>
            <p className="mt-4 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Empowering citizens with accurate, AI-driven information about the democratic process.
            </p>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider">Features</h3>
            <ul className="mt-4 space-y-2">
              <li><Link href="/assistant" className="text-sm text-slate-500 hover:text-primary transition-colors">AI Assistant</Link></li>
              <li><Link href="/eligibility" className="text-sm text-slate-500 hover:text-primary transition-colors">Eligibility Checker</Link></li>
              <li><Link href="/polling-booth" className="text-sm text-slate-500 hover:text-primary transition-colors">Booth Finder</Link></li>
              <li><Link href="/timeline" className="text-sm text-slate-500 hover:text-primary transition-colors">Election Timeline</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider">Resources</h3>
            <ul className="mt-4 space-y-2">
              <li><Link href="/registration-guide" className="text-sm text-slate-500 hover:text-primary transition-colors">Registration Guide</Link></li>
              <li><Link href="/faq" className="text-sm text-slate-500 hover:text-primary transition-colors">FAQs</Link></li>
              <li><Link href="/documents" className="text-sm text-slate-500 hover:text-primary transition-colors">Required Documents</Link></li>
              <li><Link href="/checklist" className="text-sm text-slate-500 hover:text-primary transition-colors">Voting Checklist</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider">Connect</h3>
            <div className="mt-4 flex space-x-6">
              <a href="#" className="text-slate-400 hover:text-primary transition-colors">
                <Globe className="h-6 w-6" />
              </a>
              <a href="#" className="text-slate-400 hover:text-primary transition-colors">
                <Share2 className="h-6 w-6" />
              </a>
              <a href="#" className="text-slate-400 hover:text-primary transition-colors">
                <Mail className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-slate-200 dark:border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-400">
            &copy; {new Date().getFullYear()} VoteWise. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-xs text-slate-400 hover:text-slate-600">Privacy Policy</Link>
            <Link href="/terms" className="text-xs text-slate-400 hover:text-slate-600">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
