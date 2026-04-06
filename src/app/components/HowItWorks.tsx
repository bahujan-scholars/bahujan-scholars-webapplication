import { UserPlus, BookOpen, Users, TrendingUp, Award } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      icon: UserPlus,
      title: "Join the Community",
      description: "Create your profile and tell us about your academic goals and background"
    },
    {
      icon: BookOpen,
      title: "Access Resources & Events",
      description: "Explore our knowledge repository and attend group mentoring sessions"
    },
    {
      icon: Users,
      title: "Get Matched with Mentors",
      description: "Our platform intelligently connects you with mentors aligned to your goals"
    },
    {
      icon: TrendingUp,
      title: "Receive Ongoing Guidance",
      description: "Engage in structured mentorship and track your academic progress"
    },
    {
      icon: Award,
      title: "Track Progress & Outcomes",
      description: "Achieve milestones and share your success with the community"
    }
  ];

  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your journey from aspiring scholar to achieving your academic goals
          </p>
        </div>

        <div className="relative">
          {/* Timeline line - hidden on mobile */}
          <div className="hidden lg:block absolute top-20 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-200 via-amber-200 to-indigo-200"></div>

          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-8 relative">
            {steps.map((step, index) => (
              <div key={index} className="flex flex-col items-center text-center">
                {/* Step number and icon */}
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-full flex items-center justify-center shadow-lg relative z-10">
                    <step.icon className="w-10 h-10 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-amber-400 rounded-full flex items-center justify-center text-sm font-bold text-gray-900">
                    {index + 1}
                  </div>
                </div>

                {/* Step content */}
                <h3 className="font-semibold text-gray-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 text-center">
          <button className="px-8 py-4 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-lg">
            Start Your Journey Today
          </button>
        </div>
      </div>
    </section>
  );
}
