import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";

export function Hero() {
  return (
    <section className="bg-gradient-to-b from-indigo-50 to-white py-20" id="home">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Bridging Talent and Opportunity for Bahujan Scholars
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              A global mentoring platform supporting Bahujan students in accessing 
              graduate education in India and abroad through guidance, resources, 
              and technology.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-lg">
                Apply as a Mentee
              </button>
              <button className="px-8 py-4 border-2 border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors">
                Become a Mentor
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              {/* LCP-optimised hero image: WebP/AVIF, eager, high-priority */}
              <picture>
                <source
                  type="image/avif"
                  srcSet="https://images.unsplash.com/photo-1603418242909-2eaeeea04c40?crop=entropy&cs=tinysrgb&fit=max&fm=avif&q=60&w=1080"
                />
                <source
                  type="image/webp"
                  srcSet="https://images.unsplash.com/photo-1603418242909-2eaeeea04c40?crop=entropy&cs=tinysrgb&fit=max&fm=webp&q=60&w=1080"
                />
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1603418242909-2eaeeea04c40?crop=entropy&cs=tinysrgb&fit=max&fm=webp&q=60&w=1080"
                  alt="Bahujan Scholars – mentors and students collaborating online"
                  className="w-full h-auto"
                  width={1080}
                  height={720}
                  loading="eager"
                  fetchPriority="high"
                />
              </picture>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-amber-400 rounded-full opacity-20 blur-2xl"></div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-indigo-400 rounded-full opacity-20 blur-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
