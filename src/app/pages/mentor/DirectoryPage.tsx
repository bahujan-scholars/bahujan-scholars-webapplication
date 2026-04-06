import { MentorLayout } from "@/app/components/MentorLayout";
import { useState } from "react";
import {
  Search,
  MapPin,
  GraduationCap,
  Briefcase,
  Mail,
  Linkedin,
  ExternalLink,
  Filter,
  X,
  Eye,
} from "lucide-react";
import { MemberProfileModal } from "@/app/components/MemberProfileModal";

interface DirectoryMember {
  id: string;
  name: string;
  firstName: string;
  lastName: string;
  email: string;
  role: "Scholar" | "Mentor" | "Community Member";

  // Education
  educationLevel: "bachelor" | "master" | "mphil" | "phd";
  subjectOfDegree: string;

  // Academic/Professional Background
  hasInternationalExperience: "yes" | "no";
  internationalExperienceDetails?: string;
  occupation: string;
  institution: string;
  department?: string;
  yearsExperience?: number;

  // Research & Expertise
  researchArea: string;
  expertiseTags: string[];
  researchInterests: string[];
  mentoringFocus: string[];

  // About
  bio: string;
  motivation?: string;

  // Links
  linkedin?: string;
  website?: string;

  // Location & Availability
  country: string;
  timeZone?: string;
}

