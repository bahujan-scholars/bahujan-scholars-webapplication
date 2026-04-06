import { Globe, Award, Calendar, Cpu } from "lucide-react";

export function TrustIndicators() {
  const indicators = [
    {
      icon: Globe,
      title: "Global Mentor Network",
      description: "Mentors from leading institutions worldwide"
    },
    {
      icon: Award,
      title: "International Academic Experience",
      description: "Expertise from global universities"
    },
    {
      icon: Calendar,
      title: "Structured Mentorship",
      description: "6-month guided programs"
    },
    {
      icon: Cpu,
      title: "Technology-Enabled Platform",
      description: "Smart matching and resource curation"
    }
  ];

  return (
    <section className="bg-white py-16 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {indicators.map((indicator, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-4">
                <indicator.icon className="w-8 h-8 text-indigo-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">
                {indicator.title}
              </h3>
              <p className="text-sm text-gray-600">
                {indicator.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
