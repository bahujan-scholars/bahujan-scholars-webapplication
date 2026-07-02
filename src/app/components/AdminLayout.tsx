import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, Users, Upload, Settings, LogOut, Menu, X, Shield, Home
} from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '@/app/contexts/AuthContext';
import logo from '@/assets/logo-optimized.webp';

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    const ok = window.confirm('Are you sure you want to logout?');
    if (!ok) return;
    logout();
    navigate('/');
  };

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <div className="h-svh overflow-hidden bg-blue-50 flex">
      {/* Fixed Left Sidebar */}
      <aside className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 fixed md:static inset-y-0 left-0 z-50 h-svh w-72 overflow-hidden bg-blue-900 text-white transition-transform duration-300 flex flex-col shadow-xl`}>
        
        {/* Brand Area */}
        <div className="px-6 py-5 border-b border-blue-800">
          <Link to="/admin" className="flex items-center gap-3 group">
            <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
              <img src={logo} alt="Bahujan Scholars Logo" className="w-8 h-8 object-contain" />
            </div>
            <div>
              <p className="font-bold text-lg text-white group-hover:text-blue-200 transition-colors">
                Bahujan Scholars
              </p>
              <p className="text-xs text-blue-300 font-medium">Admin Panel</p>
            </div>
          </Link>
          <button 
            onClick={() => setSidebarOpen(false)} 
            aria-label="Close sidebar"
            title="Close sidebar"
            className="md:hidden absolute top-5 right-4 hover:bg-blue-800 p-1.5 rounded transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

        </div>

        {/* Navigation - Scrollable Content */}
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          
          {/* Dashboard */}
          <Link
            to="/admin"
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
              isActive('/admin')
                ? 'bg-blue-800 text-white shadow-md'
                : 'hover:bg-blue-800/50 text-blue-50 hover:text-white'
            }`}
          >
            <LayoutDashboard className="w-5 h-5 flex-shrink-0" />
            <span className="text-sm font-medium">Dashboard</span>
          </Link>

          {/* Divider */}
          <div className="py-2">
            <div className="border-t border-blue-800"></div>
          </div>

          {/* User Management */}
          <Link
            to="/admin/user-management"
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
              isActive('/admin/user-management')
                ? 'bg-blue-800 text-white shadow-md'
                : 'hover:bg-blue-800/50 text-blue-50 hover:text-white'
            }`}
          >
            <Users className="w-5 h-5 flex-shrink-0" />
            <span className="text-sm font-medium">User Management</span>
          </Link>

          {/* Directory Management */}
          <Link
            to="/admin/directory-management"
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
              isActive('/admin/directory-management')
                ? 'bg-blue-800 text-white shadow-md'
                : 'hover:bg-blue-800/50 text-blue-50 hover:text-white'
            }`}
          >
            <Upload className="w-5 h-5 flex-shrink-0" />
            <span className="text-sm font-medium">Directory Management</span>
          </Link>

          {/* Admin Controls */}
          <Link
            to="/admin/settings"
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
              isActive('/admin/settings')
                ? 'bg-blue-800 text-white shadow-md'
                : 'hover:bg-blue-800/50 text-blue-50 hover:text-white'
            }`}
          >
            <Shield className="w-5 h-5 flex-shrink-0" />
            <span className="text-sm font-medium">Admin Controls</span>
          </Link>
        </nav>

        {/* Footer Action - Fixed at Bottom */}
        <div className="px-4 py-4 border-t border-blue-800">
          <div className="px-4 py-3 bg-blue-800/50 rounded-lg mb-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-blue-700 rounded-lg flex items-center justify-center font-bold text-sm">
                {user?.name?.[0]?.toUpperCase() || 'A'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white truncate">
                  {user?.name || 'Admin User'}
                </p>
                <p className="text-xs text-blue-300">Administrator</p>
              </div>
            </div>
          </div>
          
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-red-600 w-full text-left transition-all duration-200 bg-red-700/20 border border-red-700/30 group"
          >
            <LogOut className="w-5 h-5 text-red-300 group-hover:text-white transition-colors" />
            <span className="text-sm font-medium text-red-100 group-hover:text-white transition-colors">
              Logout
            </span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex h-svh flex-col min-w-0 overflow-hidden">
        {/* Top bar - Mobile Menu Toggle */}
        <header className="bg-white border-b border-gray-200 px-6 py-4 md:hidden flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setSidebarOpen(true)} 
              aria-label="Open sidebar"
              title="Open sidebar"
              className="hover:bg-gray-100 p-2 rounded-lg transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
            <Link to="/" title="Go to website" className="inline-flex items-center text-blue-600 hover:text-gray-900 p-2 rounded">
              <Home className="w-5 h-5" />
            </Link>
          </div>
        </header>

        {/* Desktop header with Home link */}
        <header className="hidden md:flex items-center justify-end bg-white border-b border-gray-200 px-6 py-3">
          <Link to="/" title="Go to website" className="inline-flex items-center text-blue-600 hover:text-gray-900 p-2 rounded">
            <Home className="w-5 h-5" />
          </Link>
        </header>

        {/* Page Content */}
        <main className="min-h-0 flex-1 overflow-y-auto bg-blue-50 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
