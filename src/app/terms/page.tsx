import React from "react";

export const metadata = {
  title: "Terms of Service | ResumeAI",
  description: "Read the rules and guidelines for using the ResumeAI platform.",
};

export default function TermsOfServicePage() {
  return (
    <div className="pt-24 pb-20 min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-gray-900 shadow-xl rounded-3xl p-8 sm:p-12 border border-gray-100 dark:border-gray-800">
          <div className="mb-10 text-center">
            <h1 className="text-4xl font-bold font-outfit text-gray-900 dark:text-gray-100 mb-4">Terms of Service</h1>
            <p className="text-gray-500 dark:text-gray-400">Last updated: {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</p>
          </div>

          <div className="space-y-8 text-gray-700 dark:text-gray-300 leading-relaxed">
            <section>
              <h2 className="text-2xl font-bold font-outfit text-gray-900 dark:text-gray-100 mb-4">1. Acceptance of Terms</h2>
              <p>
                By accessing and using ResumeAI ("the Service"), you accept and agree to be bound by the terms and provision of this agreement. 
                If you do not agree to abide by these terms, please do not use this service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold font-outfit text-gray-900 dark:text-gray-100 mb-4">2. Description of Service</h2>
              <p>
                ResumeAI provides users with access to a rich collection of resources, including various PDF generation tools, AI-powered resume analyzers, formatting tools, customized templates, and related content (the "Service"). You understand and agree that the Service is provided "AS-IS".
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold font-outfit text-gray-900 dark:text-gray-100 mb-4">3. Payments and Monetization</h2>
              <p>
                Basic use of our Resume Builder allows you to download a watermarked, "Free Version" of your resume at no cost.
                We offer a Premium "Clean Download" option that operates on a pay-per-generation model via Razorpay.
              </p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li><strong>No Subscriptions:</strong> You only pay when you elect to generate a watermark-free PDF. We do not enforce recurring subscriptions.</li>
                <li><strong>Refunds:</strong> Since our product is a digitally delivered asset (PDF), all sales are final. If an infrastructural error prevents delivery of your PDF after successful payment, you may request a manual override link from our support unit.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold font-outfit text-gray-900 dark:text-gray-100 mb-4">4. Content Usage and Ownership</h2>
              <p>
                You retain all rights and ownership to the personal information and resume content you input into the Service.
                However, ResumeAI retains full intellectual property control over its proprietary HTML/CSS resume templates, ATS parsing logic, and the watermark system. 
                You may not reverse-engineer, scrape, steal templates, or attempt to circumvent watermarking limitations without valid payment.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold font-outfit text-gray-900 dark:text-gray-100 mb-4">5. Disclaimer of Liability</h2>
              <p>
                ResumeAI is an assistive tool for your job hunt, not a guarantee of employment. We make no promises that using our AI or formats will secure you an interview or a job. We are not responsible for any inaccuracies parsed by our ATS Checker tool or how third-party ATS systems handle your exported PDF.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold font-outfit text-gray-900 dark:text-gray-100 mb-4">6. Misuse of the Service</h2>
              <p>
                You agree not to reproduce, duplicate, copy, sell, trade, resell or exploit for any commercial purposes, any portion of the Service, use of the Service, or access to the Service. 
                You may not upload viruses or malicious code resulting in degradation or failure of our software and API logic blocks.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
