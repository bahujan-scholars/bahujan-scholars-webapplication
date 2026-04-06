import { AlertCircle, Target } from "lucide-react";

export function ProblemMission() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Problem/Challenge */}
          <div className="bg-white p-8 rounded-2xl shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-amber-600" />
              </div>
              <h2 className="text-2xl font-semibold text-gray-900">
                The Challenge
              </h2>
            </div>
            <p className="text-gray-700 leading-relaxed mb-4">
              Bahujan communities face significant barriers in accessing graduate 
              education and academic opportunities, both in India and internationally.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              Without adequate mentorship, academic networks, and institutional support, 
              talented scholars often lack the guidance needed to navigate complex 
              application processes, funding opportunities, and career pathways.
            </p>
            <p className="text-gray-700 leading-relaxed">
              This lack of access perpetuates educational inequality and limits the 
              representation of Bahujan voices in academia and research.
            </p>
          </div>

          {/* Mission */}
          <div className="bg-indigo-600 p-8 rounded-2xl shadow-sm text-white">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-semibold">
                Our Mission
              </h2>
            </div>
            <p className="leading-relaxed mb-4">
              Bahujan Scholars exists to bridge this gap by creating a structured, 
              technology-enabled platform that connects aspiring scholars with experienced 
              mentors from leading institutions worldwide.
            </p>
            <p className="leading-relaxed mb-4">
              We institutionalize mentoring through community building, knowledge sharing, 
              and collaborative tools that empower Bahujan students to pursue and excel 
              in graduate education.
            </p>
            <p className="leading-relaxed">
              By combining human connection with intelligent technology, we're building 
              a sustainable ecosystem for academic success and representation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
