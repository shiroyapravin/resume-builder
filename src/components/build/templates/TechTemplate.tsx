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

const TechTemplate: React.FC<TemplateProps> = ({
  name,
  title,
  email,
  phone,
  location,
  summary,
  skills,
  education,
  projects,
  experience,
}) => {
  return (
    <div className="font-mono text-zinc-900 bg-zinc-50 p-10 w-full h-full text-xs">
      {/* Tech Header */}
      <div className="bg-white border-2 border-zinc-900 p-8 mb-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <h1 className="text-4xl font-black uppercase mb-1">{name || "USER.EXE"}</h1>
        <p className="text-lg font-bold text-indigo-600 mb-6 tracking-tighter">&gt; {title || "SOFTWARE_ENGINEER"}</p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-[10px] font-black uppercase text-zinc-500 border-t border-zinc-100 pt-6">
          <div className="flex flex-col gap-1"><span>{email || "N/A"}</span> <span className="text-[8px] text-zinc-300">{"// EMAIL"}</span></div>
          <div className="flex flex-col gap-1"><span>{phone || "N/A"}</span> <span className="text-[8px] text-zinc-300">{"// PHONE"}</span></div>
          <div className="flex flex-col gap-1"><span>{location || "N/A"}</span> <span className="text-[8px] text-zinc-300">{"// LOC"}</span></div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Left Side: Summary & Experience */}
        <div className="col-span-8 space-y-8">
          {summary && (
            <section className="bg-white p-6 border border-zinc-200">
               <h2 className="text-[14px] font-black uppercase mb-4 text-zinc-900"># 01. README.md</h2>
               <p className="text-zinc-600 leading-relaxed font-sans">{summary}</p>
            </section>
          )}

          {experience && experience.length > 0 && (
            <section className="bg-white p-6 border border-zinc-200">
              <h2 className="text-[14px] font-black uppercase mb-6 text-zinc-900"># 02. WORKING_LOG</h2>
              <div className="space-y-8">
                {experience.map((exp, i) => (
                  <div key={i} className="relative pl-6 border-l-2 border-zinc-100">
                     <div className="flex justify-between items-start mb-2">
                        <h3 className="text-xs font-black text-zinc-900 uppercase">[{exp.role}]</h3>
                        <span className="text-[10px] font-bold text-zinc-400">{exp.startDate} :: {exp.endDate}</span>
                     </div>
                     <div className="text-indigo-600 font-bold mb-3">@ {exp.company}</div>
                     <p className="text-zinc-600 font-sans leading-relaxed text-[11px] whitespace-pre-line">{exp.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Right Side: Skills & Projects */}
        <div className="col-span-4 space-y-8">
          {skills && skills.length > 0 && (
            <section className="bg-zinc-900 p-6 text-white rotate-1 shadow-lg">
              <h2 className="text-[12px] font-black uppercase mb-6 text-indigo-400"># TECH_STACK</h2>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, i) => (
                  <span key={i} className="bg-zinc-800 border border-zinc-700 px-2 py-1 text-[9px] font-bold">
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}

          {projects && projects.length > 0 && (
            <section className="bg-white p-6 border border-zinc-200 -rotate-1 shadow-sm">
              <h2 className="text-[12px] font-black uppercase mb-6 text-zinc-900"># REPOS</h2>
              <div className="space-y-6">
                {projects.map((proj, i) => (
                  <div key={i} className="space-y-1">
                    <h3 className="font-black text-zinc-900 underline text-[10px]">{proj.title}</h3>
                    <div className="text-[9px] font-bold text-indigo-600">{proj.technologies}</div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {education && education.length > 0 && (
            <section className="bg-white p-6 border border-zinc-200">
              <h2 className="text-[12px] font-black uppercase mb-6 text-zinc-900"># CERTIFICATES</h2>
              <div className="space-y-4">
                {education.map((edu, i) => (
                  <div key={i}>
                    <p className="font-bold text-zinc-900 uppercase text-[9px] mb-1">{edu.degree}</p>
                    <p className="text-zinc-400 text-[8px] font-black italic">{edu.university}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};

export default TechTemplate;
