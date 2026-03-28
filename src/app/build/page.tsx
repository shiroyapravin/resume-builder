"use client";

import { useState, useRef, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import ResumeForm from "@/components/build/ResumeForm";
import ResumePreview from "@/components/build/ResumePreview";
import type { ResumeData } from "@/types/resume";

const initialResumeData: ResumeData = {
  personalInfo: {
    fullName: "",
    jobTitle: "",
    email: "",
    phone: "",
    address: "",
    linkedin: "",
    github: "",
  },
  summary: "",
  education: [],
  skills: [],
  projects: [],
  experience: [],
};

const mockResumeData: ResumeData = {
  personalInfo: {
    fullName: "Alex Rivera",
    jobTitle: "Senior Frontend Engineer",
    email: "alex.rivera@example.com",
    phone: "+1 (555) 123-4567",
    address: "San Francisco, CA",
    linkedin: "linkedin.com/in/arivera",
    github: "github.com/arivera",
  },
  summary: "Results-driven Frontend Engineer with 5+ years of experience building highly responsive, scalable, and secure web applications using React, Next.js, and TypeScript. Passionate about UI/UX and optimizing performance.",
  education: [
    {
      id: "1",
      degree: "B.S. Computer Science",
      university: "University of California, Berkeley",
      startYear: "2015",
      endYear: "2019",
      cgpa: "3.8/4.0",
    }
  ],
  skills: ["JavaScript (ES6+)", "TypeScript", "React", "Next.js", "Tailwind CSS", "Node.js", "GraphQL", "Git"],
  projects: [
    {
      id: "1",
      title: "FinTech Dashboard",
      description: "Developed a real-time financial tracking dashboard supporting over 10,000 active users.",
      technologies: "React, Redux, D3.js",
      githubLink: "github.com/arivera/fintech",
    }
  ],
  experience: [
    {
      id: "1",
      company: "TechNova Solutions",
      role: "Senior Frontend Developer",
      startDate: "Jan 2021",
      endDate: "Present",
      description: "Lead the frontend architecture migration from legacy Vue build to Next.js. Improved core web vitals by 40%. Mentored junior engineers and implemented strict CI/CD linting guidelines."
    },
    {
      id: "2",
      company: "Startupify inc.",
      role: "UI Engineer",
      startDate: "Jun 2019",
      endDate: "Dec 2020",
      description: "Implemented pixel-perfect responsive designs from Figma mockups. Built reusable component libraries with Storybook."
    }
  ],
};

function BuilderContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const templateParam = searchParams.get("template");

  const [resumeData, setResumeData] = useState<ResumeData>(mockResumeData);
  const [template, setTemplate] = useState<string>("Classic Professional");

  // Sync with query param on load
  useEffect(() => {
    if (templateParam) {
      // Find matching template name (case-insensitive partial match)
      const templates = ["Classic Professional", "Modern Minimal", "Creative Designer", "Tech Professional", "Elegant Corporate", "Simple ATS-Friendly"];
      const matched = templates.find(t => t.toLowerCase().includes(templateParam.toLowerCase()));
      if (matched) {
        setTemplate(matched);
      }
    }
  }, [templateParam]);

  const printRef = useRef<HTMLDivElement>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGeneratePDF = async (isWatermarked: boolean) => {
    try {
      if (!isWatermarked) {
        // Redirct to payment page for premium downloads
        const checkoutId = Math.random().toString(36).substring(7);
        localStorage.setItem(`resume_checkout_${checkoutId}`, JSON.stringify({
          resumeData,
          template
        }));
        router.push(`/payment?resumeId=${checkoutId}`);
      } else {
         await generateRealPDF(true);
      }
    } catch (error) {
       console.error(error);
       alert("An error occurred during process checkout. Please try again.");
       setIsGenerating(false);
    }
  };

  const generateRealPDF = async (isWatermarked: boolean) => {
    try {
      setIsGenerating(true);
      const res = await fetch("/api/generate-pdf", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          resumeData,
          templateName: template,
          watermark: isWatermarked
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to generate PDF from server");
      }

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      
      const filename = resumeData.personalInfo?.fullName
        ? `${resumeData.personalInfo.fullName.replace(/\s+/g, "_")}_Resume.pdf`
        : "Resume.pdf";
        
      link.setAttribute("download", filename);
      document.body.appendChild(link);
      link.click();
      
      link.parentNode?.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error(error);
      alert("There was an error generating your PDF. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleReset = () => {
    if (confirm("Are you sure you want to reset all fields?")) {
      setResumeData(initialResumeData);
    }
  };

  const previewContainerRef = useRef<HTMLDivElement>(null);
  const [previewScale, setPreviewScale] = useState(1);

  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
         // Determine scale based on container width vs the 816px template width
         setPreviewScale(entry.contentRect.width / 816);
      }
    });
    if (previewContainerRef.current) {
      observer.observe(previewContainerRef.current);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div className="pt-24 pb-12">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-8">
          <h1 className="text-3xl font-bold font-outfit text-gray-900 dark:text-gray-100">Resume Builder</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Fill out the details below and watch your resume assemble in real-time.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-start relative">
          
          {/* Left Side: Form Panel */}
          <div className="w-full lg:w-1/2 flex-shrink-0 z-20">
            <ResumeForm 
              resumeData={resumeData}
              setResumeData={setResumeData}
              template={template}
              setTemplate={setTemplate}
              onGeneratePDF={handleGeneratePDF}
              isGeneratingPDF={isGenerating}
              onReset={handleReset}
            />
          </div>

          {/* Right Side: Live Preview Panel */}
          <div className="w-full lg:w-1/2 lg:sticky top-[100px] z-10 flex flex-col items-center lg:items-start xl:items-center">
            <div 
              className="w-full rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-800 overflow-hidden bg-white dark:bg-gray-900 relative" 
              style={{ 
                 aspectRatio: '816 / 1056',
                 maxWidth: 'calc((100vh - 140px) * (816 / 1056))'
              }}
              ref={previewContainerRef}
            >
               <div 
                  className="absolute bg-white origin-top-left"
                  style={{ 
                     width: '816px', 
                     height: '1056px', 
                     transform: `scale(${previewScale})`,
                     top: 0,
                     left: 0
                  }}
               >
                 <ResumePreview 
                   ref={printRef}
                   resumeData={resumeData}
                   template={template} 
                 />
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BuilderPage() {
  return (
    <Suspense fallback={<div className="pt-32 text-center text-gray-500">Loading Builder...</div>}>
      <BuilderContent />
    </Suspense>
  );
}
