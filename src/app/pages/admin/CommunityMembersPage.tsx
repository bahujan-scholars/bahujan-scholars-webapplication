import { AdminLayout } from '@/app/components/AdminLayout';
import { useState } from 'react';
import { 
  Eye, Search, Filter, MoreVertical, X, MapPin, Calendar, 
  GraduationCap, Users, Mail, BookOpen, TrendingUp, Download,
  MessageSquare, UserPlus, AlertCircle, CheckCircle, Info,
  Send, Trash2
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CommunityMembersPage() {
  const [selectedMember, setSelectedMember] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showActionMenu, setShowActionMenu] = useState<number | null>(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [messageRecipient, setMessageRecipient] = useState<any>(null);
  const [messageText, setMessageText] = useState('');
  const [showRemoveModal, setShowRemoveModal] = useState(false);
  const [memberToRemove, setMemberToRemove] = useState<any>(null);
  const [removalReason, setRemovalReason] = useState('');
  const [removalReasonOther, setRemovalReasonOther] = useState('');

  const [communityMembers, setCommunityMembers] = useState([
    {
      id: 1,
      name: 'Kavita Desai',
      email: 'kavita.desai@student.edu',
      academicLevel: 'Masters Student',
      fieldOfInterest: 'Computer Science',
      location: 'Mumbai, India',
      institution: 'University of Mumbai',
      joinedDate: '2024-01-15',
      mentorshipStatus: 'Community Only',
      lastLogin: '2024-01-23',
      eventsAttended: 5,
      groupSessions: 3,
      resourcesDownloaded: 12,
      applicationStatus: 'Not Applied'
    },
    {
      id: 2,
      name: 'Arjun Patel',
      email: 'arjun.patel@college.edu',
      academicLevel: 'Undergraduate',
      fieldOfInterest: 'Biology',
      location: 'Pune, India',
      institution: 'Fergusson College',
      joinedDate: '2024-01-10',
      mentorshipStatus: 'Applied for Mentee',
      lastLogin: '2024-01-22',
      eventsAttended: 8,
      groupSessions: 5,
      resourcesDownloaded: 18,
      applicationStatus: 'Pending',
      applicationDate: '2024-01-20'
    },
    {
      id: 3,
      name: 'Dr. Meera Singh',
      email: 'meera.singh@university.edu',
      academicLevel: 'PhD',
      fieldOfInterest: 'Social Sciences',
      location: 'Delhi, India',
      institution: 'Delhi University',
      joinedDate: '2024-01-08',
      mentorshipStatus: 'Applied for Mentor',
      lastLogin: '2024-01-23',
      eventsAttended: 12,
      groupSessions: 8,
      resourcesDownloaded: 25,
      applicationStatus: 'Pending',
      applicationDate: '2024-01-18'
    },
    {
      id: 4,
      name: 'Ravi Kumar',
      email: 'ravi.kumar@tech.edu',
      academicLevel: 'Masters Student',
      fieldOfInterest: 'Engineering',
      location: 'Bangalore, India',
      institution: 'IIT Bangalore',
      joinedDate: '2023-12-20',
      mentorshipStatus: 'Community Only',
      lastLogin: '2024-01-20',
      eventsAttended: 15,
      groupSessions: 10,
      resourcesDownloaded: 30,
      applicationStatus: 'Not Applied'
    },
    {
      id: 5,
      name: 'Sneha Reddy',
      email: 'sneha.reddy@student.edu',
      academicLevel: 'Undergraduate',
      fieldOfInterest: 'Mathematics',
      location: 'Hyderabad, India',
      institution: 'Osmania University',
      joinedDate: '2024-01-12',
      mentorshipStatus: 'Community Only',
      lastLogin: '2024-01-21',
      eventsAttended: 3,
      groupSessions: 2,
      resourcesDownloaded: 8,
      applicationStatus: 'Not Applied'
    }
  ]);

  const messageTemplates = {
    mentee: "Hello! We noticed your active participation in our community. We'd like to invite you to apply as a mentee in our one-on-one mentoring program. This program pairs you with an experienced mentor who can guide you through your academic journey.\n\nPlease visit the Mentorship Application page to get started.",
    mentor: "Hello! Based on your experience and engagement with our community, we'd like to invite you to apply as a mentor in our program. Your expertise could make a significant impact in supporting emerging scholars.\n\nPlease visit the Mentor Application page to learn more."
  };

  const getStatusBadgeStyle = (status: string) => {
    switch (status) {
      case 'Community Only':
        return 'bg-gray-100 text-gray-700';
      case 'Applied for Mentee':
        return 'bg-blue-100 text-blue-700';
      case 'Applied for Mentor':
        return 'bg-purple-100 text-purple-700';
      case 'Approved Mentee':
        return 'bg-green-100 text-green-700';
      case 'Approved Mentor':
        return 'bg-green-100 text-green-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const filteredMembers = communityMembers.filter(member => {
    const matchesSearch = 
      member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.email.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = 
      filterStatus === 'all' ||
      (filterStatus === 'community-only' && member.mentorshipStatus === 'Community Only') ||
      (filterStatus === 'applied-mentee' && member.mentorshipStatus === 'Applied for Mentee') ||
      (filterStatus === 'applied-mentor' && member.mentorshipStatus === 'Applied for Mentor');

    return matchesSearch && matchesFilter;
  });

  const handleOpenMessageModal = (member: any) => {
    setMessageRecipient(member);
    setShowMessageModal(true);
    setShowActionMenu(null);
    setSelectedMember(null);
  };

  const handleSendMessage = () => {
    if (!messageText.trim()) {
      alert('Please enter a message');
      return;
    }
    
    setToastMessage(`Message sent to ${messageRecipient.name}`);
    setShowToast(true);
    setShowMessageModal(false);
    setMessageRecipient(null);
    setMessageText('');
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleUseTemplate = (template: string) => {
    setMessageText(template);
  };

  const handleInviteToApply = (member: any, role: string) => {
    setToastMessage(`Invitation sent to ${member.name} to apply as ${role}`);
    setShowToast(true);
    setShowActionMenu(null);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleOpenRemoveModal = (member: any) => {
    setMemberToRemove(member);
    setShowRemoveModal(true);
    setShowActionMenu(null);
  };

  const handleRemoveMember = () => {
    if (!removalReason && !removalReasonOther) {
      alert('Please select a reason for removal');
      return;
    }

    const reason = removalReason === 'other' ? removalReasonOther : removalReason;
    setToastMessage(`Removed ${memberToRemove.name} from community for: ${reason}`);
    setShowToast(true);
    setShowRemoveModal(false);
    setMemberToRemove(null);
    setRemovalReason('');
    setRemovalReasonOther('');

    // Remove member from the list
    setCommunityMembers(prevMembers => prevMembers.filter(m => m.id !== memberToRemove.id));
    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
            <Link to="/admin" className="hover:text-blue-600">Dashboard</Link>
            <span>/</span>
            <span className="text-gray-900">Community Members</span>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Community Members</h1>
            <p className="text-gray-600 mt-2">
              Registered users with community access only. These users can apply to become mentors or mentees.
            </p>
          </div>
        </div>

        {/* Info Banner */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6 flex items-start gap-3">
          <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm text-blue-900">
              <strong>Community Members</strong> can explore events and resources. Admins can invite them to apply for mentoring or approve role upgrades.
            </p>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
          <div className="flex items-center gap-4">
            <div className="flex-1 relative">
              <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name or email..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div className="relative">
              <Filter className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 appearance-none bg-white min-w-[200px]"
              >
                <option value="all">All Members</option>
                <option value="community-only">Community Only</option>
                <option value="applied-mentee">Applied for Mentee</option>
                <option value="applied-mentor">Applied for Mentor</option>
              </select>
            </div>
            <div className="text-sm text-gray-600 whitespace-nowrap">
              <span className="font-semibold">{filteredMembers.length}</span> members
            </div>
          </div>
        </div>

        {/* Empty State */}
        {filteredMembers.length === 0 ? (
          <div className="bg-white rounded-xl border-2 border-dashed border-gray-300 p-12 text-center">
            <div className="max-w-md mx-auto">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {searchQuery || filterStatus !== 'all' 
                  ? 'No Members Found' 
                  : 'No Community Members Yet'}
              </h3>
              <p className="text-gray-600 mb-6">
                {searchQuery || filterStatus !== 'all'
                  ? 'Try adjusting your search or filters'
                  : 'New users will appear here once they sign up for community access.'}
              </p>
              {(searchQuery || filterStatus !== 'all') && (
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setFilterStatus('all');
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  Clear Filters
                </button>
              )}
            </div>
          </div>
        ) : (
          /* Members Table */
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Academic Level</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Field of Interest</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Location</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Joined Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Mentorship Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredMembers.map((member) => (
                    <tr key={member.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-medium text-gray-900">{member.name}</p>
                          <p className="text-sm text-gray-600">{member.email}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">{member.academicLevel}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">{member.fieldOfInterest}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1 text-sm text-gray-600">
                          <MapPin className="w-4 h-4" />
                          {member.location}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {new Date(member.joinedDate).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusBadgeStyle(member.mentorshipStatus)}`}>
                          {member.mentorshipStatus}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setSelectedMember(member)}
                            className="p-2 hover:bg-blue-100 rounded-lg transition-colors"
                            title="View Profile"
                          >
                            <Eye className="w-4 h-4 text-blue-600" />
                          </button>
                          <button
                            onClick={() => handleOpenMessageModal(member)}
                            className="p-2 hover:bg-green-100 rounded-lg transition-colors"
                            title="Send Message"
                          >
                            <MessageSquare className="w-4 h-4 text-green-600" />
                          </button>
                          <div className="relative">
                            <button
                              onClick={() => setShowActionMenu(showActionMenu === member.id ? null : member.id)}
                              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                              title="More actions"
                            >
                              <MoreVertical className="w-4 h-4 text-gray-600" />
                            </button>
                            
                            {/* Action Menu Dropdown */}
                            {showActionMenu === member.id && (
                              <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 z-10">
                                <div className="py-1">
                                  <button
                                    onClick={() => {
                                      handleInviteToApply(member, 'Mentee');
                                    }}
                                    className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                                  >
                                    <UserPlus className="w-4 h-4" />
                                    Invite to Apply as Mentee
                                  </button>
                                  <button
                                    onClick={() => {
                                      handleInviteToApply(member, 'Mentor');
                                    }}
                                    className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                                  >
                                    <UserPlus className="w-4 h-4" />
                                    Invite to Apply as Mentor
                                  </button>
                                  {member.applicationStatus === 'Pending' && (
                                    <Link
                                      to={member.mentorshipStatus.includes('Mentee') ? '/admin/pending-mentees' : '/admin/pending-mentors'}
                                      className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                                    >
                                      <BookOpen className="w-4 h-4" />
                                      View Application
                                    </Link>
                                  )}
                                  <div className="border-t border-gray-200 my-1"></div>
                                  <button
                                    onClick={() => handleOpenRemoveModal(member)}
                                    className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                    Remove from Community
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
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
        {selectedMember && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-end" onClick={() => setSelectedMember(null)}>
            <div 
              className="bg-white w-full max-w-2xl h-full overflow-y-auto shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between z-10">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Community Member Profile</h2>
                  <p className="text-sm text-gray-600">View member details and platform activity</p>
                </div>
                <button
                  onClick={() => setSelectedMember(null)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-6">
                {/* Basic Info */}
                <div>
                  <div className="w-20 h-20 bg-blue-200 rounded-full flex items-center justify-center text-3xl font-semibold text-blue-700 mb-4">
                    {selectedMember.name.split(' ').map((n: string) => n[0]).join('')}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">{selectedMember.name}</h3>
                  <p className="text-gray-600 mt-1">{selectedMember.email}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusBadgeStyle(selectedMember.mentorshipStatus)}`}>
                      {selectedMember.mentorshipStatus}
                    </span>
                  </div>
                </div>

                {/* Basic Info Section */}
                <div className="border-t border-gray-200 pt-6">
                  <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <Users className="w-5 h-5 text-blue-600" />
                    Basic Information
                  </h4>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-600">Academic Level</p>
                        <p className="font-medium text-gray-900">{selectedMember.academicLevel}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Field of Interest</p>
                        <p className="font-medium text-gray-900">{selectedMember.fieldOfInterest}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Institution</p>
                        <p className="font-medium text-gray-900">{selectedMember.institution}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Location</p>
                        <p className="font-medium text-gray-900">{selectedMember.location}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Platform Activity */}
                <div className="border-t border-gray-200 pt-6">
                  <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                    Platform Activity
                  </h4>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-gray-700">
                        <Calendar className="w-4 h-4" />
                        <span className="text-sm">Last Active</span>
                      </div>
                      <span className="text-sm font-medium text-gray-900">
                        {new Date(selectedMember.lastLogin).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-gray-700">
                        <Users className="w-4 h-4" />
                        <span className="text-sm">Events Attended</span>
                      </div>
                      <span className="text-sm font-medium text-gray-900">{selectedMember.eventsAttended}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-gray-700">
                        <Download className="w-4 h-4" />
                        <span className="text-sm">Resources Downloaded</span>
                      </div>
                      <span className="text-sm font-medium text-gray-900">{selectedMember.resourcesDownloaded}</span>
                    </div>
                  </div>
                </div>

                {/* Mentorship Section */}
                <div className="border-t border-gray-200 pt-6">
                  <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-purple-600" />
                    Mentorship Status
                  </h4>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                    <div>
                      <p className="text-sm text-gray-600 mb-2">Current Status</p>
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusBadgeStyle(selectedMember.mentorshipStatus)}`}>
                        {selectedMember.mentorshipStatus}
                      </span>
                    </div>
                    {selectedMember.applicationDate && (
                      <div>
                        <p className="text-sm text-gray-600">Application Date</p>
                        <p className="font-medium text-gray-900">
                          {new Date(selectedMember.applicationDate).toLocaleDateString()}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="sticky bottom-0 bg-white border-t border-gray-200 pt-6 pb-2 -mx-6 px-6 space-y-3">
                  <button
                    onClick={() => handleOpenMessageModal(selectedMember)}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                  >
                    <MessageSquare className="w-5 h-5" />
                    Send Message
                  </button>
                  <button
                    onClick={() => setSelectedMember(null)}
                    className="w-full px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-semibold"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Message Modal */}
        {showMessageModal && messageRecipient && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-6">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Message Community Member</h2>
                <p className="text-gray-600">Send a direct message to this community member</p>
              </div>

              <div className="space-y-4">
                {/* Recipient */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">To</label>
                  <div className="px-4 py-3 bg-gray-50 rounded-lg border border-gray-200">
                    <p className="font-medium text-gray-900">{messageRecipient.name}</p>
                    <p className="text-sm text-gray-600">{messageRecipient.email}</p>
                  </div>
                </div>

                {/* Quick Templates */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Quick Templates (Optional)</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => handleUseTemplate(messageTemplates.mentee)}
                      className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium text-gray-700"
                    >
                      Invite as Mentee
                    </button>
                    <button
                      onClick={() => handleUseTemplate(messageTemplates.mentor)}
                      className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium text-gray-700"
                    >
                      Invite as Mentor
                    </button>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <textarea
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    rows={8}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                    placeholder="Type your message here..."
                  />
                </div>
              </div>

              {/* Actions */}
              <div className="mt-6 flex gap-3">
                <button
                  onClick={handleSendMessage}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                >
                  <Send className="w-5 h-5" />
                  Send Message
                </button>
                <button
                  onClick={() => {
                    setShowMessageModal(false);
                    setMessageRecipient(null);
                    setMessageText('');
                  }}
                  className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-semibold"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Remove Member Modal */}
        {showRemoveModal && memberToRemove && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-6">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Remove Community Member</h2>
                <p className="text-gray-600">Are you sure you want to remove this community member?</p>
              </div>

              <div className="space-y-4">
                {/* Recipient */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Member</label>
                  <div className="px-4 py-3 bg-gray-50 rounded-lg border border-gray-200">
                    <p className="font-medium text-gray-900">{memberToRemove.name}</p>
                    <p className="text-sm text-gray-600">{memberToRemove.email}</p>
                  </div>
                </div>

                {/* Removal Reason */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Reason for Removal</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setRemovalReason('inactivity')}
                      className={`px-4 py-2 border ${removalReason === 'inactivity' ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-gray-300'} rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium`}
                    >
                      Inactivity
                    </button>
                    <button
                      onClick={() => setRemovalReason('policy_violation')}
                      className={`px-4 py-2 border ${removalReason === 'policy_violation' ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-gray-300'} rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium`}
                    >
                      Policy Violation
                    </button>
                    <button
                      onClick={() => setRemovalReason('other')}
                      className={`px-4 py-2 border ${removalReason === 'other' ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-gray-300'} rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium`}
                    >
                      Other
                    </button>
                  </div>
                </div>

                {/* Other Reason Input */}
                {removalReason === 'other' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Specify Reason</label>
                    <input
                      type="text"
                      value={removalReasonOther}
                      onChange={(e) => setRemovalReasonOther(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Enter reason for removal..."
                    />
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="mt-6 flex gap-3">
                <button
                  onClick={handleRemoveMember}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-semibold"
                >
                  <Trash2 className="w-5 h-5" />
                  Remove Member
                </button>
                <button
                  onClick={() => {
                    setShowRemoveModal(false);
                    setMemberToRemove(null);
                    setRemovalReason('');
                    setRemovalReasonOther('');
                  }}
                  className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-semibold"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Toast Notification */}
        {showToast && (
          <div className="fixed bottom-6 right-6 z-50 bg-white rounded-xl shadow-2xl border-2 border-green-500 p-4 max-w-md animate-slide-up">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-900">{toastMessage}</p>
              </div>
              <button
                onClick={() => setShowToast(false)}
                className="p-1 hover:bg-gray-100 rounded transition-colors"
              >
                <X className="w-4 h-4 text-gray-400" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Click outside to close action menu */}
      {showActionMenu !== null && (
        <div 
          className="fixed inset-0 z-0" 
          onClick={() => setShowActionMenu(null)}
        />
      )}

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