import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  Home,
  Users,
  Briefcase,
  MessageCircle,
  FolderOpen,
  Database,
  BookOpen,
  User,
  LogOut,
  Menu,
  Bell,
  Calendar
} from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '@/app/contexts/AuthContext';
import logo from '@/assets/7d4bd76afeba1276bb229b6ed42e5a390819013e.png';

export function MentorLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  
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
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  // Menu items as per specification
  const menuItems = [
    { to: '/mentor', icon: Home, label: 'Home', exact: true },
    { to: '/mentor/directory', icon: Users, label: 'Online Directory' },
    { to: '/mentor/opportunities', icon: Briefcase, label: 'Share Opportunities' },
    { to: '/mentor/consultation', icon: MessageCircle, label: 'Consultation' },
    { to: '/mentor/event-resources', icon: Calendar, label: 'Event Resources' },
    { to: '/mentor/repository', icon: Database, label: 'Repository' },
    { to: '/mentor/profile', icon: User, label: 'Profile' },
  ];

  return (
    <div className="min-h-screen bg-blue-50">
      {/* Top Navigation Bar */}
      <nav className="bg-white border-b border-blue-200 fixed top-0 left-0 right-0 z-40">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden p-2 rounded-md text-blue-600 hover:text-blue-900 hover:bg-blue-100"
              >
                <Menu className="w-6 h-6" />
              </button>
              <Link to="/mentor" className="flex items-center gap-2">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-900 to-blue-700 rounded-lg flex items-center justify-center">
                  <picture>
                    <source type="image/webp" srcSet={logo.replace(/\.png$/, '.webp')} />
                    <img src={logo} alt="Bahujan Scholars Logo" className="w-8 h-8 object-contain" />
                  </picture>
                </div>
                <div className="hidden sm:block">
                  <h1 className="text-xl font-bold text-blue-900">Bahujan Scholars</h1>
                  <p className="text-xs text-blue-700 font-medium">Mentor Portal</p>
                </div>
              </Link>
            </div>

            {/* User Menu */}
            <div className="flex items-center gap-4">
              {/* Home / Main Website */}
              <Link to="/" title="Go to website" className="hidden sm:inline-flex items-center text-blue-600 hover:text-blue-900 hover:bg-blue-100 p-2 rounded">
                <Home className="w-5 h-5" />
              </Link>
              {/* Notifications */}
              <button className="relative p-2 text-blue-600 hover:text-blue-900 hover:bg-blue-100 rounded-lg">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>

              {/* Profile */}
              <div className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-blue-100">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-sm font-bold text-white">
                    {user?.name?.charAt(0) || 'M'}
                  </span>
                </div>
                <div className="hidden md:block text-left">
                  <p className="text-sm font-semibold text-blue-900">
                    {user?.name || 'Mentor'}
                  </p>
                  <p className="text-xs text-blue-500">Mentor</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Sidebar */}
      <aside
        className={`fixed top-16 left-0 bottom-0 w-72 bg-gradient-to-b from-blue-900 via-blue-800 to-blue-900 text-white overflow-y-auto transition-transform duration-300 ease-in-out z-30 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        <div className="p-4 space-y-2">
          {/* Menu Items */}
          {menuItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                item.exact 
                  ? (location.pathname === item.to ? 'bg-blue-800 text-white shadow-md' : 'hover:bg-blue-800/50 text-blue-50 hover:text-white')
                  : (isActive(item.to) ? 'bg-blue-800 text-white shadow-md' : 'hover:bg-blue-800/50 text-blue-50 hover:text-white')
              }`}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              <span className="text-sm font-medium">{item.label}</span>
            </Link>
          ))}

          {/* Logout */}
          <div className="pt-4 mt-4 border-t border-blue-700">
            <button
              onClick={() => setShowLogoutModal(true)}
              className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-red-600/80 transition-all duration-200 w-full text-left text-blue-50 hover:text-white"
            >
              <LogOut className="w-5 h-5 flex-shrink-0" />
              <span className="text-sm font-medium">Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="lg:ml-72 pt-16 min-h-screen">
        <div className="p-4 sm:p-6 lg:p-8">
          {children}
        </div>
      </main>

      {/* Logout Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-red-100 rounded-full">
                <LogOut className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Logout Confirmation</h3>
            </div>
            
            <p className="text-gray-600 mb-6">
              Are you sure you want to logout? You will need to login again to access your mentor portal.
            </p>
            
            <div className="flex gap-3">
              <button
                onClick={() => setShowLogoutModal(false)}
                className="flex-1 px-4 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleLogout}
                className="flex-1 px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}