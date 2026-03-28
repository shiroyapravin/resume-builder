"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { CheckCircle2, ShieldCheck, CreditCard, Loader2, ArrowLeft, Mail, Lock } from "lucide-react";
import Link from "next/link";

function PaymentContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const resumeId = searchParams.get("resumeId");

  const [email, setEmail] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isPaymentSuccess, setIsPaymentSuccess] = useState(false);
  const [showOTP, setShowOTP] = useState(false);
  const [otp, setOtp] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resumeData, setResumeData] = useState<any>(null);
  const [template, setTemplate] = useState<string | null>(null);

  useEffect(() => {
    if (!resumeId) {
      router.push("/build");
      return;
    }

    const savedData = localStorage.getItem(`resume_checkout_${resumeId}`);
    if (savedData) {
      const parsed = JSON.parse(savedData);
      setResumeData(parsed.resumeData);
      setTemplate(parsed.template);
    } else {
      router.push("/build");
    }
  }, [resumeId, router]);

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsProcessing(true);
    setError(null);

    try {
      const response = await fetch("/api/demo-payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, resumeId }),
      });

      const data = await response.json();

      if (response.ok) {
        setIsPaymentSuccess(true);
        // Automatically send OTP after payment success
        sendOTP();
      } else {
        setError(data.error || "Payment failed. Please try again.");
      }
    } catch (err) {
      setError("An error occurred. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const sendOTP = async () => {
    try {
      const response = await fetch("/api/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (response.ok) {
        setShowOTP(true);
      }
    } catch (err) {
      console.error("Failed to send OTP", err);
    }
  };

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length !== 6) return;

    setIsVerifying(true);
    setError(null);

    try {
      const response = await fetch("/api/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ otp, email }),
      });

      const data = await response.json();

      if (response.ok) {
        setIsVerified(true);
        // Automatically trigger download after verification success
        setTimeout(() => {
          generateCleanPDF();
        }, 1500);
      } else {
        setError(data.error || "Invalid OTP.");
      }
    } catch (err) {
      setError("Verification failed.");
    } finally {
      setIsVerifying(false);
    }
  };

  const generateCleanPDF = async () => {
    try {
      const res = await fetch("/api/generate-pdf", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resumeData,
          templateName: template,
          watermark: false,
        }),
      });

      if (!res.ok) throw new Error("Failed to generate PDF");

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      
      const filename = resumeData.personalInfo?.fullName
        ? `${resumeData.personalInfo.fullName.replace(/\s+/g, "_")}_Resume_Clean.pdf`
        : "Resume_Clean.pdf";
        
      link.setAttribute("download", filename);
      document.body.appendChild(link);
      link.click();
      
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error(err);
      alert("Failed to download resume. Please contact support.");
    }
  };

  // OTP Verification View
  if (showOTP && !isVerified) {
    return (
      <div className="min-h-screen pt-32 pb-20 bg-gray-50 dark:bg-gray-950 flex justify-center items-center">
        <div className="max-w-md w-full px-4">
          <div className="bg-white dark:bg-gray-900 rounded-[2.5rem] shadow-2xl p-8 border border-indigo-100 dark:border-indigo-900 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
             <div className="w-16 h-16 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-full flex items-center justify-center mx-auto mb-6">
                <Lock className="w-8 h-8" />
             </div>
             <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">Verify Your Email</h1>
             <p className="text-sm text-gray-500 dark:text-gray-400 mb-8 italic">
                We've sent a 6-digit code to <span className="font-bold text-indigo-600 dark:text-indigo-400">{email}</span>. Please enter it below to unlock your download. 
                <br /><small>(Demo: Use <span className="font-bold">123456</span>)</small>
             </p>

             <form onSubmit={handleVerifyOTP} className="space-y-6">
               <div className="flex justify-center gap-2">
                 <input 
                   type="text" 
                   maxLength={6}
                   required
                   value={otp}
                   onChange={(e) => setOtp(e.target.value)}
                   className="w-full text-center text-3xl font-black tracking-[1rem] px-4 py-4 rounded-2xl border-2 border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 focus:border-indigo-500 focus:ring-0 outline-none transition-all"
                   placeholder="000000"
                 />
               </div>

               {error && <p className="text-red-500 text-sm font-medium">{error}</p>}

               <button
                  type="submit"
                  disabled={isVerifying || otp.length !== 6}
                  className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl shadow-lg transition-all flex items-center justify-center gap-3 disabled:opacity-50"
               >
                  {isVerifying ? <Loader2 className="w-5 h-5 animate-spin" /> : "Verify & Download"}
               </button>
             </form>

             <button 
               onClick={sendOTP}
               className="mt-6 text-sm text-indigo-500 hover:text-indigo-600 font-medium"
             >
               Didn't receive the code? Resend
             </button>
          </div>
        </div>
      </div>
    );
  }

  // Success View
  if (isVerified) {
    return (
      <div className="min-h-screen pt-32 pb-20 flex items-center justify-center bg-gray-50 dark:bg-gray-950">
        <div className="max-w-md w-full mx-auto px-4">
          <div className="bg-white dark:bg-gray-900 rounded-[2.5rem] shadow-2xl p-8 text-center border border-indigo-100 dark:border-indigo-900 animate-in zoom-in-95 duration-500">
            <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-12 h-12" />
            </div>
            <h1 className="text-3xl font-bold font-outfit text-gray-900 dark:text-gray-100 mb-4">Verified!</h1>
            <p className="text-gray-500 dark:text-gray-400 mb-8">
              Your identity has been confirmed. Your clean resume is downloading...
            </p>
            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-2xl flex items-center justify-center gap-3 text-sm text-gray-600 dark:text-gray-300">
              <Loader2 className="w-4 h-4 animate-spin text-indigo-500" />
              Finalizing PDF...
            </div>
            <div className="mt-8">
              <Link href="/build" className="text-indigo-600 font-bold hover:underline">
                Back to Builder
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 mb-8">
          <button onClick={() => router.back()} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors">
            <ArrowLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </button>
          <h1 className="text-2xl font-bold font-outfit text-gray-900 dark:text-gray-100">Checkout</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left: Payment Form */}
          <div className="lg:col-span-3 space-y-6">
            <div className="bg-white dark:bg-gray-900 rounded-[2.5rem] shadow-xl border border-gray-100 dark:border-gray-800 p-8">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-xl flex items-center justify-center">
                  <CreditCard className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 uppercase tracking-tight">Payment Details</h2>
              </div>

              <form onSubmit={handlePayment} className="space-y-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="email"
                      id="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    />
                  </div>
                  <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                    You will receive a receipt and security code via email.
                  </p>
                </div>

                {error && (
                  <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900 text-red-600 dark:text-red-400 text-sm rounded-xl">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl shadow-lg shadow-indigo-500/20 transition-all flex items-center justify-center gap-3 disabled:opacity-70 active:scale-95"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Processing Payment...
                    </>
                  ) : (
                    "Pay ₹29 (Demo Payment)"
                  )}
                </button>
              </form>

              <div className="mt-8 flex items-center justify-center gap-2 text-xs text-gray-400 uppercase tracking-widest font-bold">
                <ShieldCheck className="w-4 h-4 text-green-500" />
                Secure 256-bit SSL Encrypted Payment
              </div>
            </div>
          </div>

          {/* Right: Summary */}
          <div className="lg:col-span-2 space-y-6">
             <div className="bg-white dark:bg-gray-900 rounded-[2.5rem] shadow-xl border border-gray-100 dark:border-gray-800 p-8 sticky top-32">
                <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-6">Order Summary</h2>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-start pb-4 border-b border-gray-100 dark:border-gray-800">
                    <div className="max-w-[150px]">
                      <div className="font-bold text-gray-900 dark:text-gray-100 truncate">Watermark-Free Resume</div>
                      <div className="text-xs text-gray-500 mt-1">Single Generation License</div>
                    </div>
                    <div className="font-bold text-gray-900 dark:text-gray-100">₹29</div>
                  </div>

                  <div className="space-y-2 pt-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Subtotal</span>
                      <span className="text-gray-900 dark:text-gray-100">₹29.00</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Verification Fee</span>
                      <span className="text-gray-900 dark:text-gray-100 lowercase font-medium text-green-500">free</span>
                    </div>
                    <div className="pt-4 flex justify-between items-baseline border-t border-gray-100 dark:border-gray-800">
                      <span className="text-lg font-bold text-gray-900 dark:text-gray-100">Total</span>
                      <span className="text-2xl font-black text-indigo-600">₹29</span>
                    </div>
                  </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PaymentPage() {
  return (
    <Suspense fallback={<div className="pt-32 text-center text-gray-500">Loading Checkout...</div>}>
      <PaymentContent />
    </Suspense>
  );
}
