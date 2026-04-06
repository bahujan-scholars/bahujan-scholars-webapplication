import { AdminLayout } from '@/app/components/AdminLayout';
import { useState } from 'react';
import { 
  Users, UserCheck, UserX, AlertTriangle, Eye, MessageSquare, 
  RefreshCw, Flag, X, CheckCircle, AlertCircle
} from 'lucide-react';

interface Mentee {
  id: string;
  name: string;
  email: string;
  institution: string;
  academicStage: 'UG' | 'Masters' | 'PhD';
  discipline: string;
  assignedMentor: string | null;
  assignedMentorId: string | null;
  progress: number;
  status: 'unmatched' | 'active' | 'needs-attention' | 'at-risk';
  lastActivity: string;
  country: string;
}

interface MentorOption {
  id: string;
  name: string;
  discipline: string;
  currentMentees: number;
  maxCapacity: number;
  isActive: boolean;
  isCompatible: boolean;
}

export default function MenteesManagementPage() {
  const [filterStage, setFilterStage] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterDiscipline, setFilterDiscipline] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [showProfileDrawer, setShowProfileDrawer] = useState(false);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [showFlagModal, setShowFlagModal] = useState(false);
  
  const [selectedMentee, setSelectedMentee] = useState<Mentee | null>(null);
  const [messageText, setMessageText] = useState('');
  const [selectedMentor, setSelectedMentor] = useState('');
  const [flagReason, setFlagReason] = useState('');
  
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState<'success' | 'error'>('success');

  const [mentees, setMentees] = useState<Mentee[]>([
    {
      id: '1',
      name: 'Amit Singh',
      email: 'amit.singh@university.edu',
      institution: 'IIT Delhi',
      academicStage: 'PhD',
      discipline: 'Computer Science',
      assignedMentor: 'Dr. Aisha Patel',
      assignedMentorId: '1',
      progress: 67,
      status: 'active',
      lastActivity: '2024-01-20',
      country: 'India'
    },
    {
      id: '2',
      name: 'Neha Desai',
      email: 'neha.desai@university.edu',
      institution: 'University of Mumbai',
      academicStage: 'Masters',
      discipline: 'Physics',
      assignedMentor: 'Prof. Rajesh Kumar',
      assignedMentorId: '2',
      progress: 83,
      status: 'active',
      lastActivity: '2024-01-18',
      country: 'India'
    },
    {
      id: '3',
      name: 'Rohan Verma',
      email: 'rohan.verma@university.edu',
      institution: 'Delhi University',
      academicStage: 'UG',
      discipline: 'Biology',
      assignedMentor: 'Dr. Priya Sharma',
      assignedMentorId: '3',
      progress: 25,
      status: 'needs-attention',
      lastActivity: '2024-01-08',
      country: 'India'
    },
    {
      id: '4',
      name: 'Anjali Rao',
      email: 'anjali.rao@university.edu',
      institution: 'Pune University',
      academicStage: 'PhD',
      discipline: 'Mathematics',
      assignedMentor: 'Dr. Vikram Mehta',
      assignedMentorId: '4',
      progress: 33,
      status: 'at-risk',
      lastActivity: '2023-12-10',
      country: 'India'
    },
    {
      id: '5',
      name: 'Pradeep Kumar',
      email: 'pradeep.kumar@university.edu',
      institution: 'Bangalore Institute',
      academicStage: 'Masters',
      discipline: 'Computer Science',
      assignedMentor: null,
      assignedMentorId: null,
      progress: 0,
      status: 'unmatched',
      lastActivity: '2024-01-15',
      country: 'India'
    }
  ]);

  const stats = {
    total: mentees.length,
    matched: mentees.filter(m => m.assignedMentor !== null).length,
    unmatched: mentees.filter(m => m.assignedMentor === null).length,
    atRisk: mentees.filter(m => m.status === 'at-risk').length
  };

  const filteredMentees = mentees.filter(m => {
    if (filterStage !== 'all' && m.academicStage !== filterStage) return false;
    if (filterStatus !== 'all' && m.status !== filterStatus) return false;
    if (filterDiscipline !== 'all' && m.discipline !== filterDiscipline) return false;
    if (searchQuery && !m.name.toLowerCase().includes(searchQuery.toLowerCase()) && 
        !m.email.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'unmatched': return 'bg-gray-100 text-gray-700 border-gray-200';
      case 'active': return 'bg-green-100 text-green-700 border-green-200';
      case 'needs-attention': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'at-risk': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const handleViewProfile = (mentee: Mentee) => {
    setSelectedMentee(mentee);
    setShowProfileDrawer(true);
  };

  const handleMessage = (mentee: Mentee) => {
    setSelectedMentee(mentee);
    setShowMessageModal(true);
  };

  const handleAssign = (mentee: Mentee) => {
    setSelectedMentee(mentee);
    setSelectedMentor(''); // Reset selection
    setShowAssignModal(true);
  };

  const handleFlag = (mentee: Mentee) => {
    setSelectedMentee(mentee);
    setShowFlagModal(true);
  };

  const showToastMessage = (message: string, type: 'success' | 'error' = 'success', duration: number = 5000) => {
    setToastMessage(message);
    setToastType(type);
    setShowToast(true);
    setTimeout(() => setShowToast(false), duration);
  };

  const handleSendMessage = () => {
    if (!messageText.trim()) return;
    showToastMessage(`Message sent to ${selectedMentee?.name}`);
    setShowMessageModal(false);
    setMessageText('');
  };

  const handleConfirmAssign = () => {
    if (!selectedMentor || !selectedMentee) return;
    
    // Find the selected mentor details
    const newMentor = availableMentors.find(m => m.id === selectedMentor);
    if (!newMentor) return;
    
    // VALIDATION 1: Check if mentor is active
    if (!newMentor.isActive) {
      showToastMessage('❌ Cannot assign disabled mentor. Please select an active mentor.', 'error');
      return;
    }
    
    // VALIDATION 2: Check mentor capacity
    if (newMentor.currentMentees >= newMentor.maxCapacity) {
      showToastMessage(`❌ Selected mentor is at full capacity (${newMentor.currentMentees}/${newMentor.maxCapacity}). Please choose another mentor.`, 'error');
      return;
    }
    
    // VALIDATION 3: Check discipline compatibility
    if (!newMentor.isCompatible) {
      showToastMessage(`❌ Mentor discipline (${newMentor.discipline}) does not match mentee requirements (${selectedMentee.discipline}).`, 'error');
      return;
    }
    
    const oldMentorId = selectedMentee.assignedMentorId;
    const oldMentorName = selectedMentee.assignedMentor;
    const isReassignment = oldMentorId !== null;
    
    // Step 1: Update mentee with new mentor instantly
    setMentees(prev => prev.map(mentee => 
      mentee.id === selectedMentee.id 
        ? { 
            ...mentee, 
            assignedMentor: newMentor.name,
            assignedMentorId: newMentor.id,
            status: mentee.status === 'unmatched' ? 'active' : mentee.status,
            lastActivity: new Date().toISOString().split('T')[0]
          }
        : mentee
    ));
    
    // Step 2: Close modal
    setShowAssignModal(false);
    
    // Step 3: Show detailed success toast
    const message = isReassignment 
      ? `✅ Mentor reassigned successfully!\n${selectedMentee.name} moved from ${oldMentorName} to ${newMentor.name}`
      : `✅ Mentor assigned successfully!\n${newMentor.name} is now mentoring ${selectedMentee.name}`;
    
    showToastMessage(message, 'success');
    
    // Step 4: Clear selection
    setSelectedMentor('');
    setSelectedMentee(null);
    
    // Step 5: Simulate backend operations (in production, these would be API calls)
    console.log('🔄 Backend Operations:');
    if (isReassignment) {
      console.log(`  • Old mentorship (${oldMentorName} → ${selectedMentee.name}) marked as ENDED (Reason: Admin Reassigned)`);
      console.log(`  • Old mentor capacity updated: capacity freed up`);
    }
    console.log(`  • New mentorship (${newMentor.name} → ${selectedMentee.name}) created as ACTIVE`);
    console.log(`  • New mentor capacity updated: ${newMentor.currentMentees}/${newMentor.maxCapacity} → ${newMentor.currentMentees + 1}/${newMentor.maxCapacity}`);
    console.log(`  • Active Mentorships list will auto-refresh`);
    console.log(`  • Progress Tracking updated to reflect new mentor`);
    console.log(`  • Notifications sent to: old mentor (if reassignment), new mentor, and mentee`);
  };

  const handleConfirmFlag = () => {
    if (!flagReason.trim()) return;
    showToastMessage('Mentee flagged for review successfully');
    setShowFlagModal(false);
    setFlagReason('');
  };

  const closeDrawers = () => {
    setShowProfileDrawer(false);
    setSelectedMentee(null);
  };

  // Mock available mentors with discipline matching
  const getAvailableMentors = (menteeDiscipline: string): MentorOption[] => {
    const allMentors = [
      { id: '1', name: 'Dr. Aisha Patel', discipline: 'Computer Science', currentMentees: 2, maxCapacity: 3, isActive: true },
      { id: '2', name: 'Prof. Rajesh Kumar', discipline: 'Physics', currentMentees: 3, maxCapacity: 3, isActive: true },
      { id: '3', name: 'Dr. Priya Sharma', discipline: 'Biology', currentMentees: 1, maxCapacity: 4, isActive: true },
      { id: '4', name: 'Dr. Vikram Mehta', discipline: 'Mathematics', currentMentees: 0, maxCapacity: 3, isActive: false }, // Disabled
      { id: '5', name: 'Prof. Suresh Iyer', discipline: 'Computer Science', currentMentees: 1, maxCapacity: 3, isActive: true }
    ];
    
    return allMentors.map(mentor => ({
      ...mentor,
      isCompatible: mentor.discipline === menteeDiscipline
    }));
  };

  const availableMentors = selectedMentee ? getAvailableMentors(selectedMentee.discipline) : [];

  // Filter to show compatible mentors first, then others
  const sortedMentors = [...availableMentors].sort((a, b) => {
    // Disabled mentors go last
    if (!a.isActive && b.isActive) return 1;
    if (a.isActive && !b.isActive) return -1;
    
    // Compatible mentors come first
    if (a.isCompatible && !b.isCompatible) return -1;
    if (!a.isCompatible && b.isCompatible) return 1;
    
    // Full capacity mentors go last
    const aFull = a.currentMentees >= a.maxCapacity;
    const bFull = b.currentMentees >= b.maxCapacity;
    if (!aFull && bFull) return -1;
    if (aFull && !bFull) return 1;
    
    return 0;
  });

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Mentees Management</h1>
          <p className="text-gray-600 mt-2">Track mentee progress, needs, and assignment status</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div className="bg-white rounded-xl p-6 border-2 border-blue-200">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">Total Mentees</h3>
              <Users className="w-5 h-5 text-blue-600" />
            </div>
            <p className="text-3xl font-bold text-blue-600">{stats.total}</p>
            <p className="text-xs text-gray-500 mt-1">Registered in platform</p>
          </div>

          <div className="bg-white rounded-xl p-6 border-2 border-green-200">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">Matched</h3>
              <UserCheck className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-3xl font-bold text-green-600">{stats.matched}</p>
            <p className="text-xs text-gray-500 mt-1">{Math.round((stats.matched / stats.total) * 100)}% assigned</p>
          </div>

          <div className="bg-white rounded-xl p-6 border-2 border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">Unmatched</h3>
              <UserX className="w-5 h-5 text-gray-600" />
            </div>
            <p className="text-3xl font-bold text-gray-600">{stats.unmatched}</p>
            <p className="text-xs text-gray-500 mt-1">Awaiting assignment</p>
          </div>

          <div className="bg-white rounded-xl p-6 border-2 border-red-200">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">At Risk</h3>
              <AlertTriangle className="w-5 h-5 text-red-600" />
            </div>
            <p className="text-3xl font-bold text-red-600">{stats.atRisk}</p>
            <p className="text-xs text-gray-500 mt-1">Require intervention</p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <select 
              value={filterStage}
              onChange={(e) => setFilterStage(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Stages</option>
              <option value="UG">Undergraduate</option>
              <option value="Masters">Masters</option>
              <option value="PhD">PhD</option>
            </select>

            <select 
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Status</option>
              <option value="unmatched">Unmatched</option>
              <option value="active">Active</option>
              <option value="needs-attention">Needs Attention</option>
              <option value="at-risk">At Risk</option>
            </select>

            <select 
              value={filterDiscipline}
              onChange={(e) => setFilterDiscipline(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Disciplines</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Physics">Physics</option>
              <option value="Biology">Biology</option>
              <option value="Mathematics">Mathematics</option>
            </select>

            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 col-span-2"
            />
          </div>
        </div>

        {/* Mentees Table */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Name & Institution</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Academic Stage</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Discipline</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Assigned Mentor</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Progress %</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Last Activity</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredMentees.map((mentee) => (
                  <tr key={mentee.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div>
                        <div className="text-sm font-semibold text-gray-900">{mentee.name}</div>
                        <div className="text-xs text-gray-500">{mentee.institution}</div>
                        <div className="text-xs text-gray-400">{mentee.email}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 text-xs font-medium bg-purple-50 text-purple-700 rounded">
                        {mentee.academicStage}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">{mentee.discipline}</div>
                    </td>
                    <td className="px-6 py-4">
                      {mentee.assignedMentor ? (
                        <div className="text-sm text-gray-900">{mentee.assignedMentor}</div>
                      ) : (
                        <span className="text-sm text-gray-400 italic">Not assigned</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${
                              mentee.progress >= 70 ? 'bg-green-500' :
                              mentee.progress >= 40 ? 'bg-amber-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${mentee.progress}%` }}
                          />
                        </div>
                        <span className="text-sm font-semibold text-gray-900">{mentee.progress}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 text-xs font-medium rounded-full border ${getStatusColor(mentee.status)}`}>
                        {mentee.status.replace('-', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-600">{new Date(mentee.lastActivity).toLocaleDateString()}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleViewProfile(mentee)}
                          className="p-1.5 hover:bg-blue-100 rounded transition-colors"
                          title="View Profile"
                        >
                          <Eye className="w-4 h-4 text-blue-600" />
                        </button>
                        <button
                          onClick={() => handleMessage(mentee)}
                          className="p-1.5 hover:bg-purple-100 rounded transition-colors"
                          title="Message Mentee"
                        >
                          <MessageSquare className="w-4 h-4 text-purple-600" />
                        </button>
                        <button
                          onClick={() => handleAssign(mentee)}
                          className="p-1.5 hover:bg-green-100 rounded transition-colors"
                          title={mentee.assignedMentor ? "Reassign Mentor" : "Assign Mentor"}
                        >
                          <RefreshCw className="w-4 h-4 text-green-600" />
                        </button>
                        <button
                          onClick={() => handleFlag(mentee)}
                          className="p-1.5 hover:bg-red-100 rounded transition-colors"
                          title="Flag for Review"
                        >
                          <Flag className="w-4 h-4 text-red-600" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Profile Drawer */}
      {showProfileDrawer && selectedMentee && (
        <>
          <div className="fixed inset-0 bg-black/60 z-50" onClick={closeDrawers} />
          <div className="fixed inset-y-0 right-0 w-full max-w-2xl bg-white shadow-2xl z-50 animate-slide-left overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Mentee Profile</h2>
                <button onClick={closeDrawers} className="p-2 hover:bg-gray-100 rounded-lg">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{selectedMentee.name}</h3>
                  <p className="text-sm text-gray-600">{selectedMentee.institution}</p>
                  <p className="text-sm text-gray-500">{selectedMentee.email}</p>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">Academic Stage</h4>
                  <span className="px-3 py-1 text-sm font-medium bg-purple-50 text-purple-700 rounded-lg border border-purple-200">
                    {selectedMentee.academicStage}
                  </span>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">Discipline</h4>
                  <p className="text-sm text-gray-900">{selectedMentee.discipline}</p>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">Assigned Mentor</h4>
                  {selectedMentee.assignedMentor ? (
                    <p className="text-sm text-gray-900">{selectedMentee.assignedMentor}</p>
                  ) : (
                    <p className="text-sm text-gray-400 italic">Not assigned yet</p>
                  )}
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">Progress</h4>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          selectedMentee.progress >= 70 ? 'bg-green-500' :
                          selectedMentee.progress >= 40 ? 'bg-amber-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${selectedMentee.progress}%` }}
                      />
                    </div>
                    <span className="text-sm font-semibold text-gray-900">{selectedMentee.progress}%</span>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">Status</h4>
                  <span className={`px-3 py-1 text-sm font-medium rounded-full border ${getStatusColor(selectedMentee.status)}`}>
                    {selectedMentee.status.replace('-', ' ')}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Message Modal */}
      {showMessageModal && selectedMentee && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Message Mentee</h2>
              <button onClick={() => setShowMessageModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mb-4">
              <p className="text-sm text-gray-600">To: {selectedMentee.name}</p>
            </div>

            <textarea
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              rows={8}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 resize-none mb-6"
              placeholder="Type your message..."
            />

            <div className="flex gap-3">
              <button onClick={handleSendMessage} className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold">
                Send Message
              </button>
              <button onClick={() => setShowMessageModal(false)} className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Assign/Reassign Mentor Modal - ENHANCED */}
      {showAssignModal && selectedMentee && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-3xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  {selectedMentee.assignedMentor ? 'Reassign Mentor' : 'Assign Mentor'}
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  For: <span className="font-semibold">{selectedMentee.name}</span> • {selectedMentee.discipline}
                </p>
              </div>
              <button onClick={() => setShowAssignModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            {selectedMentee.assignedMentor && (
              <div className="mb-4 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                <p className="text-sm text-amber-800">
                  <strong>Current Mentor:</strong> {selectedMentee.assignedMentor}
                </p>
                <p className="text-xs text-amber-600 mt-1">
                  Reassigning will end the current mentorship and create a new one
                </p>
              </div>
            )}

            <div className="space-y-3 mb-6">
              <p className="text-sm font-semibold text-gray-700 mb-3">
                Select a mentor (showing discipline-compatible first):
              </p>
              
              {sortedMentors.map((mentor) => {
                const isFull = mentor.currentMentees >= mentor.maxCapacity;
                const isDisabled = !mentor.isActive || isFull;
                
                return (
                  <label 
                    key={mentor.id} 
                    className={`flex items-center gap-3 p-4 border-2 rounded-lg transition-all ${
                      isDisabled 
                        ? 'border-gray-200 bg-gray-50 cursor-not-allowed opacity-60' 
                        : mentor.isCompatible
                          ? 'border-green-300 bg-green-50 hover:border-green-500 cursor-pointer'
                          : 'border-gray-200 hover:border-blue-500 cursor-pointer'
                    } ${selectedMentor === mentor.id && !isDisabled ? 'border-blue-500 bg-blue-50' : ''}`}
                  >
                    <input
                      type="radio"
                      name="mentor"
                      value={mentor.id}
                      checked={selectedMentor === mentor.id}
                      onChange={(e) => setSelectedMentor(e.target.value)}
                      disabled={isDisabled}
                      className="w-4 h-4 text-blue-600 disabled:opacity-50"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-gray-900">{mentor.name}</p>
                        {mentor.isCompatible && (
                          <span className="px-2 py-0.5 text-xs bg-green-500 text-white rounded-full">
                            ✓ Compatible
                          </span>
                        )}
                        {!mentor.isCompatible && (
                          <span className="px-2 py-0.5 text-xs bg-amber-100 text-amber-700 rounded-full">
                            Different Field
                          </span>
                        )}
                        {!mentor.isActive && (
                          <span className="px-2 py-0.5 text-xs bg-red-100 text-red-700 rounded-full">
                            ⚠ Disabled
                          </span>
                        )}
                        {isFull && mentor.isActive && (
                          <span className="px-2 py-0.5 text-xs bg-purple-100 text-purple-700 rounded-full">
                            ⚠ Full Capacity
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600">{mentor.discipline}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-gray-900">
                        {mentor.currentMentees}/{mentor.maxCapacity}
                      </p>
                      <p className="text-xs text-gray-500">capacity</p>
                    </div>
                  </label>
                );
              })}
            </div>

            <div className="flex gap-3">
              <button 
                onClick={handleConfirmAssign} 
                disabled={!selectedMentor} 
                className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {selectedMentee.assignedMentor ? 'Confirm Reassignment' : 'Assign Mentor'}
              </button>
              <button 
                onClick={() => setShowAssignModal(false)} 
                className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Flag for Review Modal */}
      {showFlagModal && selectedMentee && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Flag for Review</h2>
              <button onClick={() => setShowFlagModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-gray-600 mb-4">Provide a reason for flagging {selectedMentee.name}</p>

            <textarea
              value={flagReason}
              onChange={(e) => setFlagReason(e.target.value)}
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 resize-none mb-6"
              placeholder="Enter reason for review..."
            />

            <div className="flex gap-3">
              <button onClick={handleConfirmFlag} disabled={!flagReason.trim()} className="flex-1 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 font-semibold disabled:opacity-50">
                Flag for Review
              </button>
              <button onClick={() => setShowFlagModal(false)} className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Enhanced Toast */}
      {showToast && (
        <div className={`fixed bottom-6 right-6 z-50 rounded-xl shadow-2xl p-4 max-w-md animate-slide-up ${
          toastType === 'success' 
            ? 'bg-white border-2 border-green-500' 
            : 'bg-white border-2 border-red-500'
        }`}>
          <div className="flex items-start gap-3">
            {toastType === 'success' ? (
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            )}
            <div className="flex-1">
              <p className="font-semibold text-gray-900 whitespace-pre-line">{toastMessage}</p>
            </div>
            <button onClick={() => setShowToast(false)}>
              <X className="w-4 h-4 text-gray-400 hover:text-gray-600" />
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slide-up {
          from { transform: translateY(100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-slide-up { animation: slide-up 0.3s ease-out; }
        @keyframes slide-left {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .animate-slide-left { animation: slide-left 0.3s ease-out; }
      `}</style>
    </AdminLayout>
  );
}
