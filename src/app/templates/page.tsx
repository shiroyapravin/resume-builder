"use client";

import { useState } from "react";
import TemplateGrid from "@/components/templates/TemplateGrid";
import TemplateModal from "@/components/templates/TemplateModal";
import { templatesData, type ResumeTemplate } from "@/data/templates";
import { Sparkles } from "lucide-react";

export default function TemplatesGallery() {
  const [selectedTemplate, setSelectedTemplate] = useState<ResumeTemplate | null>(null);

  return (
    <div className="bg-white dark:bg-gray-950 min-h-screen">
      {/* Header Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Background Accents */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[120px] -z-10"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[120px] -z-10"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-100 dark:border-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-sm font-bold mb-8 animate-fade-in">
            <Sparkles className="w-4 h-4" />
            <span>Premium Templates</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold font-outfit text-gray-900 dark:text-white mb-6 tracking-tight leading-tight">
            Choose Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">Resume Template</span>
          </h1>
          
          <p className="text-lg sm:text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Select a professionally designed template to start building your resume. 
            Each layout is optimized for high readability and ATS performance.
          </p>
        </div>
      </section>

      {/* Template Grid Section */}
      <section className="pb-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <TemplateGrid 
          templates={templatesData} 
          onPreviewOpen={setSelectedTemplate} 
        />
      </section>

      {/* Preview Modal */}
      {selectedTemplate && (
        <TemplateModal 
          template={selectedTemplate} 
          onClose={() => setSelectedTemplate(null)} 
        />
      )}
    </div>
  );
}
