import { MentorLayout } from '@/app/components/MentorLayout';
import { useState } from 'react';
import { FolderOpen, Upload, Download, FileText, Search, Filter, Eye, Calendar, User } from 'lucide-react';

interface Document {
  id: string;
  title: string;
  bin: 'SOP' | 'Research Proposals' | 'Comprehensive Exams' | 'Templates';
  uploadedBy: string;
  uploadDate: string;
  downloads: number;
  fileSize: string;
  description: string;
}

export default function RepositoryPage() {
  const [selectedBin, setSelectedBin] = useState<Document['bin'] | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);
  const [uploadBin, setUploadBin] = useState<Document['bin']>('SOP');
  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadDescription, setUploadDescription] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [viewingBin, setViewingBin] = useState<Document['bin'] | 'all' | null>(null);
  const [binSearchQuery, setBinSearchQuery] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  // Mock documents data
  const documents: Document[] = [
    {
      id: '1',
      title: 'Computer Science PhD SOP Template',
      bin: 'SOP',
      uploadedBy: 'Dr. Priya Sharma',
      uploadDate: '2026-01-20',
      downloads: 156,
      fileSize: '245 KB',
      description: 'A comprehensive SOP template for Computer Science PhD applications with examples and tips.'
    },
    {
      id: '2',
      title: 'Social Sciences Research Proposal Example',
      bin: 'Research Proposals',
      uploadedBy: 'Prof. Amit Kumar',
      uploadDate: '2026-01-18',
      downloads: 89,
      fileSize: '512 KB',
      description: 'Sample research proposal that led to successful PhD admission in Sociology.'
    },
    {
      id: '3',
      title: 'PhD Comprehensive Exam Study Guide',
      bin: 'Comprehensive Exams',
      uploadedBy: 'Dr. Meena Iyer',
      uploadDate: '2026-01-15',
      downloads: 234,
      fileSize: '1.2 MB',
      description: 'Study materials and strategies for comprehensive exams in Humanities.'
    },
    {
      id: '4',
      title: 'CV Template for Academic Applications',
      bin: 'Templates',
      uploadedBy: 'Dr. Karthik Reddy',
      uploadDate: '2026-01-12',
      downloads: 421,
      fileSize: '178 KB',
      description: 'Professional CV template formatted for academic job and PhD applications.'
    },
    {
      id: '5',
      title: 'Engineering SOP - MIT Admit Example',
      bin: 'SOP',
      uploadedBy: 'Prof. Raj Kumar',
      uploadDate: '2026-01-10',
      downloads: 312,
      fileSize: '198 KB',
      description: 'Successful Statement of Purpose that led to MIT PhD admission in Mechanical Engineering.'
    },
    {
      id: '6',
      title: 'Biology Research Proposal Template',
      bin: 'Research Proposals',
      uploadedBy: 'Dr. Anita Patel',
      uploadDate: '2026-01-08',
      downloads: 145,
      fileSize: '456 KB',
      description: 'Template for biological sciences research proposals with annotated sections.'
    },
    {
      id: '7',
      title: 'Economics Comprehensive Exam Notes',
      bin: 'Comprehensive Exams',
      uploadedBy: 'Prof. Suresh Nair',
      uploadDate: '2026-01-05',
      downloads: 178,
      fileSize: '892 KB',
      description: 'Detailed notes covering microeconomics, macroeconomics, and econometrics.'
    },
    {
      id: '8',
      title: 'Research Statement Template',
      bin: 'Templates',
      uploadedBy: 'Dr. Lakshmi Rao',
      uploadDate: '2026-01-03',
      downloads: 267,
      fileSize: '134 KB',
      description: 'Template for writing compelling research statements for faculty positions.'
    },
    {
      id: '9',
      title: 'History PhD SOP with Annotations',
      bin: 'SOP',
      uploadedBy: 'Prof. Deepak Singh',
      uploadDate: '2025-12-28',
      downloads: 98,
      fileSize: '223 KB',
      description: 'Annotated SOP explaining what worked well in successful History PhD applications.'
    },
    {
      id: '10',
      title: 'Grant Proposal Writing Guide',
      bin: 'Research Proposals',
      uploadedBy: 'Dr. Priya Sharma',
      uploadDate: '2025-12-25',
      downloads: 189,
      fileSize: '678 KB',
      description: 'Comprehensive guide to writing successful research grant proposals.'
    },
    {
      id: '11',
      title: 'Teaching Statement Template',
      bin: 'Templates',
      uploadedBy: 'Prof. Amit Kumar',
      uploadDate: '2025-12-20',
      downloads: 156,
      fileSize: '145 KB',
      description: 'Template for teaching philosophy statements for academic job applications.'
    },
    {
      id: '12',
      title: 'Physics Qualifying Exam Resources',
      bin: 'Comprehensive Exams',
      uploadedBy: 'Dr. Meena Iyer',
      uploadDate: '2025-12-18',
      downloads: 203,
      fileSize: '1.5 MB',
      description: 'Problem sets, solutions, and study guides for physics qualifying exams.'
    }
  ];

  const bins: { name: Document['bin']; icon: string; description: string; color: string }[] = [
    {
      name: 'SOP',
      icon: '📝',
      description: 'Statement of Purpose examples and templates',
      color: 'from-blue-600 to-blue-700'
    },
    {
      name: 'Research Proposals',
      icon: '🔬',
      description: 'Research proposal templates and examples',
      color: 'from-teal-600 to-teal-700'
    },
    {
      name: 'Comprehensive Exams',
      icon: '📚',
      description: 'Study materials and exam preparation guides',
      color: 'from-purple-600 to-purple-700'
    },
    {
      name: 'Templates',
      icon: '📄',
      description: 'CV, resume, and document templates',
      color: 'from-amber-600 to-amber-700'
    }
  ];

  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         doc.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesBin = selectedBin === 'all' || doc.bin === selectedBin;
    return matchesSearch && matchesBin;
  });

  const handleUpload = () => {
    // In real app, this would upload file to backend
    console.log('Uploading:', { uploadBin, uploadTitle, uploadDescription, selectedFile });
    setShowUploadModal(false);
    setUploadBin('SOP');
    setUploadTitle('');
    setUploadDescription('');
    setSelectedFile(null);
  };

  const handleView = (doc: Document) => {
    setSelectedDocument(doc);
    setShowViewModal(true);
  };

  // If viewing a specific bin, show the bin page
  if (viewingBin) {
    const binData = viewingBin === 'all' 
      ? { name: 'All Documents', icon: '📁', description: 'Browse all documents in the repository' }
      : bins.find(b => b.name === viewingBin)!;

    const binDocuments = documents.filter(doc => {
      const matchesBin = viewingBin === 'all' || doc.bin === viewingBin;
      const matchesSearch = doc.title.toLowerCase().includes(binSearchQuery.toLowerCase()) ||
                           doc.description.toLowerCase().includes(binSearchQuery.toLowerCase());
      
      let matchesDate = true;
      if (startDate && endDate) {
        const docDate = new Date(doc.uploadDate);
        const start = new Date(startDate);
        const end = new Date(endDate);
        matchesDate = docDate >= start && docDate <= end;
      } else if (startDate) {
        const docDate = new Date(doc.uploadDate);
        const start = new Date(startDate);
        matchesDate = docDate >= start;
      } else if (endDate) {
        const docDate = new Date(doc.uploadDate);
        const end = new Date(endDate);
        matchesDate = docDate <= end;
      }
      
      return matchesBin && matchesSearch && matchesDate;
    });

    return (
      <MentorLayout>
        <div className="max-w-7xl mx-auto">
          {/* Back Button */}
          <button
            onClick={() => {
              setViewingBin(null);
              setBinSearchQuery('');
              setStartDate('');
              setEndDate('');
              setShowFilters(false);
            }}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-4 font-semibold"
          >
            <span className="text-xl">←</span>
            Back to Repository
          </button>

          {/* Bin Header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="text-3xl">{binData.icon}</div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">{binData.name}</h1>
              <p className="text-sm text-gray-600">{binData.description || 'Browse all documents'}</p>
            </div>
          </div>

          {/* Search and Filter Toggle */}
          <div className="mb-6">
            <div className="flex gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by title or description..."
                  value={binSearchQuery}
                  onChange={(e) => setBinSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`px-4 py-3 rounded-lg border-2 transition-all flex items-center gap-2 ${
                  showFilters 
                    ? 'border-blue-500 bg-blue-50 text-blue-700' 
                    : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
                }`}
              >
                <Filter className="w-5 h-5" />
                <span className="font-semibold">Filters</span>
              </button>
            </div>

            {/* Collapsible Date Filters */}
            {showFilters && (
              <div className="mt-4 bg-white border-2 border-gray-200 rounded-xl p-4">
                <div className="grid md:grid-cols-3 gap-4">
                  {/* Date Filters */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Start Date
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      End Date
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="date"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                      />
                    </div>
                  </div>

                  <div className="flex items-end">
                    <button
                      onClick={() => {
                        setBinSearchQuery('');
                        setStartDate('');
                        setEndDate('');
                      }}
                      className="w-full px-4 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg font-semibold transition-colors text-sm"
                    >
                      Clear Filters
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Documents Count */}
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-900">Documents</h2>
            <p className="text-sm text-gray-600">
              {binDocuments.length} document{binDocuments.length !== 1 ? 's' : ''} found
            </p>
          </div>

          {/* Documents List */}
          <div className="space-y-4">
            {binDocuments.map((doc) => (
              <div
                key={doc.id}
                className="bg-white border-2 border-gray-200 hover:border-blue-300 hover:shadow-lg rounded-xl p-6 transition-all"
              >
                <div className="flex items-start justify-between gap-4">
                  {/* Document Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-bold rounded-full">
                        {doc.bin}
                      </span>
                      <span className="text-xs text-gray-500">{doc.fileSize}</span>
                    </div>
                    
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {doc.title}
                    </h3>
                    
                    <p className="text-sm text-gray-700 mb-3">
                      {doc.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
                      <div className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        <span>{doc.uploadedBy}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        <span>
                          {new Date(doc.uploadDate).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Download className="w-3 h-3" />
                        <span>{doc.downloads} downloads</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-2 flex-shrink-0">
                    <button
                      onClick={() => handleView(doc)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      <Eye className="w-5 h-5" />
                    </button>
                    <button className="p-2 text-teal-600 hover:bg-teal-50 rounded-lg transition-colors">
                      <Download className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* No Results */}
          {binDocuments.length === 0 && (
            <div className="bg-white rounded-xl border-2 border-gray-200 p-12 text-center">
              <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">No documents found</h3>
              <p className="text-gray-600">Try adjusting your search or date filters</p>
            </div>
          )}
        </div>

        {/* View Modal */}
        {showViewModal && selectedDocument && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-xl">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">View Document</h2>
                <button
                  onClick={() => setShowViewModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <span className="text-2xl text-gray-400">×</span>
                </button>
              </div>

              <div className="space-y-6">
                {/* Document Info */}
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {selectedDocument.title}
                  </h3>
                  <p className="text-sm text-gray-700 mb-3">
                    {selectedDocument.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
                    <div className="flex items-center gap-1">
                      <User className="w-3 h-3" />
                      <span>{selectedDocument.uploadedBy}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>
                        {new Date(selectedDocument.uploadDate).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Download className="w-3 h-3" />
                      <span>{selectedDocument.downloads} downloads</span>
                    </div>
                  </div>
                </div>

                {/* File Preview */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    File Preview
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors">
                    <FileText className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-sm text-gray-600 mb-2">
                      Preview not available
                    </p>
                    <p className="text-xs text-gray-500">
                      PDF, DOC, DOCX up to 10MB
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-4 border-t">
                  <button
                    onClick={() => setShowViewModal(false)}
                    className="flex-1 px-4 py-3 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg font-semibold transition-colors"
                  >
                    Close
                  </button>
                  <button className="flex-1 px-4 py-3 rounded-lg font-semibold transition-colors bg-teal-600 hover:bg-teal-700 text-white">
                    Download Document
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </MentorLayout>
    );
  }

  return (
    <MentorLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-3">Repository</h1>
            <p className="text-lg text-gray-600">
              Shared academic document library - browse, download, and upload resources
            </p>
          </div>
          <button
            onClick={() => setShowUploadModal(true)}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white font-semibold rounded-xl shadow-md transition-all whitespace-nowrap"
          >
            <Upload className="w-5 h-5" />
            Upload Document
          </button>
        </div>

        {/* Info Section */}
        <div className="mb-8">
          {/* Info Card */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <FolderOpen className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-blue-900 mb-1">
                  Community Repository
                </p>
                <p className="text-sm text-blue-800">
                  Browse documents organized in bins. You can upload your own documents following the upload guidelines. 
                  Please ensure proper attribution and do not upload copyrighted material.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bins Grid */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Document Bins</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <button
              onClick={() => setViewingBin('all')}
              className="p-6 rounded-xl border-2 transition-all text-left border-gray-200 hover:border-gray-300 bg-white"
            >
              <div className="text-3xl mb-2">📁</div>
              <h3 className="font-bold text-gray-900 mb-1">All Documents</h3>
              <p className="text-sm text-gray-600">{documents.length} files</p>
            </button>
            
            {bins.map((bin) => {
              const count = documents.filter(d => d.bin === bin.name).length;
              return (
                <button
                  key={bin.name}
                  onClick={() => setViewingBin(bin.name)}
                  className="p-6 rounded-xl border-2 transition-all text-left border-gray-200 hover:border-gray-300 bg-white"
                >
                  <div className="text-3xl mb-2">{bin.icon}</div>
                  <h3 className="font-bold text-gray-900 mb-1">{bin.name}</h3>
                  <p className="text-sm text-gray-600">{count} files</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">Upload Document</h2>
              <button
                onClick={() => setShowUploadModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <span className="text-2xl text-gray-400">×</span>
              </button>
            </div>

            <div className="space-y-4">
              {/* Bin Selection */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-1.5">
                  Select Bin
                </label>
                <select
                  value={uploadBin}
                  onChange={(e) => setUploadBin(e.target.value as Document['bin'])}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                >
                  {bins.map((bin) => (
                    <option key={bin.name} value={bin.name}>
                      {bin.icon} {bin.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Title */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-1.5">
                  Document Title
                </label>
                <input
                  type="text"
                  value={uploadTitle}
                  onChange={(e) => setUploadTitle(e.target.value)}
                  placeholder="Enter a descriptive title"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-1.5">
                  Description
                </label>
                <textarea
                  value={uploadDescription}
                  onChange={(e) => setUploadDescription(e.target.value)}
                  placeholder="Describe the document and its purpose..."
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-sm"
                />
              </div>

              {/* File Upload */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-1.5">
                  Select File
                </label>
                <label className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-blue-400 transition-colors block cursor-pointer">
                  {selectedFile ? (
                    <>
                      <FileText className="w-8 h-8 text-teal-600 mx-auto mb-2" />
                      <p className="text-sm font-semibold text-gray-900 mb-1">
                        {selectedFile.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {(selectedFile.size / 1024).toFixed(2)} KB
                      </p>
                    </>
                  ) : (
                    <>
                      <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-600 mb-1">
                        Click to upload
                      </p>
                      <p className="text-xs text-gray-500">
                        PDF, DOC, DOCX up to 10MB
                      </p>
                    </>
                  )}
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => setSelectedFile(e.target.files ? e.target.files[0] : null)}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Upload Guidelines */}
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                <p className="text-xs font-semibold text-amber-900 mb-1.5">Upload Guidelines</p>
                <ul className="text-xs text-amber-800 space-y-0.5">
                  <li>• Ensure you have rights to share the document</li>
                  <li>• Do not upload copyrighted material without permission</li>
                  <li>• Provide proper attribution if required</li>
                </ul>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-3 border-t">
                <button
                  onClick={() => setShowUploadModal(false)}
                  className="flex-1 px-4 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg font-semibold transition-colors text-sm"
                >
                  Cancel
                </button>
                <button
                  onClick={handleUpload}
                  disabled={!uploadTitle || !uploadDescription || !selectedFile}
                  className={`flex-1 px-4 py-2.5 rounded-lg font-semibold transition-colors text-sm ${
                    uploadTitle && uploadDescription && selectedFile
                      ? 'bg-teal-600 hover:bg-teal-700 text-white'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  Upload Document
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* View Modal */}
      {showViewModal && selectedDocument && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">View Document</h2>
              <button
                onClick={() => setShowViewModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <span className="text-2xl text-gray-400">×</span>
              </button>
            </div>

            <div className="space-y-6">
              {/* Document Info */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {selectedDocument.title}
                </h3>
                <p className="text-sm text-gray-700 mb-3">
                  {selectedDocument.description}
                </p>

                <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
                  <div className="flex items-center gap-1">
                    <User className="w-3 h-3" />
                    <span>{selectedDocument.uploadedBy}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>
                      {new Date(selectedDocument.uploadDate).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Download className="w-3 h-3" />
                    <span>{selectedDocument.downloads} downloads</span>
                  </div>
                </div>
              </div>

              {/* File Preview */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  File Preview
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors">
                  <FileText className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-sm text-gray-600 mb-2">
                    Preview not available
                  </p>
                  <p className="text-xs text-gray-500">
                    PDF, DOC, DOCX up to 10MB
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-4 border-t">
                <button
                  onClick={() => setShowViewModal(false)}
                  className="flex-1 px-4 py-3 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg font-semibold transition-colors"
                >
                  Close
                </button>
                <button className="flex-1 px-4 py-3 rounded-lg font-semibold transition-colors bg-teal-600 hover:bg-teal-700 text-white">
                  Download Document
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </MentorLayout>
  );
}