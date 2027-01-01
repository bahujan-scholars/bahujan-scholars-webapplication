import { DashboardLayout } from '@/app/components/DashboardLayout';
import { MenteeLayout } from '@/app/components/MenteeLayout';
import { ProfileDetails } from '@/app/components/ProfileDetails';
import { useAuth } from '@/app/contexts/AuthContext';

export default function ProfilePage() {
  const { user } = useAuth();
  if (user?.role === 'mentee') {
    return (
      <MenteeLayout>
        <ProfileDetails />
      </MenteeLayout>
    );
  }
  return (
    <DashboardLayout>
      <ProfileDetails />
    </DashboardLayout>
  );
}
