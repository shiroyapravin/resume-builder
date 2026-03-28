"use client";

import { useState, useCallback } from "react";
import { 
  UploadCloud, 
  FileText, 
  CheckCircle, 
  AlertTriangle, 
  FileSearch, 
  Loader2, 
  ArrowRight, 
  Target,
  Terminal,
  BrainCircuit,
  MessageSquareQuote
} from "lucide-react";

interface AnalysisResult {
  score: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  suggestions: string[];
  detectedSections: string[];
}

export default function ATSCheckerPage() {
  const [file, setFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setError("");
    }
  };

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile.type === "application/pdf") {
        setFile(droppedFile);
        setError("");
      } else {
        setError("Please upload a PDF file.");
      }
    }
  }, []);

  const handleAnalyze = async () => {
    if (!file) {
      setError("Please upload your resume PDF.");
      return;
    }
    if (!jobDescription.trim()) {
      setError("Please paste a job description.");
      return;
    }

    setIsAnalyzing(true);
    setError("");
    setResult(null);

    const formData = new FormData();
    formData.append("resume", file);
    formData.append("jobDescription", jobDescription);

    try {
      console.log("Starting analysis fetch...");
      const res = await fetch("/api/ats-analyze", {
        method: "POST",
        body: formData,
      });

      console.log("Fetch response status:", res.status);
      const data = await res.json().catch(() => ({ error: "Invalid JSON response from server" }));

      if (!res.ok) {
        throw new Error(data.error || `Server returned ${res.status}: ${res.statusText}`);
      }

      setResult(data);
      
      // Scroll to results
      setTimeout(() => {
        document.getElementById("results-section")?.scrollIntoView({ behavior: "smooth" });
      }, 100);

    } catch (err: any) {
      console.error("Fetch Error:", err);
      setError(err.message || "An error occurred during analysis.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-950 min-h-screen">
      <main className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        {/* Header */}
        <div className="text-center mb-16 px-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-bold mb-6 animate-fade-in uppercase tracking-widest">
            <BrainCircuit className="w-4 h-4" />
            <span>AI Match Engine</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black font-outfit text-gray-900 dark:text-white mb-6 leading-tight">
            ATS Resume <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">Match Analyzer</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-500 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Upload your resume and paste the job description to see how well you match. 
            Our AI analyzes keywords, skills, and formatting to give you the winning edge.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Left Column: Upload & Input */}
          <div className="space-y-8 animate-slide-up">
            <div className="bg-white dark:bg-gray-900/50 rounded-[40px] p-8 sm:p-10 border border-gray-100 dark:border-white/5 shadow-2xl backdrop-blur-xl">
              <h2 className="text-2xl font-bold font-outfit mb-8 flex items-center text-gray-900 dark:text-white">
                <Target className="w-6 h-6 mr-3 text-indigo-500" />
                1. Upload Resume
              </h2>
              
              <div 
                onDragOver={(e) => e.preventDefault()}
                onDrop={onDrop}
                className={`relative border-2 border-dashed rounded-[32px] p-12 text-center transition-all cursor-pointer group ${
                  file 
                    ? "border-emerald-500/50 bg-emerald-500/5" 
                    : "border-gray-200 dark:border-white/10 hover:bg-indigo-500/5 hover:border-indigo-500/50"
                }`}
              >
                <input 
                  type="file" 
                  accept=".pdf" 
                  onChange={handleFileChange}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
                <div className="space-y-4">
                  <div className={`w-20 h-20 mx-auto rounded-3xl flex items-center justify-center transition-transform group-hover:scale-110 mb-6 ${
                    file ? "bg-emerald-500/20" : "bg-indigo-500/10"
                  }`}>
                    {file ? (
                      <CheckCircle className="w-10 h-10 text-emerald-500" />
                    ) : (
                      <UploadCloud className="w-10 h-10 text-indigo-500" />
                    )}
                  </div>
                  <p className="text-xl font-bold text-gray-900 dark:text-white">
                    {file ? file.name : "Drop your PDF here"}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 font-medium">
                    {file ? "File ready for analysis" : "Supports PDF resumes up to 5MB"}
                  </p>
                  {!file && (
                    <span className="inline-block bg-indigo-500 text-white px-8 py-3 rounded-2xl font-bold hover:bg-indigo-600 transition-all shadow-lg shadow-indigo-500/20">
                      Browse Files
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-12">
                <h2 className="text-2xl font-bold font-outfit mb-6 flex items-center text-gray-900 dark:text-white">
                  <Terminal className="w-6 h-6 mr-3 text-purple-500" />
                  2. Paste Job Description
                </h2>
                <textarea 
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  className="w-full h-64 bg-gray-50 dark:bg-black/40 border border-gray-200 dark:border-white/10 rounded-[32px] p-8 focus:ring-2 focus:ring-indigo-500 outline-none resize-none text-gray-900 dark:text-white transition-all placeholder:text-gray-500/50 font-light"
                  placeholder="Paste the job description for the role you want to apply for..."
                ></textarea>
              </div>

              {error && (
                <div className="mt-6 p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center gap-3 text-rose-500 animate-shake">
                  <AlertTriangle className="w-5 h-5 flex-shrink-0" />
                  <p className="text-sm font-bold">{error}</p>
                </div>
              )}

              <button 
                onClick={handleAnalyze}
                disabled={isAnalyzing}
                className="w-full mt-10 bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-6 rounded-[32px] font-black text-xl hover:shadow-[0_0_40px_rgba(99,102,241,0.4)] transition-all transform hover:-translate-y-1 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-4"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-6 h-6 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    Analyze ATS Match
                    <ArrowRight className="w-6 h-6" />
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Results */}
          <div id="results-section" className="space-y-8 min-h-[600px] relative">
            {!result && !isAnalyzing && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-12 bg-gray-50 dark:bg-white/[0.02] rounded-[40px] border border-dashed border-gray-200 dark:border-white/10">
                <div className="w-24 h-24 bg-gray-200/50 dark:bg-white/5 rounded-full flex items-center justify-center mb-8">
                  <FileSearch className="w-12 h-12 text-gray-400 dark:text-gray-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 font-outfit">Ready for Analysis</h3>
                <p className="text-gray-500 dark:text-gray-400 max-w-sm font-light">
                  Complete the steps on the left to see your personalized ATS score and matching insights.
                </p>
              </div>
            )}

            {isAnalyzing && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center space-y-8 bg-white dark:bg-gray-950 z-20 rounded-[40px]">
                <div className="relative">
                  <div className="w-32 h-32 rounded-full border-4 border-indigo-500/20 border-t-indigo-500 animate-spin"></div>
                  <BrainCircuit className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 text-indigo-500" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white font-outfit">Analyzing Match...</h3>
                  <p className="text-gray-500 dark:text-gray-400 font-light">Comparing your skills with job requirements</p>
                </div>
              </div>
            )}

            {result && (
              <div className="space-y-8 animate-scale-in">
                {/* Score Card */}
                <div className="bg-gray-950 rounded-[40px] p-10 border border-white/10 shadow-2xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-[80px] -mr-32 -mt-32"></div>
                  
                  <div className="flex flex-col sm:flex-row items-center gap-10 relative z-10">
                    <div className="relative w-48 h-48 flex-shrink-0">
                      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                        <path strokeDasharray="100, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#ffffff0d" strokeWidth="2.5" />
                        <path 
                          strokeDasharray={`${result.score}, 100`} 
                          className="transition-all duration-1000 ease-out"
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" 
                          fill="none" 
                          stroke="url(#gradient)" 
                          strokeWidth="2.5" 
                          strokeDashoffset="0" 
                          strokeLinecap="round"
                        />
                        <defs>
                          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#818cf8" />
                            <stop offset="100%" stopColor="#c084fc" />
                          </linearGradient>
                        </defs>
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-5xl font-black font-outfit text-white">{result.score}</span>
                        <span className="text-gray-500 text-sm font-bold uppercase tracking-widest mt-1">Score</span>
                      </div>
                    </div>
                    <div className="text-center sm:text-left">
                      <h3 className="text-3xl font-black text-white mb-4 font-outfit">
                        {result.score >= 80 ? "Excellent Match!" : result.score >= 60 ? "Good Potential!" : "Needs Optimization"}
                      </h3>
                      <p className="text-gray-400 text-lg font-light leading-relaxed">
                        Your resume shows {result.score}% compatibility with the target role. Check the insights below to bridge the remaining gaps.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Detailed Insights */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-white dark:bg-gray-900/50 rounded-[32px] p-8 border border-emerald-500/10 shadow-lg">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                        <CheckCircle className="w-5 h-5" />
                      </div>
                      <h4 className="text-xl font-bold text-gray-900 dark:text-white font-outfit">Matched Skills</h4>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {result.matchedKeywords.length > 0 ? (
                        result.matchedKeywords.map((skill, i) => (
                          <span key={i} className="px-3 py-1.5 rounded-lg bg-emerald-500/5 text-emerald-500 text-sm font-bold border border-emerald-500/10">
                            {skill}
                          </span>
                        ))
                      ) : (
                        <p className="text-gray-500 text-sm font-light">No direct skill matches detected.</p>
                      )}
                    </div>
                  </div>

                  <div className="bg-white dark:bg-gray-900/50 rounded-[32px] p-8 border border-rose-500/10 shadow-lg">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500">
                        <AlertTriangle className="w-5 h-5" />
                      </div>
                      <h4 className="text-xl font-bold text-gray-900 dark:text-white font-outfit">Missing Keywords</h4>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {result.missingKeywords.length > 0 ? (
                        result.missingKeywords.map((skill, i) => (
                          <span key={i} className="px-3 py-1.5 rounded-lg bg-gray-100 dark:bg-white/5 text-gray-500 dark:text-gray-400 text-sm font-medium border border-gray-200 dark:border-white/5">
                            {skill}
                          </span>
                        ))
                      ) : (
                        <p className="text-gray-500 text-sm font-light">All JD skills found in resume!</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Suggestions */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-white dark:bg-gray-900/50 rounded-[32px] p-8 border border-white/5 shadow-lg">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-500">
                        <FileText className="w-5 h-5" />
                      </div>
                      <h4 className="text-xl font-bold text-gray-900 dark:text-white font-outfit">Resume Structure</h4>
                    </div>
                    <div className="space-y-3">
                      {["Summary", "Skills", "Experience", "Education", "Projects"].map((section) => {
                        const isDetected = result.detectedSections.some(s => s.toLowerCase() === section.toLowerCase());
                        return (
                          <div key={section} className="flex items-center justify-between">
                            <span className="text-gray-500 dark:text-gray-400">{section}</span>
                            {isDetected ? (
                              <CheckCircle className="w-5 h-5 text-emerald-500" />
                            ) : (
                              <AlertTriangle className="w-5 h-5 text-amber-500" />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="bg-white dark:bg-gray-900/50 rounded-[32px] p-8 border border-indigo-500/10 shadow-lg">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-500">
                        <MessageSquareQuote className="w-5 h-5" />
                      </div>
                      <h4 className="text-xl font-bold text-gray-900 dark:text-white font-outfit">Quick Tips</h4>
                    </div>
                    <ul className="space-y-3">
                      {result.suggestions.slice(0, 3).map((suggestion, i) => (
                        <li key={i} className="text-sm text-gray-600 dark:text-gray-300 flex gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 translate-y-2 flex-shrink-0"></div>
                          {suggestion}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Full Optimization Strategy */}
                <div className="bg-white dark:bg-gray-900/50 rounded-[40px] p-10 border border-indigo-500/10 shadow-xl relative overflow-hidden">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-500">
                      <MessageSquareQuote className="w-6 h-6" />
                    </div>
                    <h4 className="text-2xl font-bold text-gray-900 dark:text-white font-outfit">Optimization Strategy</h4>
                  </div>
                  <ul className="space-y-6">
                    {result.suggestions.map((suggestion, i) => (
                      <li key={i} className="flex items-start gap-4">
                        <div className="w-2 h-2 rounded-full bg-indigo-500 translate-y-2.5 flex-shrink-0"></div>
                        <p className="text-gray-600 dark:text-gray-300 text-lg font-light leading-relaxed">
                          {suggestion}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
