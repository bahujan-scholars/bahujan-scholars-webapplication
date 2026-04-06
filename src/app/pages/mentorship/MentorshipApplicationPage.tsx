import { DashboardLayout } from '@/app/components/DashboardLayout';

export default function MentorshipApplicationPage() {
  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Apply for 1-on-1 Mentorship</h1>
        <div className="bg-white rounded-lg border p-8">
          <p className="text-gray-600 mb-6">Complete this application to be matched with a mentor for our structured 6-month program.</p>
          <form className="space-y-6">
            <div>
              <label className="block font-medium mb-2">Why do you want a mentor?</label>
              <textarea rows={4} className="w-full px-4 py-2 border rounded-lg" />
            </div>
            <div>
              <label className="block font-medium mb-2">Target programs/universities</label>
              <textarea rows={3} className="w-full px-4 py-2 border rounded-lg" />
            </div>
            <button className="px-6 py-3 bg-blue-900 text-white rounded-lg">Submit Application</button>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
}
