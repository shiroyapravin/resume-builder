"use client";

import { Eye, ArrowRight } from "lucide-react";
import type { ResumeTemplate } from "@/data/templates";
import Link from "next/link";
import Image from "next/image";

interface TemplateCardProps {
  template: ResumeTemplate;
  onPreviewOpen: (template: ResumeTemplate) => void;
}

export default function TemplateCard({ template, onPreviewOpen }: TemplateCardProps) {
  return (
    <div className="group relative flex flex-col h-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
      
      {/* Template Preview Image */}
      <div className="relative w-full aspect-[4/5] overflow-hidden bg-gray-100 dark:bg-gray-800">
        <Image
          src={template.image}
          alt={template.name}
          fill
          className="object-cover object-top transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
          <button 
            onClick={() => onPreviewOpen(template)}
            className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-md border border-white/30 text-white rounded-full font-bold hover:bg-white/30 transition-all"
          >
            <Eye className="w-4 h-4" />
            Preview
          </button>
        </div>

        {/* Badge */}
        {template.badge && (
          <div className="absolute top-4 right-4 bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-[10px] uppercase tracking-wider font-bold px-3 py-1 rounded-full shadow-md z-10">
            {template.badge}
          </div>
        )}
      </div>

      {/* Information Section */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold font-outfit text-gray-900 dark:text-gray-100 mb-2">
          {template.name}
        </h3>
        <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-6 flex-grow line-clamp-2">
          {template.description}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col gap-3 mt-auto">
          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={() => onPreviewOpen(template)}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            >
              <Eye className="w-4 h-4" />
              Preview
            </button>
            <Link 
              href={`/build?template=${encodeURIComponent(template.name)}`}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold bg-indigo-500 hover:bg-indigo-600 text-white shadow-lg shadow-indigo-500/20 transition-all"
            >
              Use Template
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
