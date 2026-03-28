import Image from "next/image";

const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "Senior UX Designer",
    image: "https://i.pravatar.cc/150?u=sarah",
    quote: "I literally built my new resume in 15 minutes. The templates instantly passed every ATS checker I tested them against. Landed three interviews the following week.",
  },
  {
    name: "Michael Chen",
    role: "Software Engineering Lead",
    image: "https://i.pravatar.cc/150?u=michael",
    quote: "As an engineering manager, the resumes generated here are exactly what I look for. Clean, highly scannable, and extremely professional without unnecessary fluff.",
  },
  {
    name: "David Alaba",
    role: "Marketing Director",
    image: "https://i.pravatar.cc/150?u=david",
    quote: "This is easily the safest and most reliable builder I&apos;ve ever used. The dynamic PDF generator ensures that no matter how much content I add, formatting never breaks.",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-32 relative overflow-hidden bg-gray-950 border-t border-b border-white/5">
      <div className="absolute top-1/2 left-0 w-1/3 h-1/3 bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute top-1/4 right-0 w-1/3 h-1/3 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold font-outfit text-white mb-6">
            Loved By <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Professionals</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            See how ResumeAI has helped thousands of job seekers elevate their careers and stand out from the crowd.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div 
              key={idx}
              className="glassmorphism p-8 rounded-3xl border border-white/10 hover:border-white/20 hover:bg-white/5 transition-all duration-300 relative group transform hover:-translate-y-2"
            >
              {/* Quotation Mark Icon overlay */}
              <div className="absolute top-6 right-6 text-6xl text-white/5 font-serif font-black leading-none group-hover:text-white/10 transition-colors">&quot;</div>
              
              <div className="flex items-center space-x-4 mb-8">
                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-indigo-400 p-0.5">
                  <div className="w-full h-full rounded-full bg-gray-800 overflow-hidden relative">
                    {/* Fallback image if pravatar fails */}
                    <Image src={t.image} alt={t.name} fill className="object-cover" />
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-white text-lg font-outfit">{t.name}</h3>
                  <p className="text-indigo-400 text-sm font-medium">{t.role}</p>
                </div>
              </div>
              
              <p className="text-gray-300 italic font-light leading-relaxed">
                &quot;{t.quote}&quot;
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
