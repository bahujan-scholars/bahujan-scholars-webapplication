import { AdminLayout } from '@/app/components/AdminLayout';

export default function MentorshipMonitoringPage() {
  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Mentorship Monitoring</h1>
        <div className="bg-white rounded-lg border p-6">
          <p className="text-gray-600">Monitor all mentor-mentee relationships, track engagement, and review feedback.</p>
        </div>
      </div>
    </AdminLayout>
  );
}