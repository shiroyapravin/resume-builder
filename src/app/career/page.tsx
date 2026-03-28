import React from "react";
import { Compass, Briefcase, TrendingUp, Users, ShieldCheck, Award } from "lucide-react";

export const metadata = {
  title: "Career Growth Guide | ResumeAI",
  description: "Navigate your professional journey with confidence using our comprehensive career development guide.",
};

export default function CareerGuidePage() {
  const pillars = [
    {
      icon: Briefcase,
      title: "Strategic Job Hunting",
      description: "Stop 'spraying and praying'. Learn how to identify roles that align with your 5-year vision and tailor every interaction to those specific opportunities.",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: Users,
      title: "The Power of Networking",
      description: "85% of jobs are filled through networking. We'll show you how to leverage LinkedIn and informational interviews to access the 'hidden job market'.",
      gradient: "from-purple-500 to-indigo-500"
    },
    {
      icon: ShieldCheck,
      title: "Personal Branding",
      description: "You are a brand. Consistency across your resume, LinkedIn, and portfolio is crucial. We help you define your unique value proposition.",
      gradient: "from-orange-500 to-rose-500"
    },
    {
      icon: Award,
      title: "Interview Mastery",
      description: "Learn the STAR method to answer behavioral questions and gain the confidence to negotiate your salary like a pro.",
      gradient: "from-emerald-500 to-teal-500"
    }
  ];

  return (
    <div className="pt-32 pb-20 min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Hero Section */}
        <div className="relative rounded-[3rem] overflow-hidden bg-gray-900 text-white p-10 md:p-20 mb-20">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/20 rounded-full blur-[120px] -z-0"></div>
          <div className="relative z-10 max-w-3xl">
            <div className="flex items-center space-x-3 mb-6">
               <Compass className="w-8 h-8 text-indigo-400" />
               <span className="text-sm font-bold uppercase tracking-widest text-indigo-400">Career Development</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold font-outfit mb-8 leading-tight">
              Navigator: Your Guide to <span className="text-gradient">Career Excellence</span>
            </h1>
            <p className="text-xl text-gray-400 mb-10 leading-relaxed font-light">
              Landing the job is just the beginning. We provide the roadmap to help you climb the ladder, pivot industries, and maximize your professional potential.
            </p>
          </div>
        </div>

        {/* Pillars of Career Success */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24">
          <div className="space-y-12">
            <h2 className="text-3xl md:text-5xl font-bold font-outfit text-gray-900 dark:text-gray-100">
              The Four Pillars of <br /> Professional Growth
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              Success isn't accidental. It's the result of deliberate planning and consistent execution across these four key areas of professional development.
            </p>
            <div className="flex items-center space-x-6 p-6 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
                <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/40 rounded-full flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                </div>
                <div>
                    <div className="font-bold text-gray-900 dark:text-gray-100">Continuous Learning</div>
                    <div className="text-sm text-gray-500">Stay ahead of industry trends and tech stacks.</div>
                </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {pillars.map((pillar, index) => (
              <div key={index} className="p-6 bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-xl transition-all duration-300 group">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${pillar.gradient} text-white flex items-center justify-center mb-6 shadow-lg transform group-hover:scale-110 transition-transform`}>
                   <pillar.icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-gray-900 dark:text-gray-100 mb-3">{pillar.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                   {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to action */}
        <div className="text-center p-16 rounded-[4rem] border-2 border-dashed border-gray-200 dark:border-gray-800">
            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-6 font-outfit">Ready to take the next step?</h2>
            <p className="text-gray-500 dark:text-gray-400 mb-10 max-w-2xl mx-auto">
                Your journey starts with a world-class resume. Use our AI-powered builder to create a document that opens doors.
            </p>
            <a href="/build" className="inline-flex items-center px-10 py-4 bg-indigo-600 text-white font-bold rounded-full hover:bg-indigo-700 transition-all shadow-xl hover:shadow-indigo-500/20 active:scale-95">
                Build My Resume Now
            </a>
        </div>
      </div>
    </div>
  );
}
