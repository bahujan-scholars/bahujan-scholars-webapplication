import { GraduationCap, Menu, User, LogOut, ChevronDown } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/app/contexts/AuthContext';

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const getDashboardPath = (role?: string | null) => {
    if (!role) return '/';
    if (role === 'mentor') return '/mentor';
    if (role === 'mentee') return '/mentee';
    if (role === 'member') return '/member';
    if (role === 'admin') return '/admin';
    return '/';
  };

  const handleLogout = async () => {
    const ok = window.confirm('Are you sure you want to logout?');
    if (!ok) return;
    await logout();
    setMenuOpen(false);
    navigate('/');
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Link to="/" className="flex items-center gap-2">
              <GraduationCap className="w-8 h-8 text-blue-600" />
              <span className="text-xl font-semibold text-gray-900">
                Bahujan Scholars
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-gray-700 hover:text-blue-600 transition-colors">Home</Link>
            <a href="#programs" className="text-gray-700 hover:text-blue-600 transition-colors">Programs</a>
            <a href="#platform" className="text-gray-700 hover:text-blue-600 transition-colors">Platform</a>
            <a href="#community" className="text-gray-700 hover:text-blue-600 transition-colors">Community</a>
            <a href="#events" className="text-gray-700 hover:text-blue-600 transition-colors">Events</a>
          </div>

          {/* CTAs / Auth */}
          <div className="hidden md:flex items-center gap-3">
            {!isAuthenticated ? (
              <>
                <Link to="/auth/login" className="px-4 py-2 text-blue-600 hover:text-blue-700 transition-colors">Sign In</Link>
                <Link to="/auth/signup" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">Join Now</Link>
              </>
            ) : (
              <div className="relative">
                <button onClick={() => setMenuOpen(!menuOpen)} className="flex items-center gap-2 px-3 py-1 rounded hover:bg-gray-50">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                    {user?.name?.charAt(0) || user?.email?.charAt(0) || 'U'}
                  </div>
                  <ChevronDown className="w-4 h-4 text-gray-600" />
                </button>
                {menuOpen && (
                  <div className="absolute right-0 mt-2 w-40 bg-white border rounded shadow-lg py-1 z-50">
                  <Link to={getDashboardPath(user?.role)} onClick={() => setMenuOpen(false)} className="block px-3 py-2 hover:bg-gray-50">Dashboard</Link>
                  <button onClick={handleLogout} className="w-full text-left px-3 py-2 text-red-600 hover:bg-red-50">Logout</button>
                  </div>
                )}
              </div>
            )}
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
              <Link to="/" className="text-gray-700 hover:text-blue-600">Home</Link>
              <a href="#programs" className="text-gray-700 hover:text-blue-600">Programs</a>
              <a href="#platform" className="text-gray-700 hover:text-blue-600">Platform</a>
              <a href="#community" className="text-gray-700 hover:text-blue-600">Community</a>
              <a href="#events" className="text-gray-700 hover:text-blue-600">Events</a>
              <div className="flex flex-col gap-2 pt-4 border-t border-gray-200">
                {!isAuthenticated ? (
                  <>
                    <Link to="/auth/login" className="px-4 py-2 text-blue-600 text-left">Sign In</Link>
                    <Link to="/auth/signup" className="px-4 py-2 bg-blue-600 text-white rounded-lg">Join Now</Link>
                  </>
                ) : (
                  <>
                        <Link to={getDashboardPath(user?.role)} className="px-4 py-2 text-gray-700 text-left">Dashboard</Link>
                        <button onClick={handleLogout} className="px-4 py-2 text-left text-red-600">Logout</button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
