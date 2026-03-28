import React from "react";

interface TemplateProps {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  summary: string;
  skills: string[];
  education: { university: string; degree: string; startYear: string; endYear: string; cgpa?: string }[];
  projects: { title: string; description: string; technologies: string }[];
  experience: { company: string; role: string; startDate: string; endDate: string; description: string }[];
}

const ATSTemplate: React.FC<TemplateProps> = ({
  name,
  email,
  phone,
  location,
  summary,
  skills,
  education,
  experience,
}) => {
  return (
    <div className="w-full h-full bg-white text-black p-12 font-serif leading-tight">
      {/* ATS Header */}
      <header className="mb-6 border-b-2 border-black pb-4 text-center">
        <h1 className="text-3xl font-bold uppercase mb-2 tracking-tight">{name || "Your Name"}</h1>
        <div className="text-[11px] font-medium text-zinc-700">
          {email} | {phone} | {location}
        </div>
      </header>

      {/* Summary */}
      {summary && (
        <section className="mb-6">
          <h2 className="text-sm font-bold uppercase border-b border-black mb-2">Professional Summary</h2>
          <p className="text-[11px] text-zinc-800 text-justify">{summary}</p>
        </section>
      )}

      {/* Skills */}
      {skills && skills.length > 0 && (
        <section className="mb-6">
          <h2 className="text-sm font-bold uppercase border-b border-black mb-2">Technical Skills</h2>
          <p className="text-[11px] font-bold text-zinc-900">{skills.join(", ")}</p>
        </section>
      )}

      {/* Experience */}
      {experience && experience.length > 0 && (
        <section className="mb-6">
          <h2 className="text-sm font-bold uppercase border-b border-black mb-4">Professional Experience</h2>
          <div className="space-y-6">
            {experience.map((exp, i) => (
              <div key={i}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="text-[13px] font-bold uppercase">{exp.company}</h3>
                  <span className="text-[11px] font-bold italic">{exp.startDate} – {exp.endDate}</span>
                </div>
                <div className="text-[11px] font-bold mb-2 uppercase">{exp.role}</div>
                <p className="text-[11px] text-zinc-700 whitespace-pre-line text-justify">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {education && education.length > 0 && (
        <section>
          <h2 className="text-sm font-bold uppercase border-b border-black mb-4">Education</h2>
          <div className="space-y-4">
            {education.map((edu, i) => (
              <div key={i}>
                <div className="flex justify-between items-baseline">
                  <h3 className="text-[12px] font-bold uppercase">{edu.university}</h3>
                  <span className="text-[11px] font-bold italic">{edu.startYear} – {edu.endYear}</span>
                </div>
                <p className="text-[11px] uppercase">{edu.degree} {edu.cgpa ? `| CGPA: ${edu.cgpa}` : ""}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ATSTemplate;
