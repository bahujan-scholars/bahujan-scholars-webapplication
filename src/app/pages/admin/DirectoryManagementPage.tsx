import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { AdminLayout } from '@/app/components/AdminLayout';
import { adminAPI, directoryAPI } from '@/app/utils/api';
import { toast } from 'sonner';
import Papa from 'papaparse';
import { Eye, Search, Trash2, Upload, Users, AlertCircle, CheckCircle, ChevronDown, X } from 'lucide-react';

export default function AdminDirectoryManagementPage() {
  const navigate = useNavigate();
  const [members, setMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadResults, setUploadResults] = useState<any | null>(null);
  const [csvHeaders, setCsvHeaders] = useState<string[]>([]);
  const [rawCsvRows, setRawCsvRows] = useState<any[]>([]);
  const [columnMapping, setColumnMapping] = useState<{[k:string]: string}>({});
  const [mappedPreview, setMappedPreview] = useState<any[]>([]);
  const [showAllPreviewRows, setShowAllPreviewRows] = useState(false);
  const [expandedErrors, setExpandedErrors] = useState<Set<number>>(new Set());
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const dropdownRefs = useRef<{[k:string]: HTMLDivElement | null}>({});

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const response = await directoryAPI.getMembers({ includeHidden: true });
        if (response.success) setMembers(response.members || []);
      } catch (err) {
        console.error('fetchMembers error', err);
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
      setSelectedFile(file);
      setUploadResults(null);
      setCsvHeaders([]);
      setRawCsvRows([]);
      setColumnMapping({});
      setMappedPreview([]);
      setShowAllPreviewRows(false);
    }
  };

  const inferColumnMapping = (headers: string[]) => {
    const mapping: { [k: string]: string } = {};
    const standardFields = [
      { target: 'firstName', aliases: ['first name', 'firstname', 'first_name', 'fname', 'given name'] },
      { target: 'lastName', aliases: ['last name', 'lastname', 'last_name', 'lname', 'surname', 'family name'] },
      { target: 'email', aliases: ['email', 'e-mail', 'email address'] },
      { target: 'organization', aliases: ['organization', 'org', 'company', 'institution'] },
      { target: 'areaOfWork', aliases: ['area of work', 'area_of_work', 'field', 'discipline', 'specialty'] },
      { target: 'currentRole', aliases: ['current role', 'role', 'position', 'title', 'job title'] },
      { target: 'comment', aliases: ['comment', 'comments', 'notes', 'bio', 'description'] },
      { target: 'role', aliases: ['member role', 'member_role', 'type', 'category'] },
    ];

    for (const { target, aliases } of standardFields) {
      const match = headers.find((h) => aliases.includes(h.toLowerCase().trim()));
      if (match) mapping[target] = match;
    }

    return mapping;
  };

  const getMappedRow = (row: any, mapping: { [k: string]: string }) => {
    return {
      firstName: (row[mapping.firstName] || row['First Name'] || row['firstName'] || '').trim(),
      lastName: (row[mapping.lastName] || row['Last Name'] || row['lastName'] || '').trim(),
      email: (row[mapping.email] || row['Email'] || row['email'] || '').trim().toLowerCase(),
      organization: (row[mapping.organization] || row['Organization'] || row['organization'] || '').trim(),
      areaOfWork: (row[mapping.areaOfWork] || row['Area of Work'] || row['area_of_work'] || '').trim(),
      currentRole: (row[mapping.currentRole] || row['Current Role'] || row['current_role'] || '').trim(),
      comment: (row[mapping.comment] || row['Comment'] || row['comment'] || '').trim(),
      role: ((row[mapping.role] || row['Role'] || row['role'] || 'member').toLowerCase()).trim(),
    };
  };

  const validateRow = (row: any, index: number): { valid: boolean; errors: string[] } => {
    const errors: string[] = [];
    if (!row.firstName) errors.push('First name is required');
    if (!row.lastName) errors.push('Last name is required');
    if (!row.email) errors.push('Email is required');
    if (row.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(row.email)) errors.push('Email is invalid');
    if (!['mentor', 'mentee', 'member'].includes(row.role)) errors.push(`Invalid role: ${row.role}`);
    return { valid: errors.length === 0, errors };
  };

  const handleParseCSV = () => {
    if (!selectedFile) {
      toast.error('Please select a file');
      return;
    }

    setUploading(true);
    try {
      const reader = new FileReader();
      
      reader.onload = (e) => {
        try {
          const content = e.target?.result as string;
          
          // Detect if file might be UTF-16 by checking for null bytes
          const isUTF16 = content.charCodeAt(0) === 0xFF || content.charCodeAt(0) === 0xFE || 
                         (content.length > 1 && content.charCodeAt(1) === 0);
          
          if (isUTF16) {
            // For UTF-16 files, we need to re-read as ArrayBuffer and decode properly
            const arrayReader = new FileReader();
            arrayReader.onload = (ae) => {
              const arrayBuffer = ae.target?.result as ArrayBuffer;
              const view = new Uint8Array(arrayBuffer);
              
              // Detect byte order mark
              let encoding = 'utf-8';
              if (view[0] === 0xFF && view[1] === 0xFE) {
                encoding = 'utf-16le';
              } else if (view[0] === 0xFE && view[1] === 0xFF) {
                encoding = 'utf-16be';
              }
              
              const decoder = new TextDecoder(encoding);
              const decodedContent = decoder.decode(arrayBuffer);
              
              parseCSVContent(decodedContent);
            };
            arrayReader.readAsArrayBuffer(selectedFile);
            return;
          }
          
          // For regular UTF-8 files, parse directly
          parseCSVContent(content);
        } catch (err) {
          console.error('FileReader error:', err);
          toast.error('Failed to read file');
          setUploading(false);
        }
      };
      
      reader.readAsText(selectedFile, 'UTF-8');
    } catch (err) {
      console.error('handleParseCSV error', err);
      toast.error('Failed to parse file');
      setUploading(false);
    }
  };

  const parseCSVContent = (content: string) => {
    Papa.parse(content, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        let headers = (results.meta.fields || []) as string[];
        const rows = results.data || [];
        
        // Sanitize headers: remove BOM, trim whitespace, filter empty
        headers = headers
          .map((h) => (h || '').replace(/^\uFEFF/, '').trim())
          .filter((h) => h.length > 0);
        
        if (headers.length === 0 || rows.length === 0) {
          toast.error('CSV file is empty or has no valid columns');
          setUploading(false);
          return;
        }

        setCsvHeaders(headers);
        setRawCsvRows(rows);
        
        const inferred = inferColumnMapping(headers);
        setColumnMapping(inferred);
        
        const mapped = rows.map((row: any) => getMappedRow(row, inferred));
        setMappedPreview(mapped);
        setShowAllPreviewRows(false);
        
        setShowUploadModal(false);
        setShowPreviewModal(true);
        setUploading(false);
      },
      error: (error) => {
        toast.error(`CSV parse error: ${error.message}`);
        setUploading(false);
      }
    });
  };

  const handleConfirmImport = async () => {
    const validRows: any[] = [];
    const invalidRows: any[] = [];

    mappedPreview.forEach((row, idx) => {
      const { valid, errors } = validateRow(row, idx);
      if (valid) {
        validRows.push(row);
      } else {
        invalidRows.push({ row, index: idx, errors });
      }
    });

    if (validRows.length === 0) {
      toast.error('No valid rows to import');
      return;
    }

    if (invalidRows.length > 0) {
      toast(`${invalidRows.length} row(s) have validation errors and will be skipped`);
    }

    setUploading(true);
    try {
      const resp = await adminAPI.importDirectory(validRows);
      if (resp && resp.success) {
        const resultsSummary = resp.results || { imported: 0, skipped: 0, errors: [] };
        setUploadResults(resultsSummary);
        toast.success(`Imported ${resultsSummary.imported} members`);
        
        const refreshed = await directoryAPI.getMembers({ includeHidden: true });
        if (refreshed.success) setMembers(refreshed.members || []);
        
        setShowPreviewModal(false);
        setSelectedFile(null);
        setCsvHeaders([]);
        setRawCsvRows([]);
        setColumnMapping({});
        setMappedPreview([]);
      } else {
        toast.error(resp?.error || 'Import failed');
      }
    } catch (err) {
      console.error('handleConfirmImport error', err);
      toast.error('Failed to import directory');
    } finally {
      setUploading(false);
    }
  };

  const handleColumnMappingChange = (target: string, header: string) => {
    setColumnMapping((prev) => ({ ...prev, [target]: header }));
    const mapped = rawCsvRows.map((row: any) => getMappedRow(row, { ...columnMapping, [target]: header }));
    setMappedPreview(mapped);
    setOpenDropdown(null);
  };

  const CustomHeaderSelect = ({ target, value }: { target: string; value: string }) => {
    const isOpen = openDropdown === target;
    
    return (
      <div className="relative" ref={(el) => el && (dropdownRefs.current[target] = el)}>
        <button
          onClick={() => setOpenDropdown(isOpen ? null : target)}
          className="w-full px-2 py-2 border border-gray-300 rounded text-sm bg-white text-left flex items-center justify-between hover:bg-gray-50 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
        >
          <span className="truncate text-gray-900">{value ? `${value.substring(0, 25)}${value.length > 25 ? '...' : ''}` : '-- auto detect --'}</span>
          <ChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0" />
        </button>
        {isOpen && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded shadow-lg z-50 max-h-48 overflow-y-auto">
            <button
              onClick={() => handleColumnMappingChange(target, '')}
              className="w-full text-left px-3 py-2 hover:bg-emerald-50 text-sm text-gray-900 border-b"
            >
              -- auto detect --
            </button>
            {csvHeaders.map((header) => (
              <button
                key={header}
                onClick={() => handleColumnMappingChange(target, header)}
                className={`w-full text-left px-3 py-2 hover:bg-emerald-50 text-sm ${ value === header ? 'bg-emerald-100 text-emerald-900 font-semibold' : 'text-gray-900'}`}
                title={header}
              >
                {header}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  };

  const handleDeleteMember = async (memberId: string) => {
    try {
      const resp = await directoryAPI.deleteMember(memberId);
      if (resp && resp.success) {
        setMembers(prev => prev.filter(m => m.id !== memberId));
        toast.success('Member deleted');
      } else {
        toast.error(resp.error || 'Failed to delete member');
      }
    } catch (err) {
      console.error('Delete member error:', err);
      toast.error('Failed to delete member');
    }
  };

  const handleResyncDirectory = async () => {
    setSyncing(true);
    try {
      const resyncResp = await adminAPI.resyncDirectory();
      if (!resyncResp?.success) {
        toast.error(resyncResp?.error || 'Failed to resync directory');
        return;
      }

      const refreshed = await directoryAPI.getMembers({ includeHidden: true });
      if (refreshed.success) setMembers(refreshed.members || []);

      const summary = resyncResp.results
        ? `Synced ${resyncResp.results.processed} users`
        : 'Directory resynced successfully';
      toast.success(summary);
    } catch (err) {
      console.error('Resync error:', err);
      toast.error('Failed to resync directory');
    } finally {
      setSyncing(false);
    }
  };

  const filteredMembers = members.filter((member) => {
    if (!searchQuery.trim()) return true;

    const query = searchQuery.toLowerCase();
    const fullName = `${member.first_name || member.firstName || ''} ${member.last_name || member.lastName || ''}`.toLowerCase();
    const email = `${member.email || ''}`.toLowerCase();
    const areaOfWork = `${member.area_of_work || member.areaOfWork || ''}`.toLowerCase();
    const organization = `${member.organization || ''}`.toLowerCase();
    const role = `${member.member_role || member.role || ''}`.toLowerCase();

    return (
      fullName.includes(query) ||
      email.includes(query) ||
      areaOfWork.includes(query) ||
      organization.includes(query) ||
      role.includes(query)
    );
  });

  const getRoleLabel = (role: string) => {
    if (role === 'mentor') return 'Mentor';
    if (role === 'mentee') return 'Mentee';
    return 'Community Member';
  };

  const getRoleClass = (role: string) => {
    if (role === 'mentor') return 'bg-blue-100 text-blue-700 border-blue-200';
    if (role === 'mentee') return 'bg-purple-100 text-purple-700 border-purple-200';
    return 'bg-emerald-100 text-emerald-700 border-emerald-200';
  };

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Directory Management</h1>
            <p className="text-gray-600">Manage imported directory entries, review profiles, and keep the member directory clean.</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleResyncDirectory}
              disabled={syncing}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-gray-300 bg-white text-gray-700 rounded-lg hover:bg-gray-50 font-semibold disabled:opacity-60"
            >
              {syncing ? 'Syncing...' : 'Sync From Users'}
            </button>
            <button onClick={() => setShowUploadModal(true)} className="inline-flex items-center gap-2 px-4 py-2.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 font-semibold">
              <Upload className="w-4 h-4" />
              Upload CSV
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <p className="text-sm text-gray-600 mb-1">Total Members</p>
            <p className="text-2xl font-bold text-gray-900">{members.length}</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <p className="text-sm text-gray-600 mb-1">Mentors</p>
            <p className="text-2xl font-bold text-blue-700">{members.filter((m) => (m.member_role || m.role) === 'mentor').length}</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <p className="text-sm text-gray-600 mb-1">Mentees</p>
            <p className="text-2xl font-bold text-purple-700">{members.filter((m) => (m.member_role || m.role) === 'mentee').length}</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <p className="text-sm text-gray-600 mb-1">Community</p>
            <p className="text-2xl font-bold text-emerald-700">{members.filter((m) => (m.member_role || m.role) === 'member').length}</p>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, email, area of work, organization, or role"
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>

        <div className="mb-4">
          {loading ? (
            <div className="bg-white rounded-xl border border-gray-200 p-10 text-center text-gray-600">Loading directory...</div>
          ) : filteredMembers.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-200 p-10 text-center">
              <Users className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-700 font-semibold">No members found</p>
              <p className="text-sm text-gray-500">Try a different search term or import more directory members.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {filteredMembers.map((member) => {
                const firstName = member.first_name || member.firstName || '';
                const lastName = member.last_name || member.lastName || '';
                const fullName = `${firstName} ${lastName}`.trim() || 'Unnamed Member';
                const role = member.member_role || member.role || 'member';
                const initials = `${firstName[0] || ''}${lastName[0] || ''}`.toUpperCase() || 'BS';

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
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${getRoleClass(role)}`}>
                        {getRoleLabel(role)}
                      </span>
                    </div>

                    <div className="space-y-2 mb-4">
                      <p className="text-sm text-gray-800"><span className="font-semibold">Area:</span> {member.area_of_work || member.areaOfWork || 'Not provided'}</p>
                      <p className="text-sm text-gray-800"><span className="font-semibold">Organization:</span> {member.organization || 'Not provided'}</p>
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
                        onClick={() => handleDeleteMember(member.id)}
                        className="px-3 py-2.5 border border-red-200 text-red-600 rounded-lg hover:bg-red-50"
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
        </div>

        {/* Upload Modal */}
        {showUploadModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Import Directory from CSV</h2>
              <p className="text-gray-600 mb-6">Upload a CSV file with member details. Supported formats: CSV, XLSX, XLS</p>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center mb-6">
                <input id="directory-upload-file" type="file" accept=".csv,.xlsx,.xls" onChange={handleFileChange} className="hidden" />
                <label htmlFor="directory-upload-file" className="cursor-pointer block">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm font-semibold text-gray-900">{selectedFile ? selectedFile.name : 'Click to select file'}</p>
                  <p className="text-xs text-gray-500 mt-1">or drag and drop</p>
                </label>
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <p className="text-sm text-blue-900"><strong>Required columns:</strong> First Name, Last Name, Email</p>
                <p className="text-sm text-blue-900 mt-2"><strong>Optional columns:</strong> Organization, Area of Work, Current Role, Comment, Role (mentor/mentee/member)</p>
              </div>
              <div className="flex gap-3 justify-end">
                <button onClick={() => { setShowUploadModal(false); setSelectedFile(null); }} className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">Cancel</button>
                <button onClick={handleParseCSV} disabled={!selectedFile || uploading} className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 disabled:opacity-50">{uploading ? 'Parsing...' : 'Next: Review'}</button>
              </div>
            </div>
          </div>
        )}

        {/* Preview & Mapping Modal */}
        {showPreviewModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Review & Confirm Import</h2>
              <p className="text-gray-600 mb-6">Review the column mapping and preview below. Adjust mapping if needed.</p>
              
              {/* Column Mapping */}
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Column Mapping</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {['firstName', 'lastName', 'email', 'organization', 'areaOfWork', 'currentRole', 'comment', 'role'].map((target) => (
                    <div key={target}>
                      <label className="block text-xs font-medium text-gray-700 mb-1 capitalize">{target.replace(/([A-Z])/g, ' $1')}</label>
                      <CustomHeaderSelect target={target} value={columnMapping[target] || ''} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Preview Table */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">
                  Data Preview ({showAllPreviewRows ? 'all rows' : 'first 10 rows'})
                </h3>
                <div className="overflow-x-auto border border-gray-200 rounded-lg">
                  <table className="w-full text-xs">
                    <thead className="bg-gray-100 border-b">
                      <tr>
                        <th className="px-3 py-2 text-left font-semibold text-gray-900">Row</th>
                        <th className="px-3 py-2 text-left font-semibold text-gray-900">First Name</th>
                        <th className="px-3 py-2 text-left font-semibold text-gray-900">Last Name</th>
                        <th className="px-3 py-2 text-left font-semibold text-gray-900">Email</th>
                        <th className="px-3 py-2 text-left font-semibold text-gray-900">Organization</th>
                        <th className="px-3 py-2 text-left font-semibold text-gray-900">Role</th>
                        <th className="px-3 py-2 text-center font-semibold text-gray-900">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(showAllPreviewRows ? mappedPreview : mappedPreview.slice(0, 10)).map((row, idx) => {
                        const { valid, errors } = validateRow(row, idx);
                        return (
                          <tr key={idx} className={valid ? 'bg-white border-b' : 'bg-red-50 border-b'}>
                            <td className="px-3 py-2 text-gray-600">{idx + 1}</td>
                            <td className="px-3 py-2 text-gray-900">{row.firstName || '--'}</td>
                            <td className="px-3 py-2 text-gray-900">{row.lastName || '--'}</td>
                            <td className="px-3 py-2 text-gray-900">{row.email || '--'}</td>
                            <td className="px-3 py-2 text-gray-600">{row.organization || '--'}</td>
                            <td className="px-3 py-2">
                              <span className={`inline-block px-2 py-1 rounded text-xs font-semibold ${
                                row.role === 'mentor' ? 'bg-blue-100 text-blue-700' :
                                row.role === 'mentee' ? 'bg-purple-100 text-purple-700' :
                                'bg-emerald-100 text-emerald-700'
                              }`}>
                                {row.role || 'member'}
                              </span>
                            </td>
                            <td className="px-3 py-2 text-center">
                              {valid ? (
                                <CheckCircle className="w-4 h-4 text-green-600 mx-auto" />
                              ) : (
                                <button onClick={() => setExpandedErrors(new Set(expandedErrors).add(idx))} className="text-red-600 hover:text-red-700">
                                  <AlertCircle className="w-4 h-4 mx-auto" />
                                </button>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                {mappedPreview.length > 10 && (
                  <div className="mt-3 flex justify-center">
                    <button
                      type="button"
                      onClick={() => setShowAllPreviewRows((prev) => !prev)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
                    >
                      <ChevronDown className={`w-4 h-4 transition-transform ${showAllPreviewRows ? 'rotate-180' : ''}`} />
                      {showAllPreviewRows ? 'Show first 10 rows' : `Show all ${mappedPreview.length} rows`}
                    </button>
                  </div>
                )}
              </div>

              {/* Summary */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                  <p className="text-xs text-blue-600 font-semibold">Total Rows</p>
                  <p className="text-2xl font-bold text-blue-900">{mappedPreview.length}</p>
                </div>
                <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                  <p className="text-xs text-green-600 font-semibold">Valid</p>
                  <p className="text-2xl font-bold text-green-900">{mappedPreview.filter((r, i) => validateRow(r, i).valid).length}</p>
                </div>
                <div className="bg-red-50 rounded-lg p-4 border border-red-200">
                  <p className="text-xs text-red-600 font-semibold">Errors</p>
                  <p className="text-2xl font-bold text-red-900">{mappedPreview.filter((r, i) => !validateRow(r, i).valid).length}</p>
                </div>
              </div>

              <div className="flex gap-3 justify-end">
                <button onClick={() => { setShowPreviewModal(false); setShowUploadModal(true); }} className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">Back</button>
                <button onClick={() => { setShowPreviewModal(false); setSelectedFile(null); setCsvHeaders([]); setRawCsvRows([]); setColumnMapping({}); setMappedPreview([]); }} className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">Cancel</button>
                <button onClick={handleConfirmImport} disabled={uploading || mappedPreview.length === 0} className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 disabled:opacity-50">{uploading ? 'Importing...' : 'Confirm & Import'}</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
