import { Link } from "react-router-dom";
import {
    ChevronDown,
    ChevronUp,
    Play,
    Quote,
} from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { projectId, publicAnonKey } from "/utils/supabase/info";
import akanshaPhoto from "@/assets/avatar-akansha.webp";
import pradyumnaPhoto from "@/assets/avatar-pradyumna.webp";
import shubhamPhoto from "@/assets/avatar-shubham.webp";
import umeshPhoto from "@/assets/avatar-umesh.webp";
import tasnimPhoto from "@/assets/avatar-tasnim.webp";
import surajPhoto from "@/assets/avatar-suraj.webp";
import artiPhoto from "@/assets/avatar-arti.png";

interface TestimonialVideo {
    id: string;
    name: string;
    embedUrl: string;
    thumbnailUrl: string;
    duration: string | null;
}

interface TestimonialGalleryProps {
    mode?: "home" | "full";
}

// 🗂️ STUDENT TESTIMONIALS — add new ones here and they will auto-flow into the grid
// (first 3 always visible, the rest appear after clicking "Read More Testimonials")
interface StudentTestimonial {
    id: string;
    name: string;
    role: string;
    photo: string;
    variant: "green" | "red";
    preview: string;
    full: string;
}

const studentTestimonials: StudentTestimonial[] = [
    {
        id: "7",
        name: "Arti Tamang",
        role: "Mentee",
        photo: artiPhoto,
        variant: "green",
        preview:
            "From the tea plantations of West Bengal to the University of Bristol—this remarkable journey highlights the life-changing power of equity-focused mentorship.",
        full:
            "For a first-generation Adivasi scholar from the Kumlai Tea Garden, receiving an offer for the MSc in Gender and International Relations represents both a historic breakthrough and a beacon of hope for an entire community.\n\nThe application process demanded rigorous preparation, made possible through the intensive guidance of the Bahujan Scholars network and Eklavya Foundation. Dedicated mentors, including Dr. Harshita Kamath, provided essential support—from strategic program selection and document reviews to tailoring strong Statements of Purpose.\n\nThis milestone underscores a vital truth: targeted, culturally grounded mentorship doesn't just open doors to world-class institutions; it empowers scholars to lead systemic change in research, policy, and community advocacy.",
    },
    {
        id: "1",
        name: "Tasnim Bharmal",
        role: "Mentee",
        photo: tasnimPhoto,
        variant: "green",
        preview:
            "I  am  deeply  grateful  to  have  been  a  part  of  the  Bahujan  Scholar  Mentorship  Programme ,   which  has  been  a  transformative  journey  in  my  academic  and  personal  growth.  When  I  joined  the  programme,..\"",
        full:
            "I  was  in  the  early  stages  of  shaping  my  PhD  research  and  facing  challenges  in  finding  the  right  academic  guidance.  However,  the  mentorship  and  research  methodology  sessions offered by the programme provided me with clarity, direction, and confidence.\n\nI  was  fortunate  to  be  mentored  by  Nefeli  Forni  Zervoudaki ,   a  Ph.D.  candidate at  the  University  of  Massachusetts  Amherst. Under  Nefeli's  guidance,  I  significantly  improved  core  components  of  my  PhD  applications  particularly  my  Statement  of  Purpose,  Motivational  Letters,  and  Research  Proposal.\nAs  a  result  of  this  mentorship,  I  received  selection  calls  from  multiple  prestigious  universities,  including  the  University  of  Westminster  (UK)  ,  University  of  Exeter  (UK)  ,  and  the  University  of  Göttingen  (Germany) .   I  have  chosen  to  pursue  funded graduate  studies  at  the  University  of  Göttingen.\nWhat  made  the  Bahujan  Scholar  experience  even  more  enriching  was  the  consistent  engagement  and  care  from  the  programme's  coordinators.  The  support  and  motivation  I  received  especially  from  Nefeli  will  always  remain  one  of  the  most  pleasant and formative experiences of my life.",
    },
    {
        id: "2",
        name: "Akansha Tanwar",
        role: "Mentee",
        photo: akanshaPhoto,
        variant: "red",
        preview:
            "The Bahujan Scholars' Mentoring Program has been a deeply meaningful experience for me—both intellectually and emotionally. A special thanks to my mentor, Bonnie Zare, whose patience and warmth",
        full:
            "created a safe space for me to reflect, grow, and find clarity during uncertain moments. I am excited to share that recently I got admission in a PhD program in Indian Institute of Technology, Delhi. Furthermore, Bharat Bhai connected me with a faculty at IIT, Delhi to support me during my academic journey.\n\nThis programme reminded me that mentorship, at its best, is not just about shaping careers but about nurturing voices, building community, and walking together in a shared purpose.",
    },
    {
        id: "3",
        name: "Pradyumna Kumar Siddharth",
        role: "Mentee",
        photo: pradyumnaPhoto,
        variant: "green",
        preview:
            "Being part of the Bahujan Mentorship Program has been a truly transformative experience in my academic as well as professional journey.",
        full:
            "As a first-generation learner navigating the complexities of higher education, I often felt isolated and unsure of where to seek guidance. This program provided not just mentorship, but a community that understands the unique challenges faced by Bahujan students.\"\n\nThrough one-on-one mentoring,  access to research networks, I was able to gain clarity on my academic goals, refine my research interests, and build the confidence to pursue opportunities I once thought were out of reach. The mentors—many of whom come from diverse backgrounds—offered insights not just into academia, but into life, identity, and resilience.\n\nMost importantly, this program has shown me the power of collective progress. It is not just about individual success but about lifting each other up and creating space for more Bahujan voices in research and higher education.\"",
    },
    {
        id: "4",
        name: "Suraj Kumar",
        role: "Mentee",
        photo: surajPhoto,
        variant: "red",
        preview:
            "The Bahujan Scholars Mentoring Programme has been an immensely enriching experience, particularly in sharpening my research skills and deepening my critical thinking. Working under the guidance of Tyler Lehrer has been a true privilege.",
        full:
            "The close, thoughtful attention he devoted to my work significantly shaped the way I approach research and writing.\n\nTyler not only encouraged me to ask new questions of familiar texts and ideas but also introduced me to a wide and diverse range of critical works. This exposure challenged my assumptions and expanded the intellectual frameworks I operate within. As a result, I've found myself returning to my own work with fresh eyes and a more nuanced critical lens.\n\nThanks to this programme, I feel better equipped and intellectually invigorated as a researcher. It has left a lasting impact on me. I wholeheartedly thank the whole team of Bahujan Scholars for providing me with this opportunity. I look forward to a life long association with the team",
    },
    {
        id: "5",
        name: "Umesh Kumar",
        role: "Mentee",
        photo: umeshPhoto,
        variant: "green",
        preview:
            "The Bahujan Mentorship program entered as a great hope for my aspirations. The initiative contains multilevel sensitivity for first-generation learners and individuals coming from systematic marginalized identities such as caste & tribal.",
        full:
            "I like the whole structure of the programme, particularly for the tracking the progress feature. I feel very fortunate to connect with my mentor, Dr. Ranga Ram Sir, who mentored me with his gentle and inspiring voice. He also made me aware about the holistic approach towards our roots and identity.\n\nI recently got an intern position in Social Justice Activism Internship under Dr. Joseph H. Hammer(associate professor of counseling psychology at the University of Kentucky), where my mentor helped me to prepare for the interview extensively. Thanks a lot to the Bahujan Scholars team for their supportive and quick presence during this whole span.",
    },
    {
        id: "6",
        name: "Shubham Paikrao",
        role: "Mentee",
        photo: shubhamPhoto,
        variant: "red",
        preview:
            "I wanted to take a moment to express my appreciation for the Bahujan Mentoring program and share a brief testimonial.",
        full:
            "Joining the Bahujan Mentoring program was one of the most impactful decisions I've made in my academic and professional journey. It gave me not just access to knowledge, but a real sense of direction. My mentor helped me navigate everything from technical challenges to career planning with genuine support and insight.\n\nI'm grateful for the opportunity to be part of the program that creates such meaningful connections. Thank you again for organizing this and for making it such a powerful experience.",
    },
];

