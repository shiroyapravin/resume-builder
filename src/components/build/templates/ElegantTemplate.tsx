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

const ElegantTemplate: React.FC<TemplateProps> = ({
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
    <div className="w-full h-full bg-white text-emerald-950 p-16 font-outfit border-[24px] border-emerald-50/50">
      <header className="text-center mb-16 px-12">
        <h1 className="text-5xl font-extrabold uppercase tracking-[0.2em] mb-4 text-emerald-900 leading-none">{name || "Your Name"}</h1>
        <div className="w-24 h-0.5 bg-emerald-200 mx-auto mb-6"></div>
        <p className="text-xl font-medium uppercase tracking-[0.4em] text-emerald-600 italic">{title || "Executive Role"}</p>
        
        <div className="mt-8 flex justify-center gap-12 text-[10px] font-black uppercase tracking-widest text-emerald-300">
           <span>{email}</span>
           <span>{phone}</span>
           <span>{location}</span>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-16">
        <div className="col-span-8 space-y-16">
          {summary && (
            <section>
              <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-emerald-900/40 mb-8 border-b border-emerald-50 pb-4">Professional Persona</h2>
              <p className="text-sm leading-[2] text-emerald-900/70 font-medium italic text-justify">{summary}</p>
            </section>
          )}

          {experience && experience.length > 0 && (
            <section>
              <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-emerald-900/40 mb-10 border-b border-emerald-50 pb-4">Selective History</h2>
              <div className="space-y-12">
                {experience.map((exp, i) => (
                  <div key={i} className="group">
                    <div className="flex justify-between items-baseline mb-3">
                      <h3 className="text-lg font-extrabold text-emerald-900 tracking-tight">{exp.role}</h3>
                      <span className="text-[10px] font-black text-emerald-200 uppercase tracking-widest">{exp.startDate} :: {exp.endDate}</span>
                    </div>
                    <div className="text-emerald-500 font-bold text-xs uppercase tracking-widest italic mb-6">@ {exp.company}</div>
                    <p className="text-xs leading-[2] text-emerald-900/60 font-medium whitespace-pre-line text-justify">{exp.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <div className="col-span-4 space-y-16">
          {skills && skills.length > 0 && (
            <section>
              <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-emerald-900/40 mb-10 border-b border-emerald-50 pb-4">Expertise</h2>
              <div className="space-y-4">
                {skills.map((skill, i) => (
                  <div key={i} className="text-xs font-bold text-emerald-800 uppercase tracking-widest border-l-2 border-emerald-100 pl-4">{skill}</div>
                ))}
              </div>
            </section>
          )}

          {education && education.length > 0 && (
            <section>
              <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-emerald-900/40 mb-10 border-b border-emerald-50 pb-4">Scholarly Profile</h2>
              <div className="space-y-8">
                {education.map((edu, i) => (
                  <div key={i}>
                    <h3 className="text-xs font-black text-emerald-900 uppercase tracking-wider mb-2">{edu.degree}</h3>
                    <p className="text-[10px] font-bold text-emerald-500 italic mb-1">{edu.university}</p>
                    <p className="text-[9px] font-medium text-emerald-200">{edu.startYear} — {edu.endYear}</p>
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

export default ElegantTemplate;
