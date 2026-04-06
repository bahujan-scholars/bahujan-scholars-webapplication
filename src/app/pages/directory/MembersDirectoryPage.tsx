import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/app/contexts/AuthContext';
import { DashboardLayout } from '@/app/components/DashboardLayout';
import { Search, Filter, User, Briefcase, Mail, MapPin, ChevronRight } from 'lucide-react';
import { directoryAPI } from '@/app/utils/api';
import { toast } from 'sonner';

interface Member {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  area_of_work: string;
  current_role: string;
  organization: string;
  comment: string;
  member_role: 'mentor' | 'mentee' | 'member';
}

export default function MembersDirectoryPage() {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [members, setMembers] = useState<Member[]>([]);
  const [filteredMembers, setFilteredMembers] = useState<Member[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState<string>('all');
  const [selectedArea, setSelectedArea] = useState<string>('all');
  const [loading, setLoading] = useState(true);

  // Fetch members from API
  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const response = await directoryAPI.getMembers();
        if (response.success) {
          setMembers(response.members);
          setFilteredMembers(response.members);
        } else {
          toast.error('Failed to load directory members');
        }
      } catch (error) {
        console.error('Error fetching members:', error);
        toast.error('Failed to load directory. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchMembers();
  }, []);

  // Filter and search logic
  useEffect(() => {
    let filtered = [...members];

    // Apply role filter
    if (selectedRole !== 'all') {
      filtered = filtered.filter(member => member.member_role === selectedRole);
    }

    // Apply area filter
    if (selectedArea !== 'all') {
      filtered = filtered.filter(member => 
        member.area_of_work.toLowerCase().includes(selectedArea.toLowerCase())
      );
    }

    // Apply search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(member =>
        member.first_name.toLowerCase().includes(query) ||
        member.last_name.toLowerCase().includes(query) ||
        member.email.toLowerCase().includes(query) ||
        member.organization.toLowerCase().includes(query) ||
        member.area_of_work.toLowerCase().includes(query)
      );
    }

    setFilteredMembers(filtered);
  }, [searchQuery, selectedRole, selectedArea, members]);

  // Get unique areas of work for filter
  const uniqueAreas = Array.from(new Set(members.map(m => m.area_of_work)));

  const handleViewProfile = (memberId: string) => {
    navigate(`/directory/member/${memberId}`);
  };

  // Redirect if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8 text-center">
          <User className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            Access Restricted
          </h2>
          <p className="text-gray-600 mb-6">
            Please login to view the Members Directory
          </p>
          <button
            onClick={() => navigate('/login')}
            className="w-full px-6 py-3 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white font-semibold rounded-lg transition-all"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-3">
            Bahujan Scholars Directory
          </h1>
          <div className="bg-amber-50 border-l-4 border-amber-400 p-4 rounded-r-lg">
            <p className="text-sm text-amber-900">
              <strong>Confidential Resource:</strong> This directory was created to facilitate engagement, 
              information exchange, and collaboration between members. It is a confidential and protected 
              resource. Please do not misuse or distribute this data. Refer to our{' '}
              <button 
                onClick={() => navigate('/privacy-policy')}
                className="underline hover:text-amber-700 font-semibold"
              >
                Privacy Policy
              </button>.
            </p>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="grid md:grid-cols-3 gap-4">
            {/* Search Bar */}
            <div className="md:col-span-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search by name, email, organization, or domain..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>
            </div>

            {/* Role Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Filter by Role
              </label>
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              >
                <option value="all">All Roles</option>
                <option value="mentor">Mentor</option>
                <option value="mentee">Mentee</option>
                <option value="member">Community Member</option>
              </select>
            </div>

            {/* Area of Work Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Area of Work
              </label>
              <select
                value={selectedArea}
                onChange={(e) => setSelectedArea(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              >
                <option value="all">All Areas</option>
                {uniqueAreas.map((area) => (
                  <option key={area} value={area}>{area}</option>
                ))}
              </select>
            </div>

            {/* Results Count */}
            <div className="flex items-end">
              <div className="text-sm text-gray-600">
                <span className="font-semibold text-emerald-700">{filteredMembers.length}</span> members found
              </div>
            </div>
          </div>
        </div>

        {/* Members Listing */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
          </div>
        ) : filteredMembers.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
            <User className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Members Found</h3>
            <p className="text-gray-600">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMembers.map((member) => (
              <div
                key={member.id}
                className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-lg hover:border-emerald-300 transition-all duration-200"
              >
                <div className="p-6">
                  {/* Member Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-900 mb-1">
                        {member.first_name} {member.last_name}
                      </h3>
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                        member.member_role === 'mentor' 
                          ? 'bg-blue-100 text-blue-800'
                          : member.member_role === 'mentee'
                          ? 'bg-purple-100 text-purple-800'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}>
                        {member.member_role === 'mentor' ? 'Mentor' : member.member_role === 'mentee' ? 'Mentee' : 'Community Member'}
                      </span>
                    </div>
                  </div>

                  {/* Member Details */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-start gap-2 text-sm">
                      <Mail className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-600 break-all">{member.email}</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <Briefcase className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 font-medium">{member.current_role}</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <MapPin className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-600">{member.organization}</span>
                    </div>
                  </div>

                  {/* Area of Work */}
                  <div className="mb-4">
                    <div className="text-xs font-semibold text-gray-500 uppercase mb-1">
                      Area of Work
                    </div>
                    <div className="text-sm text-gray-700">{member.area_of_work}</div>
                  </div>

                  {/* Comment Preview */}
                  <div className="mb-4 pb-4 border-b border-gray-200">
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {member.comment}
                    </p>
                  </div>

                  {/* View Profile Button */}
                  <button
                    onClick={() => handleViewProfile(member.id)}
                    className="w-full px-4 py-2.5 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white font-semibold rounded-lg transition-all flex items-center justify-center gap-2"
                  >
                    View Profile
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}