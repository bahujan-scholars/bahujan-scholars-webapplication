import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  Home, Users, MessageSquare, BookOpen, Calendar,
  Briefcase, Video, Settings, LogOut, Menu, X, Award, TrendingUp, PlayCircle, ChevronDown, ChevronRight, 
  UserCheck, FileText, Clock
} from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '@/app/contexts/AuthContext';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/app/components/ui/tooltip';
import logo from '@/assets/7d4bd76afeba1276bb229b6ed42e5a390819013e.png';

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [oneToOneExpanded, setOneToOneExpanded] = useState(true);
  const [groupMentoringExpanded, setGroupMentoringExpanded] = useState(true);
  const [mentorshipProgramsExpanded, setMentorshipProgramsExpanded] = useState(true);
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

  // Check if user has program enrollment (Dashboard access)
  const hasProgramAccess = user?.hasOneOnOneMentorship || user?.hasEnrolledCourses || user?.role === 'mentor' || user?.role === 'admin';
  
  // Check if user is enrolled in group mentoring
  const hasGroupMentoringAccess = user?.isGroupMentoringEnrolled || user?.role === 'mentor' || user?.role === 'admin';

  // ROLE-BASED NAVIGATION CONFIGURATION
  
  // Member Home navigation (for users with no enrollments)
  const memberHomeNavigation = [
    { name: 'Member Home', to: '/member-home', icon: Home, tooltip: 'Your member space' },
    { name: 'Events', to: '/events-upcoming', icon: Calendar, tooltip: 'View upcoming events' },
    { name: 'Resources', to: '/resources', icon: BookOpen, tooltip: 'Access learning resources' },
    { name: 'Opportunities', to: '/opportunities-board', icon: Briefcase, tooltip: 'Explore opportunities' },
    { name: 'Members Directory', to: '/directory/members', icon: Users, tooltip: 'Browse members and connect' },
  ];

  // Mentee Dashboard navigation (for 1-on-1 mentees)
  const menteeNavigation = [
    { name: 'Dashboard', to: '/dashboard', icon: Home, tooltip: 'Your mentoring dashboard' },
    { name: 'Messages', to: '/messages', icon: MessageSquare, tooltip: 'Private messages with mentor' },
    { name: 'Progress Tracker', to: '/mentorship/progress', icon: TrendingUp, tooltip: 'Track your progress' },
    { name: 'Resources', to: '/resources', icon: BookOpen, tooltip: 'Access learning resources' },
    { name: 'Events', to: '/events-upcoming', icon: Calendar, tooltip: 'View upcoming events' },
    { name: 'Members Directory', to: '/directory/members', icon: Users, tooltip: 'Browse members and connect' },
  ];

  // Mentor Dashboard navigation
  const mentorMainNavigation = [
    { name: 'Mentor Dashboard', to: '/mentor-dashboard', icon: Home, tooltip: 'Your mentor dashboard' },
    // TODO: Uncomment when mentor pages are created
    // { name: 'My Mentees', to: '/mentor/my-mentees', icon: UserCheck, tooltip: 'Manage your mentees' },
    // { name: 'Sessions', to: '/mentor/group-sessions', icon: Video, tooltip: 'Schedule sessions' },
    { name: 'Messages', to: '/messages', icon: MessageSquare, tooltip: 'Communicate with mentees' },
    { name: 'Resources', to: '/resources', icon: BookOpen, tooltip: 'Share resources' },
  ];

  // Group Mentoring Hub navigation (only for enrolled users)
  const groupHubNavigation = [
    { name: 'Group Mentoring Hub', to: '/group-mentoring-hub', icon: Users, tooltip: 'Your community space' },
  ];

  // One-to-One mentorship subnav (only if enrolled)
  const oneToOneNav = [
    { name: 'Mentorship Dashboard', to: '/mentorship/dashboard', icon: Award, tooltip: 'Track your mentorship journey' },
    { name: 'Progress Tracker', to: '/mentorship/progress', icon: TrendingUp, tooltip: 'Monitor your progress and goals' },
  ];

  // Group mentoring subnav (for all users)
  const groupMentoringNav = [
    { name: 'Sessions', to: '/mentorship/group-sessions', icon: Video, tooltip: 'Join upcoming group sessions' },
    { name: 'Recordings', to: '/mentorship/group-recordings', icon: PlayCircle, tooltip: 'Access past session recordings' },
  ];

  // Mentor-specific One-to-One nav
  const mentorOneToOneNav = [
    // TODO: Uncomment when mentor pages are created
    // { name: 'Mentorship Dashboard', to: '/mentor/mentorship-dashboard', icon: Award, tooltip: 'View 1:1 mentoring overview' },
    // { name: 'Session Notes', to: '/mentor/session-notes', icon: FileText, tooltip: 'Private mentor notes' },
  ];

  // Mentor-specific Group Mentoring nav
  const mentorGroupMentoringNav = [
    // TODO: Uncomment when mentor pages are created
    // { name: 'Group Sessions', to: '/mentor/group-sessions', icon: Video, tooltip: 'Schedule and host group sessions' },
    // { name: 'Recordings', to: '/mentor/recordings', icon: PlayCircle, tooltip: 'Manage session recordings' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 fixed md:static inset-y-0 left-0 z-50 w-64 bg-blue-900 text-white transition-transform duration-300 flex flex-col`}>
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-blue-800 flex-shrink-0">
          <Link to="/" className="flex items-center gap-2 group">
            <picture>
              <source type="image/webp" srcSet={logo.replace(/\.png$/, '.webp')} />
              <img src={logo} alt="Bahujan Scholars Logo" className="w-10 h-10 object-contain group-hover:opacity-80 transition-opacity" />
            </picture>
            <span className="font-semibold group-hover:text-blue-200 transition-colors">Bahujan Scholars</span>
          </Link>
          <button 
            onClick={() => setSidebarOpen(false)} 
            className="md:hidden hover:bg-blue-800 p-1 rounded transition-colors"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          <TooltipProvider delayDuration={300}>
            {/* CONDITIONAL PRIMARY NAVIGATION */}
            
            {/* MENTORS: Show mentor navigation */}
            {user?.role === 'mentor' && (
              <>
                {mentorMainNavigation.map((item) => (
                  <Tooltip key={item.name}>
                    <TooltipTrigger asChild>
                      <Link
                        to={item.to}
                        className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 ${
                          isActive(item.to)
                            ? 'bg-blue-800 text-white shadow-sm'
                            : 'hover:bg-blue-800/50 text-blue-50'
                        }`}
                        aria-current={isActive(item.to) ? 'page' : undefined}
                      >
                        <item.icon className="w-5 h-5 flex-shrink-0" />
                        <span className="text-sm">{item.name}</span>
                      </Link>
                    </TooltipTrigger>
                    <TooltipContent side="right" className="bg-gray-900 text-white border-gray-700">
                      <p>{item.tooltip}</p>
                    </TooltipContent>
                  </Tooltip>
                ))}
              </>
            )}

            {/* ENROLLED USERS (non-mentor): Show program navigation */}
            {user?.role !== 'mentor' && hasProgramAccess && (
              <>
                {menteeNavigation.map((item) => (
                  <Tooltip key={item.name}>
                    <TooltipTrigger asChild>
                      <Link
                        to={item.to}
                        className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 ${
                          isActive(item.to)
                            ? 'bg-blue-800 text-white shadow-sm'
                            : 'hover:bg-blue-800/50 text-blue-50'
                        }`}
                        aria-current={isActive(item.to) ? 'page' : undefined}
                      >
                        <item.icon className="w-5 h-5 flex-shrink-0" />
                        <span className="text-sm">{item.name}</span>
                      </Link>
                    </TooltipTrigger>
                    <TooltipContent side="right" className="bg-gray-900 text-white border-gray-700">
                      <p>{item.tooltip}</p>
                    </TooltipContent>
                  </Tooltip>
                ))}
              </>
            )}

            {/* MEMBER HOME - Show for users with NO enrollments */}
            {user?.role !== 'mentor' && !hasProgramAccess && !hasGroupMentoringAccess && (
              <>
                {memberHomeNavigation.map((item) => (
                  <Tooltip key={item.name}>
                    <TooltipTrigger asChild>
                      <Link
                        to={item.to}
                        className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 ${
                          isActive(item.to)
                            ? 'bg-blue-800 text-white shadow-sm'
                            : 'hover:bg-blue-800/50 text-blue-50'
                        }`}
                        aria-current={isActive(item.to) ? 'page' : undefined}
                      >
                        <item.icon className="w-5 h-5 flex-shrink-0" />
                        <span className="text-sm">{item.name}</span>
                      </Link>
                    </TooltipTrigger>
                    <TooltipContent side="right" className="bg-gray-900 text-white border-gray-700">
                      <p>{item.tooltip}</p>
                    </TooltipContent>
                  </Tooltip>
                ))}
              </>
            )}

            {/* GROUP MENTORING HUB - Show for users enrolled in group mentoring */}
            {user?.role !== 'mentor' && hasGroupMentoringAccess && !hasProgramAccess && (
              <>
                {groupHubNavigation.map((item) => (
                  <Tooltip key={item.name}>
                    <TooltipTrigger asChild>
                      <Link
                        to={item.to}
                        className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 ${
                          isActive(item.to)
                            ? 'bg-blue-800 text-white shadow-sm'
                            : 'hover:bg-blue-800/50 text-blue-50'
                        }`}
                        aria-current={isActive(item.to) ? 'page' : undefined}
                      >
                        <item.icon className="w-5 h-5 flex-shrink-0" />
                        <span className="text-sm">{item.name}</span>
                      </Link>
                    </TooltipTrigger>
                    <TooltipContent side="right" className="bg-gray-900 text-white border-gray-700">
                      <p>{item.tooltip}</p>
                    </TooltipContent>
                  </Tooltip>
                ))}
              </>
            )}

            {/* MENTORSHIP PROGRAMS SECTION (conditional based on enrollment) */}
            {(user?.role === 'mentor' || user?.hasOneOnOneMentorship) && (
              <>
                <div className="pt-6 pb-2 px-3">
                  <p className="text-xs font-semibold text-blue-200 uppercase tracking-wider">
                    {user?.role === 'mentor' ? 'Mentorship Programs' : 'My Programs'}
                  </p>
                </div>

                {/* One-to-One Mentorship Section */}
                <div className="space-y-1">
                  <button
                    onClick={() => setOneToOneExpanded(!oneToOneExpanded)}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-blue-800/50 transition-colors w-full text-left group"
                    aria-expanded={oneToOneExpanded}
                    aria-label="Toggle One-to-One Mentorship section"
                  >
                    {oneToOneExpanded ? (
                      <ChevronDown className="w-4 h-4 text-blue-300 group-hover:text-white transition-colors" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-blue-300 group-hover:text-white transition-colors" />
                    )}
                    <span className="text-sm font-medium text-blue-100 group-hover:text-white transition-colors">
                      One-to-One Mentorship
                    </span>
                  </button>
                  
                  {oneToOneExpanded && (
                    <div className="ml-4 space-y-1 border-l-2 border-blue-700 pl-2">
                      {(user?.role === 'mentor' ? mentorOneToOneNav : oneToOneNav).map((item) => (
                        <Tooltip key={item.name}>
                          <TooltipTrigger asChild>
                            <Link
                              to={item.to}
                              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 ${
                                isActive(item.to)
                                  ? 'bg-blue-800 text-white shadow-sm'
                                  : 'hover:bg-blue-800/50 text-blue-50'
                              }`}
                              aria-current={isActive(item.to) ? 'page' : undefined}
                            >
                              <item.icon className="w-4 h-4 flex-shrink-0" />
                              <span className="text-sm">{item.name}</span>
                            </Link>
                          </TooltipTrigger>
                          <TooltipContent side="right" className="bg-gray-900 text-white border-gray-700">
                            <p>{item.tooltip}</p>
                          </TooltipContent>
                        </Tooltip>
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}

            {/* Group Mentoring Section (all users have access) */}
            {user?.role !== 'admin' && (
              <>
                {!(user?.role === 'mentor' || user?.hasOneOnOneMentorship) && (
                  <div className="pt-6 pb-2 px-3">
                    <p className="text-xs font-semibold text-blue-200 uppercase tracking-wider">
                      Community Programs
                    </p>
                  </div>
                )}

                <div className="space-y-1 mt-3">
                  <button
                    onClick={() => setGroupMentoringExpanded(!groupMentoringExpanded)}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-blue-800/50 transition-colors w-full text-left group"
                    aria-expanded={groupMentoringExpanded}
                    aria-label="Toggle Group Mentoring section"
                  >
                    {groupMentoringExpanded ? (
                      <ChevronDown className="w-4 h-4 text-blue-300 group-hover:text-white transition-colors" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-blue-300 group-hover:text-white transition-colors" />
                    )}
                    <span className="text-sm font-medium text-blue-100 group-hover:text-white transition-colors">
                      Group Mentoring
                    </span>
                  </button>
                  
                  {groupMentoringExpanded && (
                    <div className="ml-4 space-y-1 border-l-2 border-blue-700 pl-2">
                      {(user?.role === 'mentor' ? mentorGroupMentoringNav : groupMentoringNav).map((item) => (
                        <Tooltip key={item.name}>
                          <TooltipTrigger asChild>
                            <Link
                              to={item.to}
                              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 ${
                                isActive(item.to)
                                  ? 'bg-blue-800 text-white shadow-sm'
                                  : 'hover:bg-blue-800/50 text-blue-50'
                              }`}
                              aria-current={isActive(item.to) ? 'page' : undefined}
                            >
                              <item.icon className="w-4 h-4 flex-shrink-0" />
                              <span className="text-sm">{item.name}</span>
                            </Link>
                          </TooltipTrigger>
                          <TooltipContent side="right" className="bg-gray-900 text-white border-gray-700">
                            <p>{item.tooltip}</p>
                          </TooltipContent>
                        </Tooltip>
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}

            {/* Knowledge & Contribution (for mentors) */}
            {user?.role === 'mentor' && (
              <>
                <div className="pt-6 pb-2 px-3">
                  <p className="text-xs font-semibold text-blue-200 uppercase tracking-wider">
                    Knowledge & Contribution
                  </p>
                </div>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Link
                      to="/courses-platform"
                      className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 ${
                        isActive('/courses-platform')
                          ? 'bg-blue-800 text-white shadow-sm'
                          : 'hover:bg-blue-800/50 text-blue-50'
                      }`}
                      aria-current={isActive('/courses-platform') ? 'page' : undefined}
                    >
                      <Video className="w-5 h-5 flex-shrink-0" />
                      <span className="text-sm">Courses</span>
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent side="right" className="bg-gray-900 text-white border-gray-700">
                    <p>Create and manage courses</p>
                  </TooltipContent>
                </Tooltip>
              </>
            )}

            {/* Admin Section */}
            {user?.role === 'admin' && (
              <>
                <div className="pt-6 pb-2 px-3">
                  <p className="text-xs font-semibold text-blue-200 uppercase tracking-wider">
                    Admin
                  </p>
                </div>
                <Link 
                  to="/admin" 
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 ${
                    location.pathname.startsWith('/admin')
                      ? 'bg-blue-800 text-white shadow-sm'
                      : 'hover:bg-blue-800/50 text-blue-50'
                  }`}
                >
                  <Settings className="w-5 h-5" />
                  <span className="text-sm">Admin Panel</span>
                </Link>
              </>
            )}
          </TooltipProvider>
        </nav>

        {/* Footer - User Profile & Logout */}
        <div className="p-4 border-t border-blue-800 flex-shrink-0">
          {/* Role Status Badge */}
          <div className="mb-3 px-3 py-2 bg-blue-800/50 rounded-lg">
            <p className="text-xs font-semibold text-blue-200 mb-1">Your Role</p>
            <p className="text-sm font-medium text-white">
              {user?.role === 'member' && 'Community Member'}
              {user?.role === 'mentee' && user?.menteeApplicationStatus === 'approved' && user?.mentorAssigned && 'Mentee (1-on-1 Active)'}
              {user?.role === 'mentee' && user?.menteeApplicationStatus === 'pending' && 'Mentee (Application Pending)'}
              {user?.role === 'mentor' && user?.mentorApplicationStatus === 'approved' && 'Mentor'}
              {user?.role === 'admin' && 'Admin'}
            </p>
          </div>

          <TooltipProvider delayDuration={300}>
            <Tooltip>
              <TooltipTrigger asChild>
                <Link
                  to="/profile"
                  className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-blue-800 mb-2 transition-colors group"
                >
                  <div className="w-8 h-8 bg-blue-700 rounded-full flex items-center justify-center font-semibold text-sm group-hover:bg-blue-600 transition-colors">
                    {user?.name?.[0]?.toUpperCase() || 'U'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{user?.name || user?.email}</p>
                    <p className="text-xs text-blue-300 capitalize">
                      {user?.role === 'mentee' ? 'Mentee' : user?.role === 'member' ? 'Member' : user?.role}
                    </p>
                  </div>
                </Link>
              </TooltipTrigger>
              <TooltipContent side="right" className="bg-gray-900 text-white border-gray-700">
                <p>View your profile</p>
              </TooltipContent>
            </Tooltip>

            {user?.role === 'mentor' && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link
                    to="/mentor/availability"
                    className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-blue-800 mb-2 transition-colors group"
                  >
                    <Clock className="w-5 h-5 group-hover:text-blue-200 transition-colors" />
                    <span className="text-sm group-hover:text-blue-100 transition-colors">Availability</span>
                  </Link>
                </TooltipTrigger>
                <TooltipContent side="right" className="bg-gray-900 text-white border-gray-700">
                  <p>Set your availability</p>
                </TooltipContent>
              </Tooltip>
            )}
            
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-blue-800 w-full text-left transition-colors group"
              aria-label="Logout"
            >
              <LogOut className="w-5 h-5 group-hover:text-blue-200 transition-colors" />
              <span className="text-sm group-hover:text-blue-100 transition-colors">Logout</span>
            </button>
          </TooltipProvider>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => setSidebarOpen(true)} 
              className="md:hidden hover:bg-gray-100 p-2 rounded-lg transition-colors"
              aria-label="Open sidebar"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="flex-1" />
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}