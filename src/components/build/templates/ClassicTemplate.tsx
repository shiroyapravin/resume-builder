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

const ClassicTemplate: React.FC<TemplateProps> = ({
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
    <div className="font-serif text-gray-900 bg-white p-12 w-full h-full text-sm leading-relaxed">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold uppercase tracking-tight mb-2">{name || "Your Name"}</h1>
        <p className="text-xl text-gray-600 italic mb-4">{title || "Professional Role"}</p>
        <div className="flex flex-wrap justify-center gap-x-4 text-xs text-gray-500">
          {email && <span>{email}</span>}
          {phone && <span>• {phone}</span>}
          {location && <span>• {location}</span>}
        </div>
      </div>

      <div className="space-y-8">
        {/* Summary */}
        {summary && (
          <div>
            <h2 className="text-lg font-bold uppercase border-b-2 border-gray-900 mb-3 block">Professional Summary</h2>
            <p className="text-gray-800">{summary}</p>
          </div>
        )}

        {/* Skills */}
        {skills && skills.length > 0 && (
          <div>
            <h2 className="text-lg font-bold uppercase border-b-2 border-gray-900 mb-3 block">Core Competencies</h2>
            <div className="flex flex-wrap gap-x-6 gap-y-1">
              {skills.map((skill, i) => (
                <span key={i} className="flex items-center before:content-['•'] before:mr-2 before:text-gray-400">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Experience */}
        {experience && experience.length > 0 && (
          <div>
            <h2 className="text-lg font-bold uppercase border-b-2 border-gray-900 mb-4 block">Professional Experience</h2>
            <div className="space-y-6">
              {experience.map((exp, i) => (
                <div key={i}>
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="font-bold text-base">{exp.company}</h3>
                    <span className="text-gray-600 text-xs font-semibold">{exp.startDate} - {exp.endDate}</span>
                  </div>
                  <p className="italic text-gray-700 text-sm mb-2">{exp.role}</p>
                  <p className="text-gray-800 whitespace-pre-line">{exp.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Projects */}
        {projects && projects.length > 0 && (
          <div>
            <h2 className="text-lg font-bold uppercase border-b-2 border-gray-900 mb-4 block">Key Projects</h2>
            <div className="space-y-5">
              {projects.map((proj, i) => (
                <div key={i}>
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="font-bold text-base">{proj.title}</h3>
                    <span className="text-gray-500 text-xs italic">{proj.technologies}</span>
                  </div>
                  <p className="text-gray-800">{proj.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {education && education.length > 0 && (
          <div>
            <h2 className="text-lg font-bold uppercase border-b-2 border-gray-900 mb-3 block">Academic History</h2>
            <div className="space-y-4">
              {education.map((edu, i) => (
                <div key={i} className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-base">{edu.university}</h3>
                    <p className="text-gray-700 font-medium">{edu.degree} {edu.cgpa && `| CGPA: ${edu.cgpa}`}</p>
                  </div>
                  <span className="text-gray-600 text-xs font-semibold pt-1">{edu.startYear} - {edu.endYear}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ClassicTemplate;
