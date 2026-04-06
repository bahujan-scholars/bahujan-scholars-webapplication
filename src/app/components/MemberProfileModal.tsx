import { useState } from 'react';
import {
  X,
  Edit2,
  Save,
  Mail,
  Linkedin,
  ExternalLink,
  GraduationCap,
  Briefcase,
  MapPin,
  Globe,
  Clock,
  CheckCircle,
  Plus,
} from 'lucide-react';

interface DirectoryMember {
  id: string;
  name: string;
  firstName: string;
  lastName: string;
  email: string;
  role: "Scholar" | "Mentor" | "Community Member";
  educationLevel: "bachelor" | "master" | "mphil" | "phd";
  subjectOfDegree: string;
  hasInternationalExperience: "yes" | "no";
  internationalExperienceDetails?: string;
  occupation: string;
  institution: string;
  department?: string;
  yearsExperience?: number;
  researchArea: string;
  expertiseTags: string[];
  researchInterests: string[];
  mentoringFocus: string[];
  bio: string;
  motivation?: string;
  linkedin?: string;
  website?: string;
  country: string;
  timeZone?: string;
}

interface MemberProfileModalProps {
  member: DirectoryMember;
  onClose: () => void;
  getRoleBadgeColor: (role: string) => string;
}

export function MemberProfileModal({ member, onClose, getRoleBadgeColor }: MemberProfileModalProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [editedMember, setEditedMember] = useState<DirectoryMember>(member);
  const [newTag, setNewTag] = useState("");

  const handleSave = () => {
    // In real app, this would save to database
    console.log("Saving profile:", editedMember);
    setShowSuccess(true);
    setIsEditing(false);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setEditedMember((prev) => ({ ...prev, [name]: value }));
  };

  const addTag = (field: 'expertiseTags' | 'researchInterests' | 'mentoringFocus') => {
    if (newTag.trim() && !editedMember[field].includes(newTag.trim())) {
      setEditedMember((prev) => ({
        ...prev,
        [field]: [...prev[field], newTag.trim()],
      }));
      setNewTag("");
    }
  };

  const removeTag = (tag: string, field: 'expertiseTags' | 'researchInterests' | 'mentoringFocus') => {
    setEditedMember((prev) => ({
      ...prev,
      [field]: prev[field].filter((t) => t !== tag),
    }));
  };

  const getEducationLevelLabel = (level: string) => {
    const labels = {
      bachelor: "Bachelor's",
      master: "Master's",
      mphil: "MPhil",
      phd: "PhD",
    };
    return labels[level as keyof typeof labels] || level;
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full my-8">
        {/* Success Toast */}
        {showSuccess && (
          <div className="fixed top-4 right-4 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 z-50">
            <CheckCircle className="w-5 h-5" />
            <span className="font-medium">Profile updated successfully!</span>
          </div>
        )}

        {/* Modal Header */}
        <div className="sticky top-0 bg-gradient-to-r from-red-900 to-emerald-800 px-6 py-4 flex items-center justify-between rounded-t-2xl z-10">
          <h2 className="text-2xl font-bold text-white">
            {isEditing ? "Edit Profile" : "Member Profile"}
          </h2>
          <div className="flex items-center gap-2">
            {!isEditing && (
              <button
                onClick={() => setIsEditing(true)}
                className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-lg transition-colors"
              >
                <Edit2 className="w-4 h-4" />
                Edit Profile
              </button>
            )}
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors"
            >
              <X className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>

        {/* Modal Content */}
        <div className="p-6 max-h-[calc(90vh-100px)] overflow-y-auto">
          {/* Profile Header */}
          <div className="flex items-start gap-4 mb-6 pb-6 border-b-2 border-gray-200">
            <div className="w-20 h-20 bg-gradient-to-br from-red-900 to-emerald-800 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-3xl font-bold text-white">
                {editedMember.name.charAt(0)}
              </span>
            </div>
            <div className="flex-1">
              {isEditing ? (
                <div className="grid md:grid-cols-2 gap-3 mb-2">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">
                      First Name
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={editedMember.firstName}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">
                      Last Name
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={editedMember.lastName}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              ) : (
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {editedMember.name}
                </h3>
              )}
              <span
                className={`inline-block px-3 py-1.5 rounded-full text-sm font-semibold border ${getRoleBadgeColor(editedMember.role)}`}
              >
                {editedMember.role}
              </span>
            </div>
          </div>

          {/* Bio Section */}
          <div className="mb-6">
            <h4 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
              <div className="w-1 h-5 bg-gradient-to-b from-red-900 to-emerald-800 rounded-full"></div>
              About
            </h4>
            {isEditing ? (
              <textarea
                name="bio"
                rows={4}
                value={editedMember.bio}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Tell us about yourself..."
              />
            ) : (
              <p className="text-gray-700 leading-relaxed">{editedMember.bio}</p>
            )}
          </div>

          {/* Personal & Contact Information */}
          <div className="mb-6">
            <h4 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
              <div className="w-1 h-5 bg-gradient-to-b from-red-900 to-emerald-800 rounded-full"></div>
              Contact Information
            </h4>
            <div className="grid md:grid-cols-2 gap-4 bg-gray-50 rounded-xl p-4">
              <div>
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                  Email
                </div>
                {isEditing ? (
                  <input
                    type="email"
                    name="email"
                    value={editedMember.email}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                ) : (
                  <div className="text-gray-900 font-semibold break-all">
                    {editedMember.email}
                  </div>
                )}
              </div>
              <div>
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                  LinkedIn
                </div>
                {isEditing ? (
                  <input
                    type="url"
                    name="linkedin"
                    value={editedMember.linkedin || ''}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="https://linkedin.com/in/yourprofile"
                  />
                ) : (
                  <div className="text-gray-900 font-semibold break-all">
                    {editedMember.linkedin || "Not provided"}
                  </div>
                )}
              </div>
              <div>
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                  Website
                </div>
                {isEditing ? (
                  <input
                    type="url"
                    name="website"
                    value={editedMember.website || ''}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="https://yourwebsite.com"
                  />
                ) : (
                  <div className="text-gray-900 font-semibold break-all">
                    {editedMember.website || "Not provided"}
                  </div>
                )}
              </div>
              <div>
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                  Country
                </div>
                {isEditing ? (
                  <input
                    type="text"
                    name="country"
                    value={editedMember.country}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                ) : (
                  <div className="text-gray-900 font-semibold">{editedMember.country}</div>
                )}
              </div>
            </div>
          </div>

          {/* Education */}
          <div className="mb-6">
            <h4 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
              <div className="w-1 h-5 bg-gradient-to-b from-red-900 to-emerald-800 rounded-full"></div>
              Education
            </h4>
            <div className="grid md:grid-cols-2 gap-4 bg-gray-50 rounded-xl p-4">
              <div>
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                  Highest Level of Education
                </div>
                {isEditing ? (
                  <select
                    name="educationLevel"
                    value={editedMember.educationLevel}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="bachelor">Bachelor's</option>
                    <option value="master">Master's</option>
                    <option value="mphil">MPhil</option>
                    <option value="phd">PhD</option>
                  </select>
                ) : (
                  <div className="text-gray-900 font-semibold">
                    {getEducationLevelLabel(editedMember.educationLevel)}
                  </div>
                )}
              </div>
              <div>
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                  Subject of Degree
                </div>
                {isEditing ? (
                  <input
                    type="text"
                    name="subjectOfDegree"
                    value={editedMember.subjectOfDegree}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                ) : (
                  <div className="text-gray-900 font-semibold">{editedMember.subjectOfDegree}</div>
                )}
              </div>
            </div>
          </div>

          {/* Academic/Professional Background */}
          <div className="mb-6">
            <h4 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
              <div className="w-1 h-5 bg-gradient-to-b from-red-900 to-emerald-800 rounded-full"></div>
              Academic & Professional Background
            </h4>
            <div className="grid md:grid-cols-2 gap-4 bg-gray-50 rounded-xl p-4">
              <div>
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                  Occupation
                </div>
                {isEditing ? (
                  <input
                    type="text"
                    name="occupation"
                    value={editedMember.occupation}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                ) : (
                  <div className="text-gray-900 font-semibold">{editedMember.occupation}</div>
                )}
              </div>
              <div>
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                  Institution
                </div>
                {isEditing ? (
                  <input
                    type="text"
                    name="institution"
                    value={editedMember.institution}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                ) : (
                  <div className="text-gray-900 font-semibold">{editedMember.institution}</div>
                )}
              </div>
              <div>
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                  Department
                </div>
                {isEditing ? (
                  <input
                    type="text"
                    name="department"
                    value={editedMember.department || ''}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                ) : (
                  <div className="text-gray-900 font-semibold">{editedMember.department || "Not provided"}</div>
                )}
              </div>
              <div>
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                  Years of Experience
                </div>
                {isEditing ? (
                  <input
                    type="number"
                    name="yearsExperience"
                    value={editedMember.yearsExperience || ''}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                ) : (
                  <div className="text-gray-900 font-semibold">
                    {editedMember.yearsExperience ? `${editedMember.yearsExperience} years` : "Not provided"}
                  </div>
                )}
              </div>
              <div>
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                  Research Area
                </div>
                {isEditing ? (
                  <input
                    type="text"
                    name="researchArea"
                    value={editedMember.researchArea}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                ) : (
                  <div className="text-gray-900 font-semibold">{editedMember.researchArea}</div>
                )}
              </div>
            </div>
          </div>

          {/* International Experience */}
          <div className="mb-6">
            <h4 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
              <div className="w-1 h-5 bg-gradient-to-b from-red-900 to-emerald-800 rounded-full"></div>
              International Experience
            </h4>
            <div className="bg-gray-50 rounded-xl p-4">
              <div className="mb-3">
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                  Has International Academic Experience
                </div>
                {isEditing ? (
                  <select
                    name="hasInternationalExperience"
                    value={editedMember.hasInternationalExperience}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                  </select>
                ) : (
                  <div className="text-gray-900 font-semibold">{editedMember.hasInternationalExperience === 'yes' ? 'Yes' : 'No'}</div>
                )}
              </div>
              {editedMember.hasInternationalExperience === 'yes' && (
                <div>
                  <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                    Details
                  </div>
                  {isEditing ? (
                    <textarea
                      name="internationalExperienceDetails"
                      rows={3}
                      value={editedMember.internationalExperienceDetails || ''}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      placeholder="Describe your international academic experience..."
                    />
                  ) : (
                    <div className="text-gray-700">{editedMember.internationalExperienceDetails || "Not provided"}</div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Expertise Tags */}
          <div className="mb-6">
            <h4 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
              <div className="w-1 h-5 bg-gradient-to-b from-red-900 to-emerald-800 rounded-full"></div>
              Expertise
            </h4>
            <div className="flex flex-wrap gap-2 mb-3">
              {editedMember.expertiseTags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                >
                  {tag}
                  {isEditing && (
                    <button
                      onClick={() => removeTag(tag, 'expertiseTags')}
                      className="hover:text-blue-900"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </span>
              ))}
            </div>
            {isEditing && (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag('expertiseTags'))}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Add expertise tag"
                />
                <button
                  onClick={() => addTag('expertiseTags')}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Add
                </button>
              </div>
            )}
          </div>

          {/* Research Interests */}
          <div className="mb-6">
            <h4 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
              <div className="w-1 h-5 bg-gradient-to-b from-red-900 to-emerald-800 rounded-full"></div>
              Research Interests
            </h4>
            <div className="flex flex-wrap gap-2 mb-3">
              {editedMember.researchInterests.map((interest) => (
                <span
                  key={interest}
                  className="inline-flex items-center gap-2 px-3 py-1.5 bg-green-100 text-green-800 rounded-full text-sm font-medium"
                >
                  {interest}
                  {isEditing && (
                    <button
                      onClick={() => removeTag(interest, 'researchInterests')}
                      className="hover:text-green-900"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </span>
              ))}
            </div>
            {isEditing && (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag('researchInterests'))}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Add research interest"
                />
                <button
                  onClick={() => addTag('researchInterests')}
                  className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Add
                </button>
              </div>
            )}
          </div>

          {/* Mentoring Focus */}
          <div className="mb-6">
            <h4 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
              <div className="w-1 h-5 bg-gradient-to-b from-red-900 to-emerald-800 rounded-full"></div>
              Mentoring Focus
            </h4>
            <div className="flex flex-wrap gap-2 mb-3">
              {editedMember.mentoringFocus.map((focus) => (
                <span
                  key={focus}
                  className="inline-flex items-center gap-2 px-3 py-1.5 bg-purple-100 text-purple-800 rounded-full text-sm font-medium"
                >
                  {focus}
                  {isEditing && (
                    <button
                      onClick={() => removeTag(focus, 'mentoringFocus')}
                      className="hover:text-purple-900"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </span>
              ))}
            </div>
            {isEditing && (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag('mentoringFocus'))}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Add mentoring focus area"
                />
                <button
                  onClick={() => addTag('mentoringFocus')}
                  className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Add
                </button>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-200">
            {isEditing ? (
              <>
                <button
                  onClick={() => {
                    setEditedMember(member);
                    setIsEditing(false);
                  }}
                  className="flex-1 px-6 py-3 border-2 border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg font-semibold transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-700 to-emerald-800 hover:from-emerald-800 hover:to-emerald-900 text-white rounded-lg font-semibold transition-all shadow-md"
                >
                  <Save className="w-5 h-5" />
                  Save Changes
                </button>
              </>
            ) : (
              <>
                <a
                  href={`mailto:${editedMember.email}?subject=Bahujan Scholars - Connection Request`}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-red-800 to-red-900 hover:from-red-900 hover:to-red-950 text-white rounded-lg font-semibold transition-all shadow-md"
                >
                  <Mail className="w-5 h-5" />
                  Send Email
                </a>
                {editedMember.linkedin && (
                  <a
                    href={editedMember.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-900 rounded-lg font-semibold transition-colors border-2 border-gray-200"
                  >
                    <Linkedin className="w-5 h-5" />
                    View LinkedIn
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}