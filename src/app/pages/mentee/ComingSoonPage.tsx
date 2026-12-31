import { Link } from 'react-router-dom';
import { MenteeLayout } from '@/app/components/MenteeLayout';

export default function ComingSoonPage() {
  return (
    <MenteeLayout>
      <div className="max-w-3xl mx-auto p-6">
        <div className="rounded-xl border border-gray-200 bg-white p-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Coming soon</h1>
          <p className="text-gray-600 mb-4">There is nothing to show here yet.</p>
          <Link to="/mentee" className="font-semibold text-blue-900">Back to dashboard</Link>
        </div>
      </div>
    </MenteeLayout>
  );
}
