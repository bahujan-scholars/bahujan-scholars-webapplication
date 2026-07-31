import { PublicLayout } from "@/app/components/PublicLayout";
import { ChevronDown, ChevronUp, Users, GraduationCap, Globe, Award, Linkedin, Mail } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import bharatPhoto from "@/assets/photo-bharat.webp";
import poojaPhoto from "@/assets/photo-pooja.webp";
import neelaveniPhoto from "@/assets/photo-neelaveni.webp";
import sanketPhoto from "@/assets/photo-sanket.jpeg";

interface TeamMember {
  name: string;
  role: string;
  image?: any;
  preview: string;
  highlights: string[];
  fullBio: string[];
  credentials?: string[];
}

export default function BackgroundPage() {
  const navigate = useNavigate();
  const [expandedBios, setExpandedBios] = useState<Set<number>>(new Set());

  const toggleBio = (index: number) => {
    const newExpanded = new Set(expandedBios);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedBios(newExpanded);
  };

  const teamMembers: TeamMember[] = [
    {
      name: "Bharat Rathod",
      role: "President",
      image: bharatPhoto,
      preview: "Founded Bahujan Scholars to bridge the mentorship gap for marginalized scholars in South Asia by connecting them with global academic mentors.",
      highlights: [
        "Doctorate in International Education (UMass Amherst)",
        "Research focus: caste, race, higher education in India",
        "10+ years mentoring youth from marginalized communities",
        "Leader in nonprofit & civil society initiatives"
      ],
      fullBio: [
        "Bharat Rathod is the founder of Bahujan Scholars. He has a doctorate degree in International Education from UMass Amherst and his research interests include caste, race, higher education in India, diversity, equity and inclusion framework, and qualitative research. Bahujan Scholars was born out of Bharat's lived experiences as a first-generation student from a marginalized group in India and his academic scholarship.",
        "Bharat worked in the non-profit sector and served as a leader in a community-based organization in Ahmedabad, India. Over the last decade, he has been associated with youth mentoring activities to promote higher education among the marginalized communities in India. Bharat has been associated with educational initiatives in Gujarat and involved with civil society organizations in India and the United States."
      ],
      credentials: ["UMass Amherst", "International Education Policy"]
    },
    {
      name: "Pooja Kishor",
      role: "Project Manager",
      image: poojaPhoto,
      preview: "Legal professional and passionate advocate specializing in human rights for Dalit, Tribal, Nomadic, Denotified, and Muslim communities in India.",
      highlights: [
        "Bachelor's in Law (National Law University, Patna)",
        "Master's in Law (University of Arizona)",
        "Specialized in Indigenous Peoples Law and Policy",
        "Practices law in India with focus on social justice"
      ],
      fullBio: [
        "Pooja Kishore is a legal professional with a Bachelor's in Law from National Law University, Patna, and a Master's in Law from the University of Arizona, James E. Rogers College of Law, where she specialized in Indigenous Peoples Law and Policy. She is a passionate advocate for human rights, focusing on the rights and upliftment of Dalit, Tribal, Nomadic, Denotified, and Muslim communities in India. Pooja practices law in India, bringing her expertise and commitment to social justice to the forefront of her legal work."
      ],
      credentials: ["National Law University Patna", "University of Arizona Law"]
    },
    {
      name: "Sanket Shinde",
      role: "Outreach Coordinator",
      image: sanketPhoto,
      preview: "BA Social Science (Honours) student at Azim Premji University, Bengaluru, with a minor in Technology for Social Good.",
      highlights: [
        "Research focus: Ambedkarite hip-hop and rap as anti-caste cultural resistance",
        "Committed to knowledge accessibility for Bahujan communities",
        "Actively engages and supports students from diverse backgrounds"
      ],
      fullBio: [
        "Sanket Shinde is a BA Social Science (Honours) student at Azim Premji University, Bengaluru, with a minor in Technology for Social Good. His research focuses on Ambedkarite hip-hop and rap as forms of cultural resistance and anti-caste expression.",
        "He believes in countering the situatedness of knowledge by spreading knowledge to the Bahujan communities. He is committed to making knowledge more accessible and has been actively involved in reaching and engaging with students from diverse backgrounds."
      ],
      credentials: ["Azim Premji University", "Technology for Social Good"]
    },
    {
      name: "Neelaveni Ambati",
      role: "Website Developer",
      image: neelaveniPhoto,
      preview: "Designed and developed the Bahujan Scholars website with a focus on clean, accessible, and user-friendly experiences.",
      highlights: [
        "UI/UX Design",
        "WordPress Development",
        "Web Design & Deployment",
        "Website Development & Server Management"
      ],
      fullBio: [
        "Neelaveni Ambati is the Website Developer for Bahujan Scholars, responsible for designing and building the organization's online presence. With expertise in UI/UX design and WordPress development, she brings a strong eye for layout, usability, and visual communication to her work. Neelaveni currently manages the website's development and server deployment, ensuring the platform effectively serves the Bahujan Scholars community."
      ],
      credentials: []
    }
  ];

  return (
    <PublicLayout>
      {/* Page Header */}
      <section className="bg-gradient-to-br from-slate-50 via-white to-emerald-50 py-8 lg:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto space-y-2">
            <h1 className="font-bold text-gray-900 text-[28px]">
              Our Team
            </h1>
            <p className="text-gray-600 text-[15px]">
              Meet the team building a global mentorship network for Bahujan scholars
            </p>
          </div>
        </div>
      </section>

      {/* Leadership Team Section */}
      <section className="py-8 lg:py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          

          {/* Team Members */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-100"
              >
                {/* Photo */}
                <div className="flex items-center justify-center p-6 bg-gradient-to-br from-slate-50 to-white">
                  <div className="relative w-32 h-32 flex-shrink-0">
                    {member.image ? (
                      <img
                        src={member.image}
                        alt={member.name}
                        className={`w-full h-full object-cover rounded-full ${index === 1 ? "object-top" : ""}`}
                        style={
                          index === 0 ? { objectPosition: '65% center' } :
                          index === 2 ? { objectPosition: 'center 0%' } :
                          index === 3 ? { objectPosition: 'center 30%' } :
                          undefined
                        }
                      />
                    ) : (
                      <div className="w-full h-full rounded-full bg-gradient-to-br from-emerald-100 to-teal-200 text-teal-900 flex items-center justify-center font-bold text-3xl">
                        {member.name
                          .split(' ')
                          .filter(Boolean)
                          .slice(0, 2)
                          .map((part) => part[0])
                          .join('')}
                      </div>
                    )}
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/10 to-transparent rounded-full"></div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col">
                  <div className="space-y-4">
                    {/* Name & Role */}
                    <div className="text-center">
                      <h3 className="font-bold text-gray-900 text-[18px] mb-1">
                        {member.name}
                      </h3>
                      <p className="font-semibold text-emerald-700 text-[13px]">
                        {member.role}
                      </p>
                    </div>

                    {/* Preview */}
                    <p className="text-gray-700 text-[13px] leading-relaxed italic">
                      {member.preview}
                    </p>

                    {/* Highlights */}
                    <div className="space-y-1.5">
                      {member.highlights.map((highlight, hIndex) => (
                        <div key={hIndex} className="flex items-start gap-2">
                          <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-emerald-600 mt-2"></div>
                          <p className="text-gray-700 text-[12px] leading-relaxed">
                            {highlight}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Credentials Tags */}
                    {member.credentials && (
                      null
                    )}

                    {/* Expandable Full Bio */}
                    {expandedBios.has(index) && (
                      <div className="pt-4 border-t border-gray-200 space-y-3">
                        {member.fullBio.map((paragraph, pIndex) => (
                          <p
                            key={pIndex}
                            className="text-gray-700 text-[13px] leading-relaxed"
                          >
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    )}

                    {/* Read More Button */}
                    <button
                      onClick={() => toggleBio(index)}
                      className="flex items-center gap-2 text-emerald-700 hover:text-emerald-800 font-semibold text-[13px] transition-colors"
                    >
                      {expandedBios.has(index) ? (
                        <>
                          <ChevronUp className="w-4 h-4" />
                          Show Less
                        </>
                      ) : (
                        <>
                          <ChevronDown className="w-4 h-4" />
                          Read Full Bio
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founding Vision Section */}
      <section className="py-8 lg:py-10 bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-emerald-50/50 to-teal-50/50 rounded-2xl p-6 sm:p-8 border border-emerald-100/50">
            <div className="flex items-start gap-4 mb-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-emerald-700 to-emerald-800 rounded-xl flex items-center justify-center">
                <Award className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h2 className="font-bold text-gray-900 text-[20px] mb-2">Our Founding Vision</h2>
                <p className="text-gray-700 text-[15px] leading-relaxed mb-3">
                  Bahujan Scholars was founded to bridge the mentorship gap for marginalized scholars in South Asia by connecting them with a global network of academic mentors. Born out of lived experiences as first-generation students from marginalized communities, we understand the systemic barriers that prevent talented individuals from accessing higher education opportunities.
                </p>
                <p className="text-gray-700 text-[15px] leading-relaxed">
                  Our mission is to create an inclusive, dignified, and sustainable platform that provides personalized mentorship, research support, and community building for Bahujan students pursuing graduate education globally.
                </p>
              </div>
            </div>
            
            {/* Quick Stats */}
            
          </div>
        </div>
      </section>

      {/* Impact Snapshot Section */}
      

      {/* Call to Action */}
      <section className="py-12 bg-gradient-to-br from-emerald-900 via-slate-900 to-slate-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="font-bold text-white mb-3 text-[22px]">
            Become Part of the Bahujan Scholars Network
          </h3>
          <p className="text-white/90 mb-7 text-[15px]">
            Join a global community dedicated to empowering marginalized scholars through mentorship and support
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/signup?role=mentee"
              className="inline-flex items-center justify-center px-7 py-3 bg-gradient-to-r from-emerald-700 to-emerald-800 hover:from-emerald-800 hover:to-emerald-900 text-white font-semibold rounded-xl shadow-lg transition-all hover:shadow-xl text-[14px]"
            >
              Apply as Mentee
            </Link>
            <Link
              to="/signup?role=mentor"
              className="inline-flex items-center justify-center px-7 py-3 bg-gradient-to-r from-red-800 to-red-900 hover:from-red-900 hover:to-red-950 text-white font-semibold rounded-xl shadow-lg transition-all hover:shadow-xl text-[14px]"
            >
              Become a Mentor
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-7 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl border-2 border-white/30 backdrop-blur-sm transition-all text-[14px]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}