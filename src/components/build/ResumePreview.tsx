import { forwardRef } from "react";
import type { ResumeData } from "@/types/resume";
import ResumeTemplates from "./ResumeTemplates";

interface ResumePreviewProps {
  resumeData: ResumeData;
  template: string;
}

const ResumePreview = forwardRef<HTMLDivElement, ResumePreviewProps>(
  ({ resumeData, template }, ref) => {
    return (
      <div 
        className="w-full h-[1056px] min-h-[1056px] max-w-[816px] bg-white overflow-hidden shadow-2xl print:shadow-none pointer-events-none select-none relative"
        ref={ref}
        style={{ aspectRatio: "8.5/11" }}
      >
        <div className="absolute inset-0 flex items-center justify-center z-50 pointer-events-none overflow-hidden rounded-xl mix-blend-multiply">
           <div className="transform -rotate-45 text-[45px] font-black font-outfit text-black/5 whitespace-nowrap drop-shadow-sm select-none">
             Generated with ResumeAI – Free Version
           </div>
        </div>
        <ResumeTemplates data={resumeData} templateName={template} />
      </div>
    );
  }
);

ResumePreview.displayName = "ResumePreview";

export default ResumePreview;
