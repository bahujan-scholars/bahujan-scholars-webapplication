import { PublicLayout } from "@/app/components/PublicLayout";
import TestimonialGallery from "@/app/components/TestimonialGallery";

export default function TestimonialsPage() {
  return (
    <PublicLayout>
      <section className="py-10 lg:py-14 bg-gradient-to-br from-white via-emerald-50/30 to-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">All testimonials</h1>
            <p className="mt-3 text-gray-600 text-lg">See how our mentorship transforms academic journeys</p>
          </div>
          <TestimonialGallery mode="full" />
        </div>
      </section>
    </PublicLayout>
  );
}
