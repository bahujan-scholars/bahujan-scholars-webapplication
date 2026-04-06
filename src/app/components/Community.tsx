import { Globe, Heart, Sparkles } from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";

export function Community() {
  const stats = [
    { number: "500+", label: "Active Scholars" },
    { number: "150+", label: "Global Mentors" },
    { number: "25+", label: "Countries" },
    { number: "100+", label: "Success Stories" }
  ];

  return (
    <section className="bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-700 py-20 relative overflow-hidden" id="community">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-amber-400 rounded-full opacity-10 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-400 rounded-full opacity-10 blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            A Global Network of Scholars
          </h2>
          <p className="text-xl text-indigo-100 max-w-3xl mx-auto">
            Join a diverse community of mentors and mentees connected by shared 
            values of collaboration, allyship, and academic excellence
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl font-bold text-white mb-2">{stat.number}</div>
              <div className="text-indigo-200">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Community Image and Features */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="rounded-2xl overflow-hidden shadow-2xl">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1758270704025-0e1a1793e1ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwc3R1ZGVudHMlMjBzdHVkeWluZ3xlbnwxfHx8fDE3Njg0NTU3ODN8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Diverse scholars collaborating"
              className="w-full h-auto"
            />
          </div>

          <div className="space-y-8">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                  <Globe className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  International Academic Experience
                </h3>
                <p className="text-indigo-100">
                  Our mentors bring experience from top universities across North America, 
                  Europe, Asia, and beyond, offering diverse perspectives and guidance.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                  <Heart className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  Built on Allyship & Solidarity
                </h3>
                <p className="text-indigo-100">
                  More than mentorship—we're a movement committed to representation, 
                  equity, and amplifying Bahujan voices in global academia.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  Shared Knowledge, Collective Growth
                </h3>
                <p className="text-indigo-100">
                  Every success story strengthens our community. Learn from each other, 
                  share experiences, and build lasting connections.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
