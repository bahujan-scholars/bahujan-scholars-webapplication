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
  FileSpreadsheet,
  AlertCircle,
  Eye,
  UserCircle2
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
  const [showMappingModal, setShowMappingModal] = useState(false);
  const [csvHeaders, setCsvHeaders] = useState<string[]>([]);
  const [rawCsvRows, setRawCsvRows] = useState<any[]>([]);
  const [columnMapping, setColumnMapping] = useState<{[key:string]: string}>({});
  const [defaultValues, setDefaultValues] = useState<{[key:string]: string}>({});
  const [createdFields, setCreatedFields] = useState<{[header:string]: string}>({});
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
        const response = await directoryAPI.getMembers({ includeHidden: true, allowMockFallback: false });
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
            // Prepare headers and raw rows for possible interactive mapping
            const headers = results.meta.fields || (results.data.length ? Object.keys(results.data[0]) : []);
            setCsvHeaders(headers || []);
            setRawCsvRows(results.data || []);

            // Transform CSV data to expected format
            const membersToImport = results.data.map((row: any) => {
              // Try multiple header variants for name parts
              let firstName = row['First Name'] || row['firstName'] || row['first_name'] || '';
              let lastName = row['Last Name'] || row['lastName'] || row['last_name'] || '';

              // If file provides full `name`, split into first/last
              const fullName = row['Name'] || row['name'] || row['full_name'] || '';
              if ((!firstName || !lastName) && fullName) {
                const parts = String(fullName).trim().split(/\s+/);
                if (parts.length === 1) {
                  firstName = parts[0];
                } else if (parts.length > 1) {
                  firstName = parts.slice(0, -1).join(' ');
                  lastName = parts.slice(-1).join(' ');
                }
              }

              return {
                firstName: firstName || '',
                lastName: lastName || '',
                email: row['Email'] || row['email'] || row['e-mail'] || row['E-mail'] || '',
                areaOfWork: row['Area of Work'] || row['areaOfWork'] || row['area_of_work'] || '',
                currentRole: row['Current Role'] || row['currentRole'] || row['current_role'] || '',
                organization: row['Organization'] || row['organization'] || '',
                comment: row['Comment'] || row['comment'] || '',
                role: (row['Role'] || row['role'] || 'member').toLowerCase()
              };
            }).filter((member: any) => member.firstName && member.email);

            // If lastName is missing for some rows, fill with placeholder to satisfy DB constraints
            const withPlaceholders = membersToImport.map((m: any) => ({ ...m, lastName: m.lastName || '(none)' }));

            // If some rows were missing required fields, open mapping modal
            const rowsMissing = results.data.filter((r: any) => {
              const fn = r['First Name'] || r['firstName'] || r['first_name'] || '';
              const ln = r['Last Name'] || r['lastName'] || r['last_name'] || '';
              const email = r['Email'] || r['email'] || r['e-mail'] || r['E-mail'] || '';
              const name = r['Name'] || r['name'] || r['full_name'] || '';
              // consider missing if neither firstName nor name and no email
              return !( (fn || name) && email );
            });

            if (rowsMissing.length > 0) {
              // Show interactive modal to let admin map columns or provide defaults
              setColumnMapping({ firstName: 'First Name', lastName: 'Last Name', email: 'Email' });
              setDefaultValues({ lastName: '(none)' });
              setShowMappingModal(true);
              setUploading(false);
              return;
            }

            // Import to backend
            const response = await adminAPI.importDirectory(withPlaceholders.length ? withPlaceholders : membersToImport);
            
            if (response.success) {
              setUploadResults(response.results);
              
              // Refresh members list
              const refreshResponse = await directoryAPI.getMembers({ includeHidden: true, allowMockFallback: false });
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

  const applyMappingAndImport = async () => {
    // Build members from rawCsvRows using columnMapping and defaultValues
    setUploading(true);
    try {
      const sanitize = (s: string) => String(s || '').toLowerCase().replace(/[^a-z0-9_]/g, '_').replace(/__+/g, '_').replace(/^_|_$/g, '');
      const built = rawCsvRows.map((row: any) => {
        const firstName = row[columnMapping.firstName] || row['First Name'] || row['name'] || row['Name'] || '';
        const lastName = row[columnMapping.lastName] || row['Last Name'] || '';
        const email = row[columnMapping.email] || row['Email'] || row['email'] || '';

        const member: any = {
          firstName: firstName || defaultValues.lastName ? firstName : '',
          lastName: lastName || defaultValues.lastName || '(none)',
          email: email || '' ,
          areaOfWork: row['Area of Work'] || row['areaOfWork'] || '',
          currentRole: row['Current Role'] || row['currentRole'] || '',
          organization: row['Organization'] || row['organization'] || '',
          comment: row['Comment'] || row['comment'] || '',
          role: (row['Role'] || row['role'] || 'member').toLowerCase()
        };

        // Include any extra CSV columns as directory fields. If admin created a directory field,
        // use that name; otherwise sanitize the header and include it.
        csvHeaders.forEach((h) => {
          if (!h) return;
          // skip mapped columns we've already included
          const mapped = [columnMapping.firstName, columnMapping.lastName, columnMapping.email];
          if (mapped.includes(h)) return;
          const value = row[h];
          if (value === undefined || value === null || value === '') return;
          const targetKey = createdFields[h] || sanitize(h);
          member[targetKey] = value;
        });

        return member;
      }).filter((m: any) => m.firstName && m.email).map((m: any) => ({ ...m, lastName: m.lastName || '(none)' }));

      if (built.length === 0) {
        toast.error('No valid members after mapping. Please adjust mappings or provide defaults.');
        setUploading(false);
        setShowMappingModal(false);
        return;
      }

      const response = await adminAPI.importDirectory(built);
      if (response.success) {
        setUploadResults(response.results);
        const refreshResponse = await directoryAPI.getMembers({ includeHidden: true, allowMockFallback: false });
        if (refreshResponse.success) setMembers(refreshResponse.members);
        if (response.results.imported > 0) toast.success(`Successfully imported ${response.results.imported} members!`);
        else if (response.results.skipped > 0) toast.warning(`All ${response.results.skipped} members were duplicates and skipped.`);
      } else {
        toast.error('Failed to import directory');
      }

    } catch (err) {
      console.error('Mapping import error:', err);
      toast.error('Failed to import after mapping');
    } finally {
      setUploading(false);
      setShowMappingModal(false);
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
      const data = await adminAPI.seedDirectory();

      if (data.success) {
        toast.success(`Successfully seeded ${data.imported} sample members!`);
        
        // Refresh members list
        const refreshResponse = await directoryAPI.getMembers({ includeHidden: true, allowMockFallback: false });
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

  const unmappedHeaders = csvHeaders.filter(h => {
    if (!h) return false;
    const mapped = [columnMapping.firstName, columnMapping.lastName, columnMapping.email];
    return !mapped.includes(h);
  });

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
                title="Filter by role"
                aria-label="Filter by role"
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

        {/* Members Grid */}
        {loading ? (
          <div className="bg-white rounded-xl border border-gray-200 p-10 text-center text-gray-600">Loading directory...</div>
        ) : filteredMembers.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 p-10 text-center">
            <Users className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-700 font-semibold">No members found</p>
            <p className="text-sm text-gray-500">Try changing filters or search keywords.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {filteredMembers.map((member) => {
              const fullName = `${member.first_name || ''} ${member.last_name || ''}`.trim() || 'Unnamed Member';
              const initials = `${member.first_name?.[0] ?? ''}${member.last_name?.[0] ?? ''}`.toUpperCase() || 'BS';
              const roleLabel = member.member_role === 'mentor' ? 'Mentor' : member.member_role === 'mentee' ? 'Mentee' : 'Community Member';
              const roleClass = member.member_role === 'mentor'
                ? 'bg-blue-100 text-blue-700 border-blue-200'
                : member.member_role === 'mentee'
                ? 'bg-purple-100 text-purple-700 border-purple-200'
                : 'bg-emerald-100 text-emerald-700 border-emerald-200';

              return (
                <article key={member.id} className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-teal-500 to-cyan-600 text-white flex items-center justify-center font-bold text-sm flex-shrink-0">
                        {initials}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-bold text-gray-900 truncate">{fullName}</h3>
                        <p className="text-sm text-gray-500 truncate">{member.email}</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1 flex-shrink-0">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${roleClass}`}>
                        {roleLabel}
                      </span>
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${
                        member.is_visible ? 'bg-green-100 text-green-700 border-green-200' : 'bg-amber-100 text-amber-700 border-amber-200'
                      }`}>
                        {member.is_visible ? 'Active' : 'Hidden'}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1 mb-3">
                    {member.area_of_work && member.area_of_work !== 'Community Member' && (
                      <p className="text-sm text-gray-700 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-teal-400 flex-shrink-0" />
                        {member.area_of_work}
                      </p>
                    )}
                    {member.organization && member.organization !== 'Bahujan Scholars' && (
                      <p className="text-sm text-gray-500 truncate">{member.organization}</p>
                    )}
                  </div>

                  <div className="bg-gray-50 rounded-xl px-3 py-2.5 mb-4 min-h-[56px]">
                    <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed">
                      {member.comment?.trim() || <span className="italic text-gray-400">No description yet.</span>}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => navigate(`/admin/profile/${member.id}`)}
                      className="flex-1 px-3 py-2.5 bg-white border border-gray-300 text-gray-800 rounded-lg hover:bg-gray-50 font-semibold text-sm flex items-center justify-center gap-2"
                    >
                      <Eye className="w-4 h-4" />
                      View
                    </button>
                    <button
                      onClick={() => navigate(`/admin/profile/${member.id}?mode=edit`)}
                      className="flex-1 px-3 py-2.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 font-semibold text-sm flex items-center justify-center gap-2"
                    >
                      <Edit className="w-4 h-4" />
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteMember(member.id)}
                      className="px-3 py-2.5 border border-red-200 text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                      title="Delete member"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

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
                  title="Choose CSV or Excel file"
                  aria-label="Choose CSV or Excel file"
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
        {showMappingModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-3xl w-full p-6 overflow-auto">
              <h3 className="text-lg font-bold mb-3">CSV Mapping & Missing Data</h3>
              <p className="text-sm text-gray-600 mb-4">Some rows are missing required fields. Map CSV columns to the required fields or provide default values below.</p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div>
                  <label className="block text-xs text-gray-600 mb-1">First Name</label>
                  <select className="w-full border rounded px-2 py-1" value={columnMapping.firstName || ''} onChange={(e) => setColumnMapping({...columnMapping, firstName: e.target.value})}>
                    <option value="">-- select column --</option>
                    {csvHeaders.map(h => <option key={h} value={h}>{h}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Last Name</label>
                  <select className="w-full border rounded px-2 py-1" value={columnMapping.lastName || ''} onChange={(e) => setColumnMapping({...columnMapping, lastName: e.target.value})}>
                    <option value="">-- select column --</option>
                    {csvHeaders.map(h => <option key={h} value={h}>{h}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Email</label>
                  <select className="w-full border rounded px-2 py-1" value={columnMapping.email || ''} onChange={(e) => setColumnMapping({...columnMapping, email: e.target.value})}>
                    <option value="">-- select column --</option>
                    {csvHeaders.map(h => <option key={h} value={h}>{h}</option>)}
                  </select>
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-xs text-gray-600 mb-1">Default Last Name (optional)</label>
                <input className="w-full border rounded px-2 py-1" value={defaultValues.lastName || ''} onChange={(e) => setDefaultValues({...defaultValues, lastName: e.target.value})} placeholder="(none)" />
              </div>

              <div className="mb-4">
                <div className="text-sm font-medium mb-2">Sample Rows (first 5)</div>
                <div className="overflow-auto border rounded">
                  <table className="min-w-full text-xs">
                    <thead className="bg-gray-50 text-left">
                      <tr>{csvHeaders.map(h => <th key={h} className="px-2 py-1 border">{h}</th>)}</tr>
                    </thead>
                    <tbody>
                      {rawCsvRows.slice(0,5).map((r, idx) => (
                        <tr key={idx} className="odd:bg-white even:bg-gray-50">
                          {csvHeaders.map(c => <td key={c} className="px-2 py-1 border">{r[c]}</td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {unmappedHeaders.length > 0 && (
                <div className="mb-4 border-t pt-4">
                  <div className="text-sm font-medium mb-2">Unmapped CSV Columns</div>
                  <p className="text-xs text-gray-500 mb-3">You can create new directory fields for these columns so their data is saved.</p>
                  <div className="space-y-3">
                    {unmappedHeaders.map((h) => (
                      <div key={h} className="flex items-center gap-3">
                        <div className="flex-1 text-sm text-gray-700">{h}</div>
                        <input defaultValue={h.replace(/[^a-z0-9]/ig, '_').toLowerCase()} placeholder="field_name" id={`field_${h}`} className="px-2 py-1 border rounded w-48" />
                        <button
                          onClick={async (e) => {
                            const input = document.getElementById(`field_${h}`) as HTMLInputElement | null;
                            const name = input?.value?.trim();
                            if (!name) {
                              toast.error('Provide a field name');
                              return;
                            }
                            try {
                              const res = await adminAPI.createDirectoryField({ name, label: h });
                              if (res.success) {
                                setCreatedFields(prev => ({ ...prev, [h]: name }));
                                toast.success(`Created field ${name}`);
                              } else {
                                toast.error(res.error || 'Failed to create field');
                              }
                            } catch (err) {
                              console.error('Create field error', err);
                              toast.error('Failed to create field');
                            }
                          }}
                          className="px-3 py-1 bg-emerald-600 text-white rounded text-sm"
                        >
                          Create Field
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex gap-3 justify-end">
                <button onClick={() => { setShowMappingModal(false); }} className="px-4 py-2 border rounded">Cancel</button>
                <button onClick={applyMappingAndImport} className="px-4 py-2 bg-emerald-600 text-white rounded">Apply Mapping & Import</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
