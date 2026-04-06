import { MemberLayout } from '@/app/components/MemberLayout';
import { useState } from 'react';
import {
  FolderOpen, Search, FileText, File, Download, Calendar, User, Tag,
  ArrowLeft, CheckCircle, Lock, Globe, Users
} from 'lucide-react';

type Visibility = 'Admin Only' | 'Mentors' | 'Scholars' | 'Public';
type BinType = 'Comprehensive Exam Papers' | 'Proposal Papers' | 'Research Statements' | 'Templates';

interface Document {
  id: string;
  title: string;
  bin: BinType;
  uploadedBy: string;
  uploadedByRole: 'Admin' | 'Mentor' | 'Mentee';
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
  color: string;
  documentCount: number;
}

export default function MemberResourcesPage() {
  const [currentView, setCurrentView] = useState<'bins' | 'documents'>('bins');
  const [selectedBin, setSelectedBin] = useState<BinType | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(''), 3000);
  };

  // Bins data
  const bins: Bin[] = [
    {
      id: 'bin1',
      name: 'Comprehensive Exam Papers',
      description: 'Past comprehensive exam papers and sample questions across disciplines',
      color: 'from-blue-500 to-blue-600',
      documentCount: 24
    },
    {
      id: 'bin2',
      name: 'Proposal Papers',
      description: 'Research proposal examples and accepted proposals from various fields',
      color: 'from-purple-500 to-purple-600',
      documentCount: 18
    },
    {
      id: 'bin3',
      name: 'Research Statements',
      description: 'Sample research statements for PhD and postdoc applications',
      color: 'from-green-500 to-green-600',
      documentCount: 31
    },
    {
      id: 'bin4',
      name: 'Templates',
      description: 'Downloadable templates for SOP, CV, emails, and other documents',
      color: 'from-amber-500 to-amber-600',
      documentCount: 15
    }
  ];

  // Documents data - Community Members can only see PUBLIC documents
  const allDocuments: Document[] = [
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
    }
  ];

  const filteredDocuments = allDocuments.filter(doc => {
    const matchesBin = selectedBin ? doc.bin === selectedBin : true;
    const matchesSearch = searchQuery
      ? doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      : true;
    
    return matchesBin && matchesSearch;
  });

  const handleOpenBin = (binName: BinType) => {
    setSelectedBin(binName);
    setCurrentView('documents');
    setSearchQuery('');
  };

  const handleBackToBins = () => {
    setCurrentView('bins');
    setSelectedBin(null);
    setSearchQuery('');
  };

  const handleDownloadDocument = (doc: Document) => {
    showToast(`Downloading "${doc.title}"...`);
  };

  const getFileIcon = (fileType: string) => {
    switch (fileType) {
      case 'PDF':
        return <FileText className="w-5 h-5 text-red-600" />;
      case 'DOC':
      case 'DOCX':
        return <File className="w-5 h-5 text-blue-600" />;
      default:
        return <File className="w-5 h-5 text-gray-600" />;
    }
  };

  const getVisibilityIcon = (visibility: Visibility) => {
    switch (visibility) {
      case 'Public':
        return <Globe className="w-3.5 h-3.5" />;
      default:
        return <Lock className="w-3.5 h-3.5" />;
    }
  };

  return (
    <MemberLayout>
      <div className="max-w-7xl mx-auto">
        {/* Toast Notification */}
        {toastMessage && (
          <div className="fixed top-4 right-4 z-50 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2">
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
                {currentView === 'bins' ? 'Resource Library' : selectedBin}
              </h1>
              <p className="text-gray-600">
                {currentView === 'bins' 
                  ? 'Browse public academic resources and templates'
                  : `Download documents from ${selectedBin}`
                }
              </p>
            </div>
          </div>
        </div>

        {/* Info Banner - Community Member Access */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <div className="flex items-start gap-3">
            <Lock className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-blue-900 mb-1">Community Member Access</p>
              <p className="text-sm text-blue-800">
                You can view and download <strong>public resources</strong>. Apply for mentorship to access exclusive scholar resources and upload your own documents.
              </p>
            </div>
          </div>
        </div>

        {/* BINS VIEW */}
        {currentView === 'bins' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bins.map((bin) => (
              <button
                key={bin.id}
                onClick={() => handleOpenBin(bin.name)}
                className="bg-white rounded-xl border-2 border-gray-200 hover:border-blue-400 hover:shadow-lg transition-all duration-200 p-6 text-left group"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${bin.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <FolderOpen className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {bin.name}
                </h3>
                
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                  {bin.description}
                </p>
                
                <div className="flex items-center gap-2 text-sm pt-4 border-t border-gray-200">
                  <FileText className="w-4 h-4 text-gray-400" />
                  <span className="font-semibold text-gray-900">{bin.documentCount}</span>
                  <span className="text-gray-500">documents</span>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* DOCUMENTS VIEW */}
        {currentView === 'documents' && (
          <>
            {/* Search Bar */}
            <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search documents by title or tags..."
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            {/* Results Count */}
            <div className="mb-4">
              <p className="text-sm text-gray-600">
                Showing <span className="font-semibold text-gray-900">{filteredDocuments.length}</span> public documents
              </p>
            </div>

            {/* Documents List */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              {filteredDocuments.length === 0 ? (
                <div className="p-16 text-center">
                  <FolderOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-900 font-semibold mb-2">No documents found</p>
                  <p className="text-sm text-gray-500">
                    {searchQuery ? 'Try adjusting your search criteria' : 'No public documents available in this category yet'}
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-gray-100">
                  {filteredDocuments.map((doc) => (
                    <div key={doc.id} className="p-5 hover:bg-gray-50 transition-colors">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-4 flex-1 min-w-0">
                          <div className="p-3 bg-gray-100 rounded-lg">
                            {getFileIcon(doc.fileType)}
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <h4 className="text-base font-bold text-gray-900 mb-1">
                              {doc.title}
                            </h4>
                            
                            {doc.description && (
                              <p className="text-sm text-gray-600 mb-2">
                                {doc.description}
                              </p>
                            )}
                            
                            <div className="flex items-center flex-wrap gap-3 text-sm text-gray-500 mb-3">
                              <div className="flex items-center gap-1.5">
                                <User className="w-3.5 h-3.5" />
                                <span>{doc.uploadedBy}</span>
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
                              <div className="flex flex-wrap gap-1.5">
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
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-full border bg-green-50 text-green-700 border-green-200">
                            {getVisibilityIcon(doc.visibility)}
                            Public
                          </span>

                          <button
                            onClick={() => handleDownloadDocument(doc)}
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 font-medium"
                          >
                            <Download className="w-4 h-4" />
                            Download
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
      </div>
    </MemberLayout>
  );
}
