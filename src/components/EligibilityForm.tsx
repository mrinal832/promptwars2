"use client";

import { useState } from "react";
import { CheckCircle2, AlertCircle, ArrowRight, RefreshCcw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function EligibilityForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    age: "",
    citizenship: "",
    registered: "",
  });
  const [result, setResult] = useState<"eligible" | "not-eligible" | "need-register" | null>(null);

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    else calculateResult();
  };

  const calculateResult = () => {
    const ageNum = parseInt(formData.age);
    if (ageNum < 18 || formData.citizenship === "no") {
      setResult("not-eligible");
    } else if (formData.registered === "no") {
      setResult("need-register");
    } else {
      setResult("eligible");
    }
  };

  const reset = () => {
    setStep(1);
    setFormData({ age: "", citizenship: "", registered: "" });
    setResult(null);
  };

  return (
    <div className="max-w-xl mx-auto bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-200 dark:border-slate-700 shadow-2xl">
      <AnimatePresence mode="wait">
        {!result ? (
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
          >
            <div className="flex justify-between items-center mb-8">
              <span className="text-sm font-bold text-primary uppercase tracking-widest">Step {step} of 3</span>
              <div className="flex gap-2">
                {[1, 2, 3].map((s) => (
                  <div key={s} className={`h-1.5 w-8 rounded-full transition-colors ${s <= step ? "bg-primary" : "bg-slate-200 dark:bg-slate-700"}`} />
                ))}
              </div>
            </div>

            {step === 1 && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">How old are you?</h2>
                <p className="text-slate-500">You must be at least 18 years old to vote.</p>
                <input
                  type="number"
                  placeholder="Enter your age"
                  value={formData.age}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && formData.age) handleNext();
                  }}
                  onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                  className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                />
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Are you a citizen?</h2>
                <p className="text-slate-500">Voting is restricted to citizens of the country.</p>
                <div className="grid grid-cols-2 gap-4">
                  {["yes", "no"].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => {
                        setFormData({ ...formData, citizenship: val });
                        setTimeout(handleNext, 300);
                      }}
                      className={`p-6 rounded-2xl border-2 transition-all font-bold capitalize cursor-pointer z-10 ${
                        formData.citizenship === val 
                          ? "border-primary bg-primary/5 text-primary" 
                          : "border-slate-100 dark:border-slate-700 hover:border-slate-300"
                      }`}
                    >
                      {val}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Are you registered?</h2>
                <p className="text-slate-500">You must be on the electoral roll to vote.</p>
                <div className="grid grid-cols-2 gap-4">
                  {["yes", "no"].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => {
                        setFormData({ ...formData, registered: val });
                        setTimeout(handleNext, 300);
                      }}
                      className={`p-6 rounded-2xl border-2 transition-all font-bold capitalize cursor-pointer z-10 ${
                        formData.registered === val 
                          ? "border-primary bg-primary/5 text-primary" 
                          : "border-slate-100 dark:border-slate-700 hover:border-slate-300"
                      }`}
                    >
                      {val}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <button
              onClick={handleNext}
              disabled={(step === 1 && !formData.age) || (step === 2 && !formData.citizenship) || (step === 3 && !formData.registered)}
              className="w-full py-4 bg-primary text-white rounded-xl font-bold text-lg hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2 group"
            >
              {step === 3 ? "Check Results" : "Next Step"}
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-8"
          >
            {result === "eligible" && (
              <div className="space-y-6">
                <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="h-10 w-10 text-emerald-500" />
                </div>
                <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">You are Eligible!</h2>
                <p className="text-slate-500">You meet all the requirements to vote in the upcoming elections.</p>
                <div className="bg-slate-50 dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 text-left">
                  <h4 className="font-bold mb-2">Next Steps:</h4>
                  <ul className="text-sm space-y-2 text-slate-600 dark:text-slate-400">
                    <li>• Find your polling booth</li>
                    <li>• Check your name in the voter list</li>
                    <li>• Prepare your ID proof</li>
                  </ul>
                </div>
              </div>
            )}

            {result === "need-register" && (
              <div className="space-y-6">
                <div className="w-20 h-20 bg-blue-100 dark:bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Info className="h-10 w-10 text-blue-500" />
                </div>
                <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">Almost Ready!</h2>
                <p className="text-slate-500">You are eligible but need to register first.</p>
                <div className="bg-slate-50 dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 text-left">
                  <h4 className="font-bold mb-2">Next Steps:</h4>
                  <ul className="text-sm space-y-2 text-slate-600 dark:text-slate-400">
                    <li>• Fill out Form 6 online</li>
                    <li>• Submit required documents</li>
                    <li>• Wait for verification</li>
                  </ul>
                </div>
              </div>
            )}

            {result === "not-eligible" && (
              <div className="space-y-6">
                <div className="w-20 h-20 bg-red-100 dark:bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <AlertCircle className="h-10 w-10 text-red-500" />
                </div>
                <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">Not Eligible Yet</h2>
                <p className="text-slate-500">Based on your answers, you do not meet the criteria at this time.</p>
              </div>
            )}

            <button
              onClick={reset}
              className="mt-10 flex items-center gap-2 mx-auto text-primary font-bold hover:underline"
            >
              <RefreshCcw className="h-4 w-4" /> Start Over
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Info({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}
