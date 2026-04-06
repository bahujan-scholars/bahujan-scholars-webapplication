import { MentorLayout } from '@/app/components/MentorLayout';
import { useState } from 'react';
import { 
  Upload,
  Search,
  Filter,
  FileText,
  File,
  Link as LinkIcon,
  Download,
  Eye,
  Trash2,
  Users,
  User,
  Calendar,
  Tag,
  X,
  Send,
  ExternalLink,
  Paperclip,
  CheckCircle
} from 'lucide-react';

type ResourceType = 'file' | 'link';
type AssignmentType = 'scholar' | 'group';
type VisibilityType = 'assigned' | 'private';

interface Resource {
  id: string;
  title: string;
  description: string;
  resourceType: ResourceType;
  fileName?: string;
  fileSize?: number;
  externalLink?: string;
  assignmentType: AssignmentType;
  assignedTo: string;
  assignedToId: string;
  programType: string;
  tags: string[];
  visibility: VisibilityType;
  uploadDate: string;
  downloads: number;
}

interface UploadFormData {
  title: string;
  description: string;
  resourceType: ResourceType;
  file: File | null;
  externalLink: string;
  assignmentType: AssignmentType;
  assignedTo: string[];
  tags: string[];
}

const availableTags = [
  'Application Materials',
  'Research Methods',
  'Writing Guide',
  'Sample Documents',
  'Funding Resources',
  'Career Development',
  'Academic Skills',
  'Interview Prep',
  'Reading List',
  'Workshop Materials',
  'Templates',
  'Reference Guide'
];

const mockScholars = [
  { id: 'sch001', name: 'Priya Sharma' },
  { id: 'sch002', name: 'Rahul Mehta' },
  { id: 'sch003', name: 'Anita Desai' },
  { id: 'sch004', name: 'Suresh Kumar' },
  { id: 'sch005', name: 'Meera Patel' }
];

const mockGroups = [
  { id: 'group001', name: 'PhD Application Success Cohort' },
  { id: 'group002', name: 'Research Methods Workshop' },
  { id: 'group003', name: 'Academic Writing Circle' }
];

