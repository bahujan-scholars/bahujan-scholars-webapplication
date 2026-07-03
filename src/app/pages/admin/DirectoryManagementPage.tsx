import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AdminLayout } from '@/app/components/AdminLayout';
import { adminAPI, directoryAPI } from '@/app/utils/api';
import { toast } from 'sonner';
import Papa from 'papaparse';
import { Eye, Search, Trash2, Upload, Users } from 'lucide-react';

export default function AdminDirectoryManagementPage() {
  const navigate = useNavigate();
  const [members, setMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showMappingModal, setShowMappingModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadResults, setUploadResults] = useState<any | null>(null);
  const [csvHeaders, setCsvHeaders] = useState<string[]>([]);
  const [rawCsvRows, setRawCsvRows] = useState<any[]>([]);
  const [columnMapping, setColumnMapping] = useState<{[k:string]: string}>({});
  const [defaultValues, setDefaultValues] = useState<{[k:string]: string}>({});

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
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      toast.error('Please select a file');
      return;
    }

    setUploading(true);
    try {
      Papa.parse(selectedFile, {
        header: true,
        skipEmptyLines: true,
        complete: async (results) => {
          const headers = results.meta.fields || [];
          setCsvHeaders(headers as string[]);
          setRawCsvRows(results.data || []);

          // Quick validation: check for rows missing email or name
          const rowsMissing = (results.data || []).filter((r: any) => {
            const email = r['Email'] || r['email'] || r['e-mail'] || r['E-mail'] || '';
            const name = r['First Name'] || r['firstName'] || r['Name'] || r['name'] || '';
            return !(email && (name || r['Last Name'] || r['lastName']));
          });

          if (rowsMissing.length > 0) {
            setColumnMapping({ firstName: 'First Name', lastName: 'Last Name', email: 'Email' });
            setDefaultValues({ lastName: '(none)' });
            setShowMappingModal(true);
            setUploading(false);
            return;
          }

          // prepare payload
          const membersToImport = (results.data || []).map((row: any) => ({
            firstName: row['First Name'] || row['firstName'] || row['name'] || '',
            lastName: row['Last Name'] || row['lastName'] || '(none)',
            email: row['Email'] || row['email'] || '',
            areaOfWork: row['Area of Work'] || row['area_of_work'] || '',
            organization: row['Organization'] || row['organization'] || '',
            comment: row['Comment'] || row['comment'] || '',
            role: (row['Role'] || row['role'] || 'member').toLowerCase()
          })).filter((m: any) => m.firstName && m.email);

          const resp = await adminAPI.importDirectory(membersToImport);
          if (resp && resp.success) {
            const resultsSummary = resp.results || { imported: resp.imported || 0, skipped: resp.skipped || 0, errors: resp.errors || [] };
            setUploadResults(resultsSummary);
            toast.success(`Imported ${resultsSummary.imported} members`);
            // refresh members
            const refreshed = await directoryAPI.getMembers({ includeHidden: true });
            if (refreshed.success) setMembers(refreshed.members || []);
          } else {
            setUploadResults(resp.results || { imported: 0, skipped: 0, errors: [resp.error || 'Import failed'] });
            toast.error(resp.error || 'Import failed');
          }

          setUploading(false);
          setShowUploadModal(false);
        }
      });
    } catch (err) {
      console.error('handleUpload error', err);
      toast.error('Failed to parse file');
      setUploading(false);
    }
  };

  const applyMappingAndImport = async () => {
    if (!rawCsvRows || rawCsvRows.length === 0) {
      toast.error('No CSV data to import');
      return;
    }

    setUploading(true);
    try {
      const mapped = rawCsvRows.map((row: any) => {
        const fn = columnMapping.firstName ? row[columnMapping.firstName] : (row['First Name'] || row['firstName'] || row['name'] || '');
        const ln = columnMapping.lastName ? row[columnMapping.lastName] : (row['Last Name'] || row['lastName'] || defaultValues.lastName || '(none)');
        const email = columnMapping.email ? row[columnMapping.email] : (row['Email'] || row['email'] || '');
        return {
          firstName: fn || '',
          lastName: ln || '(none)',
          email: email || '',
          areaOfWork: row['Area of Work'] || row['area_of_work'] || '',
          organization: row['Organization'] || row['organization'] || '',
          comment: row['Comment'] || row['comment'] || '',
          role: (row['Role'] || row['role'] || 'member').toLowerCase()
        };
      }).filter((m: any) => m.firstName && m.email);

      const resp = await adminAPI.importDirectory(mapped);
      if (resp && resp.success) {
        const resultsSummary = resp.results || { imported: resp.imported || 0, skipped: resp.skipped || 0, errors: resp.errors || [] };
        setUploadResults(resultsSummary);
        toast.success(`Imported ${resultsSummary.imported} members`);
        const refreshed = await directoryAPI.getMembers({ includeHidden: true });
        if (refreshed.success) setMembers(refreshed.members || []);
      } else {
        setUploadResults(resp.results || { imported: 0, skipped: 0, errors: [resp.error || 'Import failed'] });
        toast.error(resp.error || 'Import failed');
      }
    } catch (err) {
      console.error('applyMappingAndImport error', err);
      toast.error('Import failed');
    } finally {
      setUploading(false);
      setShowMappingModal(false);
      setShowUploadModal(false);
    }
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
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Upload Members from CSV/Excel</h2>
              <label htmlFor="directory-upload-file" className="block text-sm font-medium text-gray-700 mb-2">Choose CSV or Excel file</label>
              <input id="directory-upload-file" type="file" accept=".csv,.xlsx,.xls" onChange={handleFileChange} className="w-full mb-4" title="Choose CSV or Excel file" />
              <div className="flex gap-3 justify-end">
                <button onClick={() => { setShowUploadModal(false); setSelectedFile(null); }} className="px-4 py-2 border rounded">Cancel</button>
                <button onClick={handleUpload} disabled={!selectedFile || uploading} className="px-4 py-2 bg-emerald-600 text-white rounded">{uploading ? 'Uploading...' : 'Upload & Import'}</button>
              </div>
            </div>
          </div>
        )}

        {/* Mapping Modal */}
        {showMappingModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-3xl w-full p-6 overflow-auto">
              <h3 className="text-lg font-bold mb-3">CSV Mapping & Missing Data</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div>
                  <label className="block text-xs text-gray-600 mb-1">First Name</label>
                  <select title="Map first name column" className="w-full border rounded px-2 py-1" value={columnMapping.firstName || ''} onChange={(e) => setColumnMapping({...columnMapping, firstName: e.target.value})}>
                    <option value="">-- select column --</option>
                    {csvHeaders.map(h => <option key={h} value={h}>{h}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Last Name</label>
                  <select title="Map last name column" className="w-full border rounded px-2 py-1" value={columnMapping.lastName || ''} onChange={(e) => setColumnMapping({...columnMapping, lastName: e.target.value})}>
                    <option value="">-- select column --</option>
                    {csvHeaders.map(h => <option key={h} value={h}>{h}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Email</label>
                  <select title="Map email column" className="w-full border rounded px-2 py-1" value={columnMapping.email || ''} onChange={(e) => setColumnMapping({...columnMapping, email: e.target.value})}>
                    <option value="">-- select column --</option>
                    {csvHeaders.map(h => <option key={h} value={h}>{h}</option>)}
                  </select>
                </div>
              </div>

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
