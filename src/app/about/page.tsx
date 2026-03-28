import { Users, Target, Rocket, Shield, Zap, Heart, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px]"></div>
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-6">
                <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
                <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest font-outfit">Our Mission</span>
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black font-outfit text-white mb-6 md:mb-8 leading-[1.1]">
                Empowering talent to <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">rise above</span> the noise.
              </h1>
              <p className="text-lg md:text-xl text-gray-400 leading-relaxed max-w-xl mb-10">
                In a world of legacy systems and outdated hiring processes, we built ResumeAI to give every professional the platform they deserve.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link 
                  href="/build" 
                  className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold transition-all transform hover:-translate-y-1 shadow-lg shadow-indigo-500/20 flex items-center gap-2"
                >
                  Create Your Resume <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-3xl blur-2xl opacity-20 transform rotate-3"></div>
              <div className="relative glassmorphism rounded-3xl border border-white/10 overflow-hidden aspect-square lg:aspect-video flex items-center justify-center">
                <Image 
                  src="/about_page_illustration_1773608626018.png" 
                  alt="Visionary Illustration" 
                  fill
                  className="object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/60 to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 border-t border-b border-white/5 bg-gray-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-black text-white mb-2 font-outfit">50K+</div>
              <div className="text-gray-500 text-sm font-bold uppercase tracking-widest">Resumes Created</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-black text-white mb-2 font-outfit">98%</div>
              <div className="text-gray-500 text-sm font-bold uppercase tracking-widest">ATS Success Rate</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-black text-white mb-2 font-outfit">12M+</div>
              <div className="text-gray-500 text-sm font-bold uppercase tracking-widest">Salary Negotiated</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-black text-white mb-2 font-outfit">200+</div>
              <div className="text-gray-500 text-sm font-bold uppercase tracking-widest">Template Combos</div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-3xl md:text-5xl font-bold font-outfit text-white mb-6">Designed by Engineers, Trusted by Recruiters.</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              We focus on the technical details so you can focus on your interview.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="group p-10 rounded-[40px] bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] hover:border-indigo-500/30 transition-all duration-300">
              <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-8 group-hover:scale-110 transition-transform">
                <Target className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 font-outfit">Precision Engineering</h3>
              <p className="text-gray-400 leading-relaxed">
                Every pixel and margin is mathematically calculated to ensure perfect PDF rendering. We don&apos;t just make resumes look good; we make them functionally perfect for machines and humans alike.
              </p>
            </div>

            <div className="group p-10 rounded-[40px] bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] hover:border-purple-500/30 transition-all duration-300 md:translate-y-8">
              <div className="w-16 h-16 rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-400 mb-8 group-hover:scale-110 transition-transform">
                <Shield className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 font-outfit">ATS-First Architecture</h3>
              <p className="text-gray-400 leading-relaxed">
                Most resumes fail because they use invisible tables or non-standard fonts. Our templates are architected from the ground up to be 100% machine-readable, ensuring you never end up in the "black hole."
              </p>
            </div>

            <div className="group p-10 rounded-[40px] bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] hover:border-pink-500/30 transition-all duration-300">
              <div className="w-16 h-16 rounded-2xl bg-pink-500/10 flex items-center justify-center text-pink-400 mb-8 group-hover:scale-110 transition-transform">
                <Zap className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 font-outfit">Edge-Speed Generation</h3>
              <p className="text-gray-400 leading-relaxed">
                Built on Next.js and Puppeteer, our PDF generation happens in real-time. No waiting for email links or clunky downloads. Your future is ready the moment you click a button.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Story / Content Section */}
      <section className="py-32 bg-gray-900/10 relative overflow-hidden">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-indigo-500/5 rounded-full blur-[100px]"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="space-y-12">
            <h2 className="text-4xl font-bold font-outfit text-white">The ResumeAI Story</h2>
            <div className="space-y-6 text-xl text-gray-400 leading-relaxed font-light">
              <p>
                In 2024, our founders noticed a disturbing trend: incredibly qualified engineers were being rejected by entry-level filters. The culprit wasn&apos;t their experience; it was their resumes.
              </p>
              <p>
                The existing tools were either "pretty but unreadable" or "readable but hideous." There was no middle ground for a professional who cared about both aesthetics and effectiveness.
              </p>
              <div className="p-8 border-l-4 border-indigo-500 bg-white/[0.02] italic font-medium text-gray-300">
                &quot;We didn&apos;t want to build just another builder. We wanted to build a career-launching engine that levels the playing field.&quot;
              </div>
              <p>
                Today, ResumeAI is more than just a tool. It&apos;s a community of developers, designers, and hiring managers working together to redefine how we present ourselves to the world.
              </p>
            </div>
            
            <div className="pt-12 flex items-center gap-8">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-12 h-12 rounded-full border-2 border-gray-950 bg-gray-800 overflow-hidden relative">
                    <Image src={`https://i.pravatar.cc/100?u=${i+10}`} alt="Team Member" fill className="object-cover" />
                  </div>
                ))}
              </div>
              <div>
                <div className="text-white font-bold">The Core Team</div>
                <div className="text-indigo-400 text-sm">Ex-Vercel, Notion &amp; Stripe engineers.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative p-12 md:p-24 rounded-[60px] bg-gradient-to-br from-indigo-600 to-purple-800 overflow-hidden text-center shadow-2xl">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-black/10 rounded-full blur-3xl -ml-20 -mb-20"></div>
            
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-8 font-outfit leading-tight">Your next career move <br className="hidden sm:block" />begins with a better CV.</h2>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/build" 
                  className="px-12 py-5 bg-white text-indigo-600 rounded-2xl font-bold hover:bg-indigo-50 transition-all transform hover:-translate-y-1 shadow-xl"
                >
                  Start Building Now
                </Link>
                <Link 
                  href="/templates" 
                  className="px-12 py-5 bg-indigo-900/50 text-white border border-white/20 rounded-2xl font-bold hover:bg-indigo-900/70 transition-all"
                >
                  Browse Templates
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
