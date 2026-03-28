import React from "react";
import type { ResumeData, Education, Project, Experience } from "@/types/resume";
import ClassicTemplate from "./templates/ClassicTemplate";
import ModernTemplate from "./templates/ModernTemplate";
import CreativeTemplate from "./templates/CreativeTemplate";
import ATSTemplate from "./templates/ATSTemplate";
import TechTemplate from "./templates/TechTemplate";
import ElegantTemplate from "./templates/ElegantTemplate";

interface TemplateProps {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  summary: string;
  skills: string[];
  education: Education[];
  projects: Project[];
  experience: Experience[];
}

interface ResumeTemplatesProps {
  data: ResumeData;
  templateName: string;
}

const ResumeTemplates: React.FC<ResumeTemplatesProps> = ({ data, templateName }) => {
  const normalized = templateName.toLowerCase();

  // Map ResumeData to the specific props requested for templates
  const commonProps: TemplateProps = {
    name: data.personalInfo.fullName,
    title: data.personalInfo.jobTitle,
    email: data.personalInfo.email,
    phone: data.personalInfo.phone,
    location: data.personalInfo.address,
    summary: data.summary,
    skills: data.skills,
    education: data.education,
    projects: data.projects,
    experience: data.experience,
  };

  const renderTemplate = () => {
    if (normalized.includes("classic")) {
      return <ClassicTemplate {...commonProps} />;
    }
    if (normalized.includes("modern") || normalized.includes("minimal")) {
      return <ModernTemplate {...commonProps} />;
    }
    if (normalized.includes("creative")) {
      return <CreativeTemplate {...commonProps} />;
    }
    if (normalized.includes("ats")) {
      return <ATSTemplate {...commonProps} />;
    }
    if (normalized.includes("tech")) {
      return <TechTemplate {...commonProps} />;
    }
    if (normalized.includes("elegant")) {
      return <ElegantTemplate {...commonProps} />;
    }

    // Default fallback
    return <ClassicTemplate {...commonProps} />;
  };

  return <>{renderTemplate()}</>;
};

export default ResumeTemplates;
