import { AdminLayout } from '@/app/components/AdminLayout';
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  ArrowLeft, Save, Send, X, CheckCircle, Search, Users, Calendar,
  Clock, FileText, Settings, ChevronDown, AlertCircle, Info
} from 'lucide-react';

interface Facilitator {
  id: string;
  name: string;
  email: string;
  expertise: string[];
  currentLoad: number;
  availability: 'Available' | 'Limited' | 'Unavailable';
}

export default function CreateGroupMentoringPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = !!id;

  // Form state
  const [programName, setProgramName] = useState('');
  const [programType, setProgramType] = useState('');
  const [status, setStatus] = useState('Draft');
  const [description, setDescription] = useState('');
  
  const [allowedParticipants, setAllowedParticipants] = useState<string[]>([]);
  const [academicStage, setAcademicStage] = useState('');
  const [maxParticipants, setMaxParticipants] = useState('');
  
  const [selectedFacilitators, setSelectedFacilitators] = useState<Facilitator[]>([]);
  const [facilitatorSearch, setFacilitatorSearch] = useState('');
  const [showFacilitatorDropdown, setShowFacilitatorDropdown] = useState(false);
  
  const [programDuration, setProgramDuration] = useState('');
  const [sessionFrequency, setSessionFrequency] = useState('');
  const [sessionTime, setSessionTime] = useState('');
  const [timezone, setTimezone] = useState('ET');
  const [startDate, setStartDate] = useState('');
  
  const [recordingEnabled, setRecordingEnabled] = useState(true);
  const [resourceVisibility, setResourceVisibility] = useState('participants');
  
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Mock facilitators data
  const availableFacilitators: Facilitator[] = [
    {
      id: '1',
      name: 'Dr. Aisha Patel',
      email: 'aisha@example.com',
      expertise: ['Research Methods', 'PhD Applications', 'Academic Writing'],
      currentLoad: 2,
      availability: 'Available'
    },
    {
      id: '2',
      name: 'Prof. Rajesh Kumar',
      email: 'rajesh@example.com',
      expertise: ['Career Planning', 'Mentorship', 'Higher Education'],
      currentLoad: 3,
      availability: 'Limited'
    },
    {
      id: '3',
      name: 'Dr. Priya Sharma',
      email: 'priya@example.com',
      expertise: ['Qualitative Research', 'Data Analysis', 'Writing'],
      currentLoad: 1,
      availability: 'Available'
    },
    {
      id: '4',
      name: 'Prof. Vikram Mehta',
      email: 'vikram@example.com',
      expertise: ['Quantitative Methods', 'Statistics', 'Research Design'],
      currentLoad: 4,
      availability: 'Unavailable'
    },
    {
      id: '5',
      name: 'Dr. Anjali Gupta',
      email: 'anjali@example.com',
      expertise: ['SOP Writing', 'Applications', 'Interview Prep'],
      currentLoad: 2,
      availability: 'Available'
    }
  ];

  const filteredFacilitators = availableFacilitators.filter(f =>
    !selectedFacilitators.find(sf => sf.id === f.id) &&
    (f.name.toLowerCase().includes(facilitatorSearch.toLowerCase()) ||
     f.expertise.some(e => e.toLowerCase().includes(facilitatorSearch.toLowerCase())))
  );

  const participantOptions = [
    { value: 'scholars', label: 'Scholars' },
    { value: 'mentors', label: 'Mentors' },
    { value: 'community', label: 'Approved Community Members' }
  ];

  // Load existing data in edit mode
  useEffect(() => {
    if (isEditMode && id) {
      // Mock data - in real app, fetch from API
      const existingProgram = {
        id: '1',
        name: 'PhD Application Bootcamp - Spring 2024',
        type: 'Cohort',
        status: 'Active',
        description: 'Comprehensive 8-week program covering all aspects of PhD applications including university selection, statement of purpose writing, CV preparation, and interview strategies.',
        allowedParticipants: ['scholars', 'mentors'],
        academicStage: 'Mixed',
        maxParticipants: '50',
        facilitators: [
          availableFacilitators[0], // Dr. Aisha Patel
          availableFacilitators[1]  // Prof. Rajesh Kumar
        ],
        programDuration: '8',
        sessionFrequency: 'weekly',
        sessionTime: '18:00',
        timezone: 'ET',
        startDate: '2024-01-08',
        recordingEnabled: true,
        resourceVisibility: 'participants'
      };

      // Pre-fill form
      setProgramName(existingProgram.name);
      setProgramType(existingProgram.type);
      setStatus(existingProgram.status);
      setDescription(existingProgram.description);
      setAllowedParticipants(existingProgram.allowedParticipants);
      setAcademicStage(existingProgram.academicStage);
      setMaxParticipants(existingProgram.maxParticipants);
      setSelectedFacilitators(existingProgram.facilitators);
      setProgramDuration(existingProgram.programDuration);
      setSessionFrequency(existingProgram.sessionFrequency);
      setSessionTime(existingProgram.sessionTime);
      setTimezone(existingProgram.timezone);
      setStartDate(existingProgram.startDate);
      setRecordingEnabled(existingProgram.recordingEnabled);
      setResourceVisibility(existingProgram.resourceVisibility);
    }
  }, [isEditMode, id]);

  const toggleParticipantType = (value: string) => {
    setAllowedParticipants(prev =>
      prev.includes(value)
        ? prev.filter(p => p !== value)
        : [...prev, value]
    );
  };

  const addFacilitator = (facilitator: Facilitator) => {
    setSelectedFacilitators(prev => [...prev, facilitator]);
    setFacilitatorSearch('');
    setShowFacilitatorDropdown(false);
  };

  const removeFacilitator = (facilitatorId: string) => {
    setSelectedFacilitators(prev => prev.filter(f => f.id !== facilitatorId));
  };

  const getAvailabilityBadge = (availability: string) => {
    const styles = {
      Available: 'bg-green-100 text-green-700 border-green-200',
      Limited: 'bg-amber-100 text-amber-700 border-amber-200',
      Unavailable: 'bg-red-100 text-red-700 border-red-200'
    };
    return styles[availability as keyof typeof styles] || styles.Available;
  };

  const showToastMessage = (message: string) => {
    setToastMessage(message);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const validateForm = (isDraft = false) => {
    const newErrors: Record<string, string> = {};

    if (!programName.trim()) newErrors.programName = 'Program name is required';
    if (!programType) newErrors.programType = 'Program type is required';
    
    if (!isDraft) {
      if (!description.trim()) newErrors.description = 'Description is required';
      if (allowedParticipants.length === 0) newErrors.allowedParticipants = 'Select at least one participant type';
      if (!academicStage) newErrors.academicStage = 'Academic stage is required';
      if (!maxParticipants) newErrors.maxParticipants = 'Max participants is required';
      if (selectedFacilitators.length === 0) newErrors.facilitators = 'At least one facilitator is required';
      if (!programDuration) newErrors.programDuration = 'Program duration is required';
      if (!sessionFrequency) newErrors.sessionFrequency = 'Session frequency is required';
      if (!sessionTime) newErrors.sessionTime = 'Session time is required';
      if (!startDate) newErrors.startDate = 'Start date is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSaveAsDraft = () => {
    if (validateForm(true)) {
      showToastMessage('Program saved as draft');
      setTimeout(() => navigate('/admin/group-mentoring'), 1500);
    }
  };

  const handlePublish = () => {
    if (validateForm(false)) {
      showToastMessage('Program published successfully');
      setTimeout(() => navigate('/admin/group-mentoring'), 1500);
    } else {
      showToastMessage('Please fill all required fields');
    }
  };

  return (
    <AdminLayout>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={() => navigate('/admin/group-mentoring')}
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Programs
          </button>

          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {isEditMode ? 'Edit Program' : 'Create Group Mentoring Program'}
              </h1>
              <p className="text-gray-600 mt-2">
                Set up a cohort-based mentoring program for community learning and scholar support
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleSaveAsDraft}
                className="inline-flex items-center gap-2 px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg font-medium"
              >
                <Save className="w-4 h-4" />
                Save as Draft
              </button>
              <button
                onClick={handlePublish}
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
              >
                <Send className="w-4 h-4" />
                {isEditMode ? 'Update Program' : 'Publish Program'}
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {/* Program Basics */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <FileText className="w-5 h-5 text-blue-600" />
              <h2 className="text-xl font-bold text-gray-900">Program Basics</h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Program Name <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  value={programName}
                  onChange={(e) => setProgramName(e.target.value)}
                  placeholder="e.g., PhD Application Bootcamp - Spring 2024"
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 ${
                    errors.programName ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errors.programName && (
                  <p className="mt-1 text-sm text-red-600">{errors.programName}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Program Type <span className="text-red-600">*</span>
                  </label>
                  <select
                    value={programType}
                    onChange={(e) => setProgramType(e.target.value)}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 ${
                      errors.programType ? 'border-red-500' : 'border-gray-300'
                    }`}
                  >
                    <option value="">Select type</option>
                    <option value="Bootcamp">Bootcamp</option>
                    <option value="Workshop">Workshop</option>
                    <option value="Cohort">Cohort</option>
                    <option value="Seminar">Seminar</option>
                    <option value="Course">Course</option>
                    <option value="Webinar">Webinar</option>
                  </select>
                  {errors.programType && (
                    <p className="mt-1 text-sm text-red-600">{errors.programType}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Status
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Draft">Draft</option>
                    <option value="Active">Active</option>
                    <option value="Paused">Paused</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Description <span className="text-red-600">*</span>
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                  placeholder="Describe the program objectives, structure, and what participants will learn..."
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 resize-none ${
                    errors.description ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errors.description && (
                  <p className="mt-1 text-sm text-red-600">{errors.description}</p>
                )}
              </div>
            </div>
          </div>

          {/* Audience Eligibility */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Users className="w-5 h-5 text-blue-600" />
              <h2 className="text-xl font-bold text-gray-900">Audience Eligibility</h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Allowed Participants <span className="text-red-600">*</span>
                </label>
                <div className="space-y-2">
                  {participantOptions.map((option) => (
                    <label
                      key={option.value}
                      className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={allowedParticipants.includes(option.value)}
                        onChange={() => toggleParticipantType(option.value)}
                        className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                      />
                      <span className="text-sm font-medium text-gray-900">{option.label}</span>
                    </label>
                  ))}
                </div>
                {errors.allowedParticipants && (
                  <p className="mt-1 text-sm text-red-600">{errors.allowedParticipants}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Academic Stage Filter <span className="text-red-600">*</span>
                  </label>
                  <select
                    value={academicStage}
                    onChange={(e) => setAcademicStage(e.target.value)}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 ${
                      errors.academicStage ? 'border-red-500' : 'border-gray-300'
                    }`}
                  >
                    <option value="">Select stage</option>
                    <option value="UG">Undergraduate (UG)</option>
                    <option value="Masters">Masters</option>
                    <option value="PhD">PhD</option>
                    <option value="Mixed">Mixed / All Stages</option>
                  </select>
                  {errors.academicStage && (
                    <p className="mt-1 text-sm text-red-600">{errors.academicStage}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Max Participants <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="number"
                    value={maxParticipants}
                    onChange={(e) => setMaxParticipants(e.target.value)}
                    placeholder="e.g., 50"
                    min="1"
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 ${
                      errors.maxParticipants ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {errors.maxParticipants && (
                    <p className="mt-1 text-sm text-red-600">{errors.maxParticipants}</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Facilitators */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Users className="w-5 h-5 text-blue-600" />
              <h2 className="text-xl font-bold text-gray-900">Facilitators</h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Select Facilitators <span className="text-red-600">*</span>
                </label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={facilitatorSearch}
                    onChange={(e) => {
                      setFacilitatorSearch(e.target.value);
                      setShowFacilitatorDropdown(true);
                    }}
                    onFocus={() => setShowFacilitatorDropdown(true)}
                    placeholder="Search by name or expertise..."
                    className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 ${
                      errors.facilitators ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {showFacilitatorDropdown && filteredFacilitators.length > 0 && (
                    <div className="absolute z-10 w-full mt-1 bg-white rounded-lg shadow-xl border border-gray-200 max-h-96 overflow-y-auto">
                      {filteredFacilitators.map((facilitator) => (
                        <button
                          key={facilitator.id}
                          onClick={() => addFacilitator(facilitator)}
                          className="w-full px-4 py-3 text-left hover:bg-gray-50 border-b border-gray-100 last:border-b-0"
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <p className="text-sm font-semibold text-gray-900">{facilitator.name}</p>
                              <p className="text-xs text-gray-500">{facilitator.email}</p>
                              <div className="flex items-center gap-2 mt-1 flex-wrap">
                                {facilitator.expertise.slice(0, 3).map((exp, idx) => (
                                  <span key={idx} className="px-2 py-0.5 text-xs bg-blue-50 text-blue-700 rounded">
                                    {exp}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <div className="text-right ml-4">
                              <span className={`inline-block px-2 py-1 text-xs font-medium rounded border ${getAvailabilityBadge(facilitator.availability)}`}>
                                {facilitator.availability}
                              </span>
                              <p className="text-xs text-gray-500 mt-1">
                                Load: {facilitator.currentLoad} programs
                              </p>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                {errors.facilitators && (
                  <p className="mt-1 text-sm text-red-600">{errors.facilitators}</p>
                )}
              </div>

              {/* Selected Facilitators */}
              {selectedFacilitators.length > 0 && (
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-gray-700">Selected Facilitators ({selectedFacilitators.length})</p>
                  {selectedFacilitators.map((facilitator) => (
                    <div key={facilitator.id} className="flex items-center justify-between p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-gray-900">{facilitator.name}</p>
                        <div className="flex items-center gap-2 mt-1">
                          {facilitator.expertise.slice(0, 2).map((exp, idx) => (
                            <span key={idx} className="px-2 py-0.5 text-xs bg-white text-blue-700 rounded border border-blue-200">
                              {exp}
                            </span>
                          ))}
                        </div>
                      </div>
                      <button
                        onClick={() => removeFacilitator(facilitator.id)}
                        className="ml-4 p-2 text-red-600 hover:bg-red-50 rounded-lg"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Schedule */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="w-5 h-5 text-blue-600" />
              <h2 className="text-xl font-bold text-gray-900">Schedule</h2>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Program Duration (weeks) <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="number"
                    value={programDuration}
                    onChange={(e) => setProgramDuration(e.target.value)}
                    placeholder="e.g., 8"
                    min="1"
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 ${
                      errors.programDuration ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {errors.programDuration && (
                    <p className="mt-1 text-sm text-red-600">{errors.programDuration}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Session Frequency <span className="text-red-600">*</span>
                  </label>
                  <select
                    value={sessionFrequency}
                    onChange={(e) => setSessionFrequency(e.target.value)}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 ${
                      errors.sessionFrequency ? 'border-red-500' : 'border-gray-300'
                    }`}
                  >
                    <option value="">Select frequency</option>
                    <option value="weekly">Weekly</option>
                    <option value="biweekly">Bi-weekly</option>
                    <option value="monthly">Monthly</option>
                    <option value="custom">Custom</option>
                  </select>
                  {errors.sessionFrequency && (
                    <p className="mt-1 text-sm text-red-600">{errors.sessionFrequency}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Session Time <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="time"
                    value={sessionTime}
                    onChange={(e) => setSessionTime(e.target.value)}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 ${
                      errors.sessionTime ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {errors.sessionTime && (
                    <p className="mt-1 text-sm text-red-600">{errors.sessionTime}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Timezone
                  </label>
                  <select
                    value={timezone}
                    onChange={(e) => setTimezone(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="ET">ET</option>
                    <option value="CT">CT</option>
                    <option value="MT">MT</option>
                    <option value="PT">PT</option>
                    <option value="IST">IST</option>
                    <option value="GMT">GMT</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Start Date <span className="text-red-600">*</span>
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 ${
                    errors.startDate ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errors.startDate && (
                  <p className="mt-1 text-sm text-red-600">{errors.startDate}</p>
                )}
              </div>
            </div>
          </div>

          {/* Resources & Policies */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Settings className="w-5 h-5 text-blue-600" />
              <h2 className="text-xl font-bold text-gray-900">Resources & Policies</h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={recordingEnabled}
                    onChange={(e) => setRecordingEnabled(e.target.checked)}
                    className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                  />
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-900">Sessions Recorded & Shared</p>
                    <p className="text-xs text-gray-600 mt-0.5">
                      All sessions will be recorded and shared with participants (YouTube link)
                    </p>
                  </div>
                </label>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Resource Visibility
                </label>
                <div className="space-y-2">
                  <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="radio"
                      name="resourceVisibility"
                      value="participants"
                      checked={resourceVisibility === 'participants'}
                      onChange={(e) => setResourceVisibility(e.target.value)}
                      className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                    />
                    <span className="text-sm font-medium text-gray-900">Participants Only</span>
                  </label>
                  <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="radio"
                      name="resourceVisibility"
                      value="all"
                      checked={resourceVisibility === 'all'}
                      onChange={(e) => setResourceVisibility(e.target.value)}
                      className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                    />
                    <span className="text-sm font-medium text-gray-900">All Scholars</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex items-center justify-between gap-4 p-6 bg-gray-50 rounded-xl border border-gray-200">
            <button
              onClick={() => navigate('/admin/group-mentoring')}
              className="px-6 py-3 text-gray-700 hover:bg-gray-100 rounded-lg font-medium transition-colors"
            >
              Cancel
            </button>
            <div className="flex items-center gap-3">
              <button
                onClick={handleSaveAsDraft}
                className="inline-flex items-center gap-2 px-6 py-3 text-gray-700 bg-white border-2 border-gray-300 hover:bg-gray-50 rounded-lg font-semibold transition-colors"
              >
                <Save className="w-5 h-5" />
                Save as Draft
              </button>
              <button
                onClick={handlePublish}
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold transition-colors"
              >
                <Send className="w-5 h-5" />
                {isEditMode ? 'Update Program' : 'Publish Program'}
              </button>
            </div>
          </div>
        </div>
      </div>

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
      `}</style>
    </AdminLayout>
  );
}
