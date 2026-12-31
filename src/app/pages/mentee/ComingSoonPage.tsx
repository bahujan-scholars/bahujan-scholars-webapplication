import { Link, useLocation } from 'react-router-dom';
import { AdminLayout } from '@/app/components/AdminLayout';
import { MentorLayout } from '@/app/components/MentorLayout';
import { MemberLayout } from '@/app/components/MemberLayout';
import { MenteeLayout } from '@/app/components/MenteeLayout';
import { useAuth } from '@/app/contexts/AuthContext';

const AREAS = [
  { prefix: '/admin', role: 'admin', Layout: AdminLayout },
  { prefix: '/mentor', role: 'mentor', Layout: MentorLayout },
  { prefix: '/member', role: 'member', Layout: MemberLayout },
  { prefix: '/mentee', role: 'mentee', Layout: MenteeLayout },
];

export default function ComingSoonPage() {
  const { pathname } = useLocation();
  const { user } = useAuth();
  const area =
    AREAS.find((a) => pathname === a.prefix || pathname.startsWith(`${a.prefix}/`) || pathname.startsWith(`${a.prefix}-`)) ??
    AREAS.find((a) => a.role === user?.role) ??
    AREAS[3];
  const { Layout, prefix, role } = area;
  return (
    <Layout>
      <div className="max-w-3xl mx-auto p-6">
        <div className="rounded-xl border border-gray-200 bg-white p-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome, {user?.name}</h1>
          <p className="text-gray-600 mb-4">This section is coming soon. There is nothing to show here yet.</p>
          {role !== 'admin' && <Link to={`${prefix}/profile`} className="font-semibold text-blue-900">View my profile</Link>}
        </div>
      </div>
    </Layout>
  );
}
