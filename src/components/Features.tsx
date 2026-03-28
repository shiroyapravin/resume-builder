import { BrainCircuit, LayoutTemplate, Download, Edit3, Target, Cloud } from "lucide-react";

const features = [
  {
    name: "AI Resume Generation",
    description: "Generate professional content tailored to your industry in seconds with our advanced AI.",
    icon: BrainCircuit,
    color: "text-indigo-400",
    bg: "bg-indigo-500/10",
  },
  {
    name: "Multiple Templates",
    description: "Choose from dozens of beautifully designed templates. Find the perfect fit for your career.",
    icon: LayoutTemplate,
    color: "text-purple-400",
    bg: "bg-purple-500/10",
  },
  {
    name: "Instant PDF Download",
    description: "Export your finished resume in high-resolution PDF format instantly, ready to send out.",
    icon: Download,
    color: "text-pink-400",
    bg: "bg-pink-500/10",
  },
  {
    name: "Easy Editing",
    description: "Intuitive drag-and-drop editor to effortlessly tweak margins, fonts, and layout structures.",
    icon: Edit3,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
  },
  {
    name: "ATS Friendly Resume",
    description: "Our templates are optimized to pass Applicant Tracking Systems with flying colors.",
    icon: Target,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
  },
  {
    name: "Cloud Resume Storage",
    description: "Your data is securely saved in the cloud. Access and update your resume from anywhere.",
    icon: Cloud,
    color: "text-orange-400",
    bg: "bg-orange-500/10",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 relative overflow-hidden text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 px-4">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-outfit mb-4 leading-tight">
            Powerful <span className="text-gradient">Features</span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Everything you need to build a winning resume and land your next big opportunity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.name}
              className="group relative p-8 glassmorphism hover:bg-white/10 transition-all duration-300 rounded-2xl transform hover:-translate-y-2 border border-white/5 hover:border-white/20"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 border border-white/10 ${feature.bg}`}>
                <feature.icon className={`h-7 w-7 ${feature.color}`} />
              </div>
              
              <h3 className="text-xl font-bold font-outfit text-white mb-3 group-hover:text-indigo-300 transition-colors">
                {feature.name}
              </h3>
              
              <p className="text-gray-400 group-hover:text-gray-300 font-light leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
