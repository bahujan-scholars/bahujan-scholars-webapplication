import { Link } from "react-router-dom";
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
  Quote,
  GraduationCap,
  Play,
} from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { PublicLayout } from "@/app/components/PublicLayout";
import { useState, useEffect } from "react";
import { projectId, publicAnonKey } from "/utils/supabase/info";
import collaborationImg from "@/assets/c51121fbbb034e85eff9c23b3f0ca64cd17d5d07.png";
import akanshaPhoto from "@/assets/d0f1df8b999339271cc149276c625b3a3b5382f0.png";
import pradyumnaPhoto from "@/assets/4fc537a135fb2f9e9dcbecf50447aa07119af3aa.png";
import shubhamPhoto from "@/assets/deebc7d15e716daf9a5e241c4733546d18fc3c5c.png";
import umeshPhoto from "@/assets/e61cad354a0e531ba3b78cdf8eb30df99b3b7929.png";
import tasnimPhoto from "@/assets/0d2acf17ffb7b24dc4b664813d282b965378575a.png";
import surajPhoto from "@/assets/b0e6daa7dda4d0b97a5cf2d91cf90e7cd49327e6.png";
import heroImage from "@/assets/afa9854488f4c5b7cd0b56736c0e772747a12e3d.png";

interface TestimonialVideo {
  id: string;
  name: string;
  embedUrl: string;
  thumbnailUrl: string;
  duration: string | null;
}

