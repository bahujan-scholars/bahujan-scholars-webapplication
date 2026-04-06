import { PublicLayout } from '@/app/components/PublicLayout';
import { Youtube, Instagram, CheckCircle2, Mail, MessageSquare, Send, X, Shield, Database, Users, Lock, FileCheck, Linkedin, Twitter } from 'lucide-react';
import { useState, FormEvent } from 'react';

interface FormData {
  name: string;
  pronouns: string;
  email: string;
  comments: string;
  agreeToPrivacyPolicy: boolean;
}

export default function ContactPage() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    pronouns: '',
    email: '',
    comments: '',
    agreeToPrivacyPolicy: false
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleChange = (field: keyof FormData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      // Get Supabase project ID and anon key from environment or use defaults
      const projectId = import.meta.env.VITE_SUPABASE_PROJECT_ID || 'etavqyrrlfmhuftuhkfg';
      const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV0YXZxeXJybGZtaHVmdHVoa2ZnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMyMjI5NzEsImV4cCI6MjA4ODc5ODk3MX0.c5uw3-0Axm61JDFhdvbFNa4pmKkhIauHoUE-U-hpC_0';
      const apiUrl = `https://${projectId}.supabase.co/functions/v1/make-server-929e102c/contact`;

      // Send email via Supabase Edge Function
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${anonKey}`,
        },
        body: JSON.stringify({
          name: formData.name,
          pronouns: formData.pronouns,
          email: formData.email,
          comments: formData.comments,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || 'Failed to send message');
      }

      // Show success message
      setIsSubmitted(true);

      // Reset form after 5 seconds
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          name: '',
          pronouns: '',
          email: '',
          comments: '',
          agreeToPrivacyPolicy: false
        });
      }, 5000);
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitError('There was an error submitting your form. Please try emailing us directly at bahujanscholars.org@gmail.com');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PublicLayout>
      {/* Hero Header */}
      <section className="relative bg-gradient-to-br from-blue-900 via-teal-800 to-blue-900 py-8 lg:py-10 overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-300 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-white/10 backdrop-blur-sm rounded-xl mb-3">
            <MessageSquare className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl lg:text-3xl font-bold text-white mb-2">
            Contact Us
          </h1>
          <p className="text-base lg:text-lg text-teal-100 max-w-2xl mx-auto">
            We welcome your questions, suggestions, and partnership inquiries.
          </p>
          {/* Decorative underline */}
          <div className="flex justify-center pt-3">
            <div className="w-20 h-1 bg-white/30 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Main Content - Two Column Layout */}
      <section className="py-10 lg:py-12 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-6 lg:gap-8">
            {/* Left Column - Contact Info & Social */}
            <div className="lg:col-span-2 space-y-4">
              {/* Contact Information Card */}
              <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6 sticky top-8">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Get in Touch
                </h2>
                
                <div className="space-y-4">
                  {/* Email */}
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-teal-50 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-teal-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1 text-sm">Email</h3>
                      <a 
                        href="mailto:bahujanscholars.org@gmail.com"
                        className="text-sm text-teal-600 hover:text-teal-700 hover:underline"
                      >
                        bahujanscholars.org@gmail.com
                      </a>
                    </div>
                  </div>

                  {/* Response Time */}
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MessageSquare className="w-5 h-5 text-blue-900" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1 text-sm">Response Time</h3>
                      <p className="text-gray-600 text-sm">
                        We aim to respond within 2–3 business days
                      </p>
                    </div>
                  </div>
                </div>

                {/* Divider */}
                <div className="my-5 border-t border-gray-200"></div>

                {/* Social Media Links */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3 text-sm">Connect With Us</h3>
                  <div className="space-y-2">
                    {/* YouTube */}
                    <a
                      href="https://www.youtube.com/@BahujanScholars-up6ek"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 p-2.5 rounded-lg hover:bg-red-50 transition-colors"
                    >
                      <div className="w-9 h-9 bg-red-100 group-hover:bg-red-200 rounded-lg flex items-center justify-center transition-colors">
                        <Youtube className="w-4 h-4 text-red-600" />
                      </div>
                      <div className="flex-1">
                        <span className="text-sm font-medium text-gray-900 group-hover:text-red-600 transition-colors">
                          YouTube
                        </span>
                        <p className="text-xs text-gray-500">@BahujanScholars-up6ek</p>
                      </div>
                    </a>

                    {/* Instagram */}
                    <a
                      href="https://www.instagram.com/bahujan_scholar"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 p-2.5 rounded-lg hover:bg-pink-50 transition-colors"
                    >
                      <div className="w-9 h-9 bg-pink-100 group-hover:bg-pink-200 rounded-lg flex items-center justify-center transition-colors">
                        <Instagram className="w-4 h-4 text-pink-600" />
                      </div>
                      <div className="flex-1">
                        <span className="text-sm font-medium text-gray-900 group-hover:text-pink-600 transition-colors">
                          Instagram
                        </span>
                        <p className="text-xs text-gray-500">@bahujan_scholar</p>
                      </div>
                    </a>

                    {/* LinkedIn */}
                    <a
                      href="https://www.linkedin.com/company/bahujanscholars/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 p-2.5 rounded-lg hover:bg-blue-50 transition-colors"
                    >
                      <div className="w-9 h-9 bg-blue-100 group-hover:bg-blue-200 rounded-lg flex items-center justify-center transition-colors">
                        <Linkedin className="w-4 h-4 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <span className="text-sm font-medium text-gray-900 group-hover:text-blue-600 transition-colors">
                          LinkedIn
                        </span>
                        <p className="text-xs text-gray-500">Bahujan Scholars</p>
                      </div>
                    </a>

                    {/* X (Twitter) */}
                    <a
                      href="https://twitter.com/BahujanSchols"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 p-2.5 rounded-lg hover:bg-sky-50 transition-colors"
                    >
                      <div className="w-9 h-9 bg-sky-100 group-hover:bg-sky-200 rounded-lg flex items-center justify-center transition-colors">
                        <Twitter className="w-4 h-4 text-sky-600" />
                      </div>
                      <div className="flex-1">
                        <span className="text-sm font-medium text-gray-900 group-hover:text-sky-600 transition-colors">
                          X (Twitter)
                        </span>
                        <p className="text-xs text-gray-500">@BahujanSchols</p>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Contact Form */}
            <div className="lg:col-span-3">
              {!isSubmitted ? (
                <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6 lg:p-7">
                  <div className="mb-6">
                    <h2 className="text-xl font-bold text-gray-900 mb-2">
                      Send us a message
                    </h2>
                    <p className="text-sm text-gray-600 mb-1">
                      Fill out the form below and we'll get back to you as soon as possible.
                    </p>
                    <p className="text-xs text-gray-500">
                      For partnership inquiries, media, or collaborations, please mention this in your message.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Name Field */}
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        className="w-full px-3.5 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all hover:border-gray-300 text-sm"
                        placeholder="Your full name"
                      />
                    </div>

                    {/* Preferred Pronouns Field */}
                    <div>
                      <label htmlFor="pronouns" className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Preferred pronouns
                      </label>
                      <input
                        id="pronouns"
                        type="text"
                        value={formData.pronouns}
                        onChange={(e) => handleChange('pronouns', e.target.value)}
                        className="w-full px-3.5 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all hover:border-gray-300 text-sm"
                        placeholder="e.g., she/her, he/him, they/them"
                      />
                    </div>

                    {/* Email Field */}
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Email <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        className="w-full px-3.5 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all hover:border-gray-300 text-sm"
                        placeholder="your@email.com"
                      />
                    </div>

                    {/* Comments/Suggestions Field */}
                    <div>
                      <label htmlFor="comments" className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Your comments or suggestions <span className="text-red-600">*</span>
                      </label>
                      <textarea
                        id="comments"
                        rows={5}
                        required
                        value={formData.comments}
                        onChange={(e) => handleChange('comments', e.target.value)}
                        className="w-full px-3.5 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all resize-none hover:border-gray-300 text-sm"
                        placeholder="Share your thoughts, questions, or feedback with us..."
                      />
                    </div>

                    {/* Privacy Policy Checkbox */}
                    <div className="flex items-start gap-2">
                      <input
                        id="agreeToPrivacyPolicy"
                        type="checkbox"
                        required
                        checked={formData.agreeToPrivacyPolicy}
                        onChange={(e) => handleChange('agreeToPrivacyPolicy', e.target.checked)}
                        className="w-4 h-4 text-teal-600 bg-gray-100 border-gray-300 rounded focus:ring-teal-500 focus:ring-2 mt-0.5"
                      />
                      <label htmlFor="agreeToPrivacyPolicy" className="text-sm text-gray-700">
                        I agree to the <a href="#" className="text-teal-600 hover:text-teal-700 hover:underline font-medium" onClick={(e) => { e.preventDefault(); setShowPrivacyModal(true); }}>Privacy Policy</a> <span className="text-red-600">*</span>
                      </label>
                    </div>

                    {/* Participation Consent Notice */}
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                      <p className="text-xs text-gray-700 leading-relaxed">
                        <strong className="font-semibold">Participation Consent:</strong> By submitting this form, you consent to Bahujan Scholars collecting and processing your information to respond to your inquiry. We respect your privacy and will not share your information with third parties.
                      </p>
                    </div>

                    {/* Error Message */}
                    {submitError && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                        <p className="text-sm text-red-800">{submitError}</p>
                      </div>
                    )}

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`w-full px-6 py-3 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white font-semibold rounded-lg shadow-lg shadow-teal-600/30 transition-all hover:shadow-xl hover:shadow-teal-600/40 flex items-center justify-center gap-2 text-sm ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      <Send className="w-4 h-4" />
                      {isSubmitting ? 'Submitting...' : 'Submit'}
                    </button>
                  </form>
                </div>
              ) : (
                /* Success Message */
                <div className="bg-white rounded-xl shadow-md border border-gray-100 p-10 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                    <CheckCircle2 className="w-8 h-8 text-green-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    Message Sent Successfully!
                  </h2>
                  <p className="text-gray-600 mb-4">
                    Thank you for contacting Bahujan Scholars. We've received your message and will respond within 2–3 business days.
                  </p>
                  <div className="inline-flex items-center gap-2 text-sm text-gray-500">
                    <Mail className="w-4 h-4" />
                    <span>For urgent inquiries, email us at:</span>
                  </div>
                  <a
                    href="mailto:bahujanscholars.org@gmail.com"
                    className="text-teal-600 hover:text-teal-700 font-semibold hover:underline"
                  >
                    bahujanscholars.org@gmail.com
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Privacy Policy Modal */}
      {showPrivacyModal && (
        <div 
          className="fixed inset-0 bg-white/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={() => setShowPrivacyModal(false)}
        >
          <div 
            className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center rounded-t-2xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-teal-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">
                  Privacy Policy
                </h2>
              </div>
              <button
                className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg p-2 transition-colors"
                onClick={() => setShowPrivacyModal(false)}
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="px-6 py-8 space-y-8">
              {/* Introduction */}
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <p className="text-sm text-gray-700 leading-relaxed">
                  At Bahujan Scholars, we are committed to protecting your privacy and handling your personal information with care and transparency. This Privacy Policy explains how we collect, use, and safeguard your data as part of our mentoring initiative.
                </p>
              </div>

              {/* Section 1: Information We Collect */}
              <div>
                <div className="flex items-start gap-3 mb-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                    <Database className="w-5 h-5 text-teal-700" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      1. Information We Collect
                    </h3>
                    <p className="text-sm text-gray-600 mb-3">
                      To facilitate our mentoring initiative, we collect the following types of information during the enrollment and application process:
                    </p>
                  </div>
                </div>

                <div className="ml-13 space-y-3">
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm mb-1">Personal Identification:</h4>
                    <ul className="list-disc list-inside text-sm text-gray-700 space-y-1 ml-2">
                      <li>Full name</li>
                      <li>Email address</li>
                      <li>Contact details</li>
                      <li>Curriculum Vitae (CV)</li>
                      <li>Headshot</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm mb-1">Academic & Professional Background:</h4>
                    <ul className="list-disc list-inside text-sm text-gray-700 space-y-1 ml-2">
                      <li>Discipline focus</li>
                      <li>Current institution</li>
                      <li>Scholarship/research area</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm mb-1">Engagement Records:</h4>
                    <ul className="list-disc list-inside text-sm text-gray-700 space-y-1 ml-2">
                      <li>Monthly feedback</li>
                      <li>Meeting frequency</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Section 2: How We Use Your Data */}
              <div>
                <div className="flex items-start gap-3 mb-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <FileCheck className="w-5 h-5 text-blue-700" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      2. How We Use Your Data
                    </h3>
                    <p className="text-sm text-gray-600 mb-3">
                      The data collected is used strictly for the following purposes:
                    </p>
                  </div>
                </div>

                <div className="ml-13 space-y-3">
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm mb-1">Strategic Matching:</h4>
                    <p className="text-sm text-gray-700">
                      To pair mentors and mentees based on academic discipline, social and professional background.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm mb-1">Program Evaluation:</h4>
                    <p className="text-sm text-gray-700">
                      To collect monthly feedback to evaluate the mentoring process and ensure the needs of both parties are met.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm mb-1">Communication:</h4>
                    <p className="text-sm text-gray-700">
                      To send announcements regarding new mentoring batches, discipline-focused programs, and program orientations.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm mb-1">Reporting & Growth:</h4>
                    <p className="text-sm text-gray-700">
                      To assess project outcomes and improve the quality of future mentoring cycles.
                    </p>
                  </div>
                </div>
              </div>

              {/* Section 3: Data Sharing and Disclosure */}
              <div>
                <div className="flex items-start gap-3 mb-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Users className="w-5 h-5 text-purple-700" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      3. Data Sharing and Disclosure
                    </h3>
                  </div>
                </div>

                <div className="ml-13 space-y-3">
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm mb-1">Mentor-Mentee Confidentiality:</h4>
                    <p className="text-sm text-gray-700">
                      Once a match is made, basic professional information is shared between the paired mentor and mentee to facilitate the relationship.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm mb-1">Third-Party Partnerships:</h4>
                    <p className="text-sm text-gray-700">
                      We collaborate with other registered non-profit organizations to sign MOUs under their banner; however, your personal data is not sold or shared for marketing purposes.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm mb-1">Legal Compliance:</h4>
                    <p className="text-sm text-gray-700">
                      We may disclose information if required by law or to protect the safety of our mentees, mentors, and members.
                    </p>
                  </div>
                </div>
              </div>

              {/* Section 4: Data Security */}
              <div>
                <div className="flex items-start gap-3 mb-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <Lock className="w-5 h-5 text-green-700" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      4. Data Security
                    </h3>
                  </div>
                </div>

                <div className="ml-13 space-y-3">
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm mb-1">Access Control:</h4>
                    <p className="text-sm text-gray-700">
                      Access to scholar data is restricted to authorized Bahujan Scholars administrators who manage the shortlisting and matching process.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm mb-1">Storage:</h4>
                    <p className="text-sm text-gray-700">
                      We utilize secure cloud-based platforms to store program data and feedback forms.
                    </p>
                  </div>
                </div>
              </div>

              {/* Section 5: Your Rights */}
              <div>
                <div className="flex items-start gap-3 mb-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Shield className="w-5 h-5 text-orange-700" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      5. Your Rights
                    </h3>
                    <p className="text-sm text-gray-600 mb-3">
                      Participants have the right to:
                    </p>
                  </div>
                </div>

                <div className="ml-13 space-y-3">
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm mb-1">Review and Update:</h4>
                    <p className="text-sm text-gray-700">
                      Request a copy of their stored data or update their professional information at any time.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm mb-1">Withdrawal:</h4>
                    <p className="text-sm text-gray-700">
                      Withdraw from the program and request the deletion of their profile from the active mentoring database.
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact Section */}
              <div className="bg-gradient-to-br from-teal-50 to-blue-50 rounded-xl border border-teal-100 p-5">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-10 h-10 bg-teal-600 rounded-lg flex items-center justify-center">
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm mb-1">
                      Questions About Privacy?
                    </h4>
                    <p className="text-sm text-gray-700 mb-2">
                      If you have questions about this Privacy Policy or how we handle your data, please contact us at:
                    </p>
                    <a 
                      href="mailto:bahujanscholars.org@gmail.com"
                      className="text-sm text-teal-600 hover:text-teal-700 font-semibold hover:underline"
                    >
                      bahujanscholars.org@gmail.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Last Updated */}
              <div className="text-center pt-2">
                <p className="text-xs text-gray-500">
                  Last updated: February 2026
                </p>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 px-6 py-4 rounded-b-2xl">
              <button
                onClick={() => setShowPrivacyModal(false)}
                className="w-full px-6 py-3 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white font-semibold rounded-xl shadow-lg transition-all"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </PublicLayout>
  );
}