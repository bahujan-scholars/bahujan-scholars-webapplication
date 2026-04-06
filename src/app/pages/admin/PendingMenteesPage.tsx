import { AdminLayout } from '@/app/components/AdminLayout';
import { useState, useEffect } from 'react';
import { Eye, CheckCircle, XCircle, MapPin, GraduationCap, Target, X, Download, FileText, GitMerge, AlertCircle, BookOpen } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { adminAPI } from '@/app/utils/api';
import { toast } from 'sonner';

export default function PendingMenteesPage() {
  const navigate = useNavigate();
  const [selectedMentee, setSelectedMentee] = useState<any>(null);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [menteeToReject, setMenteeToReject] = useState<any>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [approvedMenteeName, setApprovedMenteeName] = useState('');
  const [pendingMentees, setPendingMentees] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch pending mentees from API
  useEffect(() => {
    const fetchPendingMentees = async () => {
      try {
        const response = await adminAPI.getPendingMentees();
        if (response.success) {
          // Transform data to match component structure
          const transformedMentees = response.mentees.map((mentee: any) => ({
            id: mentee.id,
            name: mentee.name,
            email: mentee.email,
            discipline: mentee.mentee_profiles?.[0]?.discipline || 'N/A',
            areaOfStudy: mentee.mentee_profiles?.[0]?.area_of_study || 'N/A',
            location: mentee.mentee_profiles?.[0]?.location || 'N/A',
            educationLevel: mentee.mentee_profiles?.[0]?.education_level || 'N/A',
            applicationDate: new Date(mentee.created_at).toLocaleDateString(),
            institution: mentee.mentee_profiles?.[0]?.institution || 'N/A',
            careerGoals: mentee.mentee_profiles?.[0]?.career_goals || 'N/A',
            mentorshipNeeds: mentee.mentee_profiles?.[0]?.mentorship_needs || 'N/A',
            motivation: mentee.mentee_profiles?.[0]?.motivation || 'N/A',
            cv: mentee.mentee_profiles?.[0]?.cv_url || '',
            documents: mentee.mentee_profiles?.[0]?.documents || []
          }));
          setPendingMentees(transformedMentees);
        }
      } catch (error) {
        console.error('Error fetching pending mentees:', error);
        toast.error('Failed to load pending mentees');
      } finally {
        setLoading(false);
      }
    };

    fetchPendingMentees();
  }, []);

  const handleApprove = async (mentee: any) => {
    try {
      const response = await adminAPI.approveMentee(mentee.id);
      if (response.success) {
        // Remove mentee from pending list
        setPendingMentees(prev => prev.filter(m => m.id !== mentee.id));
        
        // Close drawer if open
        setSelectedMentee(null);
        
        // Show success toast
        setApprovedMenteeName(mentee.name);
        setShowSuccessToast(true);
        toast.success(`${mentee.name} has been approved as a scholar!`);
        
        // Auto-hide toast after 6 seconds
        setTimeout(() => {
          setShowSuccessToast(false);
        }, 6000);
      }
    } catch (error) {
      console.error('Error approving mentee:', error);
      toast.error('Failed to approve mentee. Please try again.');
    }
  };

  const handleRejectClick = (mentee: any) => {
    setMenteeToReject(mentee);
    setShowRejectModal(true);
  };

  const confirmReject = async () => {
    if (!menteeToReject) return;
    
    try {
      const response = await adminAPI.rejectMentee(menteeToReject.id, rejectionReason);
      if (response.success) {
        // Remove mentee from pending list
        setPendingMentees(prev => prev.filter(m => m.id !== menteeToReject.id));
        
        // Close modals
        setShowRejectModal(false);
        setSelectedMentee(null);
        setMenteeToReject(null);
        setRejectionReason('');
        
        toast.success(`Application rejected`);
      }
    } catch (error) {
      console.error('Error rejecting mentee:', error);
      toast.error('Failed to reject application. Please try again.');
    }
  };

  const handleGoToMatching = () => {
    setShowSuccessToast(false);
    navigate('/admin/matching-system');
  };

  const handleApproveNext = () => {
    setShowSuccessToast(false);
    // Stay on page to approve next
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
            <span className="text-gray-900">Pending Mentee Applications</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Pending Mentee Applications</h1>
          <p className="text-gray-600 mt-2">
            {pendingMentees.length > 0 
              ? `${pendingMentees.length} applications awaiting review`
              : 'No mentee applications awaiting review'}
          </p>
        </div>

        {/* Empty State */}
        {pendingMentees.length === 0 ? (
          <div className="bg-white rounded-xl border-2 border-dashed border-gray-300 p-12 text-center">
            <div className="max-w-md mx-auto">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No Mentee Applications Awaiting Review
              </h3>
              <p className="text-gray-600 mb-6">
                All mentee applications have been reviewed. New applications will appear here for your review.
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
          /* Mentees Table */
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Discipline</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Education Level</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Location</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Applied</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {pendingMentees.map((mentee) => (
                    <tr key={mentee.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-medium text-gray-900">{mentee.name}</p>
                          <p className="text-sm text-gray-600">{mentee.email}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">{mentee.discipline}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">{mentee.educationLevel}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1 text-sm text-gray-600">
                          <MapPin className="w-4 h-4" />
                          {mentee.location}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {mentee.applicationDate}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setSelectedMentee(mentee)}
                            className="p-2 hover:bg-blue-100 rounded-lg transition-colors"
                            title="View Profile"
                          >
                            <Eye className="w-4 h-4 text-blue-600" />
                          </button>
                          <button
                            onClick={() => handleApprove(mentee)}
                            className="p-2 hover:bg-green-100 rounded-lg transition-colors"
                            title="Approve"
                          >
                            <CheckCircle className="w-4 h-4 text-green-600" />
                          </button>
                          <button
                            onClick={() => handleRejectClick(mentee)}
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
        {selectedMentee && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-end" onClick={() => setSelectedMentee(null)}>
            <div 
              className="bg-white w-full max-w-2xl h-full overflow-y-auto shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between z-10">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Mentee Application Review</h2>
                  <p className="text-sm text-gray-600">Review details before approving or rejecting</p>
                </div>
                <button
                  onClick={() => setSelectedMentee(null)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-6">
                {/* Basic Info */}
                <div>
                  <div className="w-20 h-20 bg-purple-200 rounded-full flex items-center justify-center text-3xl font-semibold text-purple-700 mb-4">
                    {selectedMentee.name.split(' ').map((n: string) => n[0]).join('')}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">{selectedMentee.name}</h3>
                  <p className="text-gray-600 mt-1">{selectedMentee.email}</p>
                  <div className="flex items-center gap-2 mt-2 text-gray-600">
                    <MapPin className="w-4 h-4" />
                    <span>{selectedMentee.location}</span>
                  </div>
                </div>

                {/* Academic Background */}
                <div className="border-t border-gray-200 pt-6">
                  <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-purple-600" />
                    Academic Background
                  </h4>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                    <div>
                      <p className="text-sm text-gray-600">Institution</p>
                      <p className="font-medium text-gray-900">{selectedMentee.institution}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Current Education Level</p>
                      <p className="font-medium text-gray-900">{selectedMentee.educationLevel}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Discipline</p>
                      <p className="font-medium text-gray-900">{selectedMentee.discipline}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Area of Study</p>
                      <p className="font-medium text-gray-900">{selectedMentee.areaOfStudy}</p>
                    </div>
                  </div>
                </div>

                {/* Career Goals */}
                <div className="border-t border-gray-200 pt-6">
                  <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <Target className="w-5 h-5 text-blue-600" />
                    Career Goals
                  </h4>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-gray-900 leading-relaxed">{selectedMentee.careerGoals}</p>
                  </div>
                </div>

                {/* Mentorship Needs */}
                <div className="border-t border-gray-200 pt-6">
                  <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-green-600" />
                    Mentorship Needs
                  </h4>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-gray-900 leading-relaxed whitespace-pre-line">{selectedMentee.mentorshipNeeds}</p>
                  </div>
                </div>

                {/* Motivation */}
                <div className="border-t border-gray-200 pt-6">
                  <h4 className="font-semibold text-gray-900 mb-4">Motivation Statement</h4>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-gray-900 leading-relaxed">{selectedMentee.motivation}</p>
                  </div>
                </div>

                {/* Documents */}
                <div className="border-t border-gray-200 pt-6">
                  <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-amber-600" />
                    Uploaded Documents
                  </h4>
                  <div className="space-y-3">
                    {/* CV */}
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                            <FileText className="w-5 h-5 text-purple-600" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{selectedMentee.cv}</p>
                            <p className="text-xs text-gray-500">Curriculum Vitae</p>
                          </div>
                        </div>
                        <button className="p-2 hover:bg-white rounded-lg transition-colors">
                          <Download className="w-5 h-5 text-gray-600" />
                        </button>
                      </div>
                    </div>
                    
                    {/* Additional Documents */}
                    {selectedMentee.documents && selectedMentee.documents.map((doc: string, idx: number) => (
                      <div key={idx} className="bg-gray-50 rounded-lg p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                              <FileText className="w-5 h-5 text-blue-600" />
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">{doc}</p>
                              <p className="text-xs text-gray-500">Supporting Document</p>
                            </div>
                          </div>
                          <button className="p-2 hover:bg-white rounded-lg transition-colors">
                            <Download className="w-5 h-5 text-gray-600" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="sticky bottom-0 bg-white border-t border-gray-200 pt-6 pb-2 -mx-6 px-6 space-y-3">
                  <button
                    onClick={() => handleApprove(selectedMentee)}
                    className="w-full px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold flex items-center justify-center gap-2"
                  >
                    <CheckCircle className="w-5 h-5" />
                    Approve Mentee
                  </button>
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleRejectClick(selectedMentee)}
                      className="flex-1 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-semibold flex items-center justify-center gap-2"
                    >
                      <XCircle className="w-5 h-5" />
                      Reject
                    </button>
                    <button
                      onClick={() => setSelectedMentee(null)}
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
        {showRejectModal && menteeToReject && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <AlertCircle className="w-8 h-8 text-red-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Reject Application</h2>
                <p className="text-gray-600">
                  Are you sure you want to reject {menteeToReject.name}'s mentee application?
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
                    setMenteeToReject(null);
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
                <h3 className="font-semibold text-gray-900 mb-1">Mentee Approved Successfully!</h3>
                <p className="text-sm text-gray-600 mb-1">
                  {approvedMenteeName} has been approved.
                </p>
                <p className="text-sm text-gray-600 mb-4">
                  <strong>Status:</strong> Approved – Awaiting Match<br/>
                  This mentee is now eligible for mentor matching.
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={handleGoToMatching}
                    className="flex items-center gap-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                  >
                    <GitMerge className="w-4 h-4" />
                    Go to AI Matching
                  </button>
                  <button
                    onClick={handleApproveNext}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
                  >
                    Approve Next Mentee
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