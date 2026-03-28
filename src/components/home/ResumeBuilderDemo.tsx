"use client";

import { useState, useEffect } from "react";
import { User, Layout, Download, CheckCircle2 } from "lucide-react";
import StepCard from "./StepCard";
import Link from "next/link";

export default function ResumeBuilderDemo() {
  const [activeStep, setActiveStep] = useState(0);
  const [typedName, setTypedName] = useState("");
  const nameToType = "Alex Rivera";

  useEffect(() => {
    const stepInterval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 3);
    }, 4000);

    return () => clearInterval(stepInterval);
  }, []);

  useEffect(() => {
    if (activeStep === 0) {
      let i = 0;
      const typeInterval = setInterval(() => {
        setTypedName(nameToType.substring(0, i));
        i++;
        if (i > nameToType.length) clearInterval(typeInterval);
      }, 100);
      return () => clearInterval(typeInterval);
    } else {
      setTypedName(nameToType);
    }
  }, [activeStep]);

  const steps = [
    {
      icon: User,
      step: "Step 1",
      title: "Enter Your Details",
      description: "Add your experience, skills, and education to our intuitive form.",
    },
    {
      icon: Layout,
      step: "Step 2",
      title: "Choose a Template",
      description: "Select from professional resume layouts designed by experts.",
    },
    {
      icon: Download,
      step: "Step 3",
      title: "Download Your Resume",
      description: "Export your resume instantly as a clean, high-quality PDF.",
    },
  ];

  return (
    <section className="py-24 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold font-outfit text-gray-900 dark:text-gray-100 mb-4">
            Create Your Resume in Minutes
          </h2>
          <p className="text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
            Our smart builder helps you generate a professional resume quickly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side: Steps */}
          <div className="space-y-6">
            {steps.map((step, index) => (
              <StepCard
                key={index}
                {...step}
                isActive={activeStep === index}
              />
            ))}
            
            <div className="pt-8">
              <Link
                href="/build"
                className="inline-flex items-center px-8 py-4 rounded-full bg-indigo-600 text-white font-bold hover:bg-indigo-700 transition-all shadow-xl hover:shadow-indigo-500/20 active:scale-95"
              >
                Start Building Your Resume
              </Link>
            </div>
          </div>

          {/* Right Side: Demo UI */}
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-500/20 to-purple-500/20 rounded-[2.5rem] blur-2xl group-hover:opacity-100 opacity-60 transition-opacity"></div>
            
            <div className="relative bg-white dark:bg-gray-950 rounded-[2rem] border border-gray-200 dark:border-gray-800 shadow-2xl overflow-hidden aspect-[4/3] flex">
              
              {/* Fake Sidebar/Form */}
              <div className="w-1/3 border-r border-gray-100 dark:border-gray-800 p-4 bg-gray-50/50 dark:bg-gray-900/50 flex flex-col gap-4">
                <div className="h-4 w-1/2 bg-gray-200 dark:bg-gray-800 rounded animate-pulse"></div>
                <div className="space-y-2">
                  <div className="h-8 w-full bg-white dark:bg-gray-800 rounded border border-gray-100 dark:border-gray-700 p-2 text-[8px] flex items-center">
                    {activeStep === 0 ? typedName : nameToType}
                    {activeStep === 0 && <span className="w-0.5 h-3 bg-indigo-500 ml-0.5 animate-pulse"></span>}
                  </div>
                  <div className="h-8 w-full bg-gray-100 dark:bg-gray-800 rounded border border-transparent p-2 text-[8px] text-gray-400 flex items-center">Senior Frontend Engineer</div>
                </div>
                <div className="mt-4 space-y-3">
                   <div className="h-3 w-3/4 bg-gray-200 dark:bg-gray-800 rounded"></div>
                   <div className="h-10 w-full bg-gray-100 dark:bg-gray-800 rounded"></div>
                   <div className="h-3 w-1/2 bg-gray-200 dark:bg-gray-800 rounded"></div>
                   <div className="h-10 w-full bg-gray-100 dark:bg-gray-800 rounded"></div>
                </div>
              </div>

              {/* Fake Preview */}
              <div className="flex-1 p-6 relative bg-gray-50 dark:bg-gray-900 flex flex-col items-center">
                <div className={`w-full max-w-[240px] aspect-[1/1.4] bg-white dark:bg-gray-950 rounded-lg shadow-lg border border-gray-100 dark:border-gray-800 p-4 transition-all duration-700 ${
                  activeStep === 1 ? 'scale-110 shadow-indigo-500/10 border-indigo-200' : 'scale-100'
                }`}>
                  <div className="w-full h-full flex flex-col gap-2">
                    <div className="text-center">
                      <div className="text-[10px] font-black uppercase tracking-tighter text-indigo-600">{activeStep === 0 ? typedName : nameToType}</div>
                      <div className="text-[5px] text-gray-400">Senior Frontend Engineer</div>
                    </div>
                    <div className="h-[1px] w-full bg-gray-100 dark:bg-gray-800"></div>
                    <div className="space-y-1 mt-1">
                       <div className="h-[3px] w-1/4 bg-gray-200 dark:bg-gray-800 rounded"></div>
                       <div className="space-y-[2px]">
                         <div className="h-[2px] w-full bg-gray-100 dark:bg-gray-800 rounded"></div>
                         <div className="h-[2px] w-full bg-gray-100 dark:bg-gray-800 rounded"></div>
                         <div className="h-[2px] w-3/4 bg-gray-100 dark:bg-gray-800 rounded"></div>
                       </div>
                    </div>
                    <div className="space-y-1 mt-1">
                       <div className="h-[3px] w-1/3 bg-gray-200 dark:bg-gray-800 rounded"></div>
                       <div className="grid grid-cols-2 gap-1 mt-1">
                          <div className="h-[8px] bg-indigo-50 dark:bg-indigo-900/10 rounded flex items-center justify-center text-[3px] text-indigo-600">React</div>
                          <div className="h-[8px] bg-indigo-50 dark:bg-indigo-900/10 rounded flex items-center justify-center text-[3px] text-indigo-600">Next.js</div>
                       </div>
                    </div>
                  </div>
                </div>

                {/* Step Overlays */}
                {activeStep === 2 && (
                  <div className="absolute inset-0 bg-white/40 dark:bg-gray-950/40 backdrop-blur-[2px] flex items-center justify-center transition-all duration-500">
                    <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl shadow-2xl border border-indigo-100 dark:border-indigo-900 flex flex-col items-center gap-4 animate-in zoom-in-90 duration-300">
                      <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center">
                         <CheckCircle2 className="w-8 h-8" />
                      </div>
                      <div className="text-center">
                        <div className="font-bold text-gray-900 dark:text-gray-100">Resume Ready!</div>
                        <div className="text-xs text-gray-500">PDF generated successfully.</div>
                      </div>
                      <div className="w-full h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white text-[10px] font-bold">
                        Download PDF
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
