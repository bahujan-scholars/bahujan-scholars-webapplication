import { AdminLayout } from '@/app/components/AdminLayout';
import { useState } from 'react';
import {
  FolderOpen, Upload, Filter, Search, FileText, Video, FileImage,
  File, Download, Edit, Eye, Archive, ChevronDown, X,
  CheckCircle, AlertCircle, Calendar, User, Tag, Folder, Plus,
  ArrowLeft, Lock, Unlock, Users, Globe, Trash2, MoreVertical
} from 'lucide-react';

type ResourceType = 'Comprehensive Exam' | 'Proposal Paper' | 'Research Statement' | 'Template' | 'Other';
type Visibility = 'Admin Only' | 'Mentors' | 'Scholars' | 'Public';
type BinType = 'Comprehensive Exam Papers' | 'Proposal Papers' | 'Research Statements' | 'Templates';

interface Document {
  id: string;
  title: string;
  bin: BinType;
  uploadedBy: string;
  uploadedByRole: 'Admin' | 'Mentor' | 'Mentee' | 'Community';
  uploadedDate: string;
  fileSize: string;
  tags: string[];
  visibility: Visibility;
  downloads: number;
  description?: string;
  fileType: 'PDF' | 'DOC' | 'DOCX' | 'PPT' | 'TXT';
}

interface Bin {
  id: string;
  name: BinType;
  description: string;
  icon: typeof Folder;
  color: string;
  documentCount: number;
  lastUpdated: string;
  uploadPermissions: string[];
}

