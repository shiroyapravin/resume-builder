"use client";

import { useEffect } from "react";
import { X, CheckCircle, ArrowRight } from "lucide-react";
import type { ResumeTemplate } from "@/data/templates";
import Link from "next/link";
import Image from "next/image";

interface TemplateModalProps {
  template: ResumeTemplate | null;
  onClose: () => void;
}

export default function TemplateModal({ template, onClose }: TemplateModalProps) {
  
  // Prevent scrolling on the body while the modal is open
  useEffect(() => {
    if (template) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => { document.body.style.overflow = "auto"; };
  }, [template]);

  if (!template) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-hidden">
      
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-gray-900/80 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative w-full max-w-6xl max-h-[90vh] bg-white dark:bg-gray-950 rounded-[32px] shadow-2xl flex flex-col md:flex-row overflow-hidden border border-white/10 animate-in fade-in zoom-in-95 duration-300">
        
        {/* Left Side: Large Preview Image */}
        <div className="w-full md:w-3/5 bg-gray-100 dark:bg-gray-900 overflow-y-auto p-4 sm:p-8 flex justify-center items-start">
           <div className="relative w-full aspect-[4/5] max-w-[500px] shadow-2xl rounded-lg overflow-hidden border border-gray-200 dark:border-gray-800">
             <Image
               src={template.image}
               alt={template.name}
               fill
               className="object-cover object-top"
             />
           </div>
        </div>

        {/* Right Side: Information Panel */}
        <div className="w-full md:w-2/5 p-8 md:p-12 flex flex-col justify-center bg-white dark:bg-gray-950 relative">
          
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors z-20"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="mb-8">
            <h2 className="text-3xl md:text-5xl font-extrabold font-outfit text-gray-900 dark:text-gray-100 mb-6 leading-tight">
              {template.name}
            </h2>
            
            <p className="text-lg text-gray-500 dark:text-gray-400 mb-8 leading-relaxed">
              {template.description}
            </p>

            <div className="space-y-4 mb-10">
              <div className="flex items-center gap-3 text-sm text-gray-700 dark:text-gray-300 font-medium">
                <CheckCircle className="w-5 h-5 text-emerald-500" /> Professional & ATS Friendly
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-700 dark:text-gray-300 font-medium">
                <CheckCircle className="w-5 h-5 text-emerald-500" /> Perfectly scaled PDF export
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-700 dark:text-gray-300 font-medium">
                <CheckCircle className="w-5 h-5 text-emerald-500" /> Flexible customization options
              </div>
            </div>
          </div>

          <Link 
            href={`/build?template=${encodeURIComponent(template.name)}`}
            className="w-full flex items-center justify-center gap-2 py-4 px-8 rounded-2xl bg-indigo-500 hover:bg-indigo-600 text-white font-bold text-lg shadow-lg shadow-indigo-500/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            Use Template
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

      </div>
    </div>
  );
}
