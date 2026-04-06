import { AdminLayout } from '@/app/components/AdminLayout';

export default function ContentManagementPage() {
  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Content Management</h1>
        <div className="bg-white rounded-lg border p-6">
          <p className="text-gray-600">Manage resources, approve courses and events, moderate the opportunities feed.</p>
        </div>
      </div>
    </AdminLayout>
  );
}