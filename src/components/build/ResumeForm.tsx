"use client";

import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { Plus, Trash2 } from "lucide-react";
import type { ResumeData, Education, Project, Experience } from "@/types/resume";
import FormSection from "./FormSection";

interface ResumeFormProps {
  resumeData: ResumeData;
  setResumeData: React.Dispatch<React.SetStateAction<ResumeData>>;
  template: string;
  setTemplate: (t: string) => void;
  onGeneratePDF: (isWatermarked: boolean) => void;
  isGeneratingPDF?: boolean;
  onReset: () => void;
}

export default function ResumeForm({
  resumeData,
  setResumeData,
  template,
  setTemplate,
  onGeneratePDF,
  isGeneratingPDF = false,
  onReset,
}: ResumeFormProps) {
  const [skillInput, setSkillInput] = useState("");

  const updatePersonalInfo = (field: string, value: string) => {
    setResumeData((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [field]: value },
    }));
  };

  const handleAddSkill = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && skillInput.trim() !== "") {
      e.preventDefault();
      if (!resumeData.skills.includes(skillInput.trim())) {
        setResumeData((prev) => ({
          ...prev,
          skills: [...prev.skills, skillInput.trim()],
        }));
      }
      setSkillInput("");
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setResumeData((prev) => ({
      ...prev,
      skills: prev.skills.filter((skill) => skill !== skillToRemove),
    }));
  };

  const addEducation = () => {
    const newEdu: Education = {
      id: uuidv4(),
      degree: "",
      university: "",
      startYear: "",
      endYear: "",
      cgpa: "",
    };
    setResumeData((prev) => ({ ...prev, education: [...prev.education, newEdu] }));
  };

  const updateEducation = (id: string, field: string, value: string) => {
    setResumeData((prev) => ({
      ...prev,
      education: prev.education.map((edu) => (edu.id === id ? { ...edu, [field]: value } : edu)),
    }));
  };

  const removeEducation = (id: string) => {
    setResumeData((prev) => ({
      ...prev,
      education: prev.education.filter((edu) => edu.id !== id),
    }));
  };

  const addProject = () => {
    const newProj: Project = {
      id: uuidv4(),
      title: "",
      description: "",
      technologies: "",
      githubLink: "",
    };
    setResumeData((prev) => ({ ...prev, projects: [...prev.projects, newProj] }));
  };

  const updateProject = (id: string, field: string, value: string) => {
    setResumeData((prev) => ({
      ...prev,
      projects: prev.projects.map((proj) => (proj.id === id ? { ...proj, [field]: value } : proj)),
    }));
  };

  const removeProject = (id: string) => {
    setResumeData((prev) => ({
      ...prev,
      projects: prev.projects.filter((proj) => proj.id !== id),
    }));
  };

  const addExperience = () => {
    const newExp: Experience = {
      id: uuidv4(),
      company: "",
      role: "",
      startDate: "",
      endDate: "",
      description: "",
    };
    setResumeData((prev) => ({ ...prev, experience: [...prev.experience, newExp] }));
  };

  const updateExperience = (id: string, field: string, value: string) => {
    setResumeData((prev) => ({
      ...prev,
      experience: prev.experience.map((exp) => (exp.id === id ? { ...exp, [field]: value } : exp)),
    }));
  };

  const removeExperience = (id: string) => {
    setResumeData((prev) => ({
      ...prev,
      experience: prev.experience.filter((exp) => exp.id !== id),
    }));
  };

  const templates = [
    "Classic Professional", 
    "Modern Minimal", 
    "Creative Designer", 
    "Tech Professional", 
    "Elegant Corporate", 
    "Simple ATS-Friendly"
  ];

  const InputStyled = "w-full px-4 py-2 bg-gray-50 text-gray-900 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors dark:text-gray-100 outline-none";
  const LabelStyled = "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1";

  return (
    <div className="flex flex-col space-y-6">
      
      {/* Template Selection */}
      <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
        <label className={LabelStyled}>Choose Template</label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2">
          {templates.map((t) => (
            <button
              key={t}
              onClick={() => setTemplate(t)}
              className={`py-2 px-4 rounded-lg font-medium transition-all text-sm
                ${template === t 
                  ? "bg-indigo-500 text-white shadow-md shadow-indigo-500/20" 
                  : "bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"}
              `}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <FormSection title="1. Personal Information" defaultOpen>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={LabelStyled}>Full Name</label>
            <input type="text" className={InputStyled} placeholder="John Doe" value={resumeData.personalInfo.fullName} onChange={(e) => updatePersonalInfo("fullName", e.target.value)} />
          </div>
          <div>
            <label className={LabelStyled}>Job Title</label>
            <input type="text" className={InputStyled} placeholder="Software Engineer" value={resumeData.personalInfo.jobTitle} onChange={(e) => updatePersonalInfo("jobTitle", e.target.value)} />
          </div>
          <div>
            <label className={LabelStyled}>Email</label>
            <input type="email" className={InputStyled} placeholder="john@example.com" value={resumeData.personalInfo.email} onChange={(e) => updatePersonalInfo("email", e.target.value)} />
          </div>
          <div>
            <label className={LabelStyled}>Phone</label>
            <input type="tel" className={InputStyled} placeholder="+1 234 567 890" value={resumeData.personalInfo.phone} onChange={(e) => updatePersonalInfo("phone", e.target.value)} />
          </div>
          <div className="md:col-span-2">
            <label className={LabelStyled}>Address</label>
            <input type="text" className={InputStyled} placeholder="City, State, Country" value={resumeData.personalInfo.address} onChange={(e) => updatePersonalInfo("address", e.target.value)} />
          </div>
          <div>
            <label className={LabelStyled}>LinkedIn</label>
            <input type="url" className={InputStyled} placeholder="linkedin.com/in/johndoe" value={resumeData.personalInfo.linkedin} onChange={(e) => updatePersonalInfo("linkedin", e.target.value)} />
          </div>
          <div>
            <label className={LabelStyled}>GitHub</label>
            <input type="url" className={InputStyled} placeholder="github.com/johndoe" value={resumeData.personalInfo.github} onChange={(e) => updatePersonalInfo("github", e.target.value)} />
          </div>
        </div>
      </FormSection>

      <FormSection title="2. Professional Summary">
        <label className={LabelStyled}>Summary</label>
        <textarea
          className={`${InputStyled} min-h-[120px] resize-y`}
          placeholder="A brief summary of your professional background and career goals..."
          value={resumeData.summary}
          onChange={(e) => setResumeData((prev) => ({ ...prev, summary: e.target.value }))}
        />
      </FormSection>

      <FormSection title="3. Education">
        {resumeData.education.map((edu) => (
          <div key={edu.id} className="relative p-4 border border-gray-200 dark:border-gray-700 rounded-lg mb-4 bg-gray-50/50 dark:bg-gray-800/30">
            <button onClick={() => removeEducation(edu.id)} className="absolute top-4 right-4 text-red-400 hover:text-red-500 transition-colors">
              <Trash2 className="w-5 h-5" />
            </button>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
              <div className="md:col-span-2">
                <label className={LabelStyled}>Degree / Course</label>
                <input type="text" className={InputStyled} placeholder="B.S. Computer Science" value={edu.degree} onChange={(e) => updateEducation(edu.id, "degree", e.target.value)} />
              </div>
              <div className="md:col-span-2">
                <label className={LabelStyled}>University / Institution</label>
                <input type="text" className={InputStyled} placeholder="University Name" value={edu.university} onChange={(e) => updateEducation(edu.id, "university", e.target.value)} />
              </div>
              <div>
                <label className={LabelStyled}>Start Year</label>
                <input type="text" className={InputStyled} placeholder="2018" value={edu.startYear} onChange={(e) => updateEducation(edu.id, "startYear", e.target.value)} />
              </div>
              <div>
                <label className={LabelStyled}>End Year</label>
                <input type="text" className={InputStyled} placeholder="2022" value={edu.endYear} onChange={(e) => updateEducation(edu.id, "endYear", e.target.value)} />
              </div>
              <div>
                <label className={LabelStyled}>CGPA (Optional)</label>
                <input type="text" className={InputStyled} placeholder="3.8/4.0" value={edu.cgpa} onChange={(e) => updateEducation(edu.id, "cgpa", e.target.value)} />
              </div>
            </div>
          </div>
        ))}
        <button onClick={addEducation} className="flex items-center text-sm font-medium text-indigo-500 hover:text-indigo-600 dark:text-indigo-400 dark:hover:text-indigo-300 transition-colors mt-2">
          <Plus className="w-4 h-4 mr-1" /> Add Education
        </button>
      </FormSection>

      <FormSection title="4. Skills">
        <label className={LabelStyled}>Add a Skill & Press Enter</label>
        <input
          type="text"
          className={InputStyled}
          placeholder="e.g. React, JavaScript, Node.js"
          value={skillInput}
          onChange={(e) => setSkillInput(e.target.value)}
          onKeyDown={handleAddSkill}
        />
        <div className="flex flex-wrap gap-2 mt-4">
          {resumeData.skills.map((skill) => (
            <span key={skill} className="bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full text-sm flex items-center shadow-sm">
              {skill}
              <button 
                onClick={() => removeSkill(skill)} 
                className="ml-2 hover:bg-indigo-200 dark:hover:bg-indigo-500/40 rounded-full p-0.5 transition-colors"
              >
                <Trash2 className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
      </FormSection>

      <FormSection title="5. Projects">
        {resumeData.projects.map((proj) => (
          <div key={proj.id} className="relative p-4 border border-gray-200 dark:border-gray-700 rounded-lg mb-4 bg-gray-50/50 dark:bg-gray-800/30">
            <button onClick={() => removeProject(proj.id)} className="absolute top-4 right-4 text-red-400 hover:text-red-500 transition-colors">
              <Trash2 className="w-5 h-5" />
            </button>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
              <div className="md:col-span-2">
                <label className={LabelStyled}>Project Title</label>
                <input type="text" className={InputStyled} placeholder="E-commerce App" value={proj.title} onChange={(e) => updateProject(proj.id, "title", e.target.value)} />
              </div>
              <div className="md:col-span-2">
                <label className={LabelStyled}>Description</label>
                <textarea className={`${InputStyled} min-h-[80px]`} placeholder="Brief description of the project..." value={proj.description} onChange={(e) => updateProject(proj.id, "description", e.target.value)} />
              </div>
              <div>
                <label className={LabelStyled}>Technologies Used</label>
                <input type="text" className={InputStyled} placeholder="React, Node.js, MongoDB" value={proj.technologies} onChange={(e) => updateProject(proj.id, "technologies", e.target.value)} />
              </div>
              <div>
                <label className={LabelStyled}>GitHub Link</label>
                <input type="url" className={InputStyled} placeholder="github.com/username/project" value={proj.githubLink} onChange={(e) => updateProject(proj.id, "githubLink", e.target.value)} />
              </div>
            </div>
          </div>
        ))}
        <button onClick={addProject} className="flex items-center text-sm font-medium text-indigo-500 hover:text-indigo-600 dark:text-indigo-400 dark:hover:text-indigo-300 transition-colors mt-2">
          <Plus className="w-4 h-4 mr-1" /> Add Project
        </button>
      </FormSection>

      <FormSection title="6. Work Experience">
        {resumeData.experience.map((exp) => (
          <div key={exp.id} className="relative p-4 border border-gray-200 dark:border-gray-700 rounded-lg mb-4 bg-gray-50/50 dark:bg-gray-800/30">
            <button onClick={() => removeExperience(exp.id)} className="absolute top-4 right-4 text-red-400 hover:text-red-500 transition-colors">
              <Trash2 className="w-5 h-5" />
            </button>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
              <div>
                <label className={LabelStyled}>Company Name</label>
                <input type="text" className={InputStyled} placeholder="Tech Corp" value={exp.company} onChange={(e) => updateExperience(exp.id, "company", e.target.value)} />
              </div>
              <div>
                <label className={LabelStyled}>Role</label>
                <input type="text" className={InputStyled} placeholder="Frontend Developer" value={exp.role} onChange={(e) => updateExperience(exp.id, "role", e.target.value)} />
              </div>
              <div>
                <label className={LabelStyled}>Start Date</label>
                <input type="text" className={InputStyled} placeholder="Jan 2021" value={exp.startDate} onChange={(e) => updateExperience(exp.id, "startDate", e.target.value)} />
              </div>
              <div>
                <label className={LabelStyled}>End Date</label>
                <input type="text" className={InputStyled} placeholder="Present" value={exp.endDate} onChange={(e) => updateExperience(exp.id, "endDate", e.target.value)} />
              </div>
              <div className="md:col-span-2">
                <label className={LabelStyled}>Description</label>
                <textarea className={`${InputStyled} min-h-[100px]`} placeholder="Describe your responsibilities and achievements..." value={exp.description} onChange={(e) => updateExperience(exp.id, "description", e.target.value)} />
              </div>
            </div>
          </div>
        ))}
        <button onClick={addExperience} className="flex items-center text-sm font-medium text-indigo-500 hover:text-indigo-600 dark:text-indigo-400 dark:hover:text-indigo-300 transition-colors mt-2">
          <Plus className="w-4 h-4 mr-1" /> Add Experience
        </button>
      </FormSection>

      {/* Action Buttons */}
      <div className="flex flex-col gap-4 mt-8">
        <div className="flex flex-col sm:flex-row gap-4">
          <button 
            onClick={() => onGeneratePDF(true)} 
            disabled={isGeneratingPDF} 
            className="flex-1 bg-gray-800 hover:bg-gray-900 text-white dark:bg-gray-700 dark:hover:bg-gray-600 border border-transparent disabled:opacity-75 disabled:cursor-not-allowed py-3 px-6 rounded-xl font-bold shadow-sm transition-all flex flex-col items-center justify-center relative overflow-hidden group"
          >
            {isGeneratingPDF ? (
               <span className="flex items-center gap-2">
                 <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> 
                 Generating...
               </span>
            ) : (
               <>
                 <span className="text-base sm:text-lg">Download Free</span>
                 <span className="text-xs font-normal opacity-70 mt-0.5">Includes Watermark</span>
               </>
            )}
            <div className="absolute inset-0 block bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform blur-md"></div>
          </button>
          
          <button 
            onClick={() => onGeneratePDF(false)} 
            disabled={isGeneratingPDF} 
            className="flex-1 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white disabled:opacity-75 disabled:cursor-not-allowed py-3 px-6 rounded-xl font-bold shadow-lg shadow-indigo-500/25 transition-all transform hover:-translate-y-0.5 disabled:hover:translate-y-0 flex flex-col items-center justify-center relative overflow-hidden group border border-indigo-400/30"
          >
            {isGeneratingPDF ? (
               <span className="flex items-center gap-2">
                 <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> 
                 Processing...
               </span>
            ) : (
               <>
                 <span className="text-base sm:text-lg flex items-center justify-center gap-2">
                   Download Clean 
                   <span className="bg-white/20 px-2 py-0.5 rounded text-sm shrink-0">₹29</span>
                 </span>
                 <span className="text-xs font-normal opacity-80 mt-0.5">No Watermark</span>
               </>
            )}
            <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover:animate-shine"></div>
          </button>
        </div>
        
        <div className="flex sm:flex-row gap-4 border-t border-gray-200 dark:border-gray-800 pt-4">
          <button onClick={() => alert("Resume data saved (mock).")} className="w-full sm:w-auto flex-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-900 dark:text-white py-3 px-6 rounded-lg font-semibold transition-colors shadow-sm">
            Save Draft
          </button>
          <button onClick={onReset} className="w-full sm:w-auto px-6 py-3 border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-900/10 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/20 rounded-lg font-medium transition-colors">
            Reset All
          </button>
        </div>
      </div>

    </div>
  );
}
