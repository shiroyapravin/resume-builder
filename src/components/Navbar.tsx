"use client";

import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const toggleDropdown = (name: string) => {
    if (activeDropdown === name) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(name);
    }
  };

  const closeMenu = () => {
    setIsOpen(false);
    setActiveDropdown(null);
  };

  return (
    <nav className="fixed w-full z-50 glassmorphism border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="font-outfit text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">
              ResumeAI
            </Link>
          </div>

          <div className="hidden lg:flex items-center space-x-2 xl:space-x-4">
            <Link href="/" className="text-gray-300 hover:text-white px-3 py-2 transition-colors text-sm font-medium">Home</Link>
            <Link href="/templates" className="text-gray-300 hover:text-white px-3 py-2 transition-colors text-sm font-medium">Templates</Link>
            <Link href="/build" className="text-gray-300 hover:text-white px-3 py-2 transition-colors text-sm font-medium">Build</Link>
            <Link href="/ats" className="text-gray-300 hover:text-white px-3 py-2 transition-colors text-sm font-medium">ATS Checker</Link>
            
            {/* Resources Dropdown */}
            <div className="relative group">
              <button 
                className="flex items-center space-x-1 text-gray-300 group-hover:text-white px-3 py-2 transition-colors text-sm font-medium"
              >
                <span>Resources</span>
                <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
              </button>
              <div className="absolute top-full left-0 w-48 py-2 bg-gray-950/95 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
                <Link href="/tips" className="block px-4 py-2 text-sm text-gray-400 hover:text-white hover:bg-white/5">Resume Tips</Link>
                <Link href="/career" className="block px-4 py-2 text-sm text-gray-400 hover:text-white hover:bg-white/5">Career Guide</Link>
              </div>
            </div>

            {/* Company Dropdown */}
            <div className="relative group">
              <button 
                className="flex items-center space-x-1 text-gray-300 group-hover:text-white px-3 py-2 transition-colors text-sm font-medium"
              >
                <span>Company</span>
                <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
              </button>
              <div className="absolute top-full left-0 w-48 py-2 bg-gray-950/95 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
                <Link href="/about" className="block px-4 py-2 text-sm text-gray-400 hover:text-white hover:bg-white/5">About Us</Link>
                <Link href="/contact" className="block px-4 py-2 text-sm text-gray-400 hover:text-white hover:bg-white/5">Contact</Link>
              </div>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-gray-950/95 backdrop-blur-2xl border-t border-white/10 absolute w-full shadow-2xl overflow-y-auto max-h-[calc(100vh-80px)]">
          <div className="px-4 pt-4 pb-8 space-y-2 sm:px-3">
            <Link href="/" onClick={closeMenu} className="block px-3 py-2 rounded-lg text-base font-medium text-gray-300 hover:text-white hover:bg-white/5">Home</Link>
            <Link href="/templates" onClick={closeMenu} className="block px-3 py-2 rounded-lg text-base font-medium text-gray-300 hover:text-white hover:bg-white/5">Templates</Link>
            <Link href="/build" onClick={closeMenu} className="block px-3 py-2 rounded-lg text-base font-medium text-gray-300 hover:text-white hover:bg-white/5">Build</Link>
            <Link href="/ats" onClick={closeMenu} className="block px-3 py-2 rounded-lg text-base font-medium text-gray-300 hover:text-white hover:bg-white/5">ATS Checker</Link>
            
            {/* Mobile Resources Submenu */}
            <div>
              <button 
                onClick={() => toggleDropdown('resources')}
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-base font-medium text-gray-300 hover:text-white hover:bg-white/5"
              >
                <span>Resources</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === 'resources' ? 'rotate-180' : ''}`} />
              </button>
              {activeDropdown === 'resources' && (
                <div className="pl-6 mt-1 space-y-1">
                  <Link href="/tips" onClick={closeMenu} className="block px-3 py-2 text-sm text-gray-400 hover:text-white">Resume Tips</Link>
                  <Link href="/career" onClick={closeMenu} className="block px-3 py-2 text-sm text-gray-400 hover:text-white">Career Guide</Link>
                </div>
              )}
            </div>

            {/* Mobile Company Submenu */}
            <div>
              <button 
                onClick={() => toggleDropdown('company')}
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-base font-medium text-gray-300 hover:text-white hover:bg-white/5"
              >
                <span>Company</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === 'company' ? 'rotate-180' : ''}`} />
              </button>
              {activeDropdown === 'company' && (
                <div className="pl-6 mt-1 space-y-1">
                  <Link href="/about" onClick={closeMenu} className="block px-3 py-2 text-sm text-gray-400 hover:text-white">About Us</Link>
                  <Link href="/contact" onClick={closeMenu} className="block px-3 py-2 text-sm text-gray-400 hover:text-white">Contact</Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
