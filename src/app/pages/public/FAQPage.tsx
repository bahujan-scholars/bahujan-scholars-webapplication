import { PublicLayout } from "@/app/components/PublicLayout";
import { useState } from "react";
import {
  ChevronDown,
  Search,
  Mail,
  MessageCircle,
  Users,
  GraduationCap,
  Globe,
  Shield,
  Clock,
  Zap,
  Target,
} from "lucide-react";

interface FAQ {
  question: string;
  answer: React.ReactNode;
  category: string;
  icon: any;
}

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<string>("all");

  const faqs: FAQ[] = [
    {
      question:
        "What is the Bahujan Scholars One-on-One mentoring program?",
      answer: (
        <div className="space-y-2">
          <p>The One-on-One Mentoring Program is our flagship mentorship initiative:</p>
          <ul className="space-y-1.5 ml-1">
            <li className="flex items-start gap-2">
              <span className="text-teal-600 font-bold mt-0.5">•</span>
              <span>Matches shortlisted mentees from India with global mentors</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal-600 font-bold mt-0.5">•</span>
              <span>Runs for <strong className="font-semibold">six months</strong></span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal-600 font-bold mt-0.5">•</span>
              <span>Supports applications for Master's and PhD programs (India & abroad)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal-600 font-bold mt-0.5">•</span>
              <span>Includes online webinars, application support, and skill development</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal-600 font-bold mt-0.5">•</span>
              <span>Connects you with our global academic network</span>
            </li>
          </ul>
        </div>
      ),
      category: "program",
      icon: GraduationCap,
    },
    {
      question:
        "What is the process of mentoring on the Bahujan Scholars platform?",
      answer: (
        <div className="space-y-2">
          <p>Here's how the mentoring journey works:</p>
          <ul className="space-y-1.5 ml-1">
            <li className="flex items-start gap-2">
              <span className="text-teal-600 font-bold mt-0.5">•</span>
              <span><strong className="font-semibold">Step 1:</strong> Mentors and mentees sign up on the platform</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal-600 font-bold mt-0.5">•</span>
              <span><strong className="font-semibold">Step 2:</strong> We select and match mentor-mentee pairs based on fit</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal-600 font-bold mt-0.5">•</span>
              <span><strong className="font-semibold">Step 3:</strong> Pairs are introduced in an online orientation session</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal-600 font-bold mt-0.5">•</span>
              <span><strong className="font-semibold">Step 4:</strong> Mentor and mentee communicate per their mutual availability</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal-600 font-bold mt-0.5">•</span>
              <span><strong className="font-semibold">Step 5:</strong> Monthly feedback (2-3 minutes) helps us track progress</span>
            </li>
          </ul>
        </div>
      ),
      category: "process",
      icon: Users,
    },
    {
      question: "Do I have to pay a fee as a mentor or mentee?",
      answer: (
        <div className="space-y-2">
          <p><strong className="font-bold text-teal-700">No. Mentoring and all resources on Bahujan Scholars are completely free.</strong></p>
          <p className="text-[13px] text-gray-600">There are no fees, subscriptions, or hidden costs at any stage.</p>
        </div>
      ),
      category: "general",
      icon: Shield,
    },
    {
      question:
        "Can I access online resources and participate in online events without signing up?",
      answer: (
        <div className="space-y-2">
          <p>You need to sign up to access resources and participate in online events.</p>
          <p className="text-[13px] text-gray-600">Your information helps us understand participant needs and improve our platform.</p>
        </div>
      ),
      category: "general",
      icon: Globe,
    },
    {
      question: "Do you provide financial support to mentees?",
      answer: (
        <div className="space-y-2">
          <p><strong className="font-bold text-gray-900">No. We do not offer any financial support to mentees.</strong></p>
          <div className="bg-amber-50 border-l-3 border-amber-500 p-3 rounded-r mt-2">
            <p className="text-[13px] text-amber-900 font-medium mb-1">⚠️ Important Policy:</p>
            <ul className="space-y-1 ml-1 text-[13px] text-amber-900">
              <li className="flex items-start gap-2">
                <span className="font-bold mt-0.5">•</span>
                <span><strong className="font-semibold">No financial transactions</strong> are allowed between mentors and mentees</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-bold mt-0.5">•</span>
                <span>Bahujan Scholars is <strong className="font-semibold">not responsible</strong> for any financial issues between participants</span>
              </li>
            </ul>
          </div>
        </div>
      ),
      category: "general",
      icon: Shield,
    },
    {
      question:
        "Can a mentee join the Bahujan Scholars mentoring program from anywhere in the world?",
      answer: (
        <div className="space-y-2">
          <p><strong className="font-semibold">Mentees:</strong> Must be from <strong className="font-bold text-gray-900">South Asian marginalized communities</strong></p>
          <p><strong className="font-semibold">Mentors:</strong> Can be from <strong className="font-bold text-teal-700">anywhere in the world</strong></p>
          <p className="text-[13px] text-gray-600">Bahujan Scholars is specifically designed to support youth from marginalized communities in South Asia.</p>
        </div>
      ),
      category: "eligibility",
      icon: Globe,
    },
    {
      question:
        "What should I do if I have any issue with my mentor/mentee?",
      answer: (
        <div className="space-y-2">
          <p>If you experience any issues, please contact us immediately at:</p>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mt-2">
            <a 
              href="mailto:bahujanscholars.org@gmail.com" 
              className="text-blue-700 font-semibold hover:underline text-[14px]"
            >
              📧 bahujanscholars.org@gmail.com
            </a>
          </div>
          <div className="bg-gray-50 border-l-3 border-gray-400 p-3 rounded-r mt-2">
            <p className="text-[13px] text-gray-700 font-medium mb-1">Expected Conduct:</p>
            <ul className="space-y-1 ml-1 text-[13px] text-gray-700">
              <li className="flex items-start gap-2">
                <span className="font-bold mt-0.5">•</span>
                <span>Maintain <strong className="font-semibold">professional standards</strong> in all interactions</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-bold mt-0.5">•</span>
                <span>Avoid inappropriate personal connections</span>
              </li>
            </ul>
          </div>
        </div>
      ),
      category: "support",
      icon: MessageCircle,
    },
    {
      question:
        "How long a commitment do I need to make as a mentor or mentee?",
      answer: (
        <div className="space-y-2">
          <p>Our mentoring program officially spans <strong className="font-bold text-gray-900">six months</strong>, but here's the flexibility:</p>
          <ul className="space-y-1.5 ml-1">
            <li className="flex items-start gap-2">
              <span className="text-teal-600 font-bold mt-0.5">•</span>
              <span>Mentees may choose to <strong className="font-semibold">extend beyond six months</strong></span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal-600 font-bold mt-0.5">•</span>
              <span>Both mentors and mentees can <strong className="font-semibold">withdraw at any time</strong></span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal-600 font-bold mt-0.5">•</span>
              <span>We require a <strong className="font-semibold">notification email</strong> for accurate records and program evaluation</span>
            </li>
          </ul>
        </div>
      ),
      category: "commitment",
      icon: Users,
    },
    {
      question:
        "Is it mandatory to communicate with my mentor/mentee every week?",
      answer: (
        <div className="space-y-2">
          <p><strong className="font-semibold">Minimum requirement:</strong> At least one communication per month based on mutual availability.</p>
          <p><strong className="font-semibold">Our recommendation:</strong> Regular communication (around 30 minutes per week) to:</p>
          <ul className="space-y-1.5 ml-1">
            <li className="flex items-start gap-2">
              <span className="text-teal-600 font-bold mt-0.5">•</span>
              <span>Build trust and strengthen the mentoring relationship</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal-600 font-bold mt-0.5">•</span>
              <span>Enhance mentoring outcomes</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal-600 font-bold mt-0.5">•</span>
              <span>Track mentee progress effectively</span>
            </li>
          </ul>
        </div>
      ),
      category: "commitment",
      icon: MessageCircle,
    },
    {
      question:
        "How will Bahujan Scholars find an appropriate mentor for me?",
      answer: (
        <div className="space-y-2">
          <p>We carefully match mentors and mentees based on:</p>
          <ul className="space-y-1.5 ml-1">
            <li className="flex items-start gap-2">
              <span className="text-teal-600 font-bold mt-0.5">•</span>
              <span>Social background and lived experiences</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal-600 font-bold mt-0.5">•</span>
              <span>Gender identity and preferences</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal-600 font-bold mt-0.5">•</span>
              <span>Geographic region</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal-600 font-bold mt-0.5">•</span>
              <span>Academic and professional background</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal-600 font-bold mt-0.5">•</span>
              <span>Mentor availability</span>
            </li>
          </ul>
          <p className="text-[13px] text-gray-600">Our goal is to create meaningful, supportive mentoring relationships.</p>
        </div>
      ),
      category: "matching",
      icon: Users,
    },
    {
      question:
        "Can I bring my existing mentor/mentee to Bahujan Scholars?",
      answer: (
        <div className="space-y-2">
          <p><strong className="font-bold text-teal-700">Yes!</strong> You can mention your preference in the sign-up form.</p>
          <p><strong className="font-semibold">Benefits of joining Bahujan Scholars:</strong></p>
          <ul className="space-y-1.5 ml-1">
            <li className="flex items-start gap-2">
              <span className="text-teal-600 font-bold mt-0.5">•</span>
              <span>Access to curated resources and learning materials</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal-600 font-bold mt-0.5">•</span>
              <span>Platform support and guidance</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal-600 font-bold mt-0.5">•</span>
              <span>Connection to our international academic network</span>
            </li>
          </ul>
        </div>
      ),
      category: "matching",
      icon: Users,
    },
    {
      question: "As a mentee, can I also sign up as a mentor?",
      answer: (
        <div className="space-y-2">
          <p><strong className="font-bold text-teal-700">Yes!</strong> A mentee can also be a mentor.</p>
          <p className="text-[13px] text-gray-600"><strong className="font-semibold">Note:</strong> Your mentor profile should be comprehensive and demonstrate your ability to meet mentee needs.</p>
        </div>
      ),
      category: "eligibility",
      icon: GraduationCap,
    },
    {
      question:
        "What is your definition of marginalized communities?",
      answer: (
        <div className="space-y-2">
          <p>In the South Asian context, marginalized communities are social groups historically excluded from educational and economic rights.</p>
          <p><strong className="font-semibold">Bahujan Scholars adopts an inclusive, social-justice-oriented understanding of marginalization</strong> that centers equity and dignity.</p>
        </div>
      ),
      category: "eligibility",
      icon: Globe,
    },
  ];

  const categories = [
    { id: "all", label: "All Questions", count: faqs.length },
    {
      id: "program",
      label: "Program",
      count: faqs.filter((f) => f.category === "program")
        .length,
    },
    {
      id: "process",
      label: "Process",
      count: faqs.filter((f) => f.category === "process")
        .length,
    },
    {
      id: "eligibility",
      label: "Eligibility",
      count: faqs.filter((f) => f.category === "eligibility")
        .length,
    },
    {
      id: "matching",
      label: "Matching",
      count: faqs.filter((f) => f.category === "matching")
        .length,
    },
    {
      id: "commitment",
      label: "Commitment",
      count: faqs.filter((f) => f.category === "commitment")
        .length,
    },
    {
      id: "support",
      label: "Support",
      count: faqs.filter((f) => f.category === "support")
        .length,
    },
    {
      id: "general",
      label: "General",
      count: faqs.filter((f) => f.category === "general")
        .length,
    },
  ];

  const filteredFaqs = faqs.filter((faq) => {
    const matchesSearch =
      faq.question
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      faq.answer
        .toString()
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" ||
      faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <PublicLayout>
      {/* Hero Header */}
      <section className="bg-gradient-to-br from-slate-50 via-white to-teal-50 py-8 lg:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto space-y-2">
            <h1 className="font-bold text-gray-900 text-[28px]">
              Frequently Asked Questions
            </h1>
            <p className="text-gray-600 text-[15px]">
              Everything you need to know about Bahujan Scholars
              mentorship platform
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="bg-white py-5 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-4">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search your question..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all text-[15px] pl-10 pr-3 py-2.5"
              />
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`rounded-full font-medium transition-all ${ selectedCategory === category.id ? "bg-teal-600 text-white shadow-lg shadow-teal-600/30" : "bg-gray-100 text-gray-700 hover:bg-gray-200" } text-[13px] px-4 py-2`}
              >
                {category.label}{" "}
                <span className="opacity-70">
                  ({category.count})
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Grid */}
      <section className="py-10 lg:py-12 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-12">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-full mb-5">
                <Search className="w-10 h-10 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No questions found
              </h3>
              <p className="text-gray-600 text-base mb-5">
                Try adjusting your search or filter to find what
                you're looking for.
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("all");
                }}
                className="px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl transition-colors"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid gap-3.5">
              {filteredFaqs.map((faq, index) => {
                const IconComponent = faq.icon;
                const isOpen = openIndex === index;

                return (
                  <div
                    key={index}
                    className={`group bg-white rounded-xl overflow-hidden transition-all duration-300 ${
                      isOpen
                        ? "shadow-xl shadow-teal-600/10 ring-2 ring-teal-600"
                        : "shadow-md hover:shadow-lg"
                    }`}
                  >
                    {/* Question */}
                    <button
                      onClick={() => toggleFaq(index)}
                      className="w-full text-left px-5 lg:px-6 py-4 flex items-start gap-3 focus:outline-none"
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${index}`}
                    >
                      {/* Icon */}
                      <div
                        className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                          isOpen
                            ? "bg-teal-600 text-white"
                            : "bg-teal-50 text-teal-700 group-hover:bg-teal-100"
                        }`}
                      >
                        <IconComponent className="w-5 h-5" />
                      </div>

                      {/* Question Text */}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 mb-1 pr-4 text-[15px]">
                          {faq.question}
                        </h3>
                        <span className="inline-block px-2.5 py-0.5 bg-gray-100 text-gray-600 text-[11px] font-medium rounded-full capitalize">
                          {faq.category}
                        </span>
                      </div>

                      {/* Chevron */}
                      <div
                        className={`flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center transition-all ${
                          isOpen
                            ? "bg-teal-100 rotate-180"
                            : "bg-gray-100 group-hover:bg-gray-200"
                        }`}
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-colors ${
                            isOpen
                              ? "text-teal-700"
                              : "text-gray-600"
                          }`}
                        />
                      </div>
                    </button>

                    {/* Answer */}
                    <div
                      id={`faq-answer-${index}`}
                      className={`overflow-hidden transition-all duration-300 ${
                        isOpen
                          ? "max-h-[500px] opacity-100"
                          : "max-h-0 opacity-0"
                      }`}
                    >
                      <div className="px-5 lg:px-6 pb-4 pt-1">
                        <div className="ml-13 pl-4 border-l-3 border-teal-600 bg-teal-50/50 rounded-r-lg py-3 pr-4">
                          <div className="text-gray-700 leading-relaxed text-[14px]">
                            {faq.answer}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Program at a Glance Section */}
      <section className="py-8 bg-gradient-to-br from-teal-50 to-blue-50 border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-5">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-teal-600 rounded-xl mb-3">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <h2 className="font-bold text-gray-900 text-[22px] mb-1">
              Program at a Glance
            </h2>
            <p className="text-gray-600 text-[14px]">
              Quick facts about Bahujan Scholars mentorship
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {/* Free Mentorship */}
            <div className="bg-white rounded-xl p-4 shadow-sm border border-teal-100 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-teal-700" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 text-[14px] mb-0.5">
                    100% Free
                  </h3>
                  <p className="text-gray-600 text-[13px]">
                    No fees or hidden costs
                  </p>
                </div>
              </div>
            </div>

            {/* Duration */}
            <div className="bg-white rounded-xl p-4 shadow-sm border border-teal-100 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-blue-700" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 text-[14px] mb-0.5">
                    6-Month Program
                  </h3>
                  <p className="text-gray-600 text-[13px]">
                    With extension options
                  </p>
                </div>
              </div>
            </div>

            {/* Geographic Focus */}
            <div className="bg-white rounded-xl p-4 shadow-sm border border-teal-100 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Target className="w-5 h-5 text-purple-700" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 text-[14px] mb-0.5">
                    South Asian Youth
                  </h3>
                  <p className="text-gray-600 text-[13px]">
                    From marginalized communities
                  </p>
                </div>
              </div>
            </div>

            {/* Global Mentors */}
            <div className="bg-white rounded-xl p-4 shadow-sm border border-teal-100 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <Globe className="w-5 h-5 text-green-700" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 text-[14px] mb-0.5">
                    Global Mentors
                  </h3>
                  <p className="text-gray-600 text-[13px]">
                    From around the world
                  </p>
                </div>
              </div>
            </div>

            {/* Online Format */}
            <div className="bg-white rounded-xl p-4 shadow-sm border border-teal-100 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-orange-700" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 text-[14px] mb-0.5">
                    Online Format
                  </h3>
                  <p className="text-gray-600 text-[13px]">
                    Flexible, remote mentoring
                  </p>
                </div>
              </div>
            </div>

            {/* Two Models */}
            <div className="bg-white rounded-xl p-4 shadow-sm border border-teal-100 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-pink-700" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 text-[14px] mb-0.5">
                    Two Mentoring Models
                  </h3>
                  <p className="text-gray-600 text-[13px]">
                    One-on-One & Group
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="py-10 lg:py-12 bg-gradient-to-br from-blue-900 via-teal-800 to-blue-900 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-6 right-12 w-48 h-48 bg-white rounded-full blur-2xl"></div>
          <div className="absolute bottom-6 left-12 w-56 h-56 bg-teal-300 rounded-full blur-2xl"></div>
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 backdrop-blur-sm rounded-xl mb-4">
            <Mail className="w-8 h-8 text-white" />
          </div>
          <h2 className="font-bold text-white mb-4 text-[26px]">
            Still have questions?
          </h2>
          <p className="text-teal-100 mb-8 max-w-2xl mx-auto text-[15px]">
            Can't find the answer you're looking for? Our team
            is here to help you with any inquiries.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="mailto:bahujanscholars.org@gmail.com"
              className="inline-flex items-center justify-center bg-white hover:bg-gray-100 text-teal-900 font-semibold rounded-lg shadow-lg transition-all hover:scale-105 text-[13px] px-5 py-3"
            >
              <Mail className="w-4 h-4 mr-2" />
              bahujanscholars.org@gmail.com
            </a>
            <a
              href="/contact"
              className="inline-flex items-center justify-center bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-lg shadow-lg transition-all hover:scale-105 text-[13px] px-5 py-3"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Contact Form
            </a>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}