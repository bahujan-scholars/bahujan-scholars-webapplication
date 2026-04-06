import { MentorLayout } from '@/app/components/MentorLayout';
import { Clock, Save } from 'lucide-react';
import { useState } from 'react';

export default function AvailabilityPage() {
  const [availability, setAvailability] = useState({
    monday: { enabled: false, start: '09:00', end: '17:00' },
    tuesday: { enabled: false, start: '09:00', end: '17:00' },
    wednesday: { enabled: false, start: '09:00', end: '17:00' },
    thursday: { enabled: false, start: '09:00', end: '17:00' },
    friday: { enabled: false, start: '09:00', end: '17:00' },
    saturday: { enabled: false, start: '09:00', end: '17:00' },
    sunday: { enabled: false, start: '09:00', end: '17:00' },
  });

  const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

  const handleToggleDay = (day: string) => {
    setAvailability({
      ...availability,
      [day]: {
        ...availability[day as keyof typeof availability],
        enabled: !availability[day as keyof typeof availability].enabled,
      },
    });
  };

  return (
    <MentorLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Availability Settings</h1>
          <p className="text-gray-600">Set your weekly availability for mentoring sessions</p>
        </div>

        {/* Availability Form */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="space-y-4">
            {days.map((day) => (
              <div key={day} className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      id={day}
                      checked={availability[day as keyof typeof availability].enabled}
                      onChange={() => handleToggleDay(day)}
                      className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                    />
                    <label htmlFor={day} className="font-medium text-gray-900 capitalize cursor-pointer">
                      {day}
                    </label>
                  </div>
                </div>

                {availability[day as keyof typeof availability].enabled && (
                  <div className="flex items-center gap-2">
                    <input
                      type="time"
                      value={availability[day as keyof typeof availability].start}
                      onChange={(e) =>
                        setAvailability({
                          ...availability,
                          [day]: {
                            ...availability[day as keyof typeof availability],
                            start: e.target.value,
                          },
                        })
                      }
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <span className="text-gray-500">to</span>
                    <input
                      type="time"
                      value={availability[day as keyof typeof availability].end}
                      onChange={(e) =>
                        setAvailability({
                          ...availability,
                          [day]: {
                            ...availability[day as keyof typeof availability],
                            end: e.target.value,
                          },
                        })
                      }
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Time Zone */}
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-5 h-5 text-blue-700" />
              <span className="font-medium text-blue-900">Time Zone</span>
            </div>
            <select className="w-full px-3 py-2 border border-blue-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option>UTC-5:00 Eastern Time (US & Canada)</option>
              <option>UTC-6:00 Central Time (US & Canada)</option>
              <option>UTC-7:00 Mountain Time (US & Canada)</option>
              <option>UTC-8:00 Pacific Time (US & Canada)</option>
              <option>UTC+0:00 London</option>
              <option>UTC+1:00 Paris, Berlin</option>
              <option>UTC+5:30 India Standard Time</option>
            </select>
          </div>

          {/* Save Button */}
          <div className="mt-6 flex justify-end">
            <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
              <Save className="w-5 h-5" />
              Save Availability
            </button>
          </div>
        </div>
      </div>
    </MentorLayout>
  );
}