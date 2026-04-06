import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/app/contexts/AuthContext';
import { AdminLayout } from '@/app/components/AdminLayout';
import { 
  Users, 
  Upload, 
  Plus, 
  Edit, 
  Trash2, 
  CheckCircle, 
  XCircle,
  Download,
  Search,
  Filter,
  FileSpreadsheet,
  AlertCircle
} from 'lucide-react';
import { directoryAPI, adminAPI } from '@/app/utils/api';
import { toast } from 'sonner';
import Papa from 'papaparse';

interface DirectoryMember {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  area_of_work: string;
  current_role: string;
  organization: string;
  comment: string;
  member_role: 'mentor' | 'mentee' | 'member';
  is_visible: boolean;
  created_at: string;
}

export default function AdminDirectoryManagementPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [members, setMembers] = useState<DirectoryMember[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterRole, setFilterRole] = useState<string>('all');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [uploadResults, setUploadResults] = useState<{
    imported: number;
    skipped: number;
    errors: string[];
  } | null>(null);
  const [seeding, setSeeding] = useState(false);

  // Redirect if not admin
  useEffect(() => {
    if (user?.role !== 'admin') {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  // Fetch members from API
  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const response = await directoryAPI.getMembers();
        if (response.success) {
          setMembers(response.members);
        } else {
          toast.error('Failed to load directory members');
        }
      } catch (error) {
        console.error('Error fetching members:', error);
        toast.error('Failed to load directory');
      } finally {
        setLoading(false);
      }
    };

    fetchMembers();
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      
      // Validate file type
      const validTypes = [
        'text/csv',
        'application/vnd.ms-excel',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      ];
      
      if (!validTypes.includes(file.type) && !file.name.endsWith('.csv')) {
        toast.error('Please upload a CSV or Excel file');
        return;
      }
      
      setSelectedFile(file);
      setUploadResults(null);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      toast.error('Please select a file first');
      return;
    }

    setUploading(true);
    setUploadResults(null);

    try {
      Papa.parse(selectedFile, {
        header: true,
        skipEmptyLines: true,
        complete: async (results) => {
          try {
            // Transform CSV data to expected format
            const membersToImport = results.data.map((row: any) => ({
              firstName: row['First Name'] || row['firstName'] || row['first_name'] || '',
              lastName: row['Last Name'] || row['lastName'] || row['last_name'] || '',
              email: row['Email'] || row['email'] || '',
              areaOfWork: row['Area of Work'] || row['areaOfWork'] || row['area_of_work'] || '',
              currentRole: row['Current Role'] || row['currentRole'] || row['current_role'] || '',
              organization: row['Organization'] || row['organization'] || '',
              comment: row['Comment'] || row['comment'] || '',
              role: (row['Role'] || row['role'] || 'member').toLowerCase()
            })).filter((member: any) => 
              // Filter out rows with missing required fields
              member.firstName && member.lastName && member.email
            );

            if (membersToImport.length === 0) {
              toast.error('No valid members found in CSV file');
              setUploading(false);
              return;
            }

            // Import to backend
            const response = await adminAPI.importDirectory(membersToImport);
            
            if (response.success) {
              setUploadResults(response.results);
              
              // Refresh members list
              const refreshResponse = await directoryAPI.getMembers();
              if (refreshResponse.success) {
                setMembers(refreshResponse.members);
              }

              // Show success message
              if (response.results.imported > 0) {
                toast.success(
                  `Successfully imported ${response.results.imported} members! ${
                    response.results.skipped > 0 
                      ? `Skipped ${response.results.skipped} duplicates.` 
                      : ''
                  }`
                );
              } else if (response.results.skipped > 0) {
                toast.warning(`All ${response.results.skipped} members were duplicates and skipped.`);
              }

              if (response.results.errors.length > 0) {
                console.error('Import errors:', response.results.errors);
              }
            } else {
              toast.error('Failed to import directory');
            }
          } catch (error) {
            console.error('Import error:', error);
            toast.error('Failed to import directory. Please try again.');
          } finally {
            setUploading(false);
          }
        },
        error: (error) => {
          console.error('CSV parsing error:', error);
          toast.error('Failed to parse CSV file. Please check the format.');
          setUploading(false);
        }
      });
    } catch (error) {
      console.error('Upload error:', error);
      toast.error('Failed to upload file');
      setUploading(false);
    }
  };

  const handleDeleteMember = async (id: string) => {
    if (!confirm('Are you sure you want to remove this member from the directory?')) {
      return;
    }

    try {
      const response = await directoryAPI.deleteMember(id);
      if (response.success) {
        setMembers(members.filter(m => m.id !== id));
        toast.success('Member removed from directory');
      } else {
        toast.error('Failed to delete member');
      }
    } catch (error) {
      console.error('Delete error:', error);
      toast.error('Failed to delete member');
    }
  };

  const handleSeedDirectory = async () => {
    if (members.length > 0) {
      const confirmSeed = confirm(
        `The directory already has ${members.length} members. Seeding will skip duplicates. Continue?`
      );
      if (!confirmSeed) return;
    }

    setSeeding(true);
    
    try {
      const projectId = import.meta.env.VITE_SUPABASE_PROJECT_ID || 'etavqyrrlfmhuftuhkfg';
      const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJneWphZnlxeGl3dXBna2dkeGF3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDYzODg5MzAsImV4cCI6MjA2MTk2NDkzMH0.r9G5aKkHTJXqT7pJ2r_oPaZBE2EjKNXm0WJ_v31qg2k';
      
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-929e102c/admin/seed-directory`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${anonKey}`
          }
        }
      );

      const data = await response.json();

      if (response.ok && data.success) {
        toast.success(`Successfully seeded ${data.imported} sample members!`);
        
        // Refresh members list
        const refreshResponse = await directoryAPI.getMembers();
        if (refreshResponse.success) {
          setMembers(refreshResponse.members);
        }
      } else {
        toast.warning(data.message || 'Could not seed directory');
      }
    } catch (error) {
      console.error('Seed error:', error);
      toast.error('Failed to seed sample data');
    } finally {
      setSeeding(false);
    }
  };

  const filteredMembers = members.filter(member => {
    if (!member) return false;
    
    const matchesSearch = 
      (member.first_name || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (member.last_name || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (member.email || '').toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesRole = filterRole === 'all' || member.member_role === filterRole;

    return matchesSearch && matchesRole;
  });

  const stats = {
    total: members.length,
    mentors: members.filter(m => m?.member_role === 'mentor').length,
    mentees: members.filter(m => m?.member_role === 'mentee').length,
    community: members.filter(m => m?.member_role === 'member').length,
    active: members.filter(m => m?.is_visible).length,
    pending: members.filter(m => !m?.is_visible).length,
  };

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Directory Management
          </h1>
          <p className="text-gray-600">
            Manage member profiles and directory access
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
            <div className="text-sm text-gray-600">Total Members</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <div className="text-2xl font-bold text-blue-700">{stats.mentors}</div>
            <div className="text-sm text-gray-600">Mentors</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <div className="text-2xl font-bold text-purple-700">{stats.mentees}</div>
            <div className="text-sm text-gray-600">Mentees</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <div className="text-2xl font-bold text-emerald-700">{stats.community}</div>
            <div className="text-sm text-gray-600">Community</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <div className="text-2xl font-bold text-green-700">{stats.active}</div>
            <div className="text-sm text-gray-600">Active</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <div className="text-2xl font-bold text-amber-700">{stats.pending}</div>
            <div className="text-sm text-gray-600">Pending</div>
          </div>
        </div>

        {/* Actions Bar */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowUploadModal(true)}
                className="px-4 py-2.5 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white font-semibold rounded-lg transition-all flex items-center gap-2"
              >
                <Upload className="w-4 h-4" />
                Upload CSV/Excel
              </button>
              <button
                onClick={() => navigate('/admin/directory/add-member')}
                className="px-4 py-2.5 bg-white hover:bg-gray-50 border border-gray-300 text-gray-700 font-semibold rounded-lg transition-all flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Add Member
              </button>
              <button className="px-4 py-2.5 bg-white hover:bg-gray-50 border border-gray-300 text-gray-700 font-semibold rounded-lg transition-all flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export
              </button>
              <button
                onClick={handleSeedDirectory}
                disabled={seeding}
                className="px-4 py-2.5 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 disabled:from-gray-400 disabled:to-gray-400 text-white font-semibold rounded-lg transition-all flex items-center gap-2"
              >
                <FileSpreadsheet className="w-4 h-4" />
                {seeding ? 'Seeding...' : 'Seed Directory'}
              </button>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="md:col-span-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search members..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>
            <div>
              <select
                value={filterRole}
                onChange={(e) => setFilterRole(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="all">All Roles</option>
                <option value="mentor">Mentors</option>
                <option value="mentee">Mentees</option>
                <option value="member">Community Members</option>
              </select>
            </div>
          </div>
        </div>

        {/* Members Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Member
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Role
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Organization
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredMembers.map((member) => (
                  <tr key={member.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div>
                        <div className="font-semibold text-gray-900">
                          {member.first_name} {member.last_name}
                        </div>
                        <div className="text-sm text-gray-600">{member.email}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                        member.member_role === 'mentor' 
                          ? 'bg-blue-100 text-blue-800'
                          : member.member_role === 'mentee'
                          ? 'bg-purple-100 text-purple-800'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}>
                        {member.member_role === 'mentor' ? 'Mentor' : member.member_role === 'mentee' ? 'Mentee' : 'Community'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">
                      {member.organization}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                        member.is_visible 
                          ? 'bg-green-100 text-green-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}>
                        {member.is_visible ? 'Active' : 'Pending'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => navigate(`/admin/directory/edit/${member.id}`)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteMember(member.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Upload Modal */}
        {showUploadModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Upload Members from CSV/Excel
              </h2>
              <p className="text-gray-600 mb-6">
                Upload a CSV or Excel file containing member information. The file should include the following columns:
              </p>
              
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <div className="text-sm font-mono text-gray-700 space-y-1">
                  <div>• <strong>firstName</strong> - Member's first name</div>
                  <div>• <strong>lastName</strong> - Member's last name</div>
                  <div>• <strong>email</strong> - Email address</div>
                  <div>• <strong>areaOfWork</strong> - Academic focus or area of work</div>
                  <div>• <strong>currentRole</strong> - Current position/role</div>
                  <div>• <strong>organization</strong> - Organization/Institution</div>
                  <div>• <strong>comment</strong> - Bio or description</div>
                  <div>• <strong>role</strong> - mentor, mentee, or member</div>
                </div>
              </div>

              <div className="mb-6">
                <input
                  type="file"
                  accept=".csv,.xlsx,.xls"
                  onChange={handleFileChange}
                  className="w-full px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg hover:border-emerald-500 transition-colors cursor-pointer"
                />
                {selectedFile && (
                  <div className="mt-3 text-sm text-gray-600">
                    Selected: <span className="font-semibold">{selectedFile.name}</span>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={handleUpload}
                  disabled={!selectedFile || uploading}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 disabled:from-gray-400 disabled:to-gray-400 text-white font-semibold rounded-lg transition-all"
                >
                  {uploading ? 'Uploading...' : 'Upload & Import'}
                </button>
                <button
                  onClick={() => {
                    setShowUploadModal(false);
                    setSelectedFile(null);
                  }}
                  className="flex-1 px-6 py-3 bg-white hover:bg-gray-50 border border-gray-300 text-gray-700 font-semibold rounded-lg transition-all"
                >
                  Cancel
                </button>
              </div>

              {uploadResults && (
                <div className="mt-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Upload Results
                  </h3>
                  <div className="text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      Imported: <span className="font-semibold">{uploadResults.imported}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-amber-500" />
                      Skipped: <span className="font-semibold">{uploadResults.skipped}</span>
                    </div>
                    {uploadResults.errors.length > 0 && (
                      <div className="mt-2">
                        <h4 className="text-sm font-bold text-red-500">Errors:</h4>
                        <ul className="list-disc list-inside text-sm text-red-500">
                          {uploadResults.errors.map((error, index) => (
                            <li key={index}>{error}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}