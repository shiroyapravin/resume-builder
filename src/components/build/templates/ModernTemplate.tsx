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

const ModernTemplate: React.FC<TemplateProps> = ({
  name,
  title,
  email,
  phone,
  location,
  summary,
  skills,
  education,
  experience,
}) => {
  return (
    <div className="flex w-full h-full bg-white text-slate-800 font-inter">
      {/* Sidebar */}
      <div className="w-1/3 bg-slate-50 border-r border-slate-200 p-10 flex flex-col gap-10">
        <div>
          <h1 className="text-3xl font-black text-slate-900 leading-tight mb-2 tracking-tight">{name || "Your Name"}</h1>
          <p className="text-sm font-bold text-slate-400 uppercase tracking-[0.2em]">{title || "Professional Role"}</p>
        </div>

        <section>
          <h2 className="text-xs font-black uppercase text-slate-900 mb-4 border-b border-slate-200 pb-2 tracking-widest">Contact</h2>
          <div className="space-y-4 text-xs font-medium text-slate-500">
            <div className="flex flex-col gap-1">
              <span className="text-[10px] text-slate-300 font-bold uppercase">Email</span>
              {email || "hello@example.com"}
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[10px] text-slate-300 font-bold uppercase">Phone</span>
              {phone || "+1 234 567 890"}
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[10px] text-slate-300 font-bold uppercase">Location</span>
              {location || "City, Country"}
            </div>
          </div>
        </section>

        {skills && skills.length > 0 && (
          <section>
            <h2 className="text-xs font-black uppercase text-slate-900 mb-4 border-b border-slate-200 pb-2 tracking-widest">Expertise</h2>
            <div className="flex flex-col gap-3">
              {skills.map((skill, i) => (
                <div key={i} className="text-xs font-semibold text-slate-600 flex items-center gap-2">
                   <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                   {skill}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Main Content */}
      <div className="w-2/3 p-12 pr-16 overflow-y-auto">
        {summary && (
          <section className="mb-12">
            <h2 className="text-xs font-black uppercase text-slate-300 mb-6 tracking-[0.3em]">Profile</h2>
            <p className="text-[13px] leading-relaxed text-slate-600 font-medium">{summary}</p>
          </section>
        )}

        {experience && experience.length > 0 && (
          <section className="mb-12">
            <h2 className="text-xs font-black uppercase text-slate-300 mb-8 tracking-[0.3em]">Experience</h2>
            <div className="space-y-10">
              {experience.map((exp, i) => (
                <div key={i} className="relative pl-8 border-l-2 border-slate-100 group">
                  <span className="absolute -left-[9px] top-0 w-4 h-4 bg-white border-2 border-slate-200 rounded-full group-hover:border-indigo-500 transition-colors"></span>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-sm font-bold text-slate-900">{exp.role}</h3>
                    <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{exp.startDate} — {exp.endDate}</span>
                  </div>
                  <div className="text-indigo-600 text-[11px] font-bold uppercase tracking-widest mb-4">{exp.company}</div>
                  <p className="text-xs text-slate-500 leading-relaxed whitespace-pre-line">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {education && education.length > 0 && (
          <section>
            <h2 className="text-xs font-black uppercase text-slate-300 mb-8 tracking-[0.3em]">Education</h2>
            <div className="space-y-8">
              {education.map((edu, i) => (
                <div key={i}>
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-sm font-bold text-slate-900">{edu.degree}</h3>
                    <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{edu.startYear} — {edu.endYear}</span>
                  </div>
                  <div className="text-slate-500 text-xs font-medium">{edu.university} {edu.cgpa ? `• ${edu.cgpa}` : ""}</div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ModernTemplate;
