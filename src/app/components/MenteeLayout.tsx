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
  const [groupMentoringExpanded, setGroupMentoringExpanded] = useState(false);
  const [resourcesExpanded, setResourcesExpanded] = useState(false);
  const [opportunitiesExpanded, setOpportunitiesExpanded] = useState(true);
  const [messagesExpanded, setMessagesExpanded] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  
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
      <aside className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 fixed md:sticky md:top-0 inset-y-0 left-0 z-50 h-svh w-64 shrink-0 bg-blue-900 text-white transition-transform duration-300 flex flex-col shadow-xl`}>
        
        {/* Brand Area */}
        <div className="px-4 py-4 border-b border-blue-800 flex items-center gap-2">
          <Link to="/mentee" className="flex items-center gap-2.5 group min-w-0 flex-1">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
              <GraduationCap className="w-5 h-5 text-blue-900" />
            </div>
            <div className="min-w-0">
              <p className="font-bold text-sm leading-tight text-white group-hover:text-teal-200 transition-colors truncate">
                Bahujan Scholars
              </p>
              <p className="text-[11px] text-blue-300 font-medium">Scholar Dashboard</p>
            </div>
          </Link>
          <Link to="/" title="Go to website" className="flex-shrink-0 text-blue-200 hover:text-white hover:bg-blue-800 inline-flex items-center p-2 rounded-lg transition-colors">
            <Home className="w-5 h-5" />
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="md:hidden flex-shrink-0 hover:bg-teal-600/50 p-1.5 rounded transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation - Scrollable Content */}
        <nav className="flex-1 min-h-0 px-3 py-3 space-y-0.5 overflow-y-auto scrollbar-thin scrollbar-thumb-blue-700 scrollbar-track-blue-800">
          
          {/* DASHBOARD */}
          <div className="mb-3">
            <Link
              to="/mentee"
              className={`flex items-center gap-2.5 px-3 py-2 rounded-lg transition-all duration-200 ${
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
          <div className="mb-2">
            <div className="px-3 pt-2 pb-1">
              <h3 className="text-xs font-semibold text-blue-300 uppercase tracking-wider">
                My Mentoring
              </h3>
            </div>

            {/* My Mentor */}
            <Link
              to="/mentee/my-mentor"
              className={`flex items-center gap-2.5 px-3 py-2 rounded-lg transition-all duration-200 ${
                isActive('/mentee/my-mentor')
                  ? 'bg-blue-800 text-white shadow-md'
                  : 'hover:bg-teal-600/50/50 text-blue-50 hover:text-white'
              }`}
            >
              <User className="w-5 h-5 flex-shrink-0" />
              <span className="text-sm font-medium">My Mentor</span><span className="ml-auto rounded-full bg-blue-800 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-blue-200">Soon</span>
            </Link>

            {/* My Sessions - Expandable */}
            <div>
              <button
                onClick={() => setMyMentoringExpanded(!myMentoringExpanded)}
                className="flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-teal-600/50/50 transition-colors w-full text-left group"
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
                    className={`block px-3 py-1.5 rounded-lg transition-all duration-200 text-sm ${
                      isActive('/mentee/sessions/upcoming')
                        ? 'bg-blue-800 text-white'
                        : 'hover:bg-teal-600/50/50 text-blue-50 hover:text-white'
                    }`}
                  >
                    Upcoming Sessions <span className="text-[10px] font-semibold uppercase tracking-wide text-blue-300">Soon</span>
                  </Link>
                  <Link
                    to="/mentee/sessions/past"
                    className={`block px-3 py-1.5 rounded-lg transition-all duration-200 text-sm ${
                      isActive('/mentee/sessions/past')
                        ? 'bg-blue-800 text-white'
                        : 'hover:bg-teal-600/50/50 text-blue-50 hover:text-white'
                    }`}
                  >
                    Past Sessions <span className="text-[10px] font-semibold uppercase tracking-wide text-blue-300">Soon</span>
                  </Link>
                </div>
              )}
            </div>

            {/* Progress Tracker */}
            <Link
              to="/mentee/progress-tracker"
              className={`flex items-center gap-2.5 px-3 py-2 rounded-lg transition-all duration-200 ${
                isActive('/mentee/progress-tracker')
                  ? 'bg-blue-800 text-white shadow-md'
                  : 'hover:bg-teal-600/50/50 text-blue-50 hover:text-white'
              }`}
            >
              <TrendingUp className="w-5 h-5 flex-shrink-0" />
              <span className="text-sm font-medium">Progress Tracker</span><span className="ml-auto rounded-full bg-blue-800 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-blue-200">Soon</span>
            </Link>
          </div>

          {/* GROUP MENTORING SECTION */}
          <div className="mb-2">
            <div className="px-3 pt-2 pb-1">
              <h3 className="text-xs font-semibold text-blue-300 uppercase tracking-wider">
                Group Mentoring
              </h3>
            </div>

            {/* Group Sessions - Expandable */}
            <div>
              <button
                onClick={() => setGroupMentoringExpanded(!groupMentoringExpanded)}
                className="flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-teal-600/50/50 transition-colors w-full text-left group"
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
                    className={`block px-3 py-1.5 rounded-lg transition-all duration-200 text-sm ${
                      isActive('/mentee/webinars/upcoming')
                        ? 'bg-blue-800 text-white'
                        : 'hover:bg-teal-600/50/50 text-blue-50 hover:text-white'
                    }`}
                  >
                    Upcoming Webinars <span className="text-[10px] font-semibold uppercase tracking-wide text-blue-300">Soon</span>
                  </Link>
                  <Link
                    to="/mentee/webinars/recordings"
                    className={`block px-3 py-1.5 rounded-lg transition-all duration-200 text-sm ${
                      isActive('/mentee/webinars/recordings')
                        ? 'bg-blue-800 text-white'
                        : 'hover:bg-teal-600/50/50 text-blue-50 hover:text-white'
                    }`}
                  >
                    Recordings <span className="text-[10px] font-semibold uppercase tracking-wide text-blue-300">Soon</span>
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* RESOURCES SECTION */}
          <div className="mb-2">
            <div className="px-3 pt-2 pb-1">
              <h3 className="text-xs font-semibold text-blue-300 uppercase tracking-wider">
                Resources
              </h3>
            </div>

            {/* Resources - Expandable */}
            <div>
              <button
                onClick={() => setResourcesExpanded(!resourcesExpanded)}
                className="flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-teal-600/50/50 transition-colors w-full text-left group"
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
                    className={`block px-3 py-1.5 rounded-lg transition-all duration-200 text-sm ${
                      isActive('/mentee/resources/all')
                        ? 'bg-blue-800 text-white'
                        : 'hover:bg-teal-600/50/50 text-blue-50 hover:text-white'
                    }`}
                  >
                    All Resources <span className="text-[10px] font-semibold uppercase tracking-wide text-blue-300">Soon</span>
                  </Link>
                  <Link
                    to="/mentee/resources/saved"
                    className={`block px-3 py-1.5 rounded-lg transition-all duration-200 text-sm ${
                      isActive('/mentee/resources/saved')
                        ? 'bg-blue-800 text-white'
                        : 'hover:bg-teal-600/50/50 text-blue-50 hover:text-white'
                    }`}
                  >
                    Saved Resources <span className="text-[10px] font-semibold uppercase tracking-wide text-blue-300">Soon</span>
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* OPPORTUNITIES SECTION */}
          <div className="mb-2">
            <div className="px-3 pt-2 pb-1">
              <h3 className="text-xs font-semibold text-blue-300 uppercase tracking-wider">
                Opportunities
              </h3>
            </div>

            {/* Opportunities - Single Link */}
            <Link
              to="/mentee/opportunities"
              className={`flex items-center gap-2.5 px-3 py-2 rounded-lg transition-all duration-200 ${
                location.pathname.startsWith('/mentee/opportunities')
                  ? 'bg-blue-800 text-white shadow-md'
                  : 'hover:bg-teal-600/50/50 text-blue-50 hover:text-white'
              }`}
            >
              <Briefcase className="w-5 h-5 flex-shrink-0" />
              <span className="text-sm font-medium">Browse Opportunities</span><span className="ml-auto rounded-full bg-blue-800 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-blue-200">Soon</span>
            </Link>
          </div>

          {/* MESSAGES SECTION */}
          <div className="mb-2">
            <div className="px-3 pt-2 pb-1">
              <h3 className="text-xs font-semibold text-blue-300 uppercase tracking-wider">
                Messages
              </h3>
            </div>

            {/* Messages - Expandable */}
            <div>
              <button
                onClick={() => setMessagesExpanded(!messagesExpanded)}
                className="flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-teal-600/50/50 transition-colors w-full text-left group relative"
              >
                <MessageSquare className="w-5 h-5 text-teal-100 group-hover:text-white transition-colors flex-shrink-0" />
                <span className="text-sm font-medium text-teal-100 group-hover:text-white transition-colors flex-1">
                  Messages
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
                    className={`flex items-center justify-between px-3 py-1.5 rounded-lg transition-all duration-200 text-sm ${
                      isActive('/mentee/messages/mentor')
                        ? 'bg-blue-800 text-white'
                        : 'hover:bg-teal-600/50/50 text-blue-50 hover:text-white'
                    }`}
                  >
                    <span>Mentor Messages</span><span className="text-[10px] font-semibold uppercase tracking-wide text-blue-300">Soon</span>
                  </Link>
                  <Link
                    to="/mentee/messages/announcements"
                    className={`flex items-center justify-between px-3 py-1.5 rounded-lg transition-all duration-200 text-sm ${
                      isActive('/mentee/messages/announcements')
                        ? 'bg-blue-800 text-white'
                        : 'hover:bg-teal-600/50/50 text-blue-50 hover:text-white'
                    }`}
                  >
                    <span>Admin Announcements</span><span className="text-[10px] font-semibold uppercase tracking-wide text-blue-300">Soon</span>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </nav>

        {/* Footer: profile card opens sideways menu */}
        <div className="relative px-3 py-3 border-t border-blue-800">
          {profileMenuOpen && (
            <>
              <button aria-label="Close profile menu" onClick={() => setProfileMenuOpen(false)} className="fixed inset-0 z-40 cursor-default" />
              <div className="absolute left-full bottom-3 z-50 ml-2 w-52 rounded-xl border border-gray-200 bg-white p-1.5 text-gray-800 shadow-xl">
                <div className="px-3 py-2 border-b border-gray-100 mb-1">
                  <p className="text-sm font-semibold truncate">{user?.name || 'Scholar'}</p>
                  <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                </div>
                <Link to="/mentee/profile" onClick={() => setProfileMenuOpen(false)} className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium hover:bg-blue-50">
                  <UserCircle className="w-4.5 h-4.5 text-blue-900" /> My Profile
                </Link>
                <Link to="/mentee/settings" onClick={() => setProfileMenuOpen(false)} className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium hover:bg-blue-50">
                  <Settings className="w-4.5 h-4.5 text-blue-900" /> Settings
                </Link>
                <button onClick={() => { setProfileMenuOpen(false); handleLogout(); }} className="flex w-full items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50">
                  <LogOut className="w-4.5 h-4.5" /> Logout
                </button>
              </div>
            </>
          )}
          <button
            onClick={() => setProfileMenuOpen(!profileMenuOpen)}
            className={`flex w-full items-center gap-2.5 px-3 py-2 rounded-lg text-left transition-colors ${profileMenuOpen ? 'bg-blue-800' : 'hover:bg-blue-800/70'}`}
          >
            <div className="w-9 h-9 bg-blue-700 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
              {user?.name?.[0]?.toUpperCase() || 'S'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-white truncate">{user?.name || 'Scholar'}</p>
              <p className="text-xs text-blue-300">Scholar</p>
            </div>
            <ChevronRight className={`w-4 h-4 text-blue-300 flex-shrink-0 transition-transform ${profileMenuOpen ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex h-svh flex-col min-w-0 overflow-hidden">
        {/* Top bar - Mobile Menu Toggle */}
        <header className="bg-white border-b border-gray-200 px-6 py-4 md:hidden flex items-center justify-between shrink-0">
          <button 
            onClick={() => setSidebarOpen(true)} 
            className="hover:bg-gray-100 p-2 rounded-lg transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-3">
            <button className="relative hover:bg-gray-100 p-2 rounded-lg transition-colors">
              <Bell className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="min-h-0 flex-1 p-6 overflow-y-auto bg-blue-50">
          {children}
        </main>
      </div>
    </div>
  );
}
