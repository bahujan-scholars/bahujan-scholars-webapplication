import { GraduationCap, Twitter, Linkedin, Mail, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <GraduationCap className="w-8 h-8 text-indigo-400" />
              <span className="text-xl font-semibold text-white">
                Bahujan Scholars
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              A nonprofit global mentorship platform committed to supporting Bahujan 
              students in accessing graduate education through guidance, community, 
              and technology.
            </p>
            {/* Social Icons */}
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-indigo-600 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-indigo-600 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-indigo-600 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-indigo-600 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="hover:text-indigo-400 transition-colors">About Us</a>
              </li>
              <li>
                <a href="#programs" className="hover:text-indigo-400 transition-colors">Programs</a>
              </li>
              <li>
                <a href="#platform" className="hover:text-indigo-400 transition-colors">Platform</a>
              </li>
              <li>
                <a href="#events" className="hover:text-indigo-400 transition-colors">Events</a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-400 transition-colors">Success Stories</a>
              </li>
            </ul>
          </div>

          {/* For Mentees */}
          <div>
            <h3 className="text-white font-semibold mb-4">For Mentees</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="hover:text-indigo-400 transition-colors">Apply Now</a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-400 transition-colors">How It Works</a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-400 transition-colors">Resources</a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-400 transition-colors">FAQs</a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-400 transition-colors">Testimonials</a>
              </li>
            </ul>
          </div>

          {/* For Mentors */}
          <div>
            <h3 className="text-white font-semibold mb-4">For Mentors</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="hover:text-indigo-400 transition-colors">Become a Mentor</a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-400 transition-colors">Mentor Guidelines</a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-400 transition-colors">Community</a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-400 transition-colors">Contact Us</a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-400 transition-colors">Support</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-400">
              © 2026 Bahujan Scholars. All rights reserved. A registered nonprofit organization.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-indigo-400 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-indigo-400 transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-indigo-400 transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