export default function SharedResourcesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProgramType, setSelectedProgramType] = useState<'all' | '1:1' | 'group'>('all');
  const [selectedResourceType, setSelectedResourceType] = useState<'all' | ResourceType>('all');
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [viewResourceModalOpen, setViewResourceModalOpen] = useState(false);
  const [selectedResource, setSelectedResource] = useState<Resource | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  
  const [formData, setFormData] = useState<UploadFormData>({
    title: '',
    description: '',
    resourceType: 'file',
    file: null,
    externalLink: '',
    assignmentType: 'scholar',
    assignedTo: [],
    tags: []
  });

  // Mock resources data
  const resources: Resource[] = [
    {
      id: '1',
      title: 'PhD Statement of Purpose Template',
      description: 'Comprehensive template with examples and guidelines for crafting compelling personal statements',
      resourceType: 'file',
      fileName: 'SOP_Template_2026.pdf',
      fileSize: 2.4,
      assignmentType: 'scholar',
      assignedTo: 'Priya Sharma',
      assignedToId: 'sch001',
      programType: 'One-to-One Mentoring',
      tags: ['Application Materials', 'Writing Guide', 'Templates'],
      visibility: 'assigned',
      uploadDate: '2026-01-20',
      downloads: 3
    },
    {
      id: '2',
      title: 'NSF GRFP Application Guide',
      description: 'Step-by-step guide for completing NSF Graduate Research Fellowship Program applications',
      resourceType: 'link',
      externalLink: 'https://nsfgrfp.org/resources/guide',
      assignmentType: 'group',
      assignedTo: 'PhD Application Success Cohort',
      assignedToId: 'group001',
      programType: 'Group Mentoring',
      tags: ['Funding Resources', 'Application Materials', 'Reference Guide'],
      visibility: 'assigned',
      uploadDate: '2026-01-18',
      downloads: 24
    },
    {
      id: '3',
      title: 'Research Methodology Reading List',
      description: 'Curated list of essential readings on qualitative and quantitative research methods',
      resourceType: 'file',
      fileName: 'Research_Methods_ReadingList.pdf',
      fileSize: 0.8,
      assignmentType: 'group',
      assignedTo: 'Research Methods Workshop',
      assignedToId: 'group002',
      programType: 'Group Mentoring',
      tags: ['Research Methods', 'Reading List', 'Academic Skills'],
      visibility: 'assigned',
      uploadDate: '2026-01-15',
      downloads: 18
    },
    {
      id: '4',
      title: 'CV Template for Graduate Students',
      description: 'Academic CV template tailored for graduate school applications with formatting guide',
      resourceType: 'file',
      fileName: 'Academic_CV_Template.docx',
      fileSize: 1.2,
      assignmentType: 'scholar',
      assignedTo: 'Rahul Mehta',
      assignedToId: 'sch002',
      programType: 'One-to-One Mentoring',
      tags: ['Application Materials', 'Templates', 'Career Development'],
      visibility: 'assigned',
      uploadDate: '2026-01-14',
      downloads: 2
    },
    {
      id: '5',
      title: 'Faculty Email Outreach Examples',
      description: 'Sample emails for reaching out to potential PhD advisors with best practices',
      resourceType: 'file',
      fileName: 'Faculty_Outreach_Examples.pdf',
      fileSize: 1.5,
      assignmentType: 'group',
      assignedTo: 'PhD Application Success Cohort',
      assignedToId: 'group001',
      programType: 'Group Mentoring',
      tags: ['Application Materials', 'Sample Documents', 'Templates'],
      visibility: 'assigned',
      uploadDate: '2026-01-12',
      downloads: 20
    },
    {
      id: '6',
      title: 'Academic Writing Resources Database',
      description: 'Comprehensive database of writing resources, style guides, and grammar tools',
      resourceType: 'link',
      externalLink: 'https://writingresources.edu',
      assignmentType: 'group',
      assignedTo: 'Academic Writing Circle',
      assignedToId: 'group003',
      programType: 'Group Mentoring',
      tags: ['Writing Guide', 'Reference Guide', 'Academic Skills'],
      visibility: 'assigned',
      uploadDate: '2026-01-10',
      downloads: 12
    },
    {
      id: '7',
      title: 'Interview Preparation Checklist',
      description: 'Detailed checklist for preparing for graduate school admission interviews',
      resourceType: 'file',
      fileName: 'Interview_Prep_Checklist.pdf',
      fileSize: 0.6,
      assignmentType: 'scholar',
      assignedTo: 'Anita Desai',
      assignedToId: 'sch003',
      programType: 'One-to-One Mentoring',
      tags: ['Interview Prep', 'Application Materials', 'Templates'],
      visibility: 'assigned',
      uploadDate: '2026-01-08',
      downloads: 1
    },
    {
      id: '8',
      title: 'Funding Opportunities Spreadsheet',
      description: 'Live spreadsheet of fellowship and funding opportunities for graduate students',
      resourceType: 'link',
      externalLink: 'https://docs.google.com/spreadsheets/funding-opportunities',
      assignmentType: 'scholar',
      assignedTo: 'Suresh Kumar',
      assignedToId: 'sch004',
      programType: 'One-to-One Mentoring',
      tags: ['Funding Resources', 'Reference Guide'],
      visibility: 'assigned',
      uploadDate: '2026-01-05',
      downloads: 5
    }
  ];

  const filteredResources = resources.filter(resource => {
    const matchesSearch = 
      resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesProgramType = 
      selectedProgramType === 'all' || 
      (selectedProgramType === '1:1' && resource.assignmentType === 'scholar') ||
      (selectedProgramType === 'group' && resource.assignmentType === 'group');
    
    const matchesResourceType = selectedResourceType === 'all' || resource.resourceType === selectedResourceType;
    
    return matchesSearch && matchesProgramType && matchesResourceType;
  });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
      setFormData({ ...formData, file: e.target.files[0] });
    }
  };

  const toggleTag = (tag: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.includes(tag)
        ? prev.tags.filter(t => t !== tag)
        : [...prev.tags, tag]
    }));
  };

  const toggleAssignment = (id: string) => {
    setFormData(prev => ({
      ...prev,
      assignedTo: prev.assignedTo.includes(id)
        ? prev.assignedTo.filter(a => a !== id)
        : [...prev.assignedTo, id]
    }));
  };

  const handleUpload = () => {
    console.log('Uploading resource:', formData);
    // In real app, upload via API
    setUploadModalOpen(false);
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      resourceType: 'file',
      file: null,
      externalLink: '',
      assignmentType: 'scholar',
      assignedTo: [],
      tags: []
    });
    setSelectedFile(null);
  };

  const handleDownloadResource = (resource: Resource) => {
    // In real app, this would download from server
    console.log('Downloading:', resource.fileName);
    // Simulate download
    const link = document.createElement('a');
    link.href = '#'; // In real app, this would be the actual file URL
    link.download = resource.fileName || 'download';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleViewResource = (resource: Resource) => {
    setSelectedResource(resource);
    setViewResourceModalOpen(true);
  };

  const totalResources = resources.length;
  const fileResources = resources.filter(r => r.resourceType === 'file').length;
  const linkResources = resources.filter(r => r.resourceType === 'link').length;

  return (
    <MentorLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Shared Resources</h1>
              <p className="text-gray-600">Manage and share resources with your scholars and groups</p>
            </div>
            <button
              onClick={() => setUploadModalOpen(true)}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
            >
              <Upload className="w-4 h-4" />
              Upload Resource
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white border border-gray-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <FileText className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-gray-700">Total Resources</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">{totalResources}</div>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <File className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-gray-700">Files Uploaded</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">{fileResources}</div>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <LinkIcon className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-gray-700">External Links</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">{linkResources}</div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search resources..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Program Type Filter */}
            <div>
              <select
                value={selectedProgramType}
                onChange={(e) => setSelectedProgramType(e.target.value as 'all' | '1:1' | 'group')}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Programs</option>
                <option value="1:1">One-to-One Mentoring</option>
                <option value="group">Group Mentoring</option>
              </select>
            </div>

            {/* Resource Type Filter */}
            <div>
              <select
                value={selectedResourceType}
                onChange={(e) => setSelectedResourceType(e.target.value as 'all' | ResourceType)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Resource Types</option>
                <option value="file">Files Only</option>
                <option value="link">Links Only</option>
              </select>
            </div>
          </div>
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredResources.length === 0 ? (
            <div className="col-span-2 bg-white rounded-xl border border-gray-200 p-12 text-center">
              <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600 font-medium mb-2">No resources found</p>
              <p className="text-sm text-gray-500 mb-4">Try adjusting your filters or upload a new resource</p>
              <button
                onClick={() => setUploadModalOpen(true)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors inline-flex items-center gap-2"
              >
                <Upload className="w-4 h-4" />
                Upload Resource
              </button>
            </div>
          ) : (
            filteredResources.map((resource) => (
              <div
                key={resource.id}
                className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-all"
              >
                {/* Resource Header */}
                <div className="flex items-start gap-3 mb-3">
                  <div className={`p-2 rounded-lg ${
                    resource.resourceType === 'file' 
                      ? 'bg-blue-50' 
                      : 'bg-green-50'
                  }`}>
                    {resource.resourceType === 'file' ? (
                      <File className="w-5 h-5 text-blue-600" />
                    ) : (
                      <LinkIcon className="w-5 h-5 text-green-600" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-semibold text-gray-900 mb-1">{resource.title}</h3>
                    <p className="text-sm text-gray-600 line-clamp-2">{resource.description}</p>
                  </div>
                </div>

                {/* Resource Details */}
                {resource.resourceType === 'file' && resource.fileName && (
                  <div className="flex items-center gap-2 text-xs text-gray-500 mb-3 ml-11">
                    <Paperclip className="w-3 h-3" />
                    <span>{resource.fileName}</span>
                    {resource.fileSize && (
                      <>
                        <span>•</span>
                        <span>{resource.fileSize} MB</span>
                      </>
                    )}
                  </div>
                )}

                {resource.resourceType === 'link' && resource.externalLink && (
                  <div className="flex items-center gap-2 text-xs text-gray-500 mb-3 ml-11">
                    <ExternalLink className="w-3 h-3" />
                    <span className="truncate">{resource.externalLink}</span>
                  </div>
                )}

                {/* Assignment Info */}
                <div className="flex items-center gap-2 mb-3 ml-11">
                  <div className="flex items-center gap-1.5 text-xs">
                    {resource.assignmentType === 'scholar' ? (
                      <User className="w-3.5 h-3.5 text-blue-600" />
                    ) : (
                      <Users className="w-3.5 h-3.5 text-purple-600" />
                    )}
                    <span className="text-gray-700 font-medium">{resource.assignedTo}</span>
                  </div>
                  <span className="text-gray-300">•</span>
                  <span className="text-xs text-gray-500">{resource.programType}</span>
                </div>

                {/* Tags */}
                {resource.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-3 ml-11">
                    {resource.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 px-2 py-0.5 bg-gray-100 text-gray-700 rounded text-xs"
                      >
                        <Tag className="w-2.5 h-2.5" />
                        {tag}
                      </span>
                    ))}
                    {resource.tags.length > 3 && (
                      <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs">
                        +{resource.tags.length - 3}
                      </span>
                    )}
                  </div>
                )}

                {/* Footer */}
                <div className="flex items-center justify-between pt-3 border-t border-gray-100 ml-11">
                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {formatDate(resource.uploadDate)}
                    </div>
                    <div className="flex items-center gap-1">
                      <Download className="w-3 h-3" />
                      {resource.downloads} downloads
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    {resource.resourceType === 'file' ? (
                      <button
                        onClick={() => handleDownloadResource(resource)}
                        className="p-1.5 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                    ) : (
                      <a
                        href={resource.externalLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 text-green-600 hover:bg-green-50 rounded transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                    <button
                      onClick={() => handleViewResource(resource)}
                      className="p-1.5 text-gray-600 hover:bg-gray-100 rounded transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Upload Resource Modal */}
      {uploadModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between sticky top-0 bg-white">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Upload Resource</h2>
                <p className="text-sm text-gray-600 mt-1">Share files or links with your scholars and groups</p>
              </div>
              <button
                onClick={() => {
                  setUploadModalOpen(false);
                  resetForm();
                }}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Resource Type Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Resource Type <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setFormData({ ...formData, resourceType: 'file' })}
                    className={`p-4 border-2 rounded-lg transition-all ${
                      formData.resourceType === 'file'
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <File className={`w-6 h-6 mx-auto mb-2 ${
                      formData.resourceType === 'file' ? 'text-blue-600' : 'text-gray-400'
                    }`} />
                    <p className={`text-sm font-medium ${
                      formData.resourceType === 'file' ? 'text-blue-900' : 'text-gray-700'
                    }`}>
                      Upload File
                    </p>
                    <p className="text-xs text-gray-500 mt-1">PDF, DOC, PPT, ZIP</p>
                  </button>
                  <button
                    onClick={() => setFormData({ ...formData, resourceType: 'link' })}
                    className={`p-4 border-2 rounded-lg transition-all ${
                      formData.resourceType === 'link'
                        ? 'border-green-600 bg-green-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <LinkIcon className={`w-6 h-6 mx-auto mb-2 ${
                      formData.resourceType === 'link' ? 'text-green-600' : 'text-gray-400'
                    }`} />
                    <p className={`text-sm font-medium ${
                      formData.resourceType === 'link' ? 'text-green-900' : 'text-gray-700'
                    }`}>
                      External Link
                    </p>
                    <p className="text-xs text-gray-500 mt-1">URL to external resource</p>
                  </button>
                </div>
              </div>

              {/* File Upload or Link Input */}
              {formData.resourceType === 'file' ? (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    File Upload <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="file"
                    id="resource-file-upload"
                    className="hidden"
                    onChange={handleFileChange}
                    accept=".pdf,.doc,.docx,.ppt,.pptx,.zip,.txt"
                  />
                  <label
                    htmlFor="resource-file-upload"
                    className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors cursor-pointer block"
                  >
                    <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    {selectedFile ? (
                      <div>
                        <p className="text-sm text-gray-900 font-medium mb-1">
                          {selectedFile.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                    ) : (
                      <>
                        <p className="text-sm text-gray-600 mb-1">
                          <span className="text-blue-600 font-medium">Click to upload</span> or drag and drop
                        </p>
                        <p className="text-xs text-gray-500">PDF, DOC, PPT, ZIP, or TXT (max. 25MB)</p>
                      </>
                    )}
                  </label>
                </div>
              ) : (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    External Link URL <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="url"
                    value={formData.externalLink}
                    onChange={(e) => setFormData({ ...formData, externalLink: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="https://example.com/resource"
                  />
                </div>
              )}

              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Resource Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter a descriptive title"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Describe the resource and how scholars should use it..."
                />
              </div>

              {/* Assignment Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Assign To <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <button
                    onClick={() => setFormData({ ...formData, assignmentType: 'scholar', assignedTo: [] })}
                    className={`p-3 border-2 rounded-lg transition-all ${
                      formData.assignmentType === 'scholar'
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <User className={`w-5 h-5 mx-auto mb-1 ${
                      formData.assignmentType === 'scholar' ? 'text-blue-600' : 'text-gray-400'
                    }`} />
                    <p className={`text-sm font-medium ${
                      formData.assignmentType === 'scholar' ? 'text-blue-900' : 'text-gray-700'
                    }`}>
                      Individual Scholar(s)
                    </p>
                  </button>
                  <button
                    onClick={() => setFormData({ ...formData, assignmentType: 'group', assignedTo: [] })}
                    className={`p-3 border-2 rounded-lg transition-all ${
                      formData.assignmentType === 'group'
                        ? 'border-purple-600 bg-purple-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <Users className={`w-5 h-5 mx-auto mb-1 ${
                      formData.assignmentType === 'group' ? 'text-purple-600' : 'text-gray-400'
                    }`} />
                    <p className={`text-sm font-medium ${
                      formData.assignmentType === 'group' ? 'text-purple-900' : 'text-gray-700'
                    }`}>
                      Group(s)
                    </p>
                  </button>
                </div>

                {/* Scholar/Group Selection */}
                <div className="border border-gray-200 rounded-lg p-4 max-h-48 overflow-y-auto">
                  {formData.assignmentType === 'scholar' ? (
                    <div className="space-y-2">
                      {mockScholars.map((scholar) => (
                        <label
                          key={scholar.id}
                          className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={formData.assignedTo.includes(scholar.id)}
                            onChange={() => toggleAssignment(scholar.id)}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          <span className="text-sm text-gray-900">{scholar.name}</span>
                        </label>
                      ))}
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {mockGroups.map((group) => (
                        <label
                          key={group.id}
                          className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={formData.assignedTo.includes(group.id)}
                            onChange={() => toggleAssignment(group.id)}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          <span className="text-sm text-gray-900">{group.name}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>
                {formData.assignedTo.length > 0 && (
                  <p className="text-xs text-gray-600 mt-2">
                    {formData.assignedTo.length} {formData.assignmentType === 'scholar' ? 'scholar(s)' : 'group(s)'} selected
                  </p>
                )}
              </div>

              {/* Academic Tags */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Academic Tags (Optional)
                </label>
                <div className="flex flex-wrap gap-2">
                  {availableTags.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => toggleTag(tag)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                        formData.tags.includes(tag)
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              {/* Info Notice */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-blue-900 mb-1">Resource Sharing</p>
                    <p className="text-xs text-blue-700">
                      This resource will be visible to all assigned scholars/groups. They will receive a notification about the new resource.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="p-6 border-t border-gray-200 bg-gray-50 flex items-center justify-end gap-3 sticky bottom-0">
              <button
                onClick={() => {
                  setUploadModalOpen(false);
                  resetForm();
                }}
                className="px-4 py-2 border border-gray-300 hover:bg-white text-gray-700 text-sm font-medium rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleUpload}
                className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
              >
                <Upload className="w-4 h-4" />
                Upload Resource
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View Resource Modal */}
      {viewResourceModalOpen && selectedResource && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between sticky top-0 bg-white">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Resource Details</h2>
                <p className="text-sm text-gray-600 mt-1">{selectedResource.resourceType === 'file' ? 'File Resource' : 'External Link'}</p>
              </div>
              <button
                onClick={() => setViewResourceModalOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Resource Title & Icon */}
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-lg ${
                  selectedResource.resourceType === 'file' ? 'bg-blue-50' : 'bg-green-50'
                }`}>
                  {selectedResource.resourceType === 'file' ? (
                    <File className="w-8 h-8 text-blue-600" />
                  ) : (
                    <LinkIcon className="w-8 h-8 text-green-600" />
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">{selectedResource.title}</h3>
                  <p className="text-sm text-gray-600">{selectedResource.description}</p>
                </div>
              </div>

              {/* File Details */}
              {selectedResource.resourceType === 'file' && selectedResource.fileName && (
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-3">File Information</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">File Name:</span>
                      <span className="text-gray-900 font-medium">{selectedResource.fileName}</span>
                    </div>
                    {selectedResource.fileSize && (
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">File Size:</span>
                        <span className="text-gray-900 font-medium">{selectedResource.fileSize} MB</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Link Details */}
              {selectedResource.resourceType === 'link' && selectedResource.externalLink && (
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">External Link</h4>
                  <a
                    href={selectedResource.externalLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-blue-600 hover:text-blue-700 hover:underline break-all flex items-center gap-2"
                  >
                    {selectedResource.externalLink}
                    <ExternalLink className="w-3 h-3 flex-shrink-0" />
                  </a>
                </div>
              )}

              {/* Assignment Details */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="text-sm font-medium text-gray-700 mb-3">Assignment</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Assigned To:</span>
                    <span className="text-gray-900 font-medium flex items-center gap-2">
                      {selectedResource.assignmentType === 'scholar' ? (
                        <User className="w-4 h-4 text-blue-600" />
                      ) : (
                        <Users className="w-4 h-4 text-purple-600" />
                      )}
                      {selectedResource.assignedTo}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Program Type:</span>
                    <span className="text-gray-900 font-medium">{selectedResource.programType}</span>
                  </div>
                </div>
              </div>

              {/* Tags */}
              {selectedResource.tags.length > 0 && (
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-3">Tags</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedResource.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg text-xs font-medium"
                      >
                        <Tag className="w-3 h-3" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Metadata */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="text-sm font-medium text-gray-700 mb-3">Metadata</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600 mb-1">Upload Date</p>
                    <p className="text-gray-900 font-medium">{formatDate(selectedResource.uploadDate)}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 mb-1">Downloads</p>
                    <p className="text-gray-900 font-medium">{selectedResource.downloads} times</p>
                  </div>
                  <div>
                    <p className="text-gray-600 mb-1">Visibility</p>
                    <p className="text-gray-900 font-medium capitalize">{selectedResource.visibility}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 mb-1">Resource ID</p>
                    <p className="text-gray-900 font-medium">{selectedResource.id}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="p-6 border-t border-gray-200 bg-gray-50 flex items-center justify-end gap-3 sticky bottom-0">
              <button
                onClick={() => setViewResourceModalOpen(false)}
                className="px-4 py-2 border border-gray-300 hover:bg-white text-gray-700 text-sm font-medium rounded-lg transition-colors"
              >
                Close
              </button>
              {selectedResource.resourceType === 'file' ? (
                <button
                  onClick={() => {
                    handleDownloadResource(selectedResource);
                    setViewResourceModalOpen(false);
                  }}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download File
                </button>
              ) : (
                <a
                  href={selectedResource.externalLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  Open Link
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </MentorLayout>
  );
}