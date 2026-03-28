"use client";

import React from "react";
import TemplateCard from "./TemplateCard";
import { type ResumeTemplate } from "@/data/templates";

interface TemplateGridProps {
  templates: ResumeTemplate[];
  onPreviewOpen: (template: ResumeTemplate) => void;
}

export default function TemplateGrid({ templates, onPreviewOpen }: TemplateGridProps) {
  if (templates.length === 0) {
    return (
      <div className="text-center py-20 text-gray-500 font-medium bg-gray-50/50 dark:bg-gray-900/50 rounded-3xl border border-dashed border-gray-200 dark:border-gray-800">
        No templates found matching your criteria.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
      {templates.map((template) => (
        <TemplateCard 
          key={template.id} 
          template={template} 
          onPreviewOpen={onPreviewOpen} 
        />
      ))}
    </div>
  );
}
