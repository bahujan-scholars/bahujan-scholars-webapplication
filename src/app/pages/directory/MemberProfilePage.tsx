import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '@/app/contexts/AuthContext';
import { DashboardLayout } from '@/app/components/DashboardLayout';
import { ArrowLeft, Mail, Briefcase, MapPin, User, BookOpen } from 'lucide-react';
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

export default function MemberProfilePage() {
  const { memberId } = useParams<{ memberId: string }>();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [member, setMember] = useState<Member | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchMember = async () => {
      if (!memberId) {
        setError(true);
        setLoading(false);
        return;
      }

      try {
        const response = await directoryAPI.getMember(memberId);
        if (response.success) {
          setMember(response.member);
        } else {
          setError(true);
          toast.error('Member not found');
        }
      } catch (err) {
        console.error('Error fetching member:', err);
        setError(true);
        toast.error('Failed to load member profile');
      } finally {
        setLoading(false);
      }
    };

    fetchMember();
  }, [memberId]);

  // Redirect if not authenticated
  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
            <User className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Member Not Found</h3>
            <p className="text-gray-600 mb-6">The member you're looking for doesn't exist.</p>
            <button
              onClick={() => navigate('/directory')}
              className="px-6 py-2.5 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white font-semibold rounded-lg transition-all"
            >
              Back to Directory
            </button>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <button
          onClick={() => navigate('/directory')}
          className="flex items-center gap-2 text-emerald-700 hover:text-emerald-800 font-semibold mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Directory
        </button>

        {/* Profile Card */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 px-8 py-6">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center">
                <User className="w-10 h-10 text-emerald-700" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">
                  {member.first_name} {member.last_name}
                </h1>
                <span className={`inline-block px-4 py-1.5 rounded-full text-sm font-semibold ${
                  member.member_role === 'mentor' 
                    ? 'bg-blue-100 text-blue-800'
                    : member.member_role === 'mentee'
                    ? 'bg-purple-100 text-purple-800'
                    : 'bg-white/20 text-white'
                }`}>
                  {member.member_role === 'mentor' ? 'Mentor' : member.member_role === 'mentee' ? 'Mentee' : 'Community Member'}
                </span>
              </div>
            </div>
          </div>

          {/* Profile Details */}
          <div className="px-8 py-6 space-y-6">
            {/* Contact Information */}
            <div className="border-b border-gray-200 pb-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Mail className="w-5 h-5 text-emerald-600" />
                Contact Information
              </h2>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <span className="text-sm font-semibold text-gray-500 w-24">Email:</span>
                  <a 
                    href={`mailto:${member.email}`}
                    className="text-sm text-emerald-700 hover:text-emerald-800 hover:underline"
                  >
                    {member.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Professional Information */}
            <div className="border-b border-gray-200 pb-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-emerald-600" />
                Professional Information
              </h2>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <span className="text-sm font-semibold text-gray-500 w-40">Current Position:</span>
                  <span className="text-sm text-gray-900">{member.current_role}</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-sm font-semibold text-gray-500 w-40">Organization:</span>
                  <span className="text-sm text-gray-900">{member.organization}</span>
                </div>
              </div>
            </div>

            {/* Area of Work */}
            <div className="border-b border-gray-200 pb-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-emerald-600" />
                Area of Work / Academic Focus
              </h2>
              <div className="bg-emerald-50 rounded-lg p-4">
                <p className="text-sm text-gray-900 font-medium">{member.area_of_work}</p>
              </div>
            </div>

            {/* About / Comment */}
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <User className="w-5 h-5 text-emerald-600" />
                About
              </h2>
              <div className="prose prose-sm max-w-none">
                <p className="text-gray-700 leading-relaxed">{member.comment}</p>
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="bg-gray-50 px-8 py-4 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <a
                href={`mailto:${member.email}`}
                className="px-6 py-2.5 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white font-semibold rounded-lg transition-all flex items-center gap-2"
              >
                <Mail className="w-4 h-4" />
                Contact Member
              </a>
              <button
                onClick={() => navigate('/directory')}
                className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
              >
                Back to Directory
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}