// 🗂️ WEBINAR TESTIMONIALS — same card design as student testimonials above
// (first 3 always visible, the rest appear after clicking "Read More Testimonials")
interface WebinarTestimonial {
    id: string;
    name: string;
    role: string;
    initials: string;
    color: "emerald" | "amber" | "rose" | "sky" | "indigo" | "violet" | "teal";
    preview: string;
    full: string;
}

const webinarColors: Record<WebinarTestimonial["color"], { avatar: string; quote: string }> = {
    emerald: { avatar: "bg-emerald-100 text-emerald-800 border-emerald-200", quote: "text-emerald-600" },
    amber: { avatar: "bg-amber-100 text-amber-800 border-amber-200", quote: "text-amber-600" },
    rose: { avatar: "bg-rose-100 text-rose-800 border-rose-200", quote: "text-rose-600" },
    sky: { avatar: "bg-sky-100 text-sky-800 border-sky-200", quote: "text-sky-600" },
    indigo: { avatar: "bg-indigo-100 text-indigo-800 border-indigo-200", quote: "text-indigo-600" },
    violet: { avatar: "bg-violet-100 text-violet-800 border-violet-200", quote: "text-violet-600" },
    teal: { avatar: "bg-teal-100 text-teal-800 border-teal-200", quote: "text-teal-600" },
};