export default function HomePage() {
  const [showMore, setShowMore] = useState(false);
  const [expandedTestimonials, setExpandedTestimonials] =
    useState<Set<string>>(new Set());
  const [testimonialVideos, setTestimonialVideos] = useState<
    TestimonialVideo[]
  >([]);
  const [loadingVideos, setLoadingVideos] = useState(false);
  const [showAllTestimonials, setShowAllTestimonials] =
    useState(false);
  const [playingVideo, setPlayingVideo] = useState<string | null>(null);

  // Fetch testimonial videos from Google Drive
  useEffect(() => {
    const fetchVideos = async () => {
      setLoadingVideos(true);
      try {
        const url = `https://${projectId}.supabase.co/functions/v1/make-server-929e102c/testimonial-videos`;
        console.log(
          "🎬 Fetching testimonial videos from:",
          url,
        );

        const response = await fetch(url, {
          headers: {
            Authorization: `Bearer ${publicAnonKey}`,
          },
        });

        console.log("📡 Response status:", response.status);

        // If endpoint doesn't exist yet (404), leave empty
        if (response.status === 404) {
          console.log(
            "⚠️ API endpoint not deployed yet - videos will appear after deployment",
          );
          setLoadingVideos(false);
          return;
        }

        const data = await response.json();
        console.log("📦 Response data:", data);

        if (response.ok && data.success) {
          setTestimonialVideos(data.videos || []);
          console.log(
            "✅ Testimonial videos loaded:",
            data.videos,
          );
        } else {
          console.error("❌ Failed to load videos:", data);
        }
      } catch (error) {
        console.error(
          "💥 Error loading testimonial videos:",
          error,
        );
      } finally {
        setLoadingVideos(false);
      }
    };

    fetchVideos();
  }, []);

  const toggleTestimonial = (id: string) => {
    const newExpanded = new Set(expandedTestimonials);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedTestimonials(newExpanded);
  };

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
                    growing network of 140 members includes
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

            {/* Right: Image */}
            <div className="relative animate-slide-in-right">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-700/20 to-red-800/20 rounded-2xl blur-3xl"></div>
              <img
                src={heroImage}
                alt="South Asian academics collaboration and learning"
                className="relative w-full h-[360px] object-cover rounded-2xl shadow-2xl"
              />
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
                    1,300 live participants
                  </span>
                  , with an additional{" "}
                  <span className="font-bold text-emerald-800">
                    2,400+ viewers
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
                    150+ international Bahujan scholars
                  </span>{" "}
                  connected via our core communication hub and
                  over{" "}
                  <span className="font-bold text-[#22409A]">
                    170 mentors
                  </span>{" "}
                  registered for our one-on-one mentoring
                  program.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section
        id="testimonials"
        className="py-10 lg:py-12 bg-gradient-to-br from-slate-50 to-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-8">
            <h2 className="font-bold text-gray-900 mb-3 text-[27px]">
              Testimonials
            </h2>
            <p className="text-gray-600 text-base max-w-2xl mx-auto">
              See how our mentorship transforms academic
              journeys
            </p>
          </div>

          {/* Impact Stats Banner */}

          {/* Video Testimonials Section */}
          <div className="mb-12">
            {loadingVideos ? (
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-emerald-600"></div>
                <span className="ml-3 text-gray-600">
                  Loading testimonial videos...
                </span>
              </div>
            ) : testimonialVideos.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {testimonialVideos.map((video, index) => {
                  // DYNAMIC NAME EXTRACTION FROM FILENAME
                  // Extract name from filename (everything before the file extension)
                  const fileNameWithoutExt = video.name.replace(
                    /\.[^/.]+$/,
                    "",
                  ); // Remove .mp4, .mov, etc.
                  const cleanedName = fileNameWithoutExt
                    .replace(/_/g, " ") // Replace underscores with spaces
                    .replace(/-/g, " ") // Replace dashes with spaces
                    .trim() // Remove leading/trailing spaces
                    .split(" ") // Split into words
                    .map(
                      (word) =>
                        word.charAt(0).toUpperCase() +
                        word.slice(1).toLowerCase(),
                    ) // Capitalize each word
                    .join(" "); // Join back together

                  console.log(
                    "🎬 Original filename:",
                    video.name,
                  );
                  console.log(
                    "�� Extracted name:",
                    cleanedName,
                  );

                  // Start with dynamic name
                  let displayName =
                    cleanedName || "Program Participant";
                  let photoSrc = null;
                  let role = "Mentee";

                  const fileName = video.name.toLowerCase();

                  // Check if this matches any known people with photos (for backwards compatibility)
                  if (
                    fileName.includes("akanksha") ||
                    fileName.includes("akansha")
                  ) {
                    displayName = "Akansha Tanwar";
                    photoSrc = akanshaPhoto;
                    role = "Mentee";
                    console.log(
                      "✅ Matched Akansha with photo!",
                    );
                  } else if (
                    fileName.includes("tasnim") ||
                    fileName.includes("my movie")
                  ) {
                    displayName = "Tasnim Bharmal";
                    photoSrc = tasnimPhoto;
                    role = "Mentee";
                    console.log(
                      "✅ Matched Tasnim with photo!",
                    );
                  } else if (fileName.includes("pradyumna")) {
                    displayName = "Pradyumna Kumar Siddharth";
                    photoSrc = pradyumnaPhoto;
                    role = "Program Participant";
                    console.log(
                      "✅ Matched Pradyumna with photo!",
                    );
                  } else if (fileName.includes("suraj")) {
                    displayName = "Suraj Kumar";
                    photoSrc = surajPhoto;
                    role = "Mentee";
                    console.log("✅ Matched Suraj with photo!");
                  } else if (fileName.includes("shubham")) {
                    displayName = "Shubham";
                    photoSrc = shubhamPhoto;
                    role = "Mentee";
                    console.log(
                      "✅ Matched Shubham with photo!",
                    );
                  } else if (fileName.includes("umesh")) {
                    displayName = "Umesh";
                    photoSrc = umeshPhoto;
                    role = "Mentee";
                    console.log("✅ Matched Umesh with photo!");
                  } else {
                    // No photo match - use dynamic name from filename
                    console.log(
                      "ℹ️ Using dynamic name from filename:",
                      displayName,
                    );
                  }

                  return (
                    <div
                      key={video.id}
                      className="rounded-2xl shadow-sm border p-5 transition-all hover:shadow-md bg-white border-gray-100"
                    >
                      {/* Video Embed with Custom Thumbnail */}
                      <div
                        className="relative rounded-xl overflow-hidden bg-gray-900 mb-3 cursor-pointer group"
                        style={{ aspectRatio: "16/9" }}
                        onClick={() => setPlayingVideo(video.id)}
                      >
                        {playingVideo === video.id ? (
                          // Show video iframe when playing
                          <iframe
                            src={video.embedUrl}
                            className="w-full h-full"
                            allow="autoplay"
                            allowFullScreen
                          ></iframe>
                        ) : (
                          // Show custom thumbnail with play button overlay
                          <>
                            {photoSrc ? (
                              <img
                                src={photoSrc}
                                alt={displayName}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              // Fallback: use iframe for videos without custom photos
                              <iframe
                                src={video.embedUrl}
                                className="w-full h-full"
                                allow="autoplay"
                                allowFullScreen
                              ></iframe>
                            )}
                            {photoSrc && (
                              <>
                                {/* Dark overlay on hover */}
                                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-all"></div>
                                {/* Play button */}
                                <div className="absolute inset-0 flex items-center justify-center">
                                  <div className="w-16 h-16 rounded-full bg-red-600 group-hover:bg-red-700 flex items-center justify-center shadow-xl transition-all group-hover:scale-110">
                                    <Play className="w-7 h-7 text-white fill-white ml-1" />
                                  </div>
                                </div>
                              </>
                            )}
                          </>
                        )}
                      </div>

                      {/* Profile Info */}
                      <div className="flex items-start gap-3 mb-2.5">
                        <div className="relative w-12 h-12 flex-shrink-0">
                          {photoSrc ? (
                            <img
                              src={photoSrc}
                              alt={displayName}
                              className="w-full h-full rounded-full object-cover border-2 border-green-200"
                            />
                          ) : (
                            <div className="w-full h-full rounded-full bg-gradient-to-br from-emerald-700 to-emerald-900 flex items-center justify-center text-white font-bold text-sm border-2 border-emerald-200">
                              {displayName
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </div>
                          )}
                          <div className="absolute -bottom-1 -right-1 bg-red-600 rounded-full p-1">
                            <Play className="w-2 h-2 text-white fill-white" />
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-bold text-base text-gray-900 mb-0.5 truncate">
                            {displayName}
                          </h3>
                          <p className="text-xs text-gray-600 mb-0.5">
                            {role}
                          </p>
                          {video.duration && (
                            <p className="text-xs text-gray-500">
                              ⏱ {video.duration}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Video Description */}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <p>
                  No video testimonials available at the moment.
                </p>
              </div>
            )}
          </div>

          {/* All Written Testimonials */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {/* Testimonial 1: Tasnim Bharmal */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sm:p-6 hover:shadow-md transition-all">
              <div className="flex items-start gap-4 mb-4">
                <img
                  src={tasnimPhoto}
                  alt="Tasnim Bharmal"
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover flex-shrink-0 border-2 border-green-200"
                />
                <div className="flex-1">
                  <h3 className="font-bold text-base sm:text-lg text-gray-900 mb-0.5">
                    Tasnim Bharmal
                  </h3>
                  <p className="text-[13px] text-gray-600">
                    Mentee
                  </p>
                </div>
                <Quote className="w-7 h-7 text-green-600 opacity-20 flex-shrink-0 hidden sm:block" />
              </div>
              <div className="mb-4">
                <p className="text-gray-700 text-[14px] leading-relaxed italic">
                  "The programme provided me with clarity,
                  direction, and confidence. I received
                  selection calls from multiple prestigious
                  universities and chose to pursue funded
                  graduate studies at the University of
                  Göttingen."{" "}
                  <button
                    onClick={() => toggleTestimonial("1")}
                    className="inline-flex items-center gap-1 text-green-700 hover:text-green-800 font-semibold text-[13px] transition-colors"
                  >
                    {expandedTestimonials.has("1") ? (
                      <>
                        <ChevronUp className="w-3.5 h-3.5" />
                        Read Less
                      </>
                    ) : (
                      <>
                        <ChevronDown className="w-3.5 h-3.5" />
                        Read Full Story
                      </>
                    )}
                  </button>
                </p>
              </div>
              {expandedTestimonials.has("1") && (
                <div className="mb-4 pt-4 border-t border-gray-200">
                  <div className="prose prose-gray max-w-none">
                    <p
                      className="text-gray-700 leading-relaxed mb-3 text-[14px]"
                      style={{ lineHeight: "1.7" }}
                    >
                      I am deeply grateful to have been a part
                      of the Bahujan Scholar Mentorship
                      Programme, which has been a transformative
                      journey in my academic and personal
                      growth. When I joined the programme, I was
                      in the early stages of shaping my PhD
                      research and facing challenges in finding
                      the right academic guidance. However, the
                      mentorship and research methodology
                      sessions offered by the programme provided
                      me with clarity, direction, and
                      confidence.
                    </p>
                    <p
                      className="text-gray-700 leading-relaxed mb-3 text-[14px]"
                      style={{ lineHeight: "1.7" }}
                    >
                      I was fortunate to be mentored by Nefeli
                      Forni Zervoudaki, a Ph.D. candidate at the
                      University of Massachusetts Amherst. Under
                      Nefeli's guidance, I significantly
                      improved core components of my PhD
                      applications particularly my Statement of
                      Purpose, Motivational Letters, and
                      Research Proposal.
                    </p>
                    <p
                      className="text-gray-700 leading-relaxed mb-3 text-[14px]"
                      style={{ lineHeight: "1.7" }}
                    >
                      As a result of this mentorship, I received
                      selection calls from multiple prestigious
                      universities, including the University of
                      Westminster (UK), University of Exeter
                      (UK), and the University of Göttingen
                      (Germany). I have chosen to pursue funded
                      graduate studies at the University of
                      Göttingen.
                    </p>
                    <p
                      className="text-gray-700 leading-relaxed mb-0 text-[14px]"
                      style={{ lineHeight: "1.7" }}
                    >
                      What made the Bahujan Scholar experience
                      even more enriching was the consistent
                      engagement and care from the programme's
                      coordinators. The support and motivation I
                      received especially from Nefeli will
                      always remain one of the most pleasant and
                      formative experiences of my life.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Testimonial 2: Akansha Tanwar */}
            <div className="bg-gradient-to-br from-red-50/40 to-rose-50/40 rounded-2xl shadow-sm border border-red-100/50 p-5 sm:p-6 hover:shadow-md transition-all">
              <div className="flex items-start gap-4 mb-4">
                <img
                  src={akanshaPhoto}
                  alt="Akansha Tanwar"
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover flex-shrink-0 border-2 border-red-200"
                />
                <div className="flex-1">
                  <h3 className="font-bold text-base sm:text-lg text-gray-900 mb-0.5">
                    Akansha Tanwar
                  </h3>
                  <p className="text-[13px] text-gray-600">
                    Mentee
                  </p>
                </div>
                <Quote className="w-7 h-7 text-red-700 opacity-20 flex-shrink-0 hidden sm:block" />
              </div>
              <div className="mb-4">
                <p className="text-gray-700 text-[14px] leading-relaxed italic">
                  "My mentor created a safe space for me to
                  reflect, grow, and find clarity. I got
                  admission in a PhD program at IIT Delhi and
                  received faculty support for my academic
                  journey."{" "}
                  <button
                    onClick={() => toggleTestimonial("2")}
                    className="inline-flex items-center gap-1 text-red-800 hover:text-red-900 font-semibold text-[13px] transition-colors"
                  >
                    {expandedTestimonials.has("2") ? (
                      <>
                        <ChevronUp className="w-3.5 h-3.5" />
                        Read Less
                      </>
                    ) : (
                      <>
                        <ChevronDown className="w-3.5 h-3.5" />
                        Read Full Story
                      </>
                    )}
                  </button>
                </p>
              </div>
              {expandedTestimonials.has("2") && (
                <div className="mb-4 pt-4 border-t border-gray-200">
                  <div className="prose prose-gray max-w-none">
                    <p
                      className="text-gray-700 leading-relaxed mb-3 text-[14px]"
                      style={{ lineHeight: "1.7" }}
                    >
                      The Bahujan Scholars' Mentoring Program
                      has been a deeply meaningful experience
                      for me—both intellectually and
                      emotionally. A special thanks to my
                      mentor, Bonnie Zare, whose patience and
                      warmth created a safe space for me to
                      reflect, grow, and find clarity during
                      uncertain moments. Her guidance went
                      beyond professional advice—it was deeply
                      humane and affirming.
                    </p>
                    <p
                      className="text-gray-700 leading-relaxed mb-3 text-[14px]"
                      style={{ lineHeight: "1.7" }}
                    >
                      I am excited to share that recently I got
                      admission in a PhD program in Indian
                      Institute of Technology, Delhi.
                      Furthermore, Bharat Bhai connected me with
                      a faculty at IIT, Delhi to support me
                      during my academic journey.
                    </p>
                    <p
                      className="text-gray-700 leading-relaxed mb-0 text-[14px]"
                      style={{ lineHeight: "1.7" }}
                    >
                      This programme reminded me that
                      mentorship, at its best, is not just about
                      shaping careers but about nurturing
                      voices, building community, and walking
                      together in a shared purpose.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Testimonial 3: Pradyumna Kumar Siddharth */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sm:p-6 hover:shadow-md transition-all">
              <div className="flex items-start gap-4 mb-4">
                <img
                  src={pradyumnaPhoto}
                  alt="Pradyumna Kumar Siddharth"
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover flex-shrink-0 border-2 border-green-200"
                />
                <div className="flex-1">
                  <h3 className="font-bold text-base sm:text-lg text-gray-900 mb-0.5">
                    Pradyumna Kumar Siddharth
                  </h3>
                  <p className="text-[13px] text-gray-600">
                    Program Participant
                  </p>
                </div>
                <Quote className="w-7 h-7 text-green-600 opacity-20 flex-shrink-0 hidden sm:block" />
              </div>
              <div className="mb-4">
                <p className="text-gray-700 text-[14px] leading-relaxed italic">
                  "This program provided not just mentorship,
                  but a community that understands the unique
                  challenges faced by Bahujan students. I gained
                  clarity on my academic goals and built
                  confidence."{" "}
                  <button
                    onClick={() => toggleTestimonial("3")}
                    className="inline-flex items-center gap-1 text-green-700 hover:text-green-800 font-semibold text-[13px] transition-colors"
                  >
                    {expandedTestimonials.has("3") ? (
                      <>
                        <ChevronUp className="w-3.5 h-3.5" />
                        Read Less
                      </>
                    ) : (
                      <>
                        <ChevronDown className="w-3.5 h-3.5" />
                        Read Full Story
                      </>
                    )}
                  </button>
                </p>
              </div>
              {expandedTestimonials.has("3") && (
                <div className="mb-4 pt-4 border-t border-gray-200">
                  <div className="prose prose-gray max-w-none">
                    <p
                      className="text-gray-700 leading-relaxed mb-3 text-[14px]"
                      style={{ lineHeight: "1.7" }}
                    >
                      Being part of the Bahujan Mentorship
                      Program has been a truly transformative
                      experience in my academic as well as
                      professional journey. As a
                      first-generation learner navigating the
                      complexities of higher education, I often
                      felt isolated and unsure of where to seek
                      guidance. This program provided not just
                      mentorship, but a community that
                      understands the unique challenges faced by
                      Bahujan students.
                    </p>
                    <p
                      className="text-gray-700 leading-relaxed mb-3 text-[14px]"
                      style={{ lineHeight: "1.7" }}
                    >
                      Through one-on-one mentoring, access to
                      research networks, I was able to gain
                      clarity on my academic goals, refine my
                      research interests, and build the
                      confidence to pursue opportunities I once
                      thought were out of reach. The
                      mentors—many of whom come from diverse
                      backgrounds—offered insights not just into
                      academia, but into life, identity, and
                      resilience.
                    </p>
                    <p
                      className="text-gray-700 leading-relaxed mb-0 text-[14px]"
                      style={{ lineHeight: "1.7" }}
                    >
                      Most importantly, this program has shown
                      me the power of collective progress. It is
                      not just about individual success but
                      about lifting each other up and creating
                      space for more Bahujan voices in research
                      and higher education.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Show More Testimonials Button */}
          {!showAllTestimonials && (
            <div className="text-center mb-8">
              <button
                onClick={() => setShowAllTestimonials(true)}
                className="px-8 py-3 bg-gradient-to-r from-emerald-700 to-emerald-800 hover:from-emerald-800 hover:to-emerald-900 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Read More Testimonials
              </button>
            </div>
          )}

          {/* Additional Testimonials (hidden by default) */}
          {showAllTestimonials && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {/* Testimonial 4: Suraj Kumar */}
              <div className="bg-gradient-to-br from-red-50/40 to-rose-50/40 rounded-2xl shadow-sm border border-red-100/50 p-5 sm:p-6 hover:shadow-md transition-all">
                <div className="flex items-start gap-4 mb-4">
                  <img
                    src={surajPhoto}
                    alt="Suraj Kumar"
                    className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover flex-shrink-0 border-2 border-red-200"
                  />
                  <div className="flex-1">
                    <h3 className="font-bold text-base sm:text-lg text-gray-900 mb-0.5">
                      Suraj Kumar
                    </h3>
                    <p className="text-[13px] text-gray-600">
                      Mentee
                    </p>
                  </div>
                  <Quote className="w-7 h-7 text-red-700 opacity-20 flex-shrink-0 hidden sm:block" />
                </div>
                <div className="mb-4">
                  <p className="text-gray-700 text-[14px] leading-relaxed italic">
                    "Working under Tyler Lehrer's guidance
                    shaped how I approach research and writing.
                    I now return to my work with fresh eyes and
                    a more nuanced critical lens."{" "}
                    <button
                      onClick={() => toggleTestimonial("4")}
                      className="inline-flex items-center gap-1 text-red-800 hover:text-red-900 font-semibold text-[13px] transition-colors"
                    >
                      {expandedTestimonials.has("4") ? (
                        <>
                          <ChevronUp className="w-3.5 h-3.5" />
                          Read Less
                        </>
                      ) : (
                        <>
                          <ChevronDown className="w-3.5 h-3.5" />
                          Read Full Story
                        </>
                      )}
                    </button>
                  </p>
                </div>
                {expandedTestimonials.has("4") && (
                  <div className="mb-4 pt-4 border-t border-gray-200">
                    <div className="prose prose-gray max-w-none">
                      <p
                        className="text-gray-700 leading-relaxed mb-3 text-[14px]"
                        style={{ lineHeight: "1.7" }}
                      >
                        The Bahujan Scholars Mentoring Programme
                        has been an immensely enriching
                        experience, particularly in sharpening
                        my research skills and deepening my
                        critical thinking. Working under the
                        guidance of Tyler Lehrer has been a true
                        privilege. The close, thoughtful
                        attention he devoted to my work
                        significantly shaped the way I approach
                        research and writing.
                      </p>
                      <p
                        className="text-gray-700 leading-relaxed mb-3 text-[14px]"
                        style={{ lineHeight: "1.7" }}
                      >
                        Tyler not only encouraged me to ask new
                        questions of familiar texts and ideas
                        but also introduced me to a wide and
                        diverse range of critical works. This
                        exposure challenged my assumptions and
                        expanded the intellectual frameworks I
                        operate within. As a result, I've found
                        myself returning to my own work with
                        fresh eyes and a more nuanced critical
                        lens.
                      </p>
                      <p
                        className="text-gray-700 leading-relaxed mb-0 text-[14px]"
                        style={{ lineHeight: "1.7" }}
                      >
                        Thanks to this programme, I feel better
                        equipped and intellectually invigorated
                        as a researcher. It has left a lasting
                        impact on me. I wholeheartedly thank the
                        whole team of Bahujan Scholars for
                        providing me with this opportunity. I
                        look forward to a life long association
                        with the team.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Testimonial 5: Umesh Kumar */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sm:p-6 hover:shadow-md transition-all">
                <div className="flex items-start gap-4 mb-4">
                  <img
                    src={umeshPhoto}
                    alt="Umesh Kumar"
                    className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover flex-shrink-0 border-2 border-green-200"
                  />
                  <div className="flex-1">
                    <h3 className="font-bold text-base sm:text-lg text-gray-900 mb-0.5">
                      Umesh Kumar
                    </h3>
                    <p className="text-[13px] text-gray-600">
                      Mentee
                    </p>
                  </div>
                  <Quote className="w-7 h-7 text-green-600 opacity-20 flex-shrink-0 hidden sm:block" />
                </div>
                <div className="mb-4">
                  <p className="text-gray-700 text-[14px] leading-relaxed italic">
                    "My mentor helped me prepare extensively for
                    interviews. I got an intern position in
                    Social Justice Activism Internship under Dr.
                    Joseph H. Hammer at the University of
                    Kentucky."{" "}
                    <button
                      onClick={() => toggleTestimonial("5")}
                      className="inline-flex items-center gap-1 text-green-700 hover:text-green-800 font-semibold text-[13px] transition-colors"
                    >
                      {expandedTestimonials.has("5") ? (
                        <>
                          <ChevronUp className="w-3.5 h-3.5" />
                          Read Less
                        </>
                      ) : (
                        <>
                          <ChevronDown className="w-3.5 h-3.5" />
                          Read Full Story
                        </>
                      )}
                    </button>
                  </p>
                </div>
                {expandedTestimonials.has("5") && (
                  <div className="mb-4 pt-4 border-t border-gray-200">
                    <div className="prose prose-gray max-w-none">
                      <p
                        className="text-gray-700 leading-relaxed mb-3 text-[14px]"
                        style={{ lineHeight: "1.7" }}
                      >
                        The Bahujan Mentorship program entered
                        as a great hope for my aspirations. The
                        initiative contains multilevel
                        sensitivity for first-generation
                        learners and individuals coming from
                        systematic marginalized identities such
                        as caste & tribal. I like the whole
                        structure of the programme, particularly
                        for the tracking the progress feature. I
                        feel very fortunate to connect with my
                        mentor, Dr. Ranga Ram Sir, who mentored
                        me with his gentle and inspiring voice.
                        He also made me aware about the holistic
                        approach towards our roots and identity.
                      </p>
                      <p
                        className="text-gray-700 leading-relaxed mb-0 text-[14px]"
                        style={{ lineHeight: "1.7" }}
                      >
                        I recently got an intern position in
                        Social Justice Activism Internship under
                        Dr. Joseph H. Hammer (associate
                        professor of counseling psychology at
                        the University of Kentucky), where my
                        mentor helped me to prepare for the
                        interview extensively. Thanks a lot to
                        the Bahujan Scholars team for their
                        supportive and quick presence during
                        this whole span.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Testimonial 6: Shubham Paikrao */}
              <div className="bg-gradient-to-br from-red-50/40 to-rose-50/40 rounded-2xl shadow-sm border border-red-100/50 p-5 sm:p-6 hover:shadow-md transition-all">
                <div className="flex items-start gap-4 mb-4">
                  <img
                    src={shubhamPhoto}
                    alt="Shubham Paikrao"
                    className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover flex-shrink-0 border-2 border-red-200"
                  />
                  <div className="flex-1">
                    <h3 className="font-bold text-base sm:text-lg text-gray-900 mb-0.5">
                      Shubham Paikrao
                    </h3>
                    <p className="text-[13px] text-gray-600">
                      Program Participant
                    </p>
                  </div>
                  <Quote className="w-7 h-7 text-red-700 opacity-20 flex-shrink-0 hidden sm:block" />
                </div>
                <div className="mb-4">
                  <p className="text-gray-700 text-[14px] leading-relaxed italic">
                    "The program gave me not just access to
                    knowledge, but a real sense of direction. My
                    mentor helped me navigate technical
                    challenges to career planning with genuine
                    support."{" "}
                    <button
                      onClick={() => toggleTestimonial("6")}
                      className="inline-flex items-center gap-1 text-red-800 hover:text-red-900 font-semibold text-[13px] transition-colors"
                    >
                      {expandedTestimonials.has("6") ? (
                        <>
                          <ChevronUp className="w-3.5 h-3.5" />
                          Read Less
                        </>
                      ) : (
                        <>
                          <ChevronDown className="w-3.5 h-3.5" />
                          Read Full Story
                        </>
                      )}
                    </button>
                  </p>
                </div>
                {expandedTestimonials.has("6") && (
                  <div className="mb-4 pt-4 border-t border-gray-200">
                    <div className="prose prose-gray max-w-none">
                      <p
                        className="text-gray-700 leading-relaxed mb-3 text-[14px]"
                        style={{ lineHeight: "1.7" }}
                      >
                        I wanted to take a moment to express my
                        appreciation for the Bahujan Mentoring
                        program and share a brief testimonial.
                      </p>
                      <p
                        className="text-gray-700 leading-relaxed mb-3 text-[14px]"
                        style={{ lineHeight: "1.7" }}
                      >
                        Joining the Bahujan Mentoring program
                        was one of the most impactful decisions
                        I've made in my academic and
                        professional journey. It gave me not
                        just access to knowledge, but a real
                        sense of direction. My mentor helped me
                        navigate everything from technical
                        challenges to career planning with
                        genuine support and insight.
                      </p>
                      <p
                        className="text-gray-700 leading-relaxed mb-0 text-[14px]"
                        style={{ lineHeight: "1.7" }}
                      >
                        I'm grateful for the opportunity to be
                        part of the program that creates such
                        meaningful connections. Thank you again
                        for organizing this and for making it
                        such a powerful experience.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* See Less Button (shown when all testimonials are visible) */}
          {showAllTestimonials && (
            <div className="text-center mb-8">
              <button
                onClick={() => setShowAllTestimonials(false)}
                className="px-8 py-3 bg-gradient-to-r from-emerald-700 to-emerald-800 hover:from-emerald-800 hover:to-emerald-900 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
              >
                See Less Testimonials
              </button>
            </div>
          )}

          {/* Webinar Testimonials */}
          <div className="mb-12">
            <div className="text-center mb-6">
              <h3 className="font-bold text-gray-900 mb-2 text-[22px]">
                Testimonials for Webinars
              </h3>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl shadow-sm border border-emerald-100 p-5 sm:p-6 hover:shadow-md transition-all">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-lg flex-shrink-0 border-2 border-emerald-200">
                    SS
                  </div>
                  <Quote className="w-8 h-8 text-emerald-600 opacity-60 ml-auto" />
                </div>
                <p
                  className={`text-gray-700 leading-relaxed ${!expandedTestimonials.has("webinar-1") ? "line-clamp-3" : ""}`}
                >
                  “Lock up your libraries if you like; but there is no gate, no lock, no bolt that you can set upon the freedom of my mind” (Virginia Woolf, A Room of One’s Own). This idea resonates deeply with my experience as a mentor at Bahujan Scholars Network. It has been a truly fulfilling journey to work with brilliant students who already have the talent and determination to achieve their goals. Often, what they need is a little handholding, thoughtful responses to specific questions, and consistent emotional support. I am grateful to contribute to making learning a more inclusive and empowering space. I also deeply appreciate Dr. Bharat Rathod for his sustained efforts in coordinating and regularly hosting such informative and meaningful webinars and am glad to be part of an initiative that is making learning a more inclusive and supportive experience.
                </p>
                <button
                  onClick={() => toggleTestimonial("webinar-1")}
                  className="inline-flex items-center gap-1 text-emerald-700 hover:text-emerald-800 font-semibold text-[13px] transition-colors mt-3"
                >
                  {expandedTestimonials.has("webinar-1") ? (
                    <>
                      <ChevronUp className="w-3.5 h-3.5" />
                      Read Less
                    </>
                  ) : (
                    <>
                      <ChevronDown className="w-3.5 h-3.5" />
                      Read More
                    </>
                  )}
                </button>
                <div className="mt-4 pt-4 border-t border-gray-100 font-semibold text-gray-900">
                  Suparna Sinha, ABD (Pocatello, Idaho)
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-emerald-100 p-5 sm:p-6 hover:shadow-md transition-all">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-lg flex-shrink-0 border-2 border-amber-200">
                    MA
                  </div>
                  <Quote className="w-8 h-8 text-amber-600 opacity-60 ml-auto" />
                </div>
                <p
                  className={`text-gray-700 leading-relaxed ${!expandedTestimonials.has("webinar-2") ? "line-clamp-3" : ""}`}
                >
                  The Bahujan Scholars Group is one of the most important and much-needed global platforms dedicated to mentoring and supporting marginalized caste students with immense care, generosity, and commitment. I am truly glad to be associated with this historic initiative as a mentor and have deeply valued the opportunity to learn, contribute, and collaborate with fellow mentors. The group carries forward the powerful “pay it forward” legacy of Bahujan revolutionaries such as Mahatma Jyotirao Phule and B. R. Ambedkar. When I was an aspirant, such platforms were absent, leading to immense hardships. My sincere thanks and best wishes to Dr. Bharat Rathod, Dr. Gaurav Pathania, and the entire team.
                </p>
                <button
                  onClick={() => toggleTestimonial("webinar-2")}
                  className="inline-flex items-center gap-1 text-emerald-700 hover:text-emerald-800 font-semibold text-[13px] transition-colors mt-3"
                >
                  {expandedTestimonials.has("webinar-2") ? (
                    <>
                      <ChevronUp className="w-3.5 h-3.5" />
                      Read Less
                    </>
                  ) : (
                    <>
                      <ChevronDown className="w-3.5 h-3.5" />
                      Read More
                    </>
                  )}
                </button>
                <div className="mt-4 pt-4 border-t border-gray-100 font-semibold text-gray-900">
                  Dr. Mahesh Admankar (Faculty, Woxsen University)
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-emerald-100 p-5 sm:p-6 hover:shadow-md transition-all">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-rose-100 text-rose-800 flex items-center justify-center font-bold text-lg flex-shrink-0 border-2 border-rose-200">
                    NB
                  </div>
                  <Quote className="w-8 h-8 text-rose-600 opacity-60 ml-auto" />
                </div>
                <div className="space-y-3">
                  <p
                    className={`text-gray-700 leading-relaxed ${!expandedTestimonials.has("webinar-3") ? "line-clamp-3" : ""}`}
                  >
                    I have personally witnessed this collective grow from scratch into what it is today. Its founder, Bharat Rathod, along with the entire team, is doing work that truly embodies Babasaheb Ambedkar’s principle of “pay back to society.” What makes this initiative especially meaningful is its focus on students from Bahujan and marginalized communities, particularly those from the Hindi belt, who often lack access to quality academic guidance in an accessible language.
                  </p>
                  {expandedTestimonials.has("webinar-3") && (
                    <p className="text-gray-700 leading-relaxed">
                      From the very beginning of the application process to the final stages, the webinars provide step-by-step mentorship, making the journey less intimidating and far more inclusive. Receiving guidance from experts who themselves have travelled from villages to international academic spaces is deeply inspiring. Most importantly, this high-quality mentorship is being offered free of cost and in a language that students can truly connect with.
                    </p>
                  )}
                </div>
                <button
                  onClick={() => toggleTestimonial("webinar-3")}
                  className="inline-flex items-center gap-1 text-emerald-700 hover:text-emerald-800 font-semibold text-[13px] transition-colors mt-3"
                >
                  {expandedTestimonials.has("webinar-3") ? (
                    <>
                      <ChevronUp className="w-3.5 h-3.5" />
                      Read Less
                    </>
                  ) : (
                    <>
                      <ChevronDown className="w-3.5 h-3.5" />
                      Read More
                    </>
                  )}
                </button>
                <div className="mt-4 pt-4 border-t border-gray-100 font-semibold text-gray-900">
                  Dr. Neeraj Bunkar (Faculty, Woxsen University)
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-emerald-100 p-5 sm:p-6 hover:shadow-md transition-all">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-sky-100 text-sky-800 flex items-center justify-center font-bold text-lg flex-shrink-0 border-2 border-sky-200">
                    VA
                  </div>
                  <Quote className="w-8 h-8 text-sky-600 opacity-60 ml-auto" />
                </div>
                <p
                  className={`text-gray-700 leading-relaxed ${!expandedTestimonials.has("webinar-4") ? "line-clamp-3" : ""}`}
                >
                  In the times of the Information and the gradually Disinformation Age, developments of ‘nodes’ have also been noticed. Historical assessment shows that the same argument applies to the exposure and experiences of Bahujan scholars seeking higher education abroad. Nodes in certain communities and regions have begun to reflect domination across different domains of academia. Hence, in such a backdrop – to bring inclusivity and emancipatory character to the higher studies in general and social sciences in particular – ‘The Bahujan Scholars’initiative is a significant strategic move with the utilization of ICT to transcend the regional and identity-based borders. The webinars organized under this initiative stand as a testimony to the enculturation and amalgamation of different forms of capital, constructed over a long history of Bahujan identity and assertion. Keeping lived experience at the centre– the webinars under The Bahujan Scholars initiative are suitably grounded in valid epistemological foundations and, fascinatingly, cultivate a scholarly habitus rooted in resistance and self-determination.
                </p>
                <button
                  onClick={() => toggleTestimonial("webinar-4")}
                  className="inline-flex items-center gap-1 text-emerald-700 hover:text-emerald-800 font-semibold text-[13px] transition-colors mt-3"
                >
                  {expandedTestimonials.has("webinar-4") ? (
                    <>
                      <ChevronUp className="w-3.5 h-3.5" />
                      Read Less
                    </>
                  ) : (
                    <>
                      <ChevronDown className="w-3.5 h-3.5" />
                      Read More
                    </>
                  )}
                </button>
                <div className="mt-4 pt-4 border-t border-gray-100 font-semibold text-gray-900">
                  Vinod Arya, Faculty, Department of Sociology, Central University of Punjab
                </div>
              </div>
            </div>
          </div>

          {/* Bottom CTA */}
        </div>
      </section>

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
                Learn More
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
                Learn More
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
