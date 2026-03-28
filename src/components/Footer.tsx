import { Github, Linkedin, Twitter } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  const links = {
    product: [
      { name: "Templates", href: "/templates" },
      { name: "Build", href: "/build" },
      { name: "ATS Checker", href: "/ats" }
    ],
    company: [
      { name: "About", href: "/about" },
      { name: "Contact", href: "/contact" }
    ],
    resources: [
      { name: "Resume Tips", href: "/tips" },
      { name: "Career Guide", href: "/career" }
    ]
  };

  return (
    <footer className="bg-gray-950 border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          
          {/* Column 1 - Brand */}
          <div className="space-y-4 lg:col-span-2">
            <Link href="/" className="font-outfit text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400 inline-block">
              ResumeAI
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Next generation resume builder powered by AI to help you land your dream job faster. Build, optimize, and export perfectly formatted resumes in minutes.
            </p>
            <div className="flex space-x-4 pt-4">
              <a href="/" className="text-gray-400 hover:text-white transition-colors bg-white/5 p-2 rounded-full hover:bg-white/10 border border-white/10">
                <Github     className="w-5 h-5" />
              </a>
              <a href="/" className="text-gray-400 hover:text-blue-400 transition-colors bg-white/5 p-2 rounded-full hover:bg-white/10 border border-white/10">
                <Linkedin   className="w-5 h-5" />
              </a>
              <a href="/" className="text-gray-400 hover:text-sky-400 transition-colors bg-white/5 p-2 rounded-full hover:bg-white/10 border border-white/10">
                <Twitter    className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Column 2 - Product */}
          <div className="space-y-4">
            <h4 className="text-white font-bold font-outfit uppercase tracking-wider text-sm">Product</h4>
            <ul className="space-y-3">
              {links.product.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-gray-400 hover:text-indigo-400 transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Company */}
          <div className="space-y-4">
            <h4 className="text-white font-bold font-outfit uppercase tracking-wider text-sm">Company</h4>
            <ul className="space-y-3">
              {links.company.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-gray-400 hover:text-indigo-400 transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 - Resources */}
          <div className="space-y-4">
            <h4 className="text-white font-bold font-outfit uppercase tracking-wider text-sm">Resources</h4>
             <ul className="space-y-3">
              {links.resources.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-gray-400 hover:text-indigo-400 transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} ResumeAI. All rights reserved.
          </p>
          
          <div className="flex space-x-6 text-sm">
            <Link href="/privacy" className="text-gray-500 hover:text-gray-300 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-gray-500 hover:text-gray-300 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
