import React from "react";

export const metadata = {
  title: "Privacy Policy | ResumeAI",
  description: "Learn how ResumeAI protects and handles your data.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-24 pb-20 min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-gray-900 shadow-xl rounded-3xl p-8 sm:p-12 border border-gray-100 dark:border-gray-800">
          <div className="mb-10 text-center">
            <h1 className="text-4xl font-bold font-outfit text-gray-900 dark:text-gray-100 mb-4">Privacy Policy</h1>
            <p className="text-gray-500 dark:text-gray-400">Last updated: {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</p>
          </div>

          <div className="space-y-8 text-gray-700 dark:text-gray-300 leading-relaxed">
            <section>
              <h2 className="text-2xl font-bold font-outfit text-gray-900 dark:text-gray-100 mb-4">1. Introduction</h2>
              <p>
                Welcome to ResumeAI. We respect your privacy and are committed to protecting your personal data. 
                This privacy policy will inform you as to how we look after your personal data when you visit our website 
                and tell you about your privacy rights and how the law protects you.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold font-outfit text-gray-900 dark:text-gray-100 mb-4">2. Data We Collect</h2>
              <p>
                When you use our Resume Builder or ATS Checker, we process the information you voluntarily provide, which may include:
              </p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li><strong>Identity Data:</strong> First name, last name, and professional title.</li>
                <li><strong>Contact Data:</strong> Email address, telephone numbers, and physical address.</li>
                <li><strong>Professional Data:</strong> Employment history, educational background, skills, and portfolio links.</li>
                <li><strong>Payment Data:</strong> (If upgrading to premium versions) Processed securely via Razorpay; we do not store full credit card details.</li>
              </ul>
              <p className="mt-4">
                We design our systems to process this data transiently during the generation of your PDF. 
                Unless you create an explicit account to save your drafts, we do not permanently store your professional resume data on our servers.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold font-outfit text-gray-900 dark:text-gray-100 mb-4">3. How We Use Your Data</h2>
              <p>
                We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:
              </p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>To format and generate your downloadable resume PDF.</li>
                <li>To process payments for premium watermark-free downloads.</li>
                <li>To perform AI-driven ATS compatibility checks on specific job descriptions.</li>
                <li>To improve our website, products/services, marketing, customer relationships and experiences.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold font-outfit text-gray-900 dark:text-gray-100 mb-4">4. Data Security</h2>
              <p>
                We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used, or accessed in an unauthorised way, altered, or disclosed. 
                Our connection is secured via HTTPS, and we utilize enterprise-grade cloud providers to host our infrastructure.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold font-outfit text-gray-900 dark:text-gray-100 mb-4">5. Third-Party Services</h2>
              <p>
                We may employ third party companies and individuals to facilitate our Service ("Service Providers"), to provide the Service on our behalf, or to assist us in analyzing how our Service is used.
                This includes infrastructure providers (like Vercel) and payment gateways (like Razorpay). Support providers have access to your Data only to perform these tasks on our behalf and are obligated not to disclose or use it for any other purpose.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold font-outfit text-gray-900 dark:text-gray-100 mb-4">6. Contact Us</h2>
              <p>
                If you have any questions about this Privacy Policy or our privacy practices, please contact us at:
              </p>
              <p className="mt-2 font-medium">privacy@resumeai.demo</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
