import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AdminLayout } from '@/app/components/AdminLayout';
import { adminAPI, directoryAPI } from '@/app/utils/api';
import { toast } from 'sonner';
import Papa from 'papaparse';

export default function AdminDirectoryManagementPage() {
  const navigate = useNavigate();
  const [members, setMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showMappingModal, setShowMappingModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadResults, setUploadResults] = useState<any | null>(null);
  const [csvHeaders, setCsvHeaders] = useState<string[]>([]);
  const [rawCsvRows, setRawCsvRows] = useState<any[]>([]);
  const [columnMapping, setColumnMapping] = useState<{[k:string]: string}>({});
  const [defaultValues, setDefaultValues] = useState<{[k:string]: string}>({});
  const [seeding, setSeeding] = useState(false);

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

  const handleSeedDirectory = async () => {
    setSeeding(true);
    try {
      const resp = await adminAPI.seedDirectory();
      if (resp && resp.success) {
        toast.success('Directory seeded');
        const refreshed = await directoryAPI.getMembers({ includeHidden: true });
        if (refreshed.success) setMembers(refreshed.members || []);
      } else {
        toast.error(resp.error || 'Seeding failed');
      }
    } catch (err) {
      console.error('Seed error:', err);
      toast.error('Seeding failed');
    } finally {
      setSeeding(false);
    }
  };

  return (
    <AdminLayout>
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold">Directory Management</h1>
          <div className="flex items-center gap-2">
            <button onClick={() => setShowUploadModal(true)} className="px-3 py-2 bg-emerald-600 text-white rounded">Upload CSV</button>
            <button onClick={handleSeedDirectory} className="px-3 py-2 border rounded">{seeding ? 'Seeding...' : 'Seed'}</button>
          </div>
        </div>

        <div className="mb-4">
          {loading ? <div>Loading...</div> : (
            <ul>
              {members.map(m => <li key={m.id} className="py-1">{m.first_name || m.firstName} {m.last_name || m.lastName} — {m.email}</li>)}
            </ul>
          )}
        </div>

        {/* Upload Modal */}
        {showUploadModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Upload Members from CSV/Excel</h2>
              <input type="file" accept=".csv,.xlsx,.xls" onChange={handleFileChange} className="w-full mb-4" />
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
