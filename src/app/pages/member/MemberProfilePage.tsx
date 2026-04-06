import { MemberLayout } from '@/app/components/MemberLayout';
import { User, Mail, Phone, MapPin, GraduationCap, BookOpen, Bookmark, CheckCircle, X, Edit2, Save } from 'lucide-react';
import { useState } from 'react';

export default function MemberProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  
  const [profileData, setProfileData] = useState({
    name: 'Priya Kumar',
    email: 'priya.kumar@email.com',
    phone: '+1 (555) 123-4567',
    location: 'Boston, MA',
    educationLevel: 'Undergraduate Senior',
    institution: 'Boston University',
    fieldOfInterest: 'Computer Science',
    bio: 'Aspiring PhD student passionate about AI and machine learning. Looking to pursue graduate studies in Computer Science with a focus on healthcare applications.',
    interests: ['AI', 'Machine Learning', 'Healthcare Tech', 'Research']
  });

  const [editData, setEditData] = useState(profileData);

  const handleEdit = () => {
    setIsEditing(true);
    setEditData(profileData);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditData(profileData);
  };

  const handleSave = () => {
    setProfileData(editData);
    setIsEditing(false);
    setToastMessage('Profile updated successfully');
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const stats = {
    savedResources: 12,
    savedOpportunities: 8,
    eventsAttended: 5,
    applicationsSubmitted: 1
  };

  return (
    <MemberLayout>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">My Profile</h1>
            <p className="text-gray-600">Manage your account information and preferences</p>
          </div>
          {!isEditing ? (
            <button
              onClick={handleEdit}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors flex items-center gap-2"
            >
              <Edit2 className="w-4 h-4" />
              Edit Profile
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={handleCancel}
                className="px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                Save Changes
              </button>
            </div>
          )}
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-6">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-6 rounded-t-xl">
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center">
                <span className="text-3xl font-bold text-blue-600">
                  {profileData.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <div className="flex-1 text-white">
                {!isEditing ? (
                  <>
                    <h2 className="text-2xl font-bold mb-1">{profileData.name}</h2>
                    <p className="text-blue-100 mb-2">{profileData.educationLevel}</p>
                    <div className="flex items-center gap-4 text-sm text-blue-100">
                      <span className="flex items-center gap-1">
                        <GraduationCap className="w-4 h-4" />
                        {profileData.institution}
                      </span>
                      <span className="flex items-center gap-1">
                        <BookOpen className="w-4 h-4" />
                        {profileData.fieldOfInterest}
                      </span>
                    </div>
                  </>
                ) : (
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={editData.name}
                      onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                      className="w-full px-3 py-2 border border-white/30 bg-white/10 text-white placeholder-white/60 rounded-lg focus:ring-2 focus:ring-white/50"
                      placeholder="Your Name"
                    />
                    <div className="flex gap-3">
                      <select
                        value={editData.educationLevel}
                        onChange={(e) => setEditData({ ...editData, educationLevel: e.target.value })}
                        className="flex-1 px-3 py-2 border border-white/30 bg-white/10 text-white rounded-lg focus:ring-2 focus:ring-white/50"
                      >
                        <option value="Undergraduate Student">Undergraduate Student</option>
                        <option value="Undergraduate Senior">Undergraduate Senior</option>
                        <option value="Graduate Student">Graduate Student</option>
                        <option value="PhD Student">PhD Student</option>
                        <option value="Postdoctoral Researcher">Postdoctoral Researcher</option>
                        <option value="Working Professional">Working Professional</option>
                      </select>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="p-8 space-y-6">
            {/* Contact Information */}
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4">Contact Information</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email Address
                  </label>
                  {!isEditing ? (
                    <p className="text-gray-900">{profileData.email}</p>
                  ) : (
                    <input
                      type="email"
                      value={editData.email}
                      onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Phone className="w-4 h-4 inline mr-2" />
                    Phone Number
                  </label>
                  {!isEditing ? (
                    <p className="text-gray-900">{profileData.phone}</p>
                  ) : (
                    <input
                      type="tel"
                      value={editData.phone}
                      onChange={(e) => setEditData({ ...editData, phone: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <MapPin className="w-4 h-4 inline mr-2" />
                    Location
                  </label>
                  {!isEditing ? (
                    <p className="text-gray-900">{profileData.location}</p>
                  ) : (
                    <input
                      type="text"
                      value={editData.location}
                      onChange={(e) => setEditData({ ...editData, location: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Academic Information */}
            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Academic Information</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Institution</label>
                  {!isEditing ? (
                    <p className="text-gray-900">{profileData.institution}</p>
                  ) : (
                    <input
                      type="text"
                      value={editData.institution}
                      onChange={(e) => setEditData({ ...editData, institution: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Field of Interest</label>
                  {!isEditing ? (
                    <p className="text-gray-900">{profileData.fieldOfInterest}</p>
                  ) : (
                    <input
                      type="text"
                      value={editData.fieldOfInterest}
                      onChange={(e) => setEditData({ ...editData, fieldOfInterest: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Bio */}
            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">About Me</h3>
              {!isEditing ? (
                <p className="text-gray-700 leading-relaxed">{profileData.bio}</p>
              ) : (
                <textarea
                  value={editData.bio}
                  onChange={(e) => setEditData({ ...editData, bio: e.target.value })}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 resize-none"
                />
              )}
            </div>

            {/* Interests */}
            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Interests & Expertise</h3>
              <div className="flex flex-wrap gap-2">
                {profileData.interests.map((interest, index) => (
                  <span
                    key={index}
                    className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Activity Stats */}
        <div className="grid md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg border border-gray-200 p-5">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Bookmark className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stats.savedResources}</p>
                <p className="text-sm text-gray-600">Saved Resources</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-5">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-green-100 rounded-lg">
                <Bookmark className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stats.savedOpportunities}</p>
                <p className="text-sm text-gray-600">Saved Opportunities</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-5">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-purple-100 rounded-lg">
                <CheckCircle className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stats.eventsAttended}</p>
                <p className="text-sm text-gray-600">Events Attended</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-5">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <GraduationCap className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stats.applicationsSubmitted}</p>
                <p className="text-sm text-gray-600">Applications</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-20 right-4 z-50 animate-slide-in-right">
          <div className="bg-green-600 text-white px-6 py-4 rounded-lg shadow-xl flex items-center gap-3">
            <CheckCircle className="w-5 h-5" />
            <p className="font-medium">{toastMessage}</p>
            <button
              onClick={() => setShowToast(false)}
              className="ml-2 p-1 hover:bg-green-700 rounded transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </MemberLayout>
  );
}
