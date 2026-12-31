import { Link } from 'react-router-dom';
import { MenteeLayout } from '@/app/components/MenteeLayout';
import { useAuth } from '@/app/contexts/AuthContext';

export default function MenteeDashboardPage() {
  const { user } = useAuth();
  return (
    <MenteeLayout>
      <div className="max-w-3xl mx-auto p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Your Mentoring Dashboard</h1>
        <p className="text-gray-600 mb-6">Welcome, {user?.name}.</p>
        <div className="rounded-xl border border-gray-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Nothing scheduled here yet</h2>
          <p className="text-gray-600 mb-4">
            Your mentor, sessions and messages are not shown on this dashboard yet. Meanwhile, please check that your profile details are correct.
          </p>
          <Link to="/mentee/profile" className="inline-block rounded-lg bg-blue-900 px-5 py-2 font-semibold text-white">View my profile</Link>
        </div>
      </div>
    </MenteeLayout>
  );
}
