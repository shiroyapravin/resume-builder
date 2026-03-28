import { FileEdit, CheckCircle, DownloadCloud } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      id: "01",
      title: "Enter Your Details",
      description: "Fill in your background, experience, and skills. Let our AI optimize your content.",
      icon: FileEdit,
      color: "from-blue-500 to-cyan-500",
    },
    {
      id: "02",
      title: "Choose a Template",
      description: "Pick from our library of ATS-friendly designs that fit your personal brand.",
      icon: CheckCircle,
      color: "from-indigo-500 to-purple-500",
    },
    {
      id: "03",
      title: "Download Your Resume",
      description: "Export as a high-quality PDF to start applying right away.",
      icon: DownloadCloud,
      color: "from-pink-500 to-rose-500",
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-gray-950">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px] -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 px-4">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-outfit mb-4 text-white leading-tight">
            How It <span className="text-gradient">Works</span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Get your new professional resume in three simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {/* Connecting line pattern for desktop */}
          <div className="hidden md:block absolute top-1/2 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-pink-500/20 -translate-y-1/2 z-0"></div>

          {steps.map((step) => (
            <div key={step.id} className="relative z-10 flex flex-col items-center text-center group">
              <div className={`w-24 h-24 mb-8 rounded-full bg-gradient-to-br ${step.color} p-1 shadow-xl shadow-indigo-500/20 transform group-hover:scale-110 transition-transform duration-300`}>
                <div className="w-full h-full bg-gray-900 rounded-full flex items-center justify-center border border-white/10">
                  <step.icon className="w-10 h-10 text-white group-hover:text-indigo-300 transition-colors" />
                </div>
              </div>
              
              <div className="absolute top-0 right-1/4 -translate-y-4 translate-x-12 opacity-20 text-7xl font-black font-outfit text-gray-500 pointer-events-none">
                {step.id}
              </div>

              <h3 className="text-2xl font-bold font-outfit text-white mb-4">{step.title}</h3>
              <p className="text-gray-400 font-light leading-relaxed max-w-xs mx-auto">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
