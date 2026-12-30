import { DashboardLayout } from '@/app/components/DashboardLayout';
import { ProfileDetails } from '@/app/components/ProfileDetails';

export default function ProfilePage() {
  return (
    <DashboardLayout>
      <ProfileDetails />
    </DashboardLayout>
  );
}
