import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, Home, User, Calendar, TrendingUp, Users, Video,
  BookOpen, Bookmark, Briefcase, Sparkles, MessageSquare,
  UserCircle, Settings, LogOut, ChevronDown, ChevronRight,
  GraduationCap, Menu, X, Bell, PlayCircle
} from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '@/app/contexts/AuthContext';

export function MenteeLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [myMentoringExpanded, setMyMentoringExpanded] = useState(true);
  const [groupMentoringExpanded, setGroupMentoringExpanded] = useState(true);
  const [resourcesExpanded, setResourcesExpanded] = useState(true);
  const [opportunitiesExpanded, setOpportunitiesExpanded] = useState(true);
  const [messagesExpanded, setMessagesExpanded] = useState(true);
  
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
    <div className="min-h-screen bg-blue-50 flex">
      {/* Fixed Left Sidebar */}
      <aside className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 fixed md:static inset-y-0 left-0 z-50 w-72 bg-blue-900 text-white transition-transform duration-300 flex flex-col shadow-xl`}>
        
        {/* Brand Area */}
        <div className="px-6 py-5 border-b border-blue-800">
          <Link to="/mentee" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
              <GraduationCap className="w-6 h-6 text-blue-900" />
            </div>
            <div>
              <p className="font-bold text-lg text-white group-hover:text-teal-200 transition-colors">
                Bahujan Scholars
              </p>
              <p className="text-xs text-blue-300 font-medium">Scholar Dashboard</p>
            </div>
          </Link>
          <button 
            onClick={() => setSidebarOpen(false)} 
            className="md:hidden absolute top-5 right-4 hover:bg-teal-600/50 p-1.5 rounded transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          {/* Home / Main Website */}
          <Link to="/" title="Go to website" className="absolute right-16 top-6 text-blue-200 hover:text-white hidden md:inline-flex items-center p-1 rounded">
            <Home className="w-5 h-5" />
          </Link>
        </div>

        {/* Navigation - Scrollable Content */}
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto scrollbar-thin scrollbar-thumb-blue-700 scrollbar-track-blue-800">
          
          {/* DASHBOARD */}
          <div className="mb-6">
            <Link
              to="/mentee"
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive('/mentee')
                  ? 'bg-blue-800 text-white shadow-md'
                  : 'hover:bg-teal-600/50/50 text-blue-50 hover:text-white'
              }`}
            >
              <LayoutDashboard className="w-5 h-5 flex-shrink-0" />
              <span className="text-sm font-medium">Dashboard</span>
            </Link>
          </div>

          {/* MY MENTORING SECTION */}
          <div className="mb-4">
            <div className="px-4 py-2 mb-2">
              <h3 className="text-xs font-semibold text-blue-300 uppercase tracking-wider">
                My Mentoring
              </h3>
            </div>

            {/* My Mentor */}
            <Link
              to="/mentee/my-mentor"
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive('/mentee/my-mentor')
                  ? 'bg-blue-800 text-white shadow-md'
                  : 'hover:bg-teal-600/50/50 text-blue-50 hover:text-white'
              }`}
            >
              <User className="w-5 h-5 flex-shrink-0" />
              <span className="text-sm font-medium">My Mentor</span>
            </Link>

            {/* My Sessions - Expandable */}
            <div>
              <button
                onClick={() => setMyMentoringExpanded(!myMentoringExpanded)}
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-teal-600/50/50 transition-colors w-full text-left group"
              >
                <Calendar className="w-5 h-5 text-teal-100 group-hover:text-white transition-colors flex-shrink-0" />
                <span className="text-sm font-medium text-teal-100 group-hover:text-white transition-colors flex-1">
                  My Sessions
                </span>
                {myMentoringExpanded ? (
                  <ChevronDown className="w-4 h-4 text-blue-300 group-hover:text-white transition-colors" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-blue-300 group-hover:text-white transition-colors" />
                )}
              </button>
              
              {myMentoringExpanded && (
                <div className="ml-10 mt-1 space-y-1 border-l-2 border-blue-700 pl-3">
                  <Link
                    to="/mentee/sessions/upcoming"
                    className={`block px-3 py-2 rounded-lg transition-all duration-200 text-sm ${
                      isActive('/mentee/sessions/upcoming')
                        ? 'bg-blue-800 text-white'
                        : 'hover:bg-teal-600/50/50 text-blue-50 hover:text-white'
                    }`}
                  >
                    Upcoming Sessions
                  </Link>
                  <Link
                    to="/mentee/sessions/past"
                    className={`block px-3 py-2 rounded-lg transition-all duration-200 text-sm ${
                      isActive('/mentee/sessions/past')
                        ? 'bg-blue-800 text-white'
                        : 'hover:bg-teal-600/50/50 text-blue-50 hover:text-white'
                    }`}
                  >
                    Past Sessions
                  </Link>
                </div>
              )}
            </div>

            {/* Progress Tracker */}
            <Link
              to="/mentee/progress-tracker"
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive('/mentee/progress-tracker')
                  ? 'bg-blue-800 text-white shadow-md'
                  : 'hover:bg-teal-600/50/50 text-blue-50 hover:text-white'
              }`}
            >
              <TrendingUp className="w-5 h-5 flex-shrink-0" />
              <span className="text-sm font-medium">Progress Tracker</span>
            </Link>
          </div>

          {/* GROUP MENTORING SECTION */}
          <div className="mb-4">
            <div className="px-4 py-2 mb-2">
              <h3 className="text-xs font-semibold text-blue-300 uppercase tracking-wider">
                Group Mentoring
              </h3>
            </div>

            {/* Group Sessions - Expandable */}
            <div>
              <button
                onClick={() => setGroupMentoringExpanded(!groupMentoringExpanded)}
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-teal-600/50/50 transition-colors w-full text-left group"
              >
                <Users className="w-5 h-5 text-teal-100 group-hover:text-white transition-colors flex-shrink-0" />
                <span className="text-sm font-medium text-teal-100 group-hover:text-white transition-colors flex-1">
                  Group Sessions
                </span>
                {groupMentoringExpanded ? (
                  <ChevronDown className="w-4 h-4 text-blue-300 group-hover:text-white transition-colors" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-blue-300 group-hover:text-white transition-colors" />
                )}
              </button>
              
              {groupMentoringExpanded && (
                <div className="ml-10 mt-1 space-y-1 border-l-2 border-blue-700 pl-3">
                  <Link
                    to="/mentee/webinars/upcoming"
                    className={`block px-3 py-2 rounded-lg transition-all duration-200 text-sm ${
                      isActive('/mentee/webinars/upcoming')
                        ? 'bg-blue-800 text-white'
                        : 'hover:bg-teal-600/50/50 text-blue-50 hover:text-white'
                    }`}
                  >
                    Upcoming Webinars
                  </Link>
                  <Link
                    to="/mentee/webinars/recordings"
                    className={`block px-3 py-2 rounded-lg transition-all duration-200 text-sm ${
                      isActive('/mentee/webinars/recordings')
                        ? 'bg-blue-800 text-white'
                        : 'hover:bg-teal-600/50/50 text-blue-50 hover:text-white'
                    }`}
                  >
                    Recordings
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* RESOURCES SECTION */}
          <div className="mb-4">
            <div className="px-4 py-2 mb-2">
              <h3 className="text-xs font-semibold text-blue-300 uppercase tracking-wider">
                Resources
              </h3>
            </div>

            {/* Resources - Expandable */}
            <div>
              <button
                onClick={() => setResourcesExpanded(!resourcesExpanded)}
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-teal-600/50/50 transition-colors w-full text-left group"
              >
                <BookOpen className="w-5 h-5 text-teal-100 group-hover:text-white transition-colors flex-shrink-0" />
                <span className="text-sm font-medium text-teal-100 group-hover:text-white transition-colors flex-1">
                  Resource Library
                </span>
                {resourcesExpanded ? (
                  <ChevronDown className="w-4 h-4 text-blue-300 group-hover:text-white transition-colors" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-blue-300 group-hover:text-white transition-colors" />
                )}
              </button>
              
              {resourcesExpanded && (
                <div className="ml-10 mt-1 space-y-1 border-l-2 border-blue-700 pl-3">
                  <Link
                    to="/mentee/resources/all"
                    className={`block px-3 py-2 rounded-lg transition-all duration-200 text-sm ${
                      isActive('/mentee/resources/all')
                        ? 'bg-blue-800 text-white'
                        : 'hover:bg-teal-600/50/50 text-blue-50 hover:text-white'
                    }`}
                  >
                    All Resources
                  </Link>
                  <Link
                    to="/mentee/resources/saved"
                    className={`block px-3 py-2 rounded-lg transition-all duration-200 text-sm ${
                      isActive('/mentee/resources/saved')
                        ? 'bg-blue-800 text-white'
                        : 'hover:bg-teal-600/50/50 text-blue-50 hover:text-white'
                    }`}
                  >
                    Saved Resources
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* OPPORTUNITIES SECTION */}
          <div className="mb-4">
            <div className="px-4 py-2 mb-2">
              <h3 className="text-xs font-semibold text-blue-300 uppercase tracking-wider">
                Opportunities
              </h3>
            </div>

            {/* Opportunities - Single Link */}
            <Link
              to="/mentee/opportunities"
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                location.pathname.startsWith('/mentee/opportunities')
                  ? 'bg-blue-800 text-white shadow-md'
                  : 'hover:bg-teal-600/50/50 text-blue-50 hover:text-white'
              }`}
            >
              <Briefcase className="w-5 h-5 flex-shrink-0" />
              <span className="text-sm font-medium">Browse Opportunities</span>
            </Link>
          </div>

          {/* COMMUNITY SECTION */}
          <div className="mb-4">
            <div className="px-4 py-2 mb-2">
              <h3 className="text-xs font-semibold text-blue-300 uppercase tracking-wider">
                Community
              </h3>
            </div>

            <Link
              to="/mentee/directory"
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive('/mentee/directory')
                  ? 'bg-blue-800 text-white shadow-md'
                  : 'hover:bg-teal-600/50/50 text-blue-50 hover:text-white'
              }`}
            >
              <Users className="w-5 h-5 flex-shrink-0" />
              <span className="text-sm font-medium">Scholar Directory</span>
            </Link>
          </div>

          {/* MESSAGES SECTION */}
          <div className="mb-4">
            <div className="px-4 py-2 mb-2">
              <h3 className="text-xs font-semibold text-blue-300 uppercase tracking-wider">
                Messages
              </h3>
            </div>

            {/* Messages - Expandable */}
            <div>
              <button
                onClick={() => setMessagesExpanded(!messagesExpanded)}
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-teal-600/50/50 transition-colors w-full text-left group relative"
              >
                <MessageSquare className="w-5 h-5 text-teal-100 group-hover:text-white transition-colors flex-shrink-0" />
                <span className="text-sm font-medium text-teal-100 group-hover:text-white transition-colors flex-1">
                  Messages
                </span>
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                  3
                </span>
                {messagesExpanded ? (
                  <ChevronDown className="w-4 h-4 text-blue-300 group-hover:text-white transition-colors" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-blue-300 group-hover:text-white transition-colors" />
                )}
              </button>
              
              {messagesExpanded && (
                <div className="ml-10 mt-1 space-y-1 border-l-2 border-blue-700 pl-3">
                  <Link
                    to="/mentee/messages/mentor"
                    className={`flex items-center justify-between px-3 py-2 rounded-lg transition-all duration-200 text-sm ${
                      isActive('/mentee/messages/mentor')
                        ? 'bg-blue-800 text-white'
                        : 'hover:bg-teal-600/50/50 text-blue-50 hover:text-white'
                    }`}
                  >
                    <span>Mentor Messages</span>
                    <span className="w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                      2
                    </span>
                  </Link>
                  <Link
                    to="/mentee/messages/announcements"
                    className={`flex items-center justify-between px-3 py-2 rounded-lg transition-all duration-200 text-sm ${
                      isActive('/mentee/messages/announcements')
                        ? 'bg-blue-800 text-white'
                        : 'hover:bg-teal-600/50/50 text-blue-50 hover:text-white'
                    }`}
                  >
                    <span>Admin Announcements</span>
                    <span className="w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                      1
                    </span>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </nav>

        {/* Footer Section - Fixed at Bottom */}
        <div className="px-4 py-4 border-t border-blue-800">
          {/* User Profile Card */}
          <div className="px-4 py-3 bg-blue-800/50 rounded-lg mb-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-blue-700 rounded-lg flex items-center justify-center font-bold text-sm">
                {user?.name?.[0]?.toUpperCase() || 'S'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white truncate">
                  {user?.name || 'Scholar'}
                </p>
                <p className="text-xs text-blue-300">Scholar</p>
              </div>
            </div>
          </div>

          {/* My Profile */}
          <Link
            to="/mentee/profile"
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 mb-1 ${
              isActive('/mentee/profile')
                ? 'bg-blue-800 text-white shadow-md'
                : 'hover:bg-teal-600/50/50 text-blue-50 hover:text-white'
            }`}
          >
            <UserCircle className="w-5 h-5 flex-shrink-0" />
            <span className="text-sm font-medium">My Profile</span>
          </Link>

          {/* Settings */}
          <Link
            to="/mentee/settings"
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 mb-1 ${
              isActive('/mentee/settings')
                ? 'bg-blue-800 text-white shadow-md'
                : 'hover:bg-teal-600/50/50 text-blue-50 hover:text-white'
            }`}
          >
            <Settings className="w-5 h-5 flex-shrink-0" />
            <span className="text-sm font-medium">Settings</span>
          </Link>
          
          {/* Logout */}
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
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar - Mobile Menu Toggle */}
        <header className="bg-white border-b border-gray-200 px-6 py-4 md:hidden flex items-center justify-between">
          <button 
            onClick={() => setSidebarOpen(true)} 
            className="hover:bg-gray-100 p-2 rounded-lg transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-3">
            <button className="relative hover:bg-gray-100 p-2 rounded-lg transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 overflow-y-auto bg-blue-50">
          {children}
        </main>
      </div>
    </div>
  );
}
