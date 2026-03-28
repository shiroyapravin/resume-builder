import { Eye, ArrowRight } from "lucide-react";

const templates = [
  {
    id: 1,
    name: "Modern Minimalist",
    color: "from-blue-500/10 to-blue-500/20",
    border: "border-blue-500/30",
    ribbon: "Popular",
    ribbonColor: "bg-blue-600",
  },
  {
    id: 2,
    name: "Futuristic Data",
    color: "from-purple-500/10 to-indigo-500/20",
    border: "border-purple-500/30",
    ribbon: "New",
    ribbonColor: "bg-purple-600",
  },
  {
    id: 3,
    name: "Executive Creative",
    color: "from-pink-500/10 to-rose-500/20",
    border: "border-pink-500/30",
    ribbon: "Pro",
    ribbonColor: "bg-gradient-to-r from-orange-400 to-pink-500",
  },
];

export default function TemplatesPreview() {
  return (
    <section id="templates" className="py-24 relative overflow-hidden text-white bg-gray-950">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8 px-4">
          <div className="text-left max-w-2xl">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-outfit mb-4 leading-tight">
              Stunning <span className="text-gradient">Templates</span>
            </h2>
            <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
              Designed to beat the ATS and impress human readers. Fully customizable to match your personal brand.
            </p>
          </div>
          
          <button className="flex items-center space-x-2 text-indigo-400 hover:text-indigo-300 font-medium transition-colors border-b border-indigo-400/30 hover:border-indigo-300 pb-1">
            <span>View All Templates</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {templates.map((template) => (
            <div key={template.id} className="group relative">
              {/* Card Container */}
              <div className={`relative aspect-[8.5/11] rounded-2xl glassmorphism bg-gradient-to-br ${template.color} border ${template.border} overflow-hidden shadow-2xl transition-all duration-500 transform group-hover:scale-[1.03] group-hover:-translate-y-2 flex flex-col items-center justify-center p-6`}>
                
                {template.ribbon && (
                  <div className={`absolute top-4 right-4 text-xs font-bold px-3 py-1 rounded-full text-white ${template.ribbonColor} shadow-lg z-20`}>
                    {template.ribbon}
                  </div>
                )}

                {/* Abstract mock resume content */}
                <div className="w-full h-full relative opacity-60 flex flex-col gap-4 p-4">
                  <div className="flex gap-4 items-center border-b border-white/20 pb-4">
                    <div className="w-12 h-12 rounded-full bg-white/20"></div>
                    <div className="flex-1 space-y-2">
                      <div className="h-4 w-1/2 bg-white/30 rounded"></div>
                      <div className="h-2 w-1/3 bg-white/20 rounded"></div>
                    </div>
                  </div>
                  
                  <div className="space-y-4 flex-1">
                    <div className="h-2 w-1/4 bg-white/30 rounded mt-4"></div>
                    <div className="space-y-2">
                      <div className="h-2 w-full bg-white/10 rounded"></div>
                      <div className="h-2 w-5/6 bg-white/10 rounded"></div>
                      <div className="h-2 w-4/6 bg-white/10 rounded"></div>
                    </div>
                    
                    <div className="h-2 w-1/4 bg-white/30 rounded mt-6"></div>
                    <div className="space-y-2">
                      <div className="h-2 w-full bg-white/10 rounded"></div>
                      <div className="h-2 w-full bg-white/10 rounded"></div>
                    </div>
                  </div>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gray-950/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm flex flex-col items-center justify-center gap-4 z-10">
                  <button className="bg-white text-gray-900 px-6 py-3 rounded-full font-bold shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 hover:scale-105">
                    Use Template
                  </button>
                  <button className="flex items-center space-x-2 text-white bg-white/10 hover:bg-white/20 px-6 py-3 border border-white/20 rounded-full font-medium shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-75 hover:scale-105">
                    <Eye className="w-4 h-4" />
                    <span>Preview</span>
                  </button>
                </div>
              </div>

              {/* Template Info underneath */}
              <div className="mt-6 text-center">
                <h3 className="text-xl font-bold font-outfit text-white mb-1 group-hover:text-indigo-400 transition-colors">
                  {template.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