export default function DirectoryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterRole, setFilterRole] = useState<string>("all");
  const [filterCountry, setFilterCountry] =
    useState<string>("all");
  const [filterResearchArea, setFilterResearchArea] =
    useState<string>("all");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedMember, setSelectedMember] = useState<DirectoryMember | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editedMember, setEditedMember] = useState<DirectoryMember | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [newTag, setNewTag] = useState("");

  // Mock directory data
  const allMembers: DirectoryMember[] = [
    {
      id: "1",
      name: "Dr. Priya Sharma",
      firstName: "Priya",
      lastName: "Sharma",
      email: "priya.sharma@example.com",
      role: "Mentor",
      researchArea: "Machine Learning",
      institution: "Stanford University",
      country: "USA",
      linkedin: "https://linkedin.com/in/priyasharma",
      bio: "Assistant Professor specializing in AI and ML applications in healthcare.",
      educationLevel: "phd",
      subjectOfDegree: "Computer Science",
      hasInternationalExperience: "yes",
      internationalExperienceDetails:
        "Worked in research projects in Europe and Asia.",
      occupation: "Professor",
      department: "Computer Science",
      yearsExperience: 10,
      expertiseTags: ["AI", "ML", "Healthcare"],
      researchInterests: ["Deep Learning", "Neural Networks"],
      mentoringFocus: ["Data Science", "Machine Learning"],
    },
    {
      id: "2",
      name: "Rahul Verma",
      firstName: "Rahul",
      lastName: "Verma",
      email: "rahul.verma@example.com",
      role: "Scholar",
      researchArea: "Public Policy",
      institution: "University of Oxford",
      country: "UK",
      bio: "PhD candidate researching social policy and inequality.",
      educationLevel: "phd",
      subjectOfDegree: "Public Policy",
      hasInternationalExperience: "no",
      occupation: "PhD Candidate",
      department: "Social Policy",
      yearsExperience: 2,
      expertiseTags: ["Social Policy", "Inequality"],
      researchInterests: ["Social Justice", "Economic Policy"],
      mentoringFocus: ["Public Policy", "Economics"],
    },
    {
      id: "3",
      name: "Prof. Amit Patel",
      firstName: "Amit",
      lastName: "Patel",
      email: "amit.patel@example.com",
      role: "Mentor",
      researchArea: "Climate Science",
      institution: "MIT",
      country: "USA",
      linkedin: "https://linkedin.com/in/amitpatel",
      bio: "Professor of Environmental Science with focus on climate modeling.",
      educationLevel: "phd",
      subjectOfDegree: "Environmental Science",
      hasInternationalExperience: "yes",
      internationalExperienceDetails:
        "Collaborated with international research teams.",
      occupation: "Professor",
      department: "Environmental Science",
      yearsExperience: 15,
      expertiseTags: ["Climate Science", "Modeling"],
      researchInterests: ["Climate Change", "Environmental Policy"],
      mentoringFocus: ["Climate Science", "Environmental Studies"],
    },
    {
      id: "4",
      name: "Ananya Singh",
      firstName: "Ananya",
      lastName: "Singh",
      email: "ananya.singh@example.com",
      role: "Scholar",
      researchArea: "Neuroscience",
      institution: "University of Toronto",
      country: "Canada",
      bio: "Masters student studying cognitive neuroscience and brain imaging.",
      educationLevel: "master",
      subjectOfDegree: "Neuroscience",
      hasInternationalExperience: "no",
      occupation: "Masters Student",
      department: "Neuroscience",
      yearsExperience: 1,
      expertiseTags: ["Neuroscience", "Brain Imaging"],
      researchInterests: ["Cognitive Neuroscience", "Neuroimaging"],
      mentoringFocus: ["Neuroscience", "Cognitive Science"],
    },
    {
      id: "5",
      name: "Deepak Kumar",
      firstName: "Deepak",
      lastName: "Kumar",
      email: "deepak.kumar@example.com",
      role: "Community Member",
      researchArea: "Economics",
      institution: "Delhi School of Economics",
      country: "India",
      bio: "Aspiring PhD candidate interested in development economics.",
      educationLevel: "master",
      subjectOfDegree: "Economics",
      hasInternationalExperience: "no",
      occupation: "Aspiring PhD Candidate",
      department: "Economics",
      yearsExperience: 0,
      expertiseTags: ["Economics", "Development"],
      researchInterests: ["Development Economics", "Economic Growth"],
      mentoringFocus: ["Economics", "Development Studies"],
    },
    {
      id: "6",
      name: "Dr. Lakshmi Rao",
      firstName: "Lakshmi",
      lastName: "Rao",
      email: "lakshmi.rao@example.com",
      role: "Mentor",
      researchArea: "Sociology",
      institution: "UC Berkeley",
      country: "USA",
      linkedin: "https://linkedin.com/in/lakshmirao",
      bio: "Associate Professor researching caste, race, and social inequality.",
      educationLevel: "phd",
      subjectOfDegree: "Sociology",
      hasInternationalExperience: "yes",
      internationalExperienceDetails:
        "Conducted research in multiple countries.",
      occupation: "Associate Professor",
      department: "Sociology",
      yearsExperience: 12,
      expertiseTags: ["Sociology", "Inequality"],
      researchInterests: ["Caste", "Race", "Social Inequality"],
      mentoringFocus: ["Sociology", "Social Studies"],
    },
  ];

  // Get unique values for filters
  const countries = Array.from(
    new Set(allMembers.map((m) => m.country)),
  ).sort();
  const researchAreas = Array.from(
    new Set(allMembers.map((m) => m.researchArea)),
  ).sort();
  const roles = ["Scholar", "Mentor", "Community Member"];

  // Filter members
  const filteredMembers = allMembers.filter((member) => {
    const matchesSearch =
      member.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      member.researchArea
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      member.institution
        .toLowerCase()
        .includes(searchQuery.toLowerCase());

    const matchesRole =
      filterRole === "all" || member.role === filterRole;
    const matchesCountry =
      filterCountry === "all" ||
      member.country === filterCountry;
    const matchesResearchArea =
      filterResearchArea === "all" ||
      member.researchArea === filterResearchArea;

    return (
      matchesSearch &&
      matchesRole &&
      matchesCountry &&
      matchesResearchArea
    );
  });

  const clearFilters = () => {
    setFilterRole("all");
    setFilterCountry("all");
    setFilterResearchArea("all");
    setSearchQuery("");
  };

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case "Scholar":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "Mentor":
        return "bg-purple-100 text-purple-700 border-purple-200";
      case "Community Member":
        return "bg-teal-100 text-teal-700 border-teal-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  return (
    <MentorLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Online Directory
          </h1>
          <p className="text-gray-600">
            Search and connect with scholars, mentors, and
            community members.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
          {/* Search Bar */}
          <div className="mb-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, research area, or institution..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Filter Toggle */}
          <div className="flex items-center justify-between mb-3">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-3 py-1.5 text-sm font-semibold text-gray-700 hover:text-blue-600 transition-colors"
            >
              <Filter className="w-4 h-4" />
              {showFilters ? "Hide Filters" : "Show Filters"}
            </button>

            {(filterRole !== "all" ||
              filterCountry !== "all" ||
              filterResearchArea !== "all" ||
              searchQuery) && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-2 px-3 py-1.5 text-sm font-semibold text-red-600 hover:text-red-700 transition-colors"
              >
                <X className="w-4 h-4" />
                Clear All
              </button>
            )}
          </div>

          {/* Filters */}
          {showFilters && (
            <div className="grid md:grid-cols-3 gap-3 pt-3 border-t border-gray-200">
              {/* Role Filter */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Role
                </label>
                <select
                  value={filterRole}
                  onChange={(e) =>
                    setFilterRole(e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                >
                  <option value="all">All Roles</option>
                  {roles.map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
              </div>

              {/* Country Filter */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Country
                </label>
                <select
                  value={filterCountry}
                  onChange={(e) =>
                    setFilterCountry(e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                >
                  <option value="all">All Countries</option>
                  {countries.map((country) => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ))}
                </select>
              </div>

              {/* Research Area Filter */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Research Area
                </label>
                <select
                  value={filterResearchArea}
                  onChange={(e) =>
                    setFilterResearchArea(e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                >
                  <option value="all">
                    All Research Areas
                  </option>
                  {researchAreas.map((area) => (
                    <option key={area} value={area}>
                      {area}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="mb-4">
          <p className="text-sm text-gray-600">
            Showing{" "}
            <span className="font-semibold text-gray-900">
              {filteredMembers.length}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-gray-900">
              {allMembers.length}
            </span>{" "}
            members
          </p>
        </div>

        {/* Directory Grid */}
        {filteredMembers.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-4">
            {filteredMembers.map((member) => (
              <div
                key={member.id}
                className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-blue-300 hover:shadow-lg transition-all"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-teal-600 rounded-full flex items-center justify-center">
                      <span className="text-lg font-bold text-white">
                        {member.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">
                        {member.name}
                      </h3>
                      <span
                        className={`inline-block px-2 py-1 rounded-full text-xs font-semibold border ${getRoleBadgeColor(member.role)}`}
                      >
                        {member.role}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bio */}
                <p className="text-sm text-gray-700 mb-4">
                  {member.bio}
                </p>

                {/* Details */}
                <div className="space-y-2 mb-4 pb-4 border-b border-gray-200">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <GraduationCap className="w-4 h-4 text-blue-600 flex-shrink-0" />
                    <span className="font-semibold">
                      {member.researchArea}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Briefcase className="w-4 h-4 text-blue-600 flex-shrink-0" />
                    <span>{member.institution}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4 text-blue-600 flex-shrink-0" />
                    <span>{member.country}</span>
                  </div>
                </div>

                {/* Contact */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      setSelectedMember(member);
                      setShowModal(true);
                    }}
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white rounded-lg text-sm font-semibold transition-all shadow-sm"
                  >
                    <Eye className="w-4 h-4" />
                    View Profile
                  </button>
                  <a
                    href={`mailto:${member.email}?subject=Bahujan Scholars - Connection Request from ${member.name}`}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-semibold transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    Email
                  </a>
                  {member.linkedin && (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm font-semibold transition-colors"
                    >
                      <Linkedin className="w-4 h-4" />
                      LinkedIn
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-xl p-12 text-center">
            <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              No Members Found
            </h3>
            <p className="text-gray-600 mb-4">
              Try adjusting your search or filter criteria
            </p>
            <button
              onClick={clearFilters}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Info Banner */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-4">
          <p className="text-sm text-gray-700">
            <span className="font-semibold text-gray-900">
              Note:
            </span>{" "}
            This directory replaces the Google Drive member
            list. To message someone, use their email or visit
            the Consultation page to create a public post.
          </p>
        </div>
      </div>

      {/* Profile Modal */}
      {showModal && selectedMember && (
        <MemberProfileModal
          member={selectedMember}
          onClose={() => {
            setShowModal(false);
            setSelectedMember(null);
          }}
          getRoleBadgeColor={getRoleBadgeColor}
        />
      )}
    </MentorLayout>
  );
}