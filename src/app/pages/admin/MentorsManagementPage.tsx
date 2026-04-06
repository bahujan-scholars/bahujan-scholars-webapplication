import { AdminLayout } from '@/app/components/AdminLayout';
import { useState } from 'react';
import { 
  Users, UserCheck, UserX, AlertCircle, Eye, MessageSquare, 
  Settings, UserMinus, ChevronRight, X, CheckCircle
} from 'lucide-react';

interface Mentor {
  id: string;
  name: string;
  email: string;
  institution: string;
  discipline: string;
  researchThemes: string[];
  currentMentees: number;
  maxCapacity: number;
  status: 'available' | 'full' | 'inactive';
  country: string;
  lastActivity: string;
}

export default function MentorsManagementPage() {
  const [filterDiscipline, setFilterDiscipline] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterCountry, setFilterCountry] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [showProfileDrawer, setShowProfileDrawer] = useState(false);
  const [showMenteesDrawer, setShowMenteesDrawer] = useState(false);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [showCapacityModal, setShowCapacityModal] = useState(false);
  const [showDisableModal, setShowDisableModal] = useState(false);
  
  const [selectedMentor, setSelectedMentor] = useState<Mentor | null>(null);
  const [messageText, setMessageText] = useState('');
  const [newCapacity, setNewCapacity] = useState(3);
  const [disableReason, setDisableReason] = useState('');
  
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const [mentors, setMentors] = useState<Mentor[]>([
    {
      id: '1',
      name: 'Dr. Aisha Patel',
      email: 'aisha.patel@university.edu',
      institution: 'MIT',
      discipline: 'Computer Science',
      researchThemes: ['Machine Learning', 'AI Ethics', 'Data Science'],
      currentMentees: 2,
      maxCapacity: 3,
      status: 'available',
      country: 'USA',
      lastActivity: '2024-01-20'
    },
    {
      id: '2',
      name: 'Prof. Rajesh Kumar',
      email: 'rajesh.kumar@university.edu',
      institution: 'Stanford University',
      discipline: 'Physics',
      researchThemes: ['Quantum Mechanics', 'Particle Physics'],
      currentMentees: 3,
      maxCapacity: 3,
      status: 'full',
      country: 'USA',
      lastActivity: '2024-01-18'
    },
    {
      id: '3',
      name: 'Dr. Priya Sharma',
      email: 'priya.sharma@university.edu',
      institution: 'Cambridge University',
      discipline: 'Biology',
      researchThemes: ['Molecular Biology', 'Genetics'],
      currentMentees: 1,
      maxCapacity: 4,
      status: 'available',
      country: 'UK',
      lastActivity: '2024-01-15'
    },
    {
      id: '4',
      name: 'Dr. Vikram Mehta',
      email: 'vikram.mehta@university.edu',
      institution: 'Oxford University',
      discipline: 'Mathematics',
      researchThemes: ['Number Theory', 'Topology'],
      currentMentees: 0,
      maxCapacity: 3,
      status: 'inactive',
      country: 'UK',
      lastActivity: '2023-12-10'
    }
  ]);

  const stats = {
    total: mentors.length,
    available: mentors.filter(m => m.status === 'available').length,
    full: mentors.filter(m => m.status === 'full').length,
    inactive: mentors.filter(m => m.status === 'inactive').length,
    availableCapacity: mentors.reduce((acc, m) => acc + (m.maxCapacity - m.currentMentees), 0)
  };

  const filteredMentors = mentors.filter(m => {
    if (filterDiscipline !== 'all' && m.discipline !== filterDiscipline) return false;
    if (filterStatus !== 'all' && m.status !== filterStatus) return false;
    if (filterCountry !== 'all' && m.country !== filterCountry) return false;
    if (searchQuery && !m.name.toLowerCase().includes(searchQuery.toLowerCase()) && 
        !m.email.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-100 text-green-700 border-green-200';
      case 'full': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'inactive': return 'bg-gray-100 text-gray-700 border-gray-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const handleViewProfile = (mentor: Mentor) => {
    setSelectedMentor(mentor);
    setShowProfileDrawer(true);
  };

  const handleViewMentees = (mentor: Mentor) => {
    setSelectedMentor(mentor);
    setShowMenteesDrawer(true);
  };

  const handleMessage = (mentor: Mentor) => {
    setSelectedMentor(mentor);
    setShowMessageModal(true);
  };

  const handleAdjustCapacity = (mentor: Mentor) => {
    setSelectedMentor(mentor);
    setNewCapacity(mentor.maxCapacity);
    setShowCapacityModal(true);
  };

  const handleDisable = (mentor: Mentor) => {
    setSelectedMentor(mentor);
    setShowDisableModal(true);
  };

  const handleSendMessage = () => {
    if (!messageText.trim()) return;
    setShowToast(true);
    setToastMessage(`Message sent to ${selectedMentor?.name}`);
    setShowMessageModal(false);
    setMessageText('');
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleUpdateCapacity = () => {
    setShowToast(true);
    setToastMessage('Mentor capacity updated successfully');
    setShowCapacityModal(false);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleConfirmDisable = () => {
    if (!disableReason.trim()) return;
    setShowToast(true);
    setToastMessage('Mentor temporarily disabled');
    setShowDisableModal(false);
    setDisableReason('');
    setTimeout(() => setShowToast(false), 3000);
  };

  const closeDrawers = () => {
    setShowProfileDrawer(false);
    setShowMenteesDrawer(false);
    setSelectedMentor(null);
  };

  // Mock assigned mentees
  const assignedMentees = [
    { id: '1', name: 'Amit Singh', discipline: 'Computer Science', progress: 67 },
    { id: '2', name: 'Neha Desai', discipline: 'Physics', progress: 83 }
  ];

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Mentors Management</h1>
          <p className="text-gray-600 mt-2">View mentor capacity, engagement, and performance at a glance</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div className="bg-white rounded-xl p-6 border-2 border-blue-200">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">Total Mentors</h3>
              <Users className="w-5 h-5 text-blue-600" />
            </div>
            <p className="text-3xl font-bold text-blue-600">{stats.total}</p>
            <p className="text-xs text-gray-500 mt-1">Active in platform</p>
          </div>

          <div className="bg-white rounded-xl p-6 border-2 border-green-200">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">Available Capacity</h3>
              <UserCheck className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-3xl font-bold text-green-600">{stats.availableCapacity}</p>
            <p className="text-xs text-gray-500 mt-1">{stats.available} mentors available</p>
          </div>

          <div className="bg-white rounded-xl p-6 border-2 border-purple-200">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">Fully Occupied</h3>
              <AlertCircle className="w-5 h-5 text-purple-600" />
            </div>
            <p className="text-3xl font-bold text-purple-600">{stats.full}</p>
            <p className="text-xs text-gray-500 mt-1">At maximum capacity</p>
          </div>

          <div className="bg-white rounded-xl p-6 border-2 border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">Inactive Mentors</h3>
              <UserX className="w-5 h-5 text-gray-600" />
            </div>
            <p className="text-3xl font-bold text-gray-600">{stats.inactive}</p>
            <p className="text-xs text-gray-500 mt-1">Temporarily disabled</p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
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

            <select 
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Status</option>
              <option value="available">Available</option>
              <option value="full">Full</option>
              <option value="inactive">Inactive</option>
            </select>

            <select 
              value={filterCountry}
              onChange={(e) => setFilterCountry(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Countries</option>
              <option value="USA">USA</option>
              <option value="UK">UK</option>
              <option value="India">India</option>
              <option value="Canada">Canada</option>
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

        {/* Mentors Table */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Name & Institution</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Discipline</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Research Themes</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Current Mentees</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Last Activity</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredMentors.map((mentor) => (
                  <tr key={mentor.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div>
                        <div className="text-sm font-semibold text-gray-900">{mentor.name}</div>
                        <div className="text-xs text-gray-500">{mentor.institution}</div>
                        <div className="text-xs text-gray-400">{mentor.email}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">{mentor.discipline}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1">
                        {mentor.researchThemes.slice(0, 2).map((theme, idx) => (
                          <span key={idx} className="px-2 py-1 text-xs bg-blue-50 text-blue-700 rounded">
                            {theme}
                          </span>
                        ))}
                        {mentor.researchThemes.length > 2 && (
                          <span className="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded">
                            +{mentor.researchThemes.length - 2}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-semibold text-gray-900">
                        {mentor.currentMentees}<span className="text-gray-400">/{mentor.maxCapacity}</span>
                      </div>
                      <div className="w-24 bg-gray-200 rounded-full h-1.5 mt-1">
                        <div 
                          className={`h-1.5 rounded-full ${
                            mentor.currentMentees >= mentor.maxCapacity ? 'bg-purple-500' : 'bg-green-500'
                          }`}
                          style={{ width: `${(mentor.currentMentees / mentor.maxCapacity) * 100}%` }}
                        />
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 text-xs font-medium rounded-full border ${getStatusColor(mentor.status)}`}>
                        {mentor.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-600">{new Date(mentor.lastActivity).toLocaleDateString()}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleViewProfile(mentor)}
                          className="p-1.5 hover:bg-blue-100 rounded transition-colors"
                          title="View Profile"
                        >
                          <Eye className="w-4 h-4 text-blue-600" />
                        </button>
                        <button
                          onClick={() => handleViewMentees(mentor)}
                          className="p-1.5 hover:bg-green-100 rounded transition-colors"
                          title="View Assigned Mentees"
                        >
                          <Users className="w-4 h-4 text-green-600" />
                        </button>
                        <button
                          onClick={() => handleMessage(mentor)}
                          className="p-1.5 hover:bg-purple-100 rounded transition-colors"
                          title="Message Mentor"
                        >
                          <MessageSquare className="w-4 h-4 text-purple-600" />
                        </button>
                        <button
                          onClick={() => handleAdjustCapacity(mentor)}
                          className="p-1.5 hover:bg-amber-100 rounded transition-colors"
                          title="Adjust Capacity"
                        >
                          <Settings className="w-4 h-4 text-amber-600" />
                        </button>
                        <button
                          onClick={() => handleDisable(mentor)}
                          className="p-1.5 hover:bg-red-100 rounded transition-colors"
                          title="Temporarily Disable"
                        >
                          <UserMinus className="w-4 h-4 text-red-600" />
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
      {showProfileDrawer && selectedMentor && (
        <>
          <div className="fixed inset-0 bg-black/60 z-50" onClick={closeDrawers} />
          <div className="fixed inset-y-0 right-0 w-full max-w-2xl bg-white shadow-2xl z-50 animate-slide-left overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Mentor Profile</h2>
                <button onClick={closeDrawers} className="p-2 hover:bg-gray-100 rounded-lg">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{selectedMentor.name}</h3>
                  <p className="text-sm text-gray-600">{selectedMentor.institution}</p>
                  <p className="text-sm text-gray-500">{selectedMentor.email}</p>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">Discipline</h4>
                  <p className="text-sm text-gray-900">{selectedMentor.discipline}</p>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">Research Themes</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedMentor.researchThemes.map((theme, idx) => (
                      <span key={idx} className="px-3 py-1 text-sm bg-blue-50 text-blue-700 rounded-lg border border-blue-200">
                        {theme}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">Capacity</h4>
                  <p className="text-sm text-gray-900">
                    {selectedMentor.currentMentees} / {selectedMentor.maxCapacity} mentees
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">Status</h4>
                  <span className={`px-3 py-1 text-sm font-medium rounded-full border ${getStatusColor(selectedMentor.status)}`}>
                    {selectedMentor.status}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Assigned Mentees Drawer */}
      {showMenteesDrawer && selectedMentor && (
        <>
          <div className="fixed inset-0 bg-black/60 z-50" onClick={closeDrawers} />
          <div className="fixed inset-y-0 right-0 w-full max-w-2xl bg-white shadow-2xl z-50 animate-slide-left overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Assigned Mentees</h2>
                  <p className="text-sm text-gray-600">{selectedMentor.name}</p>
                </div>
                <button onClick={closeDrawers} className="p-2 hover:bg-gray-100 rounded-lg">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                {assignedMentees.map((mentee) => (
                  <div key={mentee.id} className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-sm font-semibold text-gray-900">{mentee.name}</h3>
                      <span className="text-xs text-gray-500">{mentee.discipline}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div 
                          className="h-2 rounded-full bg-green-500"
                          style={{ width: `${mentee.progress}%` }}
                        />
                      </div>
                      <span className="text-sm font-semibold text-gray-900">{mentee.progress}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}

      {/* Message Modal */}
      {showMessageModal && selectedMentor && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Message Mentor</h2>
              <button onClick={() => setShowMessageModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mb-4">
              <p className="text-sm text-gray-600">To: {selectedMentor.name}</p>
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

      {/* Adjust Capacity Modal */}
      {showCapacityModal && selectedMentor && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Adjust Capacity</h2>
              <button onClick={() => setShowCapacityModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-gray-600 mb-4">Adjust maximum mentee capacity for {selectedMentor.name}</p>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Maximum Capacity</label>
              <input
                type="number"
                value={newCapacity}
                onChange={(e) => setNewCapacity(parseInt(e.target.value))}
                min="1"
                max="10"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
              <p className="text-xs text-gray-500 mt-1">Current mentees: {selectedMentor.currentMentees}</p>
            </div>

            <div className="flex gap-3">
              <button onClick={handleUpdateCapacity} className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold">
                Update Capacity
              </button>
              <button onClick={() => setShowCapacityModal(false)} className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Disable Modal */}
      {showDisableModal && selectedMentor && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Temporarily Disable Mentor</h2>
              <button onClick={() => setShowDisableModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-gray-600 mb-4">Provide a reason for disabling {selectedMentor.name}</p>

            <textarea
              value={disableReason}
              onChange={(e) => setDisableReason(e.target.value)}
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 resize-none mb-6"
              placeholder="Enter reason..."
            />

            <div className="flex gap-3">
              <button onClick={handleConfirmDisable} disabled={!disableReason.trim()} className="flex-1 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 font-semibold disabled:opacity-50">
                Disable Mentor
              </button>
              <button onClick={() => setShowDisableModal(false)} className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {showToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-white rounded-xl shadow-2xl border-2 border-green-500 p-4 max-w-md animate-slide-up">
          <div className="flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
            <p className="font-semibold text-gray-900">{toastMessage}</p>
            <button onClick={() => setShowToast(false)}>
              <X className="w-4 h-4 text-gray-400" />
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
