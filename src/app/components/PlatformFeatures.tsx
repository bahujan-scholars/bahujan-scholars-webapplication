import { UserPlus, Search, BookOpen, MessageSquare, Briefcase, GraduationCap } from "lucide-react";

export function PlatformFeatures() {
  const features = [
    {
      icon: UserPlus,
      title: "Mentor & Mentee Registration",
      description: "Simple onboarding process to join our community with profile creation and preference setting"
    },
    {
      icon: Search,
      title: "Scholar Directory",
      description: "Intelligent search and discovery of mentors and peers with smart filtering and recommendations"
    },
    {
      icon: BookOpen,
      title: "Knowledge Repository",
      description: "Curated academic resources, guides, and materials automatically organized by topic and relevance"
    },
    {
      icon: MessageSquare,
      title: "Consultation & Collaboration",
      description: "Direct messaging and scheduling tools for seamless communication between community members"
    },
    {
      icon: Briefcase,
      title: "Opportunities Board",
      description: "Continuously updated listings of fellowships, funding, postdocs, and academic positions"
    },
    {
      icon: GraduationCap,
      title: "Courses & Event Materials",
      description: "Access to recorded sessions, workshop materials, and structured learning pathways"
    }
  ];

  return (
    <section className="bg-gray-50 py-20" id="platform">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Platform Features
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A comprehensive ecosystem powered by technology to support your academic journey
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-white p-6 rounded-xl hover:shadow-lg transition-shadow border border-gray-100"
            >
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-indigo-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500 max-w-2xl mx-auto">
            Our platform uses smart algorithms to match mentors with mentees, automatically 
            curate relevant resources, and provide intelligent recommendations—all working 
            seamlessly behind the scenes to enhance your experience.
          </p>
        </div>
      </div>
    </section>
  );
}
