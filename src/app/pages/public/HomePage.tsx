import { Link, useNavigate } from "react-router-dom";
import {
  Heart,
  Target,
  Users,
  Lightbulb,
  Globe,
  TrendingUp,
  BookOpen,
  Calendar,
  Network,
  Sparkles,
  ArrowRight,
  Video,
  UserPlus,
  ChevronDown,
  ChevronUp,
  Check,
  GraduationCap,
} from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { PublicLayout } from "@/app/components/PublicLayout";
import TestimonialGallery from "@/app/components/TestimonialGallery";
import { useEffect, useState } from "react";
import mvpThumbnail from "@/assets/mvp-thumbnail.jpg";

export default function HomePage() {
  const [showMore, setShowMore] = useState(false);
  const [showMvpVideo, setShowMvpVideo] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const hash = window.location.hash.startsWith('#')
      ? window.location.hash.slice(1)
      : window.location.hash;
    const hashParams = new URLSearchParams(hash);
    const hasAuthTokensInHash = Boolean(
      hashParams.get('access_token') && hashParams.get('refresh_token')
    );

    const search = new URLSearchParams(window.location.search);
    const hasConfirmQuery = Boolean(search.get('code') || search.get('token_hash'));

    if (hasAuthTokensInHash || hasConfirmQuery) {
      navigate(`/auth/confirm${window.location.search}${window.location.hash}`, { replace: true });
    }
  }, [navigate]);

  return (
    <PublicLayout>
      {/* SECTION 1 — HERO */}
      <section className="relative bg-gradient-to-br from-slate-50 via-white to-emerald-50 py-10 lg:py-12 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(6,78,59,0.05),transparent_50%)]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-8 items-center px-4">
            {/* Left: Text */}
            <div className="space-y-4 animate-fade-in">
              <h1 className="font-bold text-gray-900 leading-tight text-[32px]">
                Mentoring Bahujan Scholars for Global Academic
                Leadership
              </h1>
              <p className="text-lg font-semibold text-emerald-800">
                Mentoring for Social Transformation
              </p>

              {showMore && (
                <div className="space-y-3">
                  <p className="text-gray-700 leading-relaxed text-[16px] animate-fade-in">
                    Historically, marginalized communities in
                    South Asia have faced significant barriers
                    to accessing education. This exclusion
                    remains a pressing issue, particularly
                    within higher education.
                  </p>
                  <p className="text-gray-700 leading-relaxed text-[16px] animate-fade-in">
                    Studies show that these communities are
                    consistently underrepresented in reputed
                    institutions, and systemic barriers continue
                    to hinder their ability to earn degrees.
                    Despite decades of this status quo, systemic
                    change remains elusive.
                  </p>
                  <p className="text-gray-700 leading-relaxed text-[16px] animate-fade-in">
                    Research demonstrates the positive impact of
                    mentoring on student outcomes and community
                    engagement. Mentoring is especially crucial
                    for youth from marginalized backgrounds,
                    providing the hope, role models, guidance,
                    and support that formal education often
                    lacks. The Bahujan Scholars network, which
                    began as a WhatsApp group, aims to connect
                    Bahujan scholars globally. This rapidly
                    growing network of 160+ members includes
                    graduate students, faculty, and independent
                    scholars. Its purpose is to foster
                    mentorship, support scholars from Bahujan
                    communities, build professional networks,
                    promote collaboration, develop resources,
                    and organize online events.
                  </p>
                </div>
              )}

              <button
                onClick={() => setShowMore(!showMore)}
                className="flex items-center gap-2 text-emerald-800 hover:text-emerald-900 font-semibold text-sm transition-colors"
              >
                {showMore ? (
                  <>
                    Read Less
                    <ChevronUp className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    Read More
                    <ChevronDown className="w-4 h-4" />
                  </>
                )}
              </button>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Link
                  to="/signup?role=mentee"
                  className="group px-6 py-3 bg-gradient-to-r from-emerald-700 to-emerald-800 text-white rounded-lg hover:from-emerald-800 hover:to-emerald-900 text-center font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 text-[15px]"
                >
                  Join as Mentee
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/signup?role=mentor"
                  className="group px-6 py-3 bg-gradient-to-r from-red-800 to-red-900 text-white rounded-lg hover:from-red-900 hover:to-red-950 text-center font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 text-[15px]"
                >
                  Become a Mentor
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Right: MVP demo */}
            <div className="relative animate-slide-in-right">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-700/20 to-red-800/20 rounded-2xl blur-3xl"></div>
              {showMvpVideo ? (
                <iframe
                  src="https://drive.google.com/file/d/1VwFGcpMVG18g3ZbCkIWwejKWFAEQ1XL3/preview?autoplay=1"
                  title="Bahujan Scholars MVP demo"
                  className="relative w-full aspect-video rounded-2xl shadow-2xl bg-black"
                  allow="autoplay; fullscreen"
                  allowFullScreen
                ></iframe>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowMvpVideo(true)}
                  aria-label="Play Bahujan Scholars MVP demo video"
                  className="group relative block w-full aspect-video overflow-hidden rounded-2xl shadow-2xl bg-black"
                >
                  <img
                    src={mvpThumbnail}
                    alt="Bahujan Scholars Mentorship Platform MVP Preview"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-red-600/90 shadow-xl transition-transform duration-300 group-hover:scale-110">
                      <span className="ml-1 h-0 w-0 border-y-[11px] border-l-[18px] border-y-transparent border-l-white" />
                    </span>
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ENGAGEMENT BANNER */}
      {/* Removed - now integrated into Traction & Impact */}

      {/* SECTION 2 — ABOUT THE NETWORK */}
      {/* Removed - now integrated into Traction & Impact */}

      {/* SECTION 2.5 — TRACTION & IMPACT */}
      <section
        id="traction-impact"
        className="py-10 lg:py-12 bg-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl border-2 border-emerald-100 p-8 shadow-lg">
            <div className="text-center mb-8">
              <h2 className="font-bold text-gray-900 mb-3 text-[27px]">
                Traction & Impact
              </h2>
            </div>

            {/* Stats Badge and Button */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            </div>

            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {/* Global Reach */}
              <div className="bg-white p-8 rounded-xl border-2 border-emerald-200 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-700 to-emerald-800 rounded-lg flex items-center justify-center shadow-md">
                    <Globe className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">
                    Global Reach
                  </h3>
                </div>
                <p className="text-gray-700 leading-relaxed text-base">
                  Our webinars have engaged over{" "}
                  <span className="font-bold text-emerald-800">
                    1900+ live participants
                  </span>
                  , with an additional{" "}
                  <span className="font-bold text-emerald-800">
                    4100+ viewers
                  </span>{" "}
                  accessing recordings via our YouTube channel.
                </p>
              </div>

              {/* Human Capital */}
              <div className="bg-white p-8 rounded-xl border-2 border-blue-200 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#22409A] to-blue-700 rounded-lg flex items-center justify-center shadow-md">
                    <Network className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">
                    Human Capital
                  </h3>
                </div>
                <p className="text-gray-700 leading-relaxed text-base">
                  Our network comprises{" "}
                  <span className="font-bold text-[#22409A]">
                    160+ international Bahujan scholars
                  </span>{" "}
                  connected via our core communication hub and
                  over{" "}
                  <span className="font-bold text-[#22409A]">
                    210+ mentors
                  </span>{" "}
                  registered for our one-on-one mentoring
                  program.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TestimonialGallery mode="home" />

      {/* SECTION 3 — WHY MENTORING MATTERS */}
      <section
        id="why-mentoring-matters"
        className="py-10 lg:py-12 bg-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h2 className="font-bold text-gray-900 mb-2 text-[27px]">
              Why Mentoring Matters
            </h2>
          </div>

          {/* Statistics Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {/* Stat 1 */}
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-6 rounded-xl border-2 border-emerald-100 text-center hover:shadow-lg transition-shadow">
              <div className="text-4xl lg:text-5xl font-bold text-emerald-800 mb-2">
                130%
              </div>
              <p className="text-gray-900 font-semibold text-sm leading-tight">
                More likely to hold leadership positions
              </p>
            </div>

            {/* Stat 2 */}
            <div className="bg-gradient-to-br from-red-50 to-rose-50 p-6 rounded-xl border-2 border-red-200 text-center hover:shadow-lg transition-shadow">
              <div className="text-4xl lg:text-5xl font-bold text-red-900 mb-2">
                55%
              </div>
              <p className="text-gray-900 font-semibold text-sm leading-tight">
                More likely to enroll in college
              </p>
            </div>

            {/* Stat 3 */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-xl border-2 border-blue-200 text-center hover:shadow-lg transition-shadow">
              <div className="text-4xl lg:text-5xl font-bold text-[#22409A] mb-2">
                78%
              </div>
              <p className="text-gray-900 font-semibold text-sm leading-tight">
                Report improved academic confidence
              </p>
            </div>

            {/* Stat 4 */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-6 rounded-xl border-2 border-amber-100 text-center hover:shadow-lg transition-shadow">
              <div className="text-4xl lg:text-5xl font-bold text-amber-700 mb-2">
                90%
              </div>
              <p className="text-gray-900 font-semibold text-sm leading-tight">
                Express interest in pursuing higher education
              </p>
            </div>
          </div>

          {/* Source Citation */}
          <div className="text-center mt-6">
            <p className="text-xs text-gray-500">
              Source: National Mentoring Partnership & Harvard
              Research Studies
            </p>
          </div>
        </div>
      </section>

      {/* NEW SECTION — MENTORSHIP PROGRAMS */}
      <section
        id="our-programs"
        className="py-10 lg:py-12 bg-gradient-to-br from-emerald-50 via-teal-50 to-emerald-50 text-gray-900 relative overflow-hidden"
      >
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-600 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-red-700 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-8">
            <h2 className="font-bold mb-3 text-[27px] text-gray-900">
              Our Mentorship Programs
            </h2>
            <p className="text-base text-gray-700 max-w-3xl mx-auto">
              Two pathways to academic success: collaborative
              group learning and personalized 1-on-1 guidance
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Group Mentoring Program */}
            <div className="bg-white border-2 border-gray-200 p-6 rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-[1.02]">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-red-800 to-red-900 rounded-lg flex items-center justify-center shadow-lg">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">
                  Group Mentoring
                </h3>
              </div>

              <p className="text-sm text-gray-700 mb-4 leading-relaxed">
                Monthly webinars and collective learning with
                expert scholars covering diverse academic
                topics.
              </p>

              <div className="space-y-2 mb-6">
                <div className="flex items-start gap-2">
                  <div className="w-5 h-5 bg-red-100 rounded-full flex items-center justify-center mt-0.5">
                    <ArrowRight className="w-3 h-3 text-red-800" />
                  </div>
                  <span className="text-sm text-gray-700">
                    Monthly webinar series
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-5 h-5 bg-red-100 rounded-full flex items-center justify-center mt-0.5">
                    <ArrowRight className="w-3 h-3 text-red-800" />
                  </div>
                  <span className="text-sm text-gray-700">
                    Peer learning & community support
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-5 h-5 bg-red-100 rounded-full flex items-center justify-center mt-0.5">
                    <ArrowRight className="w-3 h-3 text-red-800" />
                  </div>
                  <span className="text-sm text-gray-700">
                    Expert panels & Q&A sessions
                  </span>
                </div>
              </div>

              <Link
                to="/about#mentoring-programs"
                state={{ expandProgram: "group" }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-red-800 to-red-900 text-white rounded-lg hover:from-red-900 hover:to-red-950 font-semibold shadow-lg hover:shadow-xl transition-all duration-300 text-sm"
              >
                Learn More About Group Mentoring Program
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* One-to-One Mentoring */}
            <div className="bg-white border-2 border-gray-200 p-6 rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-[1.02]">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-700 to-emerald-800 rounded-lg flex items-center justify-center shadow-lg">
                  <UserPlus className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">
                  One-to-One Mentoring
                </h3>
              </div>

              <p className="text-sm text-gray-700 mb-4 leading-relaxed">
                Personalized guidance connecting international
                mentors with Indian mentees for graduate
                education pathways.
              </p>

              <div className="space-y-2 mb-6">
                <div className="flex items-start gap-2">
                  <div className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center mt-0.5">
                    <ArrowRight className="w-3 h-3 text-emerald-800" />
                  </div>
                  <span className="text-sm text-gray-700">
                    Matched pairing based on academic goals
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center mt-0.5">
                    <ArrowRight className="w-3 h-3 text-emerald-800" />
                  </div>
                  <span className="text-sm text-gray-700">
                    Regular virtual mentoring sessions
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center mt-0.5">
                    <ArrowRight className="w-3 h-3 text-emerald-800" />
                  </div>
                  <span className="text-sm text-gray-700">
                    Application & professional development
                  </span>
                </div>
              </div>

              <Link
                to="/about#mentoring-programs"
                state={{ expandProgram: "oneToOne" }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-700 to-emerald-800 text-white rounded-lg hover:from-emerald-800 hover:to-emerald-900 font-semibold shadow-lg hover:shadow-xl transition-all duration-300 text-sm"
              >
                Learn More About One-to-One Mentoring
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="mt-8 text-center">
            <Link
              to="/signup?role=mentee"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-emerald-700 to-emerald-800 hover:from-emerald-800 hover:to-emerald-900 text-white rounded-lg font-bold shadow-2xl hover:shadow-3xl transition-all duration-300 hover:-translate-y-1"
            >
              Apply to Join a Program
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 4 — VISION, MISSION & OBJECTIVES (3 Column Layout) */}
      <section
        id="vision-mission-objectives"
        className="py-10 lg:py-12 bg-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Column 1: Vision */}
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-6 rounded-xl border-2 border-emerald-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-700 to-emerald-800 rounded-lg flex items-center justify-center shadow-md">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">
                  Vision
                </h3>
              </div>
              <p className="text-gray-900 font-semibold leading-relaxed text-base">
                The Bahujan Scholars platform aims to mentor and
                inspire youth from marginalized communities,
                equipping them to become committed professionals
                across all sectors of society. We empower these
                communities to transform their lives and create
                lasting impact.
              </p>
            </div>

            {/* Column 2: Mission */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl border-2 border-blue-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-[#22409A]/10 rounded-lg flex items-center justify-center backdrop-blur-sm shadow-md">
                  <Target className="w-6 h-6 text-[#22409A]" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">
                  Mission
                </h3>
              </div>
              <p className="text-base text-gray-700 font-semibold leading-relaxed">
                To mentor young scholars from marginalized
                communities for graduate programs in India and
                abroad, and to institutionalize mentoring
                practices in India.
              </p>
            </div>

            {/* Column 3: Objectives */}
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-6 rounded-xl border-2 border-emerald-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-700 to-emerald-800 rounded-lg flex items-center justify-center shadow-md">
                  <Lightbulb className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">
                  Objectives
                </h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <div className="w-5 h-5 bg-emerald-700 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-white" />
                  </div>
                  <p className="text-sm text-gray-900 font-semibold leading-snug">
                    To institutionalize mentoring work and to develop mentoring models.
                  </p>
                </div>

                <div className="flex items-start gap-2">
                  <div className="w-5 h-5 bg-emerald-700 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-white" />
                  </div>
                  <p className="text-sm text-gray-900 font-semibold leading-snug">
                    To develop online platforms to offer support, resources, and a space for brainstorming and collaboration.
                  </p>
                </div>

                <div className="flex items-start gap-2">
                  <div className="w-5 h-5 bg-emerald-700 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-white" />
                  </div>
                  <p className="text-sm text-gray-900 font-semibold leading-snug">
                    To organize online events to provide academic and professional support to Bahujan scholars.
                  </p>
                </div>

                <div className="flex items-start gap-2">
                  <div className="w-5 h-5 bg-emerald-700 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-white" />
                  </div>
                  <p className="text-sm text-gray-900 font-semibold leading-snug">
                    To build allyship, networks, and social capital for Bahujan scholars.
                  </p>
                </div>

                <div className="flex items-start gap-2">
                  <div className="w-5 h-5 bg-emerald-700 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-white" />
                  </div>
                  <p className="text-sm text-gray-900 font-semibold leading-snug">
                    To develop technology-based knowledge to assist a range of activities and tasks.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 — WHY BAHUJAN SCHOLARS IS UNIQUE */}

      {/* SECTION 7 — FINAL CTA */}
    </PublicLayout>
  );
}
