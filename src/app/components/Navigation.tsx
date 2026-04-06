import { GraduationCap, Menu } from "lucide-react";
import { useState } from "react";

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <GraduationCap className="w-8 h-8 text-indigo-600" />
            <span className="text-xl font-semibold text-gray-900">
              Bahujan Scholars
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-gray-700 hover:text-indigo-600 transition-colors">
              Home
            </a>
            <a href="#programs" className="text-gray-700 hover:text-indigo-600 transition-colors">
              Programs
            </a>
            <a href="#platform" className="text-gray-700 hover:text-indigo-600 transition-colors">
              Platform
            </a>
            <a href="#community" className="text-gray-700 hover:text-indigo-600 transition-colors">
              Community
            </a>
            <a href="#events" className="text-gray-700 hover:text-indigo-600 transition-colors">
              Events
            </a>
          </div>

          {/* CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <button className="px-4 py-2 text-indigo-600 hover:text-indigo-700 transition-colors">
              Login
            </button>
            <button className="px-4 py-2 border border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors">
              Become a Mentor
            </button>
            <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
              Join as Mentee
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu className="w-6 h-6 text-gray-700" />
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col gap-4">
              <a href="#home" className="text-gray-700 hover:text-indigo-600">
                Home
              </a>
              <a href="#programs" className="text-gray-700 hover:text-indigo-600">
                Programs
              </a>
              <a href="#platform" className="text-gray-700 hover:text-indigo-600">
                Platform
              </a>
              <a href="#community" className="text-gray-700 hover:text-indigo-600">
                Community
              </a>
              <a href="#events" className="text-gray-700 hover:text-indigo-600">
                Events
              </a>
              <div className="flex flex-col gap-2 pt-4 border-t border-gray-200">
                <button className="px-4 py-2 text-indigo-600 text-left">
                  Login
                </button>
                <button className="px-4 py-2 border border-indigo-600 text-indigo-600 rounded-lg">
                  Become a Mentor
                </button>
                <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg">
                  Join as Mentee
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