const webinarTestimonials: WebinarTestimonial[] = [
    {
        id: "webinar-1",
        name: "Suparna Sinha",
        role: "ABD (Pocatello, Idaho)",
        initials: "SS",
        color: "emerald",
        preview:
            '"Lock up your libraries if you like; but there is no gate, no lock, no bolt that you can set upon the freedom of my mind" (Virginia Woolf, A Room of One\'s Own).',
        full:
            "This idea resonates deeply with my experience as a mentor at Bahujan Scholars Network. It has been a truly fulfilling journey to work with brilliant students who already have the talent and determination to achieve their goals. Often, what they need is a little handholding, thoughtful responses to specific questions, and consistent emotional support. I am grateful to contribute to making learning a more inclusive and empowering space. I also deeply appreciate Dr. Bharat Rathod for his sustained efforts in coordinating and regularly hosting such informative and meaningful webinars and am glad to be part of an initiative that is making learning a more inclusive and supportive experience.",
    },
    {
        id: "webinar-2",
        name: "Dr. Mahesh Admankar",
        role: "Faculty, Woxsen University",
        initials: "MA",
        color: "amber",
        preview:
            "The Bahujan Scholars Group is one of the most important and much-needed global platforms dedicated to mentoring and supporting marginalized",
        full:
            'caste students with immense care, generosity, and commitment. I am truly glad to be associated with this historic initiative as a mentor and have deeply valued the opportunity to learn, contribute, and collaborate with fellow mentors. The group carries forward the powerful "pay it forward" legacy of Bahujan revolutionaries such as Mahatma Jyotirao Phule and B. R. Ambedkar. When I was an aspirant, such platforms were absent, leading to immense hardships. My sincere thanks and best wishes to Dr. Bharat Rathod, Dr. Gaurav Pathania, and the entire team.',
    },
    {
        id: "webinar-3",
        name: "Dr. Neeraj Bunkar",
        role: "Faculty, Woxsen University",
        initials: "NB",
        color: "rose",
        preview:
            "I have personally witnessed this collective grow from scratch into what it is today. Its founder, Bharat Rathod, along with the entire team,",
        full:
            'is doing work that truly embodies Babasaheb Ambedkar\'s principle of "pay back to society." What makes this initiative especially meaningful is its focus on students from Bahujan and marginalized communities, particularly those from the Hindi belt, who often lack access to quality academic guidance in an accessible language. From the very beginning of the application process to the final stages, the webinars provide step-by-step mentorship, making the journey less intimidating and far more inclusive. Receiving guidance from experts who themselves have travelled from villages to international academic spaces is deeply inspiring. Most importantly, this high-quality mentorship is being offered free of cost and in a language that students can truly connect with.',
    },
    {
        id: "webinar-4",
        name: "Vinod Arya",
        role: "Faculty, Department of Sociology, Central University of Punjab",
        initials: "VA",
        color: "sky",
        preview:
            "In the times of the Information and the gradually Disinformation Age, developments of 'nodes' have also been noticed.",
        full:
            "Historical assessment shows that the same argument applies to the exposure and experiences of Bahujan scholars seeking higher education abroad. Nodes in certain communities and regions have begun to reflect domination across different domains of academia. Hence, in such a backdrop – to bring inclusivity and emancipatory character to the higher studies in general and social sciences in particular – 'The Bahujan Scholars' initiative is a significant strategic move with the utilization of ICT to transcend the regional and identity-based borders. The webinars organized under this initiative stand as a testimony to the enculturation and amalgamation of different forms of capital, constructed over a long history of Bahujan identity and assertion. Keeping lived experience at the centre– the webinars under The Bahujan Scholars initiative are suitably grounded in valid epistemological foundations and, fascinatingly, cultivate a scholarly habitus rooted in resistance and self-determination.",
    },
    {
        id: "webinar-5",
        name: "Cyrus Khumucham",
        role: "Mentee",
        initials: "CK",
        color: "emerald",
        preview:
            "At Bahujan Scholars, I had an incredible experience with my assigned mentor. They assisted me in framing research questions pertinent to my field of inquiry.",
        full:
            "The mentorship at Bahujan Scholars motivated me to broaden my research scope, and their guided assistance offered in-depth knowledge of the entire application process.",
    },
    {
        id: "webinar-6",
        name: "Priyanshi Madhukar",
        role: "PhD scholar at Howard University",
        initials: "PM",
        color: "amber",
        preview:
            "Bahujan Scholars has played a significant role in my life as an international student in the US. It gave me friends, network, my mentor, and a community to relate to and rely on.",
        full:
            "As an organization, Bahujan Scholars has provided me with multiple avenues to try different facets of academic life and it has been an enlightening experience at least to say! If you are a Bahujan living abroad, Bahujan Scholars is your community.",
    },
    {
        id: "webinar-7",
        name: "Rajesh Kumar",
        role: "Asst. Prof. Computer Science, Bucknell University",
        initials: "RK",
        color: "rose",
        preview:
            "I have been genuinely impressed by the work of Bharat Rathod through Bahujan Scholars in creating mentorship and guidance pathways for students who are often excluded from access to academic networks and opportunities in India.",
        full:
            "He has created a much-needed platform that connects first-generation and historically marginalized students and scholars with mentors willing to share their own struggles, experiences, and success stories. This effort has already helped hundreds of students, and I have no doubt it will benefit thousands more in the years ahead.",
    },
    {
        id: "webinar-8",
        name: "Vishal Jamkar",
        role: "Doctoral candidate, University of Minnesota, Twin Cities",
        initials: "VJ",
        color: "indigo",
        preview:
            "This testimonial highlights the profound impact of the Bahujan Scholars collective, an initiative founded by Dr. Bharat Rathod to cultivate a supportive and empowering ecosystem for first-generation, caste-oppressed scholars.",
        full:
            'Connecting over 150 members across North America and Europe, the network moves far beyond individual career advancement to articulate a powerful form of epistemological politics. Its core mission is to overhaul traditional Social Sciences and Humanities scholarship by directly filling the critical gaps that historically obscure caste scholarship. Furthermore, the collective challenges and demystifies conventional parameters of academic "merit," demanding equitable representation across elite spaces. By insisting that the growing trend of critical caste studies in Western academia remains hollow without integrating the lived struggles, resistance, and politics of marginalized communities, the initiative serves as vital social infrastructure ensuring that underrepresented scholars actively reshape global knowledge production.',
    },
    {
        id: "webinar-9",
        name: "Shaitsta Patel",
        role: "Assistant Professor, UC San Diego",
        initials: "SP",
        color: "violet",
        preview:
            "The Bahujan Mentoring Network, founded by Bharat Rathod, is a pioneering initiative dedicated to supporting caste-oppressed and Indigenous graduate students from South Asia.",
        full:
            "The network has successfully connected hundreds of prospective graduate students with mentors at universities across North America and other Western institutions. Many of these participants are first-generation scholars navigating complex, intersecting forms of marginalization across race, class, citizenship, and caste. Mentors and professionals within the network provide vital, holistic guidance, helping students navigate academic expectations, funding opportunities, immigration processes, and the challenges of building communities in unfamiliar environments. Through deep commitment to care and cross-border solidarity, the initiative fosters academic success and builds a transformative space of belonging, serving as an invaluable advocacy resource for underrepresented students pursuing graduate education abroad.",
    },
    {
        id: "webinar-10",
        name: "Gaurav Pathania",
        role: "Faculty at Eastern Mennonite University",
        initials: "GP",
        color: "teal",
        preview:
            "As a faculty member, participating in the Bahujan Scholars webinar and personalized mentoring initiatives has been profoundly inspiring.",
        full:
            "Witnessing the immense intellectual energy of these scholars highlights why structured mentorship support is so critical. The programs do more than provide academic and professional guidance; they actively cultivate transformative networking opportunities and build vital social capital for students and scholars navigating spaces historically closed to them. For underrepresented scholars, bridging these systemic gaps turns individual potential into social transformation. I am proud to contribute to the mentorship initiative that does not just democratize access to quality higher education, but builds a global network for scholars from Bahujan communities.",
    },
];

