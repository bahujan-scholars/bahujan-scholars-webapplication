import { Link, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  ChevronDown,
  Youtube,
  Smartphone,
  Monitor,
} from "lucide-react";
import { useState } from "react";
import { useAuth } from '@/app/contexts/AuthContext';
import { User as UserIcon, ChevronDown as ChevronDownIcon } from 'lucide-react';
import logo from "@/assets/7d4bd76afeba1276bb229b6ed42e5a390819013e.png";
import youtubeLogo from "@/assets/8e65746d901d3cada6dd6a1b7aaaa4294e669072.png";

export function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [aboutDropdownOpen, setAboutDropdownOpen] =
    useState(false);
  const [homeDropdownOpen, setHomeDropdownOpen] =
    useState(false);
  const [connectDropdownOpen, setConnectDropdownOpen] =
    useState(false);
  const [mobileViewMode, setMobileViewMode] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const handleConfirmLogout = async (opts?: { close?: () => void }) => {
    const ok = window.confirm('Are you sure you want to logout?');
    if (!ok) return;
    await logout();
    if (opts?.close) opts.close();
    navigate('/');
  };

  // When mobile view is toggled, we need to reload in iframe
  const currentPath =
    window.location.pathname + window.location.search;

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Mobile View Toggle Button - Always Visible on Desktop */}
      {!window.frameElement && null}

      {/* Mobile View - iPhone 16 Frame with iframe */}
      {mobileViewMode && !window.frameElement ? (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center py-8">
          <div className="relative">
            {/* iPhone Frame */}
            <div className="w-[393px] h-[852px] bg-black rounded-[50px] p-3 shadow-2xl">
              {/* Screen */}
              <div className="w-full h-full bg-white rounded-[40px] overflow-hidden">
                <iframe
                  src={currentPath}
                  className="w-full h-full border-0"
                  title="Mobile Preview"
                />
              </div>
            </div>
            {/* Device Label */}
            <div className="absolute -bottom-8 left-0 right-0 text-center text-sm text-gray-600 font-medium">
              iPhone 16 (393 × 852)
            </div>
          </div>
        </div>
      ) : window.frameElement ? (
        // Content inside iframe (actual mobile view)
        <>
          {/* Navigation */}
          <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center h-22">
                <Link
                  to="/"
                  className="flex items-center gap-2"
                >
                  <picture>
                    <source type="image/webp" srcSet={logo.replace(/\.png$/, '.webp')} />
                    <img
                      src={logo}
                      alt="Bahujan Scholars Logo"
                      className="w-24 h-24 object-contain"
                    />
                  </picture>
                  <div className="flex flex-col">
                    <span className="text-xl font-semibold text-gray-900">
                      Bahujan Scholars
                    </span>
                    <span className="text-xs text-gray-600 -mt-0.5">
                      Mentoring for Social Transformation
                    </span>
                  </div>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-6">
                  <div
                    className="relative group"
                    onMouseEnter={() =>
                      setHomeDropdownOpen(true)
                    }
                    onMouseLeave={() =>
                      setHomeDropdownOpen(false)
                    }
                  >
                    <Link
                      to="/"
                      className="text-gray-700 hover:text-emerald-800 transition-colors text-[16px] flex items-center gap-1"
                    >
                      Home
                      <ChevronDown className="w-4 h-4" />
                    </Link>
                    {homeDropdownOpen && (
                      <div className="absolute left-0 top-full mt-0 w-56 bg-white rounded-lg border border-gray-200 shadow-lg py-2 z-50">
                        <Link
                          to="/#traction-impact"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-800 transition-colors"
                        >
                          Traction & Impact
                        </Link>
                        <Link
                          to="/testimonials"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-800 transition-colors"
                        >
                          All Testimonials
                        </Link>
                        <Link
                          to="/#our-programs"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-800 transition-colors"
                        >
                          Our Programs
                        </Link>
                      </div>
                    )}
                  </div>
                  <div
                    className="relative group"
                    onMouseEnter={() =>
                      setAboutDropdownOpen(true)
                    }
                    onMouseLeave={() =>
                      setAboutDropdownOpen(false)
                    }
                  >
                    <Link
                      to="/about"
                      className="text-gray-700 hover:text-emerald-800 transition-colors text-[16px] flex items-center gap-1"
                    >
                      About
                      <ChevronDown className="w-4 h-4" />
                    </Link>
                    {aboutDropdownOpen && (
                      <div className="absolute left-0 top-full mt-0 w-56 bg-white rounded-lg border border-gray-200 shadow-lg py-2 z-50">
                        <Link
                          to="/about#mentoring-model"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-800 transition-colors"
                        >
                          Mentoring Model
                        </Link>
                        <Link
                          to="/about#directory"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-800 transition-colors"
                        >
                          Directory
                        </Link>
                        <Link
                          to="/about#why-bahujan-scholars"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-800 transition-colors"
                        >
                          Why Bahujan Scholars
                        </Link>
                        <Link
                          to="/about#our-process"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-800 transition-colors"
                        >
                          Our Process
                        </Link>
                        <Link
                          to="/background"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-800 transition-colors"
                        >
                          Our Team
                        </Link>
                      </div>
                    )}
                  </div>
                  <div
                    className="relative group"
                    onMouseEnter={() =>
                      setConnectDropdownOpen(true)
                    }
                    onMouseLeave={() =>
                      setConnectDropdownOpen(false)
                    }
                  >
                    <span className="text-gray-700 hover:text-emerald-800 transition-colors text-[16px] flex items-center gap-1 cursor-pointer">
                      Connect
                      <ChevronDown className="w-4 h-4" />
                    </span>
                    {connectDropdownOpen && (
                      <div className="absolute left-0 top-full mt-0 w-56 bg-white rounded-lg border border-gray-200 shadow-lg py-2 z-50">
                        <Link
                          to="/events"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-800 transition-colors"
                        >
                          Events
                        </Link>
                        <Link
                          to="/faq"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-800 transition-colors"
                        >
                          FAQ
                        </Link>
                        <Link
                          to="/contact"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-800 transition-colors"
                        >
                          Contact
                        </Link>
                        <Link
                          to="/privacy-policy"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-800 transition-colors"
                        >
                          Privacy Policy
                        </Link>
                      </div>
                    )}
                  </div>

                  <Link
                    to="/youtube"
                    className="hover:opacity-80 transition-opacity"
                    title="YouTube Channel"
                  >
                    <img
                      src={youtubeLogo}
                      alt="YouTube"
                      className="w-7 h-5 object-contain"
                    />
                  </Link>
                </div>

                <div className="hidden md:flex items-center gap-3 relative">
                  {!isAuthenticated ? (
                    <>
                      <Link
                        to="/login"
                        className="px-6 py-2.5 border border-emerald-700 text-emerald-800 hover:bg-emerald-50 font-semibold rounded-lg transition-all text-[15px]"
                      >
                        Sign In
                      </Link>
                      <Link
                        to="/signup"
                        className="px-6 py-2.5 bg-gradient-to-r from-emerald-700 to-emerald-800 hover:from-emerald-800 hover:to-emerald-900 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all text-[15px]"
                      >
                        Join Now
                      </Link>
                    </>
                  ) : (
                    <div className="relative">
                      <button
                        onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                        className="flex items-center gap-2 px-3 py-1 rounded hover:bg-gray-50"
                        aria-haspopup="menu"
                        aria-expanded={profileMenuOpen}
                      >
                        <div className="w-8 h-8 bg-emerald-700 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                          {user?.name?.charAt(0) || user?.email?.charAt(0) || 'U'}
                        </div>
                        <ChevronDownIcon className="w-4 h-4 text-gray-600" />
                      </button>
                      {profileMenuOpen && (
                        <div className="absolute right-0 mt-2 w-44 bg-white border rounded shadow-lg py-1 z-50">
                          <Link to={user?.role === 'mentor' ? '/mentor' : user?.role === 'mentee' ? '/mentee' : user?.role === 'admin' ? '/admin' : '/member'} onClick={() => setProfileMenuOpen(false)} className="block px-3 py-2 hover:bg-gray-50">Dashboard</Link>
                          <button onClick={() => handleConfirmLogout({ close: () => setProfileMenuOpen(false) })} className="w-full text-left px-3 py-2 text-red-600 hover:bg-red-50">Logout</button>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Mobile Menu Button */}
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="md:hidden p-2 text-gray-700 hover:text-emerald-800 transition-colors"
                  aria-label="Toggle menu"
                >
                  {mobileMenuOpen ? (
                    <X className="w-6 h-6" />
                  ) : (
                    <Menu className="w-6 h-6" />
                  )}
                </button>
              </div>

              {mobileMenuOpen && (
                <div className="md:hidden py-4 border-t">
                  <div className="flex flex-col gap-4">
                    <Link
                      to="/"
                      className="text-gray-700 hover:text-emerald-800"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Home
                    </Link>
                    <Link
                      to="/about"
                      className="text-gray-700 hover:text-emerald-800"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      About
                    </Link>
                    <Link
                      to="/background"
                      className="text-gray-700 hover:text-emerald-800"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Our Team
                    </Link>
                    <Link
                      to="/events"
                      className="text-gray-700 hover:text-emerald-800"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Events
                    </Link>
                    <Link
                      to="/faq"
                      className="text-gray-700 hover:text-emerald-800"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      FAQ
                    </Link>
                    <Link
                      to="/contact"
                      className="text-gray-700 hover:text-emerald-800"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Contact
                    </Link>
                    <Link
                      to="/youtube"
                      className="text-gray-700 hover:text-emerald-800"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      YouTube
                    </Link>
                    <div className="pt-4 border-t border-gray-200">
                      {!isAuthenticated ? (
                        <>
                          <Link
                            to="/login"
                            className="px-6 py-2.5 border border-emerald-700 text-emerald-800 font-semibold rounded-lg text-center block mb-2"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            Sign In
                          </Link>
                          <Link
                            to="/signup"
                            className="px-6 py-2.5 bg-gradient-to-r from-emerald-700 to-emerald-800 hover:from-emerald-800 hover:to-emerald-900 text-white font-semibold rounded-lg text-center shadow-md block"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            Join Now
                          </Link>
                        </>
                      ) : (
                        <>
                          <Link to={user?.role === 'mentor' ? '/mentor' : user?.role === 'mentee' ? '/mentee' : user?.role === 'admin' ? '/admin' : '/member'} onClick={() => setMobileMenuOpen(false)} className="px-6 py-2.5 text-gray-700 text-center block mb-2">Dashboard</Link>
                          <button onClick={() => handleConfirmLogout({ close: () => setMobileMenuOpen(false) })} className="px-6 py-2.5 text-left text-red-600 block">Logout</button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Main Content */}
          <main className="flex-1">{children}</main>

          {/* Footer */}
          <footer className="bg-gradient-to-br from-slate-950 via-[#22409A] to-slate-950 text-gray-300 py-12 mt-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid md:grid-cols-4 gap-8 mb-8">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <img
                      src={logo}
                      alt="Bahujan Scholars Logo"
                      className="w-10 h-10 object-contain"
                    />
                    <div className="flex flex-col">
                      <span className="text-white font-semibold">
                        Bahujan Scholars
                      </span>
                      <span className="text-xs text-gray-400 -mt-0.5">
                        Mentoring for Social Transformation
                      </span>
                    </div>
                  </div>
                  <p className="text-sm">
                    Bahujan Scholars is a 501(c)(3) nonprofit organization (USA).
                  </p>
                </div>

                <div>
                  <h3 className="text-white font-semibold mb-4">
                    Home
                  </h3>
                  <div className="space-y-2 text-sm">
                    <Link
                      to="/#traction-impact"
                      className="block hover:text-white"
                    >
                      Traction & Impact
                    </Link>
                    <Link
                      to="/testimonials"
                      className="block hover:text-white"
                    >
                      Testimonials
                    </Link>
                    <Link
                      to="/#our-programs"
                      className="block hover:text-white"
                    >
                      Our Programs
                    </Link>
                  </div>
                </div>

                <div>
                  <h3 className="text-white font-semibold mb-4">
                    Connect
                  </h3>
                  <div className="space-y-2 text-sm">
                    <Link
                      to="/events"
                      className="block hover:text-white"
                    >
                      Events
                    </Link>
                    <Link
                      to="/faq"
                      className="block hover:text-white"
                    >
                      FAQ
                    </Link>
                    <Link
                      to="/contact"
                      className="block hover:text-white"
                    >
                      Contact
                    </Link>
                    <Link
                      to="/privacy-policy"
                      className="block hover:text-white"
                    >
                      Privacy Policy
                    </Link>
                  </div>
                </div>

                <div>
                  <h3 className="text-white font-semibold mb-4">
                    About
                  </h3>
                  <div className="space-y-2 text-sm">
                    <Link
                      to="/background"
                      className="block hover:text-white"
                    >
                      Our Team
                    </Link>
                    <Link
                      to="/about#mentoring-model"
                      className="block hover:text-white"
                    >
                      Mentoring Model
                    </Link>
                    <Link
                      to="/about#why-bahujan-scholars"
                      className="block hover:text-white"
                    >
                      Why Bahujan Scholars
                    </Link>
                    <Link
                      to="/about#directory"
                      className="block hover:text-white"
                    >
                      Directory
                    </Link>
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-gray-800 text-center text-sm">
                <p>
                  © 2026 Bahujan Scholars. All rights reserved.
                  A registered nonprofit organization.
                </p>
              </div>
            </div>
          </footer>
        </>
      ) : (
        // Content Wrapper with conditional max-width for mobile view - iPhone 16 size
        <div
          className={`${mobileViewMode ? "w-[393px] h-[852px] mx-auto border-4 border-gray-800 rounded-[40px] shadow-2xl overflow-auto bg-white" : "w-full"} transition-all duration-300`}
        >
          {/* Navigation */}
          <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center h-20">
                <Link
                  to="/"
                  className="flex items-center gap-2"
                >
                  <picture>
                    <source type="image/webp" srcSet={logo.replace(/\.png$/, '.webp')} />
                    <img
                      src={logo}
                      alt="Bahujan Scholars Logo"
                      className="w-17 h-17 object-contain"
                    />
                  </picture>
                  <div className="flex flex-col">
                    <span className="font-semibold text-gray-900 text-[21px]">
                      Bahujan Scholars
                    </span>
                    <span className="text-gray-600 -mt-0.5 text-[14px]">
                      Mentoring for Social Transformation
                    </span>
                  </div>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-6">
                  <div
                    className="relative group"
                    onMouseEnter={() =>
                      setHomeDropdownOpen(true)
                    }
                    onMouseLeave={() =>
                      setHomeDropdownOpen(false)
                    }
                  >
                    <Link
                      to="/"
                      className="text-gray-700 hover:text-emerald-800 transition-colors text-[16px] flex items-center gap-1"
                    >
                      Home
                      <ChevronDown className="w-4 h-4" />
                    </Link>
                    {homeDropdownOpen && (
                      <div className="absolute left-0 top-full mt-0 w-56 bg-white rounded-lg border border-gray-200 shadow-lg py-2 z-50">
                        <Link
                          to="/#traction-impact"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-800 transition-colors"
                        >
                          Traction & Impact
                        </Link>
                        <Link
                          to="/testimonials"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-800 transition-colors"
                        >
                          All Testimonials
                        </Link>
                        <Link
                          to="/#our-programs"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-800 transition-colors"
                        >
                          Our Programs
                        </Link>
                      </div>
                    )}
                  </div>
                  <div
                    className="relative group"
                    onMouseEnter={() =>
                      setAboutDropdownOpen(true)
                    }
                    onMouseLeave={() =>
                      setAboutDropdownOpen(false)
                    }
                  >
                    <Link
                      to="/about"
                      className="text-gray-700 hover:text-emerald-800 transition-colors text-[16px] flex items-center gap-1"
                    >
                      About
                      <ChevronDown className="w-4 h-4" />
                    </Link>
                    {aboutDropdownOpen && (
                      <div className="absolute left-0 top-full mt-0 w-56 bg-white rounded-lg border border-gray-200 shadow-lg py-2 z-50">
                        <Link
                          to="/about#mentoring-model"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-800 transition-colors"
                        >
                          Mentoring Model
                        </Link>
                        <Link
                          to="/about#directory"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-800 transition-colors"
                        >
                          Online Directory
                        </Link>
                        <Link
                          to="/about#why-bahujan-scholars"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-800 transition-colors"
                        >
                          Why Bahujan Scholars
                        </Link>
                        <Link
                          to="/about#our-process"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-800 transition-colors"
                        >
                          Our Process
                        </Link>
                        <Link
                          to="/background"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-800 transition-colors"
                        >
                          Our Team
                        </Link>
                      </div>
                    )}
                  </div>
                  <div
                    className="relative group"
                    onMouseEnter={() =>
                      setConnectDropdownOpen(true)
                    }
                    onMouseLeave={() =>
                      setConnectDropdownOpen(false)
                    }
                  >
                    <span className="text-gray-700 hover:text-emerald-800 transition-colors text-[16px] flex items-center gap-1 cursor-pointer">
                      Connect
                      <ChevronDown className="w-4 h-4" />
                    </span>
                    {connectDropdownOpen && (
                      <div className="absolute left-0 top-full mt-0 w-56 bg-white rounded-lg border border-gray-200 shadow-lg py-2 z-50">
                        <Link
                          to="/events"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-800 transition-colors"
                        >
                          Events
                        </Link>
                        <Link
                          to="/faq"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-800 transition-colors"
                        >
                          FAQ
                        </Link>
                        <Link
                          to="/contact"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-800 transition-colors"
                        >
                          Contact
                        </Link>
                        <Link
                          to="/privacy-policy"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-800 transition-colors"
                        >
                          Privacy Policy
                        </Link>
                      </div>
                    )}
                  </div>

                  <Link
                    to="/youtube"
                    className="hover:opacity-80 transition-opacity"
                    title="YouTube Channel"
                  >
                    <img
                      src={youtubeLogo}
                      alt="YouTube"
                      className="w-7 h-5 object-contain"
                    />
                  </Link>
                </div>

                <div className="hidden md:flex items-center gap-3 relative">
                  {!isAuthenticated ? (
                    <>
                      <Link
                        to="/login"
                        className="px-6 py-2.5 border border-emerald-700 text-emerald-800 hover:bg-emerald-50 font-semibold rounded-lg transition-all text-[15px]"
                      >
                        Sign In
                      </Link>
                      <Link
                        to="/signup"
                        className="px-6 py-2.5 bg-gradient-to-r from-emerald-700 to-emerald-800 hover:from-emerald-800 hover:to-emerald-900 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all text-[15px]"
                      >
                        Join Now
                      </Link>
                    </>
                  ) : (
                    <div className="relative">
                      <button
                        onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                        className="flex items-center gap-2 px-3 py-1 rounded hover:bg-gray-50"
                        aria-haspopup="menu"
                        aria-expanded={profileMenuOpen}
                      >
                        <div className="w-8 h-8 bg-emerald-700 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                          {user?.name?.charAt(0) || user?.email?.charAt(0) || 'U'}
                        </div>
                        <ChevronDownIcon className="w-4 h-4 text-gray-600" />
                      </button>
                      {profileMenuOpen && (
                        <div className="absolute right-0 mt-2 w-44 bg-white border rounded shadow-lg py-1 z-50">
                          <Link to={user?.role === 'mentor' ? '/mentor' : user?.role === 'mentee' ? '/mentee' : user?.role === 'admin' ? '/admin' : '/member'} onClick={() => setProfileMenuOpen(false)} className="block px-3 py-2 hover:bg-gray-50">Dashboard</Link>
                          <button onClick={() => handleConfirmLogout({ close: () => setProfileMenuOpen(false) })} className="w-full text-left px-3 py-2 text-red-600 hover:bg-red-50">Logout</button>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Mobile Menu Button */}
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="md:hidden p-2 text-gray-700 hover:text-emerald-800 transition-colors"
                  aria-label="Toggle menu"
                >
                  {mobileMenuOpen ? (
                    <X className="w-6 h-6" />
                  ) : (
                    <Menu className="w-6 h-6" />
                  )}
                </button>
              </div>

              {mobileMenuOpen && (
                <div className="md:hidden py-4 border-t">
                  <div className="flex flex-col gap-4">
                    <Link
                      to="/"
                      className="text-gray-700 hover:text-emerald-800"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Home
                    </Link>
                    <Link
                      to="/about"
                      className="text-gray-700 hover:text-emerald-800"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      About
                    </Link>
                    <Link
                      to="/background"
                      className="text-gray-700 hover:text-emerald-800"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Our Team
                    </Link>
                    <Link
                      to="/events"
                      className="text-gray-700 hover:text-emerald-800"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Events
                    </Link>
                    <Link
                      to="/faq"
                      className="text-gray-700 hover:text-emerald-800"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      FAQ
                    </Link>
                    <Link
                      to="/contact"
                      className="text-gray-700 hover:text-emerald-800"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Contact
                    </Link>
                    <Link
                      to="/youtube"
                      className="text-gray-700 hover:text-emerald-800"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      YouTube
                    </Link>
                    <div className="pt-4 border-t border-gray-200">
                      {!isAuthenticated ? (
                        <>
                          <Link
                            to="/login"
                            className="px-6 py-2.5 border border-emerald-700 text-emerald-800 font-semibold rounded-lg text-center block mb-2"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            Sign In
                          </Link>
                          <Link
                            to="/signup"
                            className="px-6 py-2.5 bg-gradient-to-r from-emerald-700 to-emerald-800 hover:from-emerald-800 hover:to-emerald-900 text-white font-semibold rounded-lg text-center shadow-md block"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            Join Now
                          </Link>
                        </>
                      ) : (
                        <>
                          <Link to={user?.role === 'mentor' ? '/mentor' : user?.role === 'mentee' ? '/mentee' : user?.role === 'admin' ? '/admin' : '/member'} onClick={() => setMobileMenuOpen(false)} className="px-6 py-2.5 text-gray-700 text-center block mb-2">Dashboard</Link>
                          <button onClick={() => handleConfirmLogout({ close: () => setMobileMenuOpen(false) })} className="px-6 py-2.5 text-left text-red-600 block">Logout</button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Main Content */}
          <main className="flex-1">{children}</main>

          {/* Footer */}
          <footer className="bg-gradient-to-br from-slate-950 via-[#22409A] to-slate-950 text-gray-300 py-12 mt-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid md:grid-cols-4 gap-8 mb-8">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <img
                      src={logo}
                      alt="Bahujan Scholars Logo"
                      className="w-10 h-10 object-contain"
                    />
                    <div className="flex flex-col">
                      <span className="text-white font-semibold">
                        Bahujan Scholars
                      </span>
                      <span className="text-xs text-gray-400 -mt-0.5">
                        Mentoring for Social Transformation
                      </span>
                    </div>
                  </div>
                  <p className="text-sm">
                    Bahujan Scholars is a 501(c)(3) nonprofit organization (USA).
                  </p>
                </div>

                <div>
                  <h3 className="text-white font-semibold mb-4">
                    Home
                  </h3>
                  <div className="space-y-2 text-sm">
                    <Link
                      to="/#traction-impact"
                      className="block hover:text-white"
                    >
                      Traction & Impact
                    </Link>
                    <Link
                      to="/testimonials"
                      className="block hover:text-white"
                    >
                      Testimonials
                    </Link>
                    <Link
                      to="/#our-programs"
                      className="block hover:text-white"
                    >
                      Our Programs
                    </Link>
                  </div>
                </div>

                <div>
                  <h3 className="text-white font-semibold mb-4">
                    Connect
                  </h3>
                  <div className="space-y-2 text-sm">
                    <Link
                      to="/events"
                      className="block hover:text-white"
                    >
                      Events
                    </Link>
                    <Link
                      to="/faq"
                      className="block hover:text-white"
                    >
                      FAQ
                    </Link>
                    <Link
                      to="/contact"
                      className="block hover:text-white"
                    >
                      Contact
                    </Link>
                    <Link
                      to="/privacy-policy"
                      className="block hover:text-white"
                    >
                      Privacy Policy
                    </Link>
                  </div>
                </div>

                <div>
                  <h3 className="text-white font-semibold mb-4">
                    About
                  </h3>
                  <div className="space-y-2 text-sm">
                    <Link
                      to="/background"
                      className="block hover:text-white"
                    >
                      Our Team
                    </Link>
                    <Link
                      to="/about#mentoring-model"
                      className="block hover:text-white"
                    >
                      Mentoring Model
                    </Link>
                    <Link
                      to="/about#why-bahujan-scholars"
                      className="block hover:text-white"
                    >
                      Why Bahujan Scholars
                    </Link>
                    <Link
                      to="/about#directory"
                      className="block hover:text-white"
                    >
                      Directory
                    </Link>
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-gray-800 text-center text-sm">
                <p>
                  © 2026 Bahujan Scholars. All rights reserved.
                  A registered nonprofit organization.
                </p>
              </div>
            </div>
          </footer>
        </div>
      )}
    </div>
  );
}