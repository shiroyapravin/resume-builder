import React from "react";
import { Lightbulb, CheckCircle, Target, Zap, Layout, FileSearch } from "lucide-react";

export const metadata = {
  title: "Expert Resume Tips | ResumeAI",
  description: "Master the art of resume writing with our comprehensive guide to landing your dream job.",
};

export default function ResumeTipsPage() {
  const tips = [
    {
      icon: Target,
      title: "Optimize for ATS",
      description: "Over 90% of large companies use Applicant Tracking Systems. Use standard headings, avoid complex graphics in the ATS-friendly mode, and mirror keywords from the job description.",
      color: "text-blue-500",
      bg: "bg-blue-500/10"
    },
    {
      icon: Zap,
      title: "Use Action Verbs",
      description: "Start your bullet points with strong action verbs like 'Spearheaded', 'Optimized', or 'Architected' instead of 'Responsible for'. This shows initiative and impact.",
      color: "text-indigo-500",
      bg: "bg-indigo-500/10"
    },
    {
      icon: CheckCircle,
      title: "Quantify Your Impact",
      description: "Numbers speak louder than words. Instead of saying 'Improved efficiency', say 'Improved team efficiency by 45% through the implementation of automated CI/CD pipelines'.",
      color: "text-green-500",
      bg: "bg-green-500/10"
    },
    {
      icon: Layout,
      title: "The 6-Second Rule",
      description: "Recruiters spend an average of 6 seconds scan-reading a resume. Put your most important achievements in the top third of the page and use clear, professional fonts.",
      color: "text-purple-500",
      bg: "bg-purple-500/10"
    }
  ];

  return (
    <div className="pt-32 pb-20 min-h-screen bg-white dark:bg-gray-950">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-100 dark:border-indigo-800 rounded-full px-4 py-1.5 mb-6">
            <Lightbulb className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">Expert Advice</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold font-outfit text-gray-900 dark:text-gray-100 mb-6 tracking-tight">
            Mastering the Art of <span className="text-gradient">Resume Writing</span>
          </h1>
          <p className="text-xl text-gray-500 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Your resume is more than a list of jobs—it's your personal marketing document. 
            Follow our data-backed strategies to stand out in a crowded applicant pool.
          </p>
        </div>

        {/* Featured Content Area */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {tips.map((tip, index) => (
            <div key={index} className="group p-8 rounded-3xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 hover:border-indigo-500/30 transition-all duration-300 shadow-sm hover:shadow-xl">
              <div className={`w-14 h-14 rounded-2xl ${tip.bg} flex items-center justify-center mb-6`}>
                <tip.icon className={`w-7 h-7 ${tip.color}`} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">{tip.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg">
                {tip.description}
              </p>
            </div>
          ))}
        </div>

        {/* Deep Dive Section */}
        <div className="prose prose-lg dark:prose-invert max-w-none bg-indigo-600 rounded-[3rem] p-10 md:p-16 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">The Professional's Checklist</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0 font-bold">1</div>
                  <p className="text-indigo-100">Keep it to 1-2 pages maximum. If you have less than 10 years of experience, stick to one page.</p>
                </div>
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0 font-bold">2</div>
                  <p className="text-indigo-100">Use reverse-chronological order. Your current or most recent role should always be at the top.</p>
                </div>
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0 font-bold">3</div>
                  <p className="text-indigo-100">Ensure your contact info is professional. Use a clean email address (firstname.lastname@email.com).</p>
                </div>
              </div>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0 font-bold">4</div>
                  <p className="text-indigo-100">Proofread three times. A single typo can be enough for a recruiter to discard an otherwise perfect application.</p>
                </div>
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0 font-bold">5</div>
                  <p className="text-indigo-100">Save and send as a PDF to ensure your formatting remains identical across all devices and operating systems.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
