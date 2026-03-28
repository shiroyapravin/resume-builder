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

const CreativeTemplate: React.FC<TemplateProps> = ({
  name,
  title,
  email,
  phone,
  location,
  summary,
  skills,
  experience,
}) => {
  return (
    <div className="flex w-full h-full font-outfit">
      {/* Visual Sidebar */}
      <div className="w-[35%] bg-indigo-700 text-white p-12 flex flex-col gap-12 bg-gradient-to-b from-indigo-700 via-purple-700 to-indigo-900 shadow-2xl z-10">
        <div>
          <h1 className="text-5xl font-black leading-[0.8] mb-4 tracking-tighter uppercase whitespace-pre-line">
            {name ? name.split(" ").join("\n") : "USER\nNAME"}
          </h1>
          <p className="text-indigo-200 font-bold uppercase tracking-[0.3em] text-[10px]">{title || "CREATIVE"}</p>
        </div>

        <section>
          <h2 className="text-[10px] font-black uppercase text-white/40 mb-6 tracking-[0.4em]">Connect</h2>
          <div className="space-y-6 text-[11px] font-medium text-indigo-100">
            {email && <div className="flex flex-col gap-1"><span className="opacity-50 text-[9px] uppercase font-bold">Mail</span> {email}</div>}
            {phone && <div className="flex flex-col gap-1"><span className="opacity-50 text-[9px] uppercase font-bold">Call</span> {phone}</div>}
            {location && <div className="flex flex-col gap-1"><span className="opacity-50 text-[9px] uppercase font-bold">Live</span> {location}</div>}
          </div>
        </section>

        {skills && skills.length > 0 && (
          <section>
            <h2 className="text-[10px] font-black uppercase text-white/40 mb-8 tracking-[0.4em]">Toolbox</h2>
            <div className="space-y-6">
              {skills.slice(0, 6).map((skill, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between text-[10px] font-bold">
                    <span>{skill}</span>
                    <span>85%</span>
                  </div>
                  <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-white rounded-full" style={{ width: "85%" }}></div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Main Content */}
      <div className="w-[65%] bg-white p-16 flex flex-col gap-16 overflow-y-auto">
        {summary && (
          <section className="relative">
            <span className="absolute -left-10 -top-6 text-7xl font-black text-slate-50 italic select-none z-0">&quot;</span>
            <p className="text-xl font-medium text-slate-700 leading-relaxed italic relative z-10">{summary}</p>
          </section>
        )}

        {experience && experience.length > 0 && (
          <section>
            <h2 className="text-3xl font-black text-slate-900 mb-12 flex items-center gap-4">
              Experience
              <span className="flex-1 h-px bg-slate-100"></span>
            </h2>
            <div className="space-y-16">
              {experience.map((exp, i) => (
                <div key={i} className="group">
                  <div className="flex justify-between items-baseline mb-4">
                    <h3 className="text-2xl font-black text-slate-900 group-hover:text-indigo-600 transition-colors uppercase tracking-tight">{exp.role}</h3>
                    <span className="text-[10px] font-black bg-slate-50 text-slate-400 px-3 py-1.5 rounded-full uppercase tracking-widest">{exp.startDate} – {exp.endDate}</span>
                  </div>
                  <div className="text-indigo-500 font-black text-sm uppercase tracking-widest mb-6">{exp.company}</div>
                  <p className="text-sm text-slate-500 leading-relaxed font-medium whitespace-pre-line">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default CreativeTemplate;
