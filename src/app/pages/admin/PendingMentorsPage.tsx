import { AdminLayout } from '@/app/components/AdminLayout';
import { useState, useEffect } from 'react';
import { Eye, CheckCircle, XCircle, MapPin, Calendar, Briefcase, GraduationCap, X, Download, FileText, GitMerge, AlertCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { adminAPI } from '@/app/utils/api';
import { toast } from 'sonner';

export default function PendingMentorsPage() {
  const navigate = useNavigate();
  const [selectedMentor, setSelectedMentor] = useState<any>(null);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [mentorToReject, setMentorToReject] = useState<any>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [approvedMentorName, setApprovedMentorName] = useState('');
  const [pendingMentors, setPendingMentors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch pending mentors from API
  useEffect(() => {
    const fetchPendingMentors = async () => {
      try {
        const response = await adminAPI.getPendingMentors();
        if (response.success) {
          // Transform data to match component structure
          const transformedMentors = response.mentors.map((mentor: any) => ({
            id: mentor.id,
            name: mentor.name,
            email: mentor.email,
            discipline: mentor.mentor_profiles?.[0]?.subject_of_degree || 'N/A',
            areaOfStudy: mentor.mentor_profiles?.[0]?.subject_of_degree || 'N/A',
            location: mentor.mentor_profiles?.[0]?.location || 'N/A',
            institution: mentor.mentor_profiles?.[0]?.institution || 'N/A',
            applicationDate: new Date(mentor.created_at).toLocaleDateString(),
            experience: mentor.mentor_profiles?.[0]?.experience_years || 'N/A',
            availability: mentor.mentor_profiles?.[0]?.availability || 'N/A',
            cv: mentor.mentor_profiles?.[0]?.cv_url || '',
            motivation: mentor.mentor_profiles?.[0]?.motivation || 'N/A',
            previousMentoring: mentor.mentor_profiles?.[0]?.previous_mentoring || 'N/A'
          }));
          setPendingMentors(transformedMentors);
        }
      } catch (error) {
        console.error('Error fetching pending mentors:', error);
        toast.error('Failed to load pending mentors');
      } finally {
        setLoading(false);
      }
    };

    fetchPendingMentors();
  }, []);

  const handleApprove = async (mentor: any) => {
    try {
      const response = await adminAPI.approveMentor(mentor.id);
      if (response.success) {
        // Remove mentor from pending list
        setPendingMentors(prev => prev.filter(m => m.id !== mentor.id));
        
        // Close drawer if open
        setSelectedMentor(null);
        
        // Show success toast
        setApprovedMentorName(mentor.name);
        setShowSuccessToast(true);
        toast.success(`${mentor.name} has been approved as a mentor!`);
        
        // Auto-hide toast after 5 seconds
        setTimeout(() => {
          setShowSuccessToast(false);
        }, 5000);
      }
    } catch (error) {
      console.error('Error approving mentor:', error);
      toast.error('Failed to approve mentor. Please try again.');
    }
  };

  const handleRejectClick = (mentor: any) => {
    setMentorToReject(mentor);
    setShowRejectModal(true);
  };

  const confirmReject = async () => {
    if (!mentorToReject) return;
    
    try {
      const response = await adminAPI.rejectMentor(mentorToReject.id, rejectionReason);
      if (response.success) {
        // Remove mentor from pending list
        setPendingMentors(prev => prev.filter(m => m.id !== mentorToReject.id));
        
        // Close modals
        setShowRejectModal(false);
        setSelectedMentor(null);
        setMentorToReject(null);
        setRejectionReason('');
        
        toast.success(`Application rejected`);
      }
    } catch (error) {
      console.error('Error rejecting mentor:', error);
      toast.error('Failed to reject application. Please try again.');
    }
  };

  const handleGoToMatching = () => {
    setShowSuccessToast(false);
    navigate('/admin/matching-system');
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-screen">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
            <Link to="/admin" className="hover:text-blue-600">Dashboard</Link>
            <span>/</span>
            <span className="text-gray-900">Pending Mentor Approvals</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Pending Mentor Approvals</h1>
          <p className="text-gray-600 mt-2">
            {pendingMentors.length > 0 
              ? `${pendingMentors.length} applications awaiting review`
              : 'No mentor applications awaiting review'}
          </p>
        </div>

        {/* Empty State */}
        {pendingMentors.length === 0 ? (
          <div className="bg-white rounded-xl border-2 border-dashed border-gray-300 p-12 text-center">
            <div className="max-w-md mx-auto">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No Mentor Applications Awaiting Review
              </h3>
              <p className="text-gray-600 mb-6">
                All mentor applications have been reviewed. New applications will appear here for your review.
              </p>
              <Link
                to="/admin"
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                Return to Dashboard
              </Link>
            </div>
          </div>
        ) : (
          /* Mentors Table */
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Discipline</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Area of Study</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Location</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Applied</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {pendingMentors.map((mentor) => (
                    <tr key={mentor.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-medium text-gray-900">{mentor.name}</p>
                          <p className="text-sm text-gray-600">{mentor.email}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">{mentor.discipline}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">{mentor.areaOfStudy}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1 text-sm text-gray-600">
                          <MapPin className="w-4 h-4" />
                          {mentor.location}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {new Date(mentor.applicationDate).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setSelectedMentor(mentor)}
                            className="p-2 hover:bg-blue-100 rounded-lg transition-colors"
                            title="View Profile"
                          >
                            <Eye className="w-4 h-4 text-blue-600" />
                          </button>
                          <button
                            onClick={() => handleApprove(mentor)}
                            className="p-2 hover:bg-green-100 rounded-lg transition-colors"
                            title="Approve"
                          >
                            <CheckCircle className="w-4 h-4 text-green-600" />
                          </button>
                          <button
                            onClick={() => handleRejectClick(mentor)}
                            className="p-2 hover:bg-red-100 rounded-lg transition-colors"
                            title="Reject"
                          >
                            <XCircle className="w-4 h-4 text-red-600" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Profile Drawer */}
        {selectedMentor && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-end" onClick={() => setSelectedMentor(null)}>
            <div 
              className="bg-white w-full max-w-2xl h-full overflow-y-auto shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between z-10">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Mentor Application Review</h2>
                  <p className="text-sm text-gray-600">Review details before approving or rejecting</p>
                </div>
                <button
                  onClick={() => setSelectedMentor(null)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-6">
                {/* Basic Info */}
                <div>
                  <div className="w-20 h-20 bg-blue-200 rounded-full flex items-center justify-center text-3xl font-semibold text-blue-700 mb-4">
                    {selectedMentor.name.split(' ').map((n: string) => n[0]).join('')}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">{selectedMentor.name}</h3>
                  <p className="text-gray-600 mt-1">{selectedMentor.email}</p>
                  <div className="flex items-center gap-2 mt-2 text-gray-600">
                    <MapPin className="w-4 h-4" />
                    <span>{selectedMentor.location}</span>
                  </div>
                </div>

                {/* Academic Background */}
                <div className="border-t border-gray-200 pt-6">
                  <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-blue-600" />
                    Academic Background
                  </h4>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                    <div>
                      <p className="text-sm text-gray-600">Institution</p>
                      <p className="font-medium text-gray-900">{selectedMentor.institution}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Discipline</p>
                      <p className="font-medium text-gray-900">{selectedMentor.discipline}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Area of Study</p>
                      <p className="font-medium text-gray-900">{selectedMentor.areaOfStudy}</p>
                    </div>
                  </div>
                </div>

                {/* Experience */}
                <div className="border-t border-gray-200 pt-6">
                  <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <Briefcase className="w-5 h-5 text-purple-600" />
                    Mentoring Experience
                  </h4>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                    <div>
                      <p className="text-sm text-gray-600">Years of Experience</p>
                      <p className="font-medium text-gray-900">{selectedMentor.experience}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Previous Mentoring Experience</p>
                      <p className="text-gray-900 leading-relaxed">{selectedMentor.previousMentoring}</p>
                    </div>
                  </div>
                </div>

                {/* Availability */}
                <div className="border-t border-gray-200 pt-6">
                  <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-amber-600" />
                    Availability
                  </h4>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-gray-900">{selectedMentor.availability}</p>
                  </div>
                </div>

                {/* Motivation */}
                <div className="border-t border-gray-200 pt-6">
                  <h4 className="font-semibold text-gray-900 mb-4">Motivation Statement</h4>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-gray-900 leading-relaxed">{selectedMentor.motivation}</p>
                  </div>
                </div>

                {/* CV */}
                <div className="border-t border-gray-200 pt-6">
                  <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-green-600" />
                    CV / Resume
                  </h4>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                          <FileText className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{selectedMentor.cv}</p>
                          <p className="text-xs text-gray-500">PDF Document</p>
                        </div>
                      </div>
                      <button className="p-2 hover:bg-white rounded-lg transition-colors">
                        <Download className="w-5 h-5 text-gray-600" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="sticky bottom-0 bg-white border-t border-gray-200 pt-6 pb-2 -mx-6 px-6 space-y-3">
                  <button
                    onClick={() => handleApprove(selectedMentor)}
                    className="w-full px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold flex items-center justify-center gap-2"
                  >
                    <CheckCircle className="w-5 h-5" />
                    Approve Mentor
                  </button>
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleRejectClick(selectedMentor)}
                      className="flex-1 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-semibold flex items-center justify-center gap-2"
                    >
                      <XCircle className="w-5 h-5" />
                      Reject
                    </button>
                    <button
                      onClick={() => setSelectedMentor(null)}
                      className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-semibold"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Reject Confirmation Modal */}
        {showRejectModal && mentorToReject && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <AlertCircle className="w-8 h-8 text-red-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Reject Application</h2>
                <p className="text-gray-600">
                  Are you sure you want to reject {mentorToReject.name}'s mentor application?
                </p>
                <p className="text-sm text-gray-500 mt-2">
                  This action cannot be undone. Please provide a reason for rejection:
                </p>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Rejection Reason (Optional)
                </label>
                <textarea
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 resize-none"
                  rows={4}
                  placeholder="Enter reason for rejection..."
                />
              </div>

              <div className="space-y-3">
                <button
                  onClick={confirmReject}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-semibold"
                >
                  <XCircle className="w-5 h-5" />
                  Confirm Rejection
                </button>
                <button
                  onClick={() => {
                    setShowRejectModal(false);
                    setMentorToReject(null);
                    setRejectionReason('');
                  }}
                  className="w-full px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-semibold"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Success Toast */}
        {showSuccessToast && (
          <div className="fixed bottom-6 right-6 z-50 bg-white rounded-xl shadow-2xl border-2 border-green-500 p-6 max-w-md animate-slide-up">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 mb-1">Mentor Approved Successfully!</h3>
                <p className="text-sm text-gray-600 mb-4">
                  {approvedMentorName} has been approved and is now eligible for the AI matching pool.
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={handleGoToMatching}
                    className="flex items-center gap-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                  >
                    <GitMerge className="w-4 h-4" />
                    Go to AI Matching
                  </button>
                </div>
              </div>
              <button
                onClick={() => setShowSuccessToast(false)}
                className="p-1 hover:bg-gray-100 rounded transition-colors"
              >
                <X className="w-5 h-5 text-gray-400" />
              </button>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes slide-up {
          from {
            transform: translateY(100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
      `}</style>
    </AdminLayout>
  );
}