// Fits any aspect ratio: the whole image is shown over a blurred copy of itself.
// `fill` keeps the hand-cropped look for photos prepared to fill the frame.
function VideoThumbnail({ src, alt, fill }: { src: string; alt: string; fill: boolean }) {
    const [failed, setFailed] = useState(false);
    if (failed) {
        return <div className="w-full h-full flex items-center justify-center bg-blue-900 text-white font-semibold px-4 text-center">{alt}</div>;
    }
    return (
        <>
            {!fill && <img src={src} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover blur-xl scale-110 opacity-60" />}
            <img src={src} alt={alt} onError={() => setFailed(true)} className={`relative w-full h-full ${fill ? "object-cover" : "object-contain"}`} />
        </>
    );
}

export default function TestimonialGallery({ mode = "full" }: TestimonialGalleryProps) {
    const sectionRef = useRef<HTMLElement>(null);
    const [expandedTestimonials, setExpandedTestimonials] = useState<Set<string>>(new Set());
    const [testimonialVideos, setTestimonialVideos] = useState<TestimonialVideo[]>([]);
    const [loadingVideos, setLoadingVideos] = useState(false);
    const [showAllTestimonials, setShowAllTestimonials] = useState(false);
    const [showAllWebinars, setShowAllWebinars] = useState(false);
    const [playingVideo, setPlayingVideo] = useState<string | null>(null);
    const [shouldFetch, setShouldFetch] = useState(false);

    // 🚀 PERFORMANCE: Only fetch when section becomes visible (Intersection Observer)
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setShouldFetch(true);
                    // Stop observing after we've triggered the fetch
                    if (sectionRef.current) {
                        observer.unobserve(sectionRef.current);
                    }
                }
            },
            { threshold: 0.1 } // Trigger when 10% of section is visible
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, []);

    // ✅ Only fetch when shouldFetch is true (section is visible)
    useEffect(() => {
        if (!shouldFetch) return;

        const fetchVideos = async () => {
            setLoadingVideos(true);
            try {
                const url = `https://${projectId}.supabase.co/functions/v1/make-server-929e102c/testimonial-videos`;

                const response = await fetch(url, {
                    headers: {
                        Authorization: `Bearer ${publicAnonKey}`,
                    },
                });

                if (response.status === 404) {
                    setLoadingVideos(false);
                    return;
                }

                const data = await response.json();

                if (response.ok && data.success) {
                    setTestimonialVideos(data.videos || []);
                }
            } catch (error) {
                console.error("💥 Error loading testimonial videos:", error);
            } finally {
                setLoadingVideos(false);
            }
        };

        fetchVideos();
    }, [shouldFetch]);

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
        <section ref={sectionRef} id="testimonials" className="py-10 lg:py-12 from-slate-50 to-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-8">
                    
                </div>

                <div className="mb-12">
                    {loadingVideos ? (
                        <div className="flex items-center justify-center py-8">
                            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-emerald-600"></div>
                            <span className="ml-3 text-gray-600">Loading testimonial videos...</span>
                        </div>
                    ) : testimonialVideos.length > 0 ? (
                        <div className="flex flex-wrap justify-center gap-6">
                            {testimonialVideos.map((video) => {
                                const fileNameWithoutExt = video.name.replace(/\.[^/.]+$/, "");
                                const cleanedName = fileNameWithoutExt
                                    .replace(/_/g, " ")
                                    .replace(/-/g, " ")
                                    .trim()
                                    .split(" ")
                                    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
                                    .join(" ");

                                let displayName = cleanedName || "Mentee";
                                let photoSrc = null;
                                let role = "Mentee";
                                const fileName = video.name.toLowerCase();

                                if (fileName.includes("akanksha") || fileName.includes("akansha")) {
                                    displayName = "Akansha Tanwar";
                                    photoSrc = akanshaPhoto;
                                    role = "Mentee";
                                } else if (fileName.includes("tasnim") || fileName.includes("my movie")) {
                                    displayName = "Tasnim Bharmal";
                                    photoSrc = tasnimPhoto;
                                    role = "Mentee";
                                } else if (fileName.includes("pradyumna")) {
                                    displayName = "Pradyumna Kumar Siddharth";
                                    photoSrc = pradyumnaPhoto;
                                    role = "Mentee";
                                } else if (fileName.includes("suraj")) {
                                    displayName = "Suraj Kumar";
                                    photoSrc = surajPhoto;
                                    role = "Mentee";
                                } else if (fileName.includes("shubham")) {
                                    displayName = "Shubham";
                                    photoSrc = shubhamPhoto;
                                    role = "Mentee";
                                } else if (fileName.includes("umesh")) {
                                    displayName = "Umesh";
                                    photoSrc = umeshPhoto;
                                    role = "Mentee";
                                } else if (fileName.includes("arti") || fileName.includes("tamang")) {
                                    displayName = "Arti Tamang";
                                    photoSrc = artiPhoto;
                                    role = "Mentee";
                                }

                                return (
                                    <div key={video.id} className="rounded-2xl shadow-sm border p-5 transition-all hover:shadow-md bg-white border-gray-100 w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] max-w-sm">
                                        <div className="relative rounded-xl overflow-hidden bg-gray-900 mb-3 cursor-pointer group" style={{ aspectRatio: "16/9" }} onClick={() => setPlayingVideo(video.id)}>
                                            {playingVideo === video.id ? (
                                                <iframe src={video.embedUrl} className="w-full h-full" allow="autoplay" allowFullScreen></iframe>
                                            ) : (
                                                <>
                                                    <VideoThumbnail
                                                        src={photoSrc || `https://drive.google.com/thumbnail?id=${video.id}&sz=w640`}
                                                        alt={displayName}
                                                        fill={displayName === "Akansha Tanwar" || displayName === "Tasnim Bharmal"}
                                                    />
                                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-all"></div>
                                                    <div className="absolute inset-0 flex items-center justify-center">
                                                        <div className="w-16 h-16 rounded-full bg-red-600 group-hover:bg-red-700 flex items-center justify-center shadow-xl transition-all group-hover:scale-110">
                                                            <Play className="w-7 h-7 text-white fill-white ml-1" />
                                                        </div>
                                                    </div>
                                                </>
                                            )}
                                        </div>

                                        <div className="flex items-start gap-3 mb-2.5">
                                            <div className="relative w-12 h-12 flex-shrink-0">
                                                {photoSrc ? (
                                                    <img src={photoSrc} alt={displayName} className="w-full h-full rounded-full object-cover border-2 border-green-200" />
                                                ) : (
                                                    <div className="w-full h-full rounded-full bg-gradient-to-br from-emerald-700 to-emerald-900 flex items-center justify-center text-white font-bold text-sm border-2 border-emerald-200">
                                                        {displayName.split(" ").map((n) => n[0]).join("")}
                                                    </div>
                                                )}
                                                <div className="absolute -bottom-1 -right-1 bg-red-600 rounded-full p-1">
                                                    <Play className="w-2 h-2 text-white fill-white" />
                                                </div>
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <h3 className="font-bold text-base text-gray-900 mb-0.5 truncate">{displayName}</h3>
                                                <p className="text-xs text-gray-600 mb-0.5">{role}</p>
                                                {video.duration && <p className="text-xs text-gray-500">⏱ {video.duration}</p>}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="text-center py-8 text-gray-500">
                            <p>No video testimonials available at the moment.</p>
                        </div>
                    )}
                </div>

                {mode === "home" && (
                    <div className="text-center">
                        <Link
                            to="/testimonials#text-testimonials"
                            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-700 to-emerald-800 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-900/10 transition hover:from-emerald-800 hover:to-emerald-900"
                        >
                            Read More Testimonials
                            <ChevronDown className="h-4 w-4" />
                        </Link>
                    </div>
                )}

                {mode === "full" && (
                    <>
                        <div id="text-testimonials" className="mb-8">
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {studentTestimonials
                                    .slice(0, showAllTestimonials ? studentTestimonials.length : 3)
                                    .map((t) => {
                                        const isRed = t.variant === "red";
                                        return (
                                            <div key={t.id} className={`${isRed ? "bg-gradient-to-br from-red-50/40 to-rose-50/40 border-red-100/50" : "bg-white border-gray-100"} rounded-2xl shadow-sm border p-5 sm:p-6 hover:shadow-md transition-all`}>
                                                <div className="flex items-start gap-4 mb-4">
                                                    <img src={t.photo} alt={t.name} className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover flex-shrink-0 border-2 ${isRed ? "border-red-200" : "border-green-200"}`} />
                                                    <div className="flex-1">
                                                        <h3 className="font-bold text-base sm:text-lg text-gray-900 mb-0.5">{t.name}</h3>
                                                        <p className="text-[13px] text-gray-600">{t.role}</p>
                                                    </div>
                                                    <Quote className={`w-7 h-7 ${isRed ? "text-red-700" : "text-green-600"} opacity-20 flex-shrink-0 hidden sm:block`} />
                                                </div>
                                                <div className="mb-4">
                                                    <p className="text-gray-700 text-[14px] leading-relaxed italic">
                                                        {t.preview}{" "}
                                                        <button onClick={() => toggleTestimonial(t.id)} className={`inline-flex items-center gap-1 ${isRed ? "text-red-800 hover:text-red-900" : "text-green-700 hover:text-green-800"} font-semibold text-[13px] transition-colors`}>
                                                            {expandedTestimonials.has(t.id) ? <><ChevronUp className="w-3.5 h-3.5" />Read Less</> : <><ChevronDown className="w-3.5 h-3.5" />Read Full Story</>}
                                                        </button>
                                                    </p>
                                                </div>
                                                {expandedTestimonials.has(t.id) && (
                                                    <div className="mb-4 pt-4 border-t border-gray-200">
                                                        <div className="prose prose-gray max-w-none">
                                                            <p className="text-gray-700 leading-relaxed mb-3 text-[14px]" style={{ lineHeight: "1.7" }}>{t.full}</p>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        );
                                    })}
                            </div>

                            {studentTestimonials.length > 3 && (
                                <div className="text-center mt-8 mb-8">
                                    <button onClick={() => setShowAllTestimonials(!showAllTestimonials)} className="px-8 py-3 bg-gradient-to-r from-emerald-700 to-emerald-800 hover:from-emerald-800 hover:to-emerald-900 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
                                        {showAllTestimonials ? "See Less Testimonials" : "Read More Testimonials"}
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Webinar Testimonials */}
                        <div id="webinar-testimonials" className="mb-12">
                            <div className="text-center mb-6"><h3 className="font-bold text-gray-900 mb-2 text-[22px]">Testimonials for Webinars</h3></div>

                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
                                {webinarTestimonials
                                    .slice(0, showAllWebinars ? webinarTestimonials.length : 3)
                                    .map((t) => {
                                        const color = webinarColors[t.color];
                                        return (
                                            <div key={t.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sm:p-6 hover:shadow-md transition-all">
                                                <div className="flex items-start gap-4 mb-4">
                                                    <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0 border-2 ${color.avatar}`}>{t.initials}</div>
                                                    <div className="flex-1">
                                                        <h3 className="font-bold text-base sm:text-lg text-gray-900 mb-0.5">{t.name}</h3>
                                                        <p className="text-[13px] text-gray-600">{t.role}</p>
                                                    </div>
                                                    <Quote className={`w-7 h-7 ${color.quote} opacity-20 flex-shrink-0 hidden sm:block`} />
                                                </div>
                                                <div className="mb-4">
                                                    <p className="text-gray-700 text-[14px] leading-relaxed italic">
                                                        {t.preview}{" "}
                                                        <button onClick={() => toggleTestimonial(t.id)} className="inline-flex items-center gap-1 text-emerald-700 hover:text-emerald-800 font-semibold text-[13px] transition-colors">
                                                            {expandedTestimonials.has(t.id) ? <><ChevronUp className="w-3.5 h-3.5" />Read Less</> : <><ChevronDown className="w-3.5 h-3.5" />Read Full Story</>}
                                                        </button>
                                                    </p>
                                                </div>
                                                {expandedTestimonials.has(t.id) && (
                                                    <div className="mb-4 pt-4 border-t border-gray-200">
                                                        <div className="prose prose-gray max-w-none">
                                                            <p className="text-gray-700 leading-relaxed mb-3 text-[14px]" style={{ lineHeight: "1.7" }}>{t.full}</p>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        );
                                    })}
                            </div>

                            {webinarTestimonials.length > 3 && (
                                <div className="text-center mt-6 mb-6">
                                    <button onClick={() => setShowAllWebinars(!showAllWebinars)} className="px-8 py-3 bg-gradient-to-r from-emerald-700 to-emerald-800 hover:from-emerald-800 hover:to-emerald-900 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
                                        {showAllWebinars ? "See Less Testimonials" : "Read More Testimonials"}
                                    </button>
                                </div>
                            )}
                        </div>
                    </>
                )}
            </div>
        </section>
    );
}