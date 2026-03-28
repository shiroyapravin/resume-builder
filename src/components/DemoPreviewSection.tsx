
export default function DemoPreviewSection() {
  return (
    <section className="py-24 relative overflow-hidden bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
          
          {/* Left Text Content */}
          <div className="w-full lg:w-1/2 space-y-8 z-10 text-center lg:text-left">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-outfit text-white leading-tight">
              Watch Your Resume <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Build Itself</span>
            </h2>
            <p className="text-base sm:text-lg text-gray-400 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Experience the power of real-time editing. Our dynamic builder updates your resume interface instantly with every keystroke. Say goodbye to guesswork and formatting struggles.
            </p>
            <ul className="space-y-4">
              {[
                "Instant Visual Feedback",
                "Automatic Margin & Padding Adjustments",
                "Pixel-perfect Print Renderings"
              ].map((item, index) => (
                <li key={index} className="flex items-center space-x-3 text-gray-300">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30">
                    <svg className="w-4 h-4 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Live Preview Setup - Abstract Representation */}
          <div className="w-full lg:w-1/2 relative z-10">
            {/* Glowing Backdrop */}
            <div className="absolute inset-0 bg-indigo-500/20 blur-[100px] rounded-full"></div>
            
            <div className="relative glassmorphism border border-white/10 rounded-2xl p-4 md:p-8 shadow-2xl flex shadow-indigo-500/10">
              
              {/* Fake Builder Setup */}
              <div className="w-1/3 border-r border-white/10 pr-4 hidden sm:flex flex-col gap-4">
                <div className="h-4 w-full bg-white/10 rounded animate-pulse"></div>
                <div className="h-10 w-full bg-white/5 rounded border border-white/10"></div>
                <div className="h-4 w-3/4 bg-white/10 rounded animate-pulse mt-4"></div>
                <div className="h-10 w-full bg-white/5 rounded border border-white/10"></div>
                <div className="h-4 w-1/2 bg-white/10 rounded animate-pulse mt-4"></div>
                <div className="h-24 w-full bg-white/5 rounded border border-white/10"></div>
              </div>

              {/* Fake Preview Engine */}
              <div className="w-full sm:w-2/3 sm:pl-8 flex justify-center">
                 <div className="aspect-[8.5/11] w-full max-w-[350px] bg-white rounded shadow-lg overflow-hidden flex flex-col pt-8 px-6">
                    <div className="w-48 h-6 bg-gray-200 rounded mb-4"></div>
                    <div className="w-32 h-4 bg-indigo-100 rounded mb-8"></div>
                    
                    <div className="w-24 h-4 bg-gray-200 rounded mb-4"></div>
                    <div className="w-full h-2 bg-gray-100 rounded mb-2"></div>
                    <div className="w-full h-2 bg-gray-100 rounded mb-2"></div>
                    <div className="w-3/4 h-2 bg-gray-100 rounded mb-8"></div>
                    
                    <div className="w-24 h-4 bg-gray-200 rounded mb-4"></div>
                    <div className="w-full h-12 bg-gray-50 rounded border border-gray-100 mb-2"></div>
                    <div className="w-full h-12 bg-gray-50 rounded border border-gray-100 mb-2"></div>
                 </div>
              </div>

              {/* Typing Cursor Overlay Animation */}
              <div className="absolute left-[30%] top-1/4 w-3 h-3 bg-indigo-400 rounded-full shadow-[0_0_10px_#818cf8] animate-ping"></div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
