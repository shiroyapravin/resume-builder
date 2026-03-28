import { Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden shadow-2xl glassmorphism border border-white/10 px-6 py-16 sm:px-12 sm:py-24 md:p-20 lg:p-32 text-center group">

          {/* Animated Background Gradients */}
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 opacity-50 group-hover:opacity-100 transition-opacity duration-700"></div>
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-indigo-500/30 rounded-full blur-[100px] -z-10 group-hover:scale-110 transition-transform duration-700"></div>
          <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-purple-500/30 rounded-full blur-[100px] -z-10 group-hover:scale-110 transition-transform duration-700"></div>

          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-8 backdrop-blur-md relative z-10">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span className="text-sm font-medium text-gray-300">Join 10,000+ Professionals</span>
          </div>

          {/* Headline */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold font-outfit text-white mb-6 relative z-10 leading-tight">
            Start Building Your <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
              Resume Today
            </span>
          </h2>

          {/* Subtext */}
          <p className="mt-4 text-xl text-gray-400 max-w-2xl mx-auto mb-10 font-light relative z-10">
            Don&apos;t let a poorly formatted resume hold you back. Let our AI do the heavy lifting while you focus on acing your interviews.
          </p>

          {/* CTA Button */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
            <Link href="/build" className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white px-10 py-5 rounded-full text-lg font-bold transition-all transform hover:scale-105 shadow-[0_0_30px_rgba(99,102,241,0.5)]">
              <span>Create Resume For Free</span>
              <ArrowRight className="w-6 h-6 ml-2" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
