import { ArrowRight } from "lucide-react";

export function FinalCTA() {
  return (
    <section className="bg-gradient-to-r from-amber-50 to-indigo-50 py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          Ready to Begin Your Academic Journey?
        </h2>
        <p className="text-xl text-gray-700 mb-10 leading-relaxed max-w-3xl mx-auto">
          Whether you're seeking guidance to pursue graduate studies or ready to 
          mentor the next generation of scholars, join our global community today.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="group px-8 py-4 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all shadow-lg flex items-center gap-2">
            Apply as a Mentee
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="group px-8 py-4 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-all shadow-lg flex items-center gap-2">
            Become a Mentor
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <p className="mt-8 text-sm text-gray-600">
          Questions? <a href="#" className="text-indigo-600 hover:underline">Contact our team</a> or learn more about our programs.
        </p>
      </div>
    </section>
  );
}