export default function RepositoryManagementPage() {
  const [currentView, setCurrentView] = useState<'bins' | 'documents'>('bins');
  const [selectedBin, setSelectedBin] = useState<BinType | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);
  const [toastMessage, setToastMessage] = useState('');
  const [visibilityFilter, setVisibilityFilter] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  // Upload form state
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadBin, setUploadBin] = useState<BinType>('Templates');
  const [uploadDescription, setUploadDescription] = useState('');
  const [uploadTags, setUploadTags] = useState('');
  const [uploadVisibility, setUploadVisibility] = useState<Visibility>('Scholars');

  // Edit form state
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editTags, setEditTags] = useState('');
  const [editVisibility, setEditVisibility] = useState<Visibility>('Scholars');

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(''), 3000);
  };

  // Mock data - Bins
  const bins: Bin[] = [
    {
      id: 'bin1',
      name: 'Comprehensive Exam Papers',
      description: 'Past comprehensive exam papers and sample questions across disciplines',
      icon: FileText,
      color: 'from-blue-500 to-blue-600',
      documentCount: 24,
      lastUpdated: '2026-01-20',
      uploadPermissions: ['Admin', 'Mentor', 'Mentee']
    },
    {
      id: 'bin2',
      name: 'Proposal Papers',
      description: 'Research proposal examples and accepted proposals from various fields',
      icon: File,
      color: 'from-purple-500 to-purple-600',
      documentCount: 18,
      lastUpdated: '2026-01-18',
      uploadPermissions: ['Admin', 'Mentor', 'Mentee']
    },
    {
      id: 'bin3',
      name: 'Research Statements',
      description: 'Sample research statements for PhD and postdoc applications',
      icon: FileText,
      color: 'from-green-500 to-green-600',
      documentCount: 31,
      lastUpdated: '2026-01-22',
      uploadPermissions: ['Admin', 'Mentor', 'Mentee']
    },
    {
      id: 'bin4',
      name: 'Templates',
      description: 'Downloadable templates for SOP, CV, emails, and other documents',
      icon: Folder,
      color: 'from-amber-500 to-amber-600',
      documentCount: 15,
      lastUpdated: '2026-01-15',
      uploadPermissions: ['Admin', 'Mentor']
    }
  ];

  // Mock data - Documents
  const allDocuments: Document[] = [
    // Comprehensive Exam Papers
    {
      id: 'd1',
      title: 'Computer Science Comprehensive Exam - Stanford 2024',
      bin: 'Comprehensive Exam Papers',
      uploadedBy: 'Dr. Rajesh Kumar',
      uploadedByRole: 'Mentor',
      uploadedDate: '2026-01-20',
      fileSize: '2.4 MB',
      tags: ['Computer Science', 'Algorithms', 'Theory'],
      visibility: 'Scholars',
      downloads: 156,
      description: 'Comprehensive exam covering algorithms, data structures, and theory',
      fileType: 'PDF'
    },
    {
      id: 'd2',
      title: 'Economics PhD Qualifying Exam - MIT 2023',
      bin: 'Comprehensive Exam Papers',
      uploadedBy: 'Prof. Priya Sharma',
      uploadedByRole: 'Mentor',
      uploadedDate: '2026-01-18',
      fileSize: '1.8 MB',
      tags: ['Economics', 'Microeconomics', 'Econometrics'],
      visibility: 'Scholars',
      downloads: 92,
      fileType: 'PDF'
    },
    {
      id: 'd3',
      title: 'Biology Comprehensive Exam - UC Berkeley 2024',
      bin: 'Comprehensive Exam Papers',
      uploadedBy: 'Dr. Amit Patel',
      uploadedByRole: 'Mentor',
      uploadedDate: '2026-01-15',
      fileSize: '3.1 MB',
      tags: ['Biology', 'Molecular Biology', 'Genetics'],
      visibility: 'Public',
      downloads: 203,
      fileType: 'PDF'
    },
    
    // Proposal Papers
    {
      id: 'd4',
      title: 'Machine Learning Research Proposal - Accepted at CMU',
      bin: 'Proposal Papers',
      uploadedBy: 'Ananya Desai',
      uploadedByRole: 'Mentee',
      uploadedDate: '2026-01-18',
      fileSize: '1.2 MB',
      tags: ['Machine Learning', 'AI', 'Computer Science'],
      visibility: 'Scholars',
      downloads: 245,
      description: 'Proposal on federated learning accepted at Carnegie Mellon University',
      fileType: 'PDF'
    },
    {
      id: 'd5',
      title: 'Social Science Research Proposal - Oxford University',
      bin: 'Proposal Papers',
      uploadedBy: 'Kavita Singh',
      uploadedByRole: 'Mentee',
      uploadedDate: '2026-01-16',
      fileSize: '980 KB',
      tags: ['Social Science', 'Sociology', 'Inequality'],
      visibility: 'Scholars',
      downloads: 178,
      description: 'Research on caste and inequality in higher education',
      fileType: 'PDF'
    },
    {
      id: 'd6',
      title: 'Climate Change Research Proposal - ETH Zurich',
      bin: 'Proposal Papers',
      uploadedBy: 'Dr. Meera Nair',
      uploadedByRole: 'Mentor',
      uploadedDate: '2026-01-14',
      fileSize: '1.5 MB',
      tags: ['Climate Science', 'Environmental Science'],
      visibility: 'Public',
      downloads: 312,
      fileType: 'PDF'
    },

    // Research Statements
    {
      id: 'd7',
      title: 'Research Statement - Computer Vision PhD Application',
      bin: 'Research Statements',
      uploadedBy: 'Rohan Mehta',
      uploadedByRole: 'Mentee',
      uploadedDate: '2026-01-22',
      fileSize: '650 KB',
      tags: ['Computer Vision', 'Deep Learning', 'AI'],
      visibility: 'Scholars',
      downloads: 189,
      description: 'Successful research statement for PhD in Computer Vision',
      fileType: 'PDF'
    },
    {
      id: 'd8',
      title: 'Research Statement - Public Health - Harvard',
      bin: 'Research Statements',
      uploadedBy: 'Dr. Sunita Rao',
      uploadedByRole: 'Mentor',
      uploadedDate: '2026-01-21',
      fileSize: '720 KB',
      tags: ['Public Health', 'Epidemiology', 'Health Policy'],
      visibility: 'Scholars',
      downloads: 267,
      fileType: 'PDF'
    },
    {
      id: 'd9',
      title: 'Research Statement - Political Science - Columbia',
      bin: 'Research Statements',
      uploadedBy: 'Aditya Verma',
      uploadedByRole: 'Mentee',
      uploadedDate: '2026-01-19',
      fileSize: '580 KB',
      tags: ['Political Science', 'Democracy', 'South Asia'],
      visibility: 'Public',
      downloads: 198,
      fileType: 'PDF'
    },

    // Templates
    {
      id: 'd10',
      title: 'Statement of Purpose Template - STEM Fields',
      bin: 'Templates',
      uploadedBy: 'Admin User',
      uploadedByRole: 'Admin',
      uploadedDate: '2026-01-15',
      fileSize: '145 KB',
      tags: ['SOP', 'Template', 'STEM'],
      visibility: 'Public',
      downloads: 542,
      description: 'Comprehensive SOP template for STEM PhD applications',
      fileType: 'DOCX'
    },
    {
      id: 'd11',
      title: 'Academic CV Template - Social Sciences',
      bin: 'Templates',
      uploadedBy: 'Admin User',
      uploadedByRole: 'Admin',
      uploadedDate: '2026-01-14',
      fileSize: '98 KB',
      tags: ['CV', 'Template', 'Social Sciences'],
      visibility: 'Public',
      downloads: 423,
      fileType: 'DOCX'
    },
    {
      id: 'd12',
      title: 'Email Template - Contacting Professors',
      bin: 'Templates',
      uploadedBy: 'Dr. Anjali Gupta',
      uploadedByRole: 'Mentor',
      uploadedDate: '2026-01-12',
      fileSize: '52 KB',
      tags: ['Email', 'Template', 'Networking'],
      visibility: 'Public',
      downloads: 678,
      description: 'Professional email templates for reaching out to potential advisors',
      fileType: 'DOCX'
    },
    {
      id: 'd13',
      title: 'Research Proposal Outline Template',
      bin: 'Templates',
      uploadedBy: 'Admin User',
      uploadedByRole: 'Admin',
      uploadedDate: '2026-01-10',
      fileSize: '124 KB',
      tags: ['Research Proposal', 'Template', 'Outline'],
      visibility: 'Scholars',
      downloads: 389,
      fileType: 'DOCX'
    }
  ];

  // Filtered documents based on selected bin and search
  const filteredDocuments = allDocuments.filter(doc => {
    const matchesBin = selectedBin ? doc.bin === selectedBin : true;
    const matchesSearch = searchQuery
      ? doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
        doc.uploadedBy.toLowerCase().includes(searchQuery.toLowerCase())
      : true;
    const matchesVisibility = visibilityFilter !== 'all' ? doc.visibility === visibilityFilter : true;
    
    return matchesBin && matchesSearch && matchesVisibility;
  });

  const handleOpenBin = (binName: BinType) => {
    setSelectedBin(binName);
    setCurrentView('documents');
    setSearchQuery('');
    setVisibilityFilter('all');
  };

  const handleBackToBins = () => {
    setCurrentView('bins');
    setSelectedBin(null);
    setSearchQuery('');
    setVisibilityFilter('all');
  };

  const handleUploadDocument = () => {
    if (!uploadFile || !uploadTitle.trim()) {
      showToast('Please fill in all required fields');
      return;
    }

    showToast(`Document "${uploadTitle}" uploaded successfully to ${uploadBin}!`);
    setShowUploadModal(false);
    resetUploadForm();
  };

  const resetUploadForm = () => {
    setUploadFile(null);
    setUploadTitle('');
    setUploadBin('Templates');
    setUploadDescription('');
    setUploadTags('');
    setUploadVisibility('Scholars');
  };

  const openEditModal = (doc: Document) => {
    setSelectedDocument(doc);
    setEditTitle(doc.title);
    setEditDescription(doc.description || '');
    setEditTags(doc.tags.join(', '));
    setEditVisibility(doc.visibility);
    setShowEditModal(true);
  };

  const handleEditDocument = () => {
    if (!editTitle.trim()) {
      showToast('Title is required');
      return;
    }

    showToast(`Document "${editTitle}" updated successfully!`);
    setShowEditModal(false);
    setSelectedDocument(null);
  };

  const openDeleteModal = (doc: Document) => {
    setSelectedDocument(doc);
    setShowDeleteModal(true);
  };

  const handleDeleteDocument = () => {
    showToast(`Document "${selectedDocument?.title}" deleted successfully!`);
    setShowDeleteModal(false);
    setSelectedDocument(null);
  };

  const handleDownloadDocument = (doc: Document) => {
    showToast(`Downloading "${doc.title}"...`);
  };

  const getVisibilityIcon = (visibility: Visibility) => {
    switch (visibility) {
      case 'Admin Only':
        return <Lock className="w-3.5 h-3.5" />;
      case 'Mentors':
        return <Users className="w-3.5 h-3.5" />;
      case 'Scholars':
        return <Unlock className="w-3.5 h-3.5" />;
      case 'Public':
        return <Globe className="w-3.5 h-3.5" />;
    }
  };

  const getVisibilityColor = (visibility: Visibility) => {
    switch (visibility) {
      case 'Admin Only':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'Mentors':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'Scholars':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Public':
        return 'bg-green-50 text-green-700 border-green-200';
    }
  };

  const getFileIcon = (fileType: string) => {
    switch (fileType) {
      case 'PDF':
        return <FileText className="w-5 h-5 text-red-600" />;
      case 'DOC':
      case 'DOCX':
        return <File className="w-5 h-5 text-blue-600" />;
      case 'PPT':
        return <FileImage className="w-5 h-5 text-orange-600" />;
      default:
        return <File className="w-5 h-5 text-gray-600" />;
    }
  };

  const totalDocuments = allDocuments.length;
  const totalDownloads = allDocuments.reduce((sum, doc) => sum + doc.downloads, 0);
  const mostDownloaded = allDocuments.reduce((prev, current) => 
    (prev.downloads > current.downloads) ? prev : current
  );

  return (
    <AdminLayout>
      <div className="p-6 max-w-[1600px] mx-auto">
        {/* Toast Notification */}
        {toastMessage && (
          <div className="fixed top-4 right-4 z-50 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 animate-fade-in">
            <CheckCircle className="w-5 h-5" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            {currentView === 'documents' && (
              <button
                onClick={handleBackToBins}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-gray-600" />
              </button>
            )}
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {currentView === 'bins' ? 'Document Repository' : selectedBin}
              </h1>
              <p className="text-gray-600">
                {currentView === 'bins' 
                  ? 'Organized bins for academic documents and templates'
                  : `Browse and manage documents in ${selectedBin}`
                }
              </p>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <FolderOpen className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-1">{bins.length}</p>
            <p className="text-sm font-semibold text-gray-700">Document Bins</p>
            <p className="text-xs text-gray-500 mt-1">Organized categories</p>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-purple-100 rounded-lg">
                <FileText className="w-6 h-6 text-purple-600" />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-1">{totalDocuments}</p>
            <p className="text-sm font-semibold text-gray-700">Total Documents</p>
            <p className="text-xs text-gray-500 mt-1">Across all bins</p>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <Download className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-1">{totalDownloads.toLocaleString()}</p>
            <p className="text-sm font-semibold text-gray-700">Total Downloads</p>
            <p className="text-xs text-gray-500 mt-1">All time</p>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-amber-100 rounded-lg">
                <AlertCircle className="w-6 h-6 text-amber-600" />
              </div>
            </div>
            <p className="text-xl font-bold text-gray-900 mb-1">{mostDownloaded.title.substring(0, 20)}...</p>
            <p className="text-sm font-semibold text-gray-700">Most Popular</p>
            <p className="text-xs text-gray-500 mt-1">{mostDownloaded.downloads} downloads</p>
          </div>
        </div>

        {/* BINS VIEW (Level 1) */}
        {currentView === 'bins' && (
          <>
            {/* Action Bar */}
            <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6 flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowUploadModal(true)}
                  className="px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold flex items-center gap-2"
                >
                  <Upload className="w-4 h-4" />
                  Upload Document
                </button>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">
                  <span className="font-semibold text-gray-900">{totalDocuments}</span> documents total
                </span>
              </div>
            </div>

            {/* Bins Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {bins.map((bin) => {
                const BinIcon = bin.icon;
                return (
                  <button
                    key={bin.id}
                    onClick={() => handleOpenBin(bin.name)}
                    className="bg-white rounded-xl border-2 border-gray-200 hover:border-blue-400 hover:shadow-lg transition-all duration-200 p-6 text-left group"
                  >
                    <div className={`w-16 h-16 bg-gradient-to-br ${bin.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <BinIcon className="w-8 h-8 text-white" />
                    </div>
                    
                    <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                      {bin.name}
                    </h3>
                    
                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                      {bin.description}
                    </p>
                    
                    <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                      <div className="flex items-center gap-2 text-sm">
                        <FileText className="w-4 h-4 text-gray-400" />
                        <span className="font-semibold text-gray-900">{bin.documentCount}</span>
                        <span className="text-gray-500">docs</span>
                      </div>
                      
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <Calendar className="w-3.5 h-3.5" />
                        {new Date(bin.lastUpdated).toLocaleDateString()}
                      </div>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-1">
                      {bin.uploadPermissions.slice(0, 3).map((perm, idx) => (
                        <span key={idx} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
                          {perm}
                        </span>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          </>
        )}

        {/* DOCUMENTS VIEW (Level 2) */}
        {currentView === 'documents' && (
          <>
            {/* Action Bar */}
            <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
              <div className="flex items-center justify-between flex-wrap gap-4 mb-4">
                <button
                  onClick={() => {
                    setUploadBin(selectedBin!);
                    setShowUploadModal(true);
                  }}
                  className="px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold flex items-center gap-2"
                >
                  <Upload className="w-4 h-4" />
                  Upload to {selectedBin}
                </button>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowFilters(!showFilters)}
                    className={`px-4 py-2.5 rounded-lg border font-medium flex items-center gap-2 transition-colors ${
                      showFilters ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <Filter className="w-4 h-4" />
                    Filters
                  </button>
                </div>
              </div>

              {/* Search and Filters */}
              <div className="flex items-center gap-4 flex-wrap">
                <div className="relative flex-1 min-w-[250px]">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search documents by title, tags, or uploader..."
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                {showFilters && (
                  <div>
                    <select
                      value={visibilityFilter}
                      onChange={(e) => setVisibilityFilter(e.target.value)}
                      className="px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="all">All Visibility</option>
                      <option value="Admin Only">Admin Only</option>
                      <option value="Mentors">Mentors</option>
                      <option value="Scholars">Scholars</option>
                      <option value="Public">Public</option>
                    </select>
                  </div>
                )}

                {(searchQuery || visibilityFilter !== 'all') && (
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setVisibilityFilter('all');
                    }}
                    className="px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 rounded-lg font-medium transition-colors"
                  >
                    Clear Filters
                  </button>
                )}
              </div>
            </div>

            {/* Results Count */}
            <div className="mb-4">
              <p className="text-sm text-gray-600">
                Showing <span className="font-semibold text-gray-900">{filteredDocuments.length}</span> of{' '}
                <span className="font-semibold text-gray-900">
                  {allDocuments.filter(d => d.bin === selectedBin).length}
                </span>{' '}
                documents
              </p>
            </div>

            {/* Documents List */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              {filteredDocuments.length === 0 ? (
                <div className="p-16 text-center">
                  <FolderOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-900 font-semibold mb-2">No documents found</p>
                  <p className="text-sm text-gray-500 mb-4">
                    {searchQuery || visibilityFilter !== 'all'
                      ? 'Try adjusting your filters or search criteria'
                      : `Upload your first document to ${selectedBin}`}
                  </p>
                  {!searchQuery && visibilityFilter === 'all' && (
                    <button
                      onClick={() => {
                        setUploadBin(selectedBin!);
                        setShowUploadModal(true);
                      }}
                      className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold inline-flex items-center gap-2"
                    >
                      <Upload className="w-4 h-4" />
                      Upload Document
                    </button>
                  )}
                </div>
              ) : (
                <div className="divide-y divide-gray-100">
                  {filteredDocuments.map((doc) => (
                    <div
                      key={doc.id}
                      className="p-5 hover:bg-gray-50 transition-colors group"
                    >
                      <div className="flex items-start justify-between gap-4">
                        {/* Document Info */}
                        <div className="flex items-start gap-4 flex-1 min-w-0">
                          <div className="p-3 bg-gray-100 rounded-lg group-hover:bg-blue-50 transition-colors">
                            {getFileIcon(doc.fileType)}
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <h4 className="text-base font-bold text-gray-900 mb-1 truncate">
                              {doc.title}
                            </h4>
                            
                            {doc.description && (
                              <p className="text-sm text-gray-600 mb-2 line-clamp-1">
                                {doc.description}
                              </p>
                            )}
                            
                            <div className="flex items-center flex-wrap gap-3 text-sm text-gray-500">
                              <div className="flex items-center gap-1.5">
                                <User className="w-3.5 h-3.5" />
                                <span>{doc.uploadedBy}</span>
                                <span className="text-xs bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded">
                                  {doc.uploadedByRole}
                                </span>
                              </div>
                              
                              <div className="flex items-center gap-1.5">
                                <Calendar className="w-3.5 h-3.5" />
                                <span>{new Date(doc.uploadedDate).toLocaleDateString()}</span>
                              </div>
                              
                              <div className="flex items-center gap-1.5">
                                <Download className="w-3.5 h-3.5" />
                                <span>{doc.downloads} downloads</span>
                              </div>
                              
                              <div className="flex items-center gap-1.5">
                                <FileText className="w-3.5 h-3.5" />
                                <span>{doc.fileSize}</span>
                              </div>
                            </div>

                            {/* Tags */}
                            {doc.tags.length > 0 && (
                              <div className="flex flex-wrap gap-1.5 mt-3">
                                {doc.tags.map((tag, idx) => (
                                  <span
                                    key={idx}
                                    className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded border border-blue-200"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-2">
                          {/* Visibility Badge */}
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-full border ${getVisibilityColor(doc.visibility)}`}>
                            {getVisibilityIcon(doc.visibility)}
                            {doc.visibility}
                          </span>

                          {/* Action Buttons */}
                          <button
                            onClick={() => handleDownloadDocument(doc)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Download"
                          >
                            <Download className="w-4 h-4" />
                          </button>

                          <button
                            onClick={() => openEditModal(doc)}
                            className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
                            title="Edit"
                          >
                            <Edit className="w-4 h-4" />
                          </button>

                          <button
                            onClick={() => openDeleteModal(doc)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        {/* Upload Document Modal */}
        {showUploadModal && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowUploadModal(false)}>
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="sticky top-0 bg-white border-b border-gray-200 p-6 z-10">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900">Upload Document</h2>
                  <button onClick={() => setShowUploadModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-6">
                {/* File Upload */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Upload File <span className="text-red-600">*</span>
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors">
                    <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <input
                      type="file"
                      onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                          setUploadFile(e.target.files[0]);
                          if (!uploadTitle) {
                            setUploadTitle(e.target.files[0].name);
                          }
                        }
                      }}
                      className="hidden"
                      id="file-upload"
                    />
                    <label htmlFor="file-upload" className="cursor-pointer">
                      <span className="text-blue-600 font-medium">Click to upload</span>
                      <span className="text-gray-500"> or drag and drop</span>
                    </label>
                    <p className="text-xs text-gray-500 mt-2">PDF, DOC, DOCX, PPT, TXT (max 50MB)</p>
                    {uploadFile && (
                      <div className="mt-4 p-3 bg-blue-50 rounded-lg inline-flex items-center gap-2">
                        <FileText className="w-4 h-4 text-blue-600" />
                        <span className="text-sm font-medium text-blue-900">{uploadFile.name}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Select Bin */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Upload to Bin <span className="text-red-600">*</span>
                  </label>
                  <select
                    value={uploadBin}
                    onChange={(e) => setUploadBin(e.target.value as BinType)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    {bins.map((bin) => (
                      <option key={bin.id} value={bin.name}>
                        {bin.name}
                      </option>
                    ))}
                  </select>
                  <p className="text-xs text-gray-500 mt-1">
                    Selected bin: <strong>{uploadBin}</strong>
                  </p>
                </div>

                {/* Document Title */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Document Title <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    value={uploadTitle}
                    onChange={(e) => setUploadTitle(e.target.value)}
                    placeholder="e.g., Computer Science Comprehensive Exam - MIT 2024"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Description (Optional)</label>
                  <textarea
                    value={uploadDescription}
                    onChange={(e) => setUploadDescription(e.target.value)}
                    placeholder="Provide a brief description of this document..."
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Tags */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Tags</label>
                  <input
                    type="text"
                    value={uploadTags}
                    onChange={(e) => setUploadTags(e.target.value)}
                    placeholder="e.g., Computer Science, Algorithms, PhD (comma-separated)"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                  <p className="text-xs text-gray-500 mt-1">Separate tags with commas</p>
                </div>

                {/* Visibility */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Visibility <span className="text-red-600">*</span>
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {(['Admin Only', 'Mentors', 'Scholars', 'Public'] as Visibility[]).map((vis) => (
                      <label
                        key={vis}
                        className={`flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                          uploadVisibility === vis
                            ? 'border-blue-600 bg-blue-50'
                            : 'border-gray-300 hover:border-gray-400'
                        }`}
                      >
                        <input
                          type="radio"
                          name="visibility"
                          value={vis}
                          checked={uploadVisibility === vis}
                          onChange={(e) => setUploadVisibility(e.target.value as Visibility)}
                          className="w-4 h-4 text-blue-600"
                        />
                        <div className="flex items-center gap-2">
                          {getVisibilityIcon(vis)}
                          <span className="font-medium text-gray-900 text-sm">{vis}</span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 p-6 flex gap-3">
                <button
                  onClick={handleUploadDocument}
                  className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold flex items-center justify-center gap-2"
                >
                  <Upload className="w-4 h-4" />
                  Upload Document
                </button>
                <button
                  onClick={() => {
                    setShowUploadModal(false);
                    resetUploadForm();
                  }}
                  className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-white font-semibold"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Edit Document Modal */}
        {showEditModal && selectedDocument && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowEditModal(false)}>
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="sticky top-0 bg-white border-b border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900">Edit Document</h2>
                  <button onClick={() => setShowEditModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-6">
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-sm text-blue-900">
                    <strong>Current File:</strong> {selectedDocument.title}
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Document Title <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                  <textarea
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Tags</label>
                  <input
                    type="text"
                    value={editTags}
                    onChange={(e) => setEditTags(e.target.value)}
                    placeholder="e.g., Computer Science, Algorithms, PhD (comma-separated)"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Visibility <span className="text-red-600">*</span>
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {(['Admin Only', 'Mentors', 'Scholars', 'Public'] as Visibility[]).map((vis) => (
                      <label
                        key={vis}
                        className={`flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                          editVisibility === vis
                            ? 'border-blue-600 bg-blue-50'
                            : 'border-gray-300 hover:border-gray-400'
                        }`}
                      >
                        <input
                          type="radio"
                          name="edit-visibility"
                          value={vis}
                          checked={editVisibility === vis}
                          onChange={(e) => setEditVisibility(e.target.value as Visibility)}
                          className="w-4 h-4 text-blue-600"
                        />
                        <div className="flex items-center gap-2">
                          {getVisibilityIcon(vis)}
                          <span className="font-medium text-gray-900 text-sm">{vis}</span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 p-6 flex gap-3">
                <button
                  onClick={handleEditDocument}
                  className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
                >
                  Save Changes
                </button>
                <button
                  onClick={() => setShowEditModal(false)}
                  className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-white font-semibold"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {showDeleteModal && selectedDocument && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowDeleteModal(false)}>
            <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full" onClick={(e) => e.stopPropagation()}>
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Delete Document</h2>
                  <button onClick={() => setShowDeleteModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                  <div className="flex gap-3">
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-red-900 mb-2">
                        Delete "{selectedDocument.title}"?
                      </p>
                      <p className="text-xs text-red-800">
                        This action cannot be undone. The document will be permanently removed from the repository.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={handleDeleteDocument}
                    className="flex-1 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 font-semibold flex items-center justify-center gap-2"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete Document
                  </button>
                  <button
                    onClick={() => setShowDeleteModal(false)}
                    className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
