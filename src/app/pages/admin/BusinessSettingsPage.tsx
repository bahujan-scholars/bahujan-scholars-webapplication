import { AdminLayout } from '@/app/components/AdminLayout';
import { useState } from 'react';
import {
  Palette, Type, MousePointer, FileText, Video, Image,
  Upload, Save, Info, Globe, Mail, Users, Shield,
  Menu, ChevronDown, ChevronRight, Eye, Edit3, Trash2,
  Plus, Check, AlertCircle, Link as LinkIcon, Settings,
  Layout, Youtube, Calendar, Phone, MapPin, Clock
} from 'lucide-react';

type TabType = 'design' | 'pages' | 'media' | 'navigation';

interface PageContent {
  id: string;
  title: string;
  sections: {
    id: string;
    heading: string;
    content: string;
  }[];
}

interface MediaItem {
  id: string;
  type: 'youtube' | 'recording' | 'image';
  title: string;
  url: string;
  thumbnail?: string;
  uploadDate: string;
}

export default function BusinessSettingsPage() {
  const [activeTab, setActiveTab] = useState<TabType>('design');
  const [toastMessage, setToastMessage] = useState('');
  const [expandedSection, setExpandedSection] = useState<string>('colors');

  // Design System States
  const [primaryColor, setPrimaryColor] = useState('#1e40af');
  const [secondaryColor, setSecondaryColor] = useState('#7c2d12');
  const [accentColor, setAccentColor] = useState('#0891b2');
  const [headingFont, setHeadingFont] = useState('Inter');
  const [bodyFont, setBodyFont] = useState('Inter');
  const [buttonStyle, setButtonStyle] = useState('rounded');
  const [buttonSize, setButtonSize] = useState('medium');

  // Page Content States
  const [selectedPage, setSelectedPage] = useState<string>('home');
  const [pageContent, setPageContent] = useState<Record<string, PageContent>>({
    home: {
      id: 'home',
      title: 'Homepage',
      sections: [
        { id: '1', heading: 'Hero Section', content: 'Empowering Bahujan scholars globally through mentorship and opportunity.' },
        { id: '2', heading: 'Mission Statement', content: 'Our mission is to support marginalized communities in accessing graduate education worldwide.' },
      ]
    },
    about: {
      id: 'about',
      title: 'About Us',
      sections: [
        { id: '1', heading: 'Our Story', content: 'Bahujan Scholars was founded to bridge the opportunity gap in higher education.' },
        { id: '2', heading: 'Our Vision', content: 'A world where every talented student has access to mentorship and educational opportunities.' },
      ]
    },
    team: {
      id: 'team',
      title: 'Team Page',
      sections: [
        { id: '1', heading: 'Leadership', content: 'Meet our dedicated team working to empower scholars.' },
      ]
    },
    contact: {
      id: 'contact',
      title: 'Contact Page',
      sections: [
        { id: '1', heading: 'Contact Information', content: 'Email: info@bahujanscholars.org\nPhone: +1 (555) 123-4567' },
        { id: '2', heading: 'Office Address', content: '123 Education Lane\nSan Francisco, CA 94102' },
      ]
    },
    privacy: {
      id: 'privacy',
      title: 'Privacy Policy',
      sections: [
        { id: '1', heading: 'Data Collection', content: 'We collect information necessary to provide mentorship services.' },
        { id: '2', heading: 'Data Usage', content: 'Your data is used solely for platform functionality and program improvement.' },
      ]
    },
    terms: {
      id: 'terms',
      title: 'Terms of Service',
      sections: [
        { id: '1', heading: 'User Responsibilities', content: 'Users must maintain respectful communication and adhere to program guidelines.' },
      ]
    },
  });

  // Media Library States
  const [mediaItems, setMediaItems] = useState<MediaItem[]>([
    {
      id: '1',
      type: 'youtube',
      title: 'Welcome to Bahujan Scholars',
      url: 'https://youtube.com/watch?v=example1',
      thumbnail: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400',
      uploadDate: '2026-01-15'
    },
    {
      id: '2',
      type: 'recording',
      title: 'Group Mentoring Session - January 2026',
      url: 'https://example.com/recording1',
      thumbnail: 'https://images.unsplash.com/photo-1551818255-e6e10975bc17?w=400',
      uploadDate: '2026-01-20'
    },
  ]);

  // Navigation States
  const [navItems, setNavItems] = useState([
    { id: '1', label: 'Home', path: '/', visible: true },
    { id: '2', label: 'About', path: '/about', visible: true },
    { id: '3', label: 'Programs', path: '/programs', visible: true },
    { id: '4', label: 'Opportunities', path: '/opportunities', visible: true },
    { id: '5', label: 'Team', path: '/team', visible: true },
    { id: '6', label: 'Contact', path: '/contact', visible: true },
  ]);

  const [footerContent, setFooterContent] = useState({
    description: 'Empowering Bahujan scholars globally through mentorship and educational opportunities.',
    email: 'info@bahujanscholars.org',
    phone: '+1 (555) 123-4567',
    address: '123 Education Lane, San Francisco, CA 94102',
    socialLinks: {
      twitter: 'https://twitter.com/bahujanscholars',
      linkedin: 'https://linkedin.com/company/bahujanscholars',
      facebook: 'https://facebook.com/bahujanscholars',
    }
  });

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleSaveDesign = () => {
    showToast('✅ Design settings saved successfully');
  };

  const handleSavePage = () => {
    showToast('✅ Page content saved successfully');
  };

  const handleSaveMedia = () => {
    showToast('✅ Media library updated');
  };

  const handleSaveNavigation = () => {
    showToast('✅ Navigation settings saved');
  };

  const handleAddSection = (pageId: string) => {
    const newSection = {
      id: Date.now().toString(),
      heading: 'New Section',
      content: 'Enter your content here...'
    };
    setPageContent(prev => ({
      ...prev,
      [pageId]: {
        ...prev[pageId],
        sections: [...prev[pageId].sections, newSection]
      }
    }));
  };

  const handleUpdateSection = (pageId: string, sectionId: string, field: 'heading' | 'content', value: string) => {
    setPageContent(prev => ({
      ...prev,
      [pageId]: {
        ...prev[pageId],
        sections: prev[pageId].sections.map(section =>
          section.id === sectionId ? { ...section, [field]: value } : section
        )
      }
    }));
  };

  const handleDeleteSection = (pageId: string, sectionId: string) => {
    setPageContent(prev => ({
      ...prev,
      [pageId]: {
        ...prev[pageId],
        sections: prev[pageId].sections.filter(section => section.id !== sectionId)
      }
    }));
  };

  const handleAddMedia = () => {
    // In real implementation, this would open a file upload dialog
    showToast('📤 Upload functionality would be implemented here');
  };

  const handleDeleteMedia = (id: string) => {
    setMediaItems(prev => prev.filter(item => item.id !== id));
    showToast('🗑️ Media item deleted');
  };

  const tabs = [
    { id: 'design' as TabType, label: 'Design System', icon: Palette },
    { id: 'pages' as TabType, label: 'Website Pages', icon: FileText },
    { id: 'media' as TabType, label: 'Media Library', icon: Video },
    { id: 'navigation' as TabType, label: 'Navigation & Footer', icon: Menu },
  ];

  const pages = [
    { id: 'home', label: 'Homepage', icon: Globe },
    { id: 'about', label: 'About Us', icon: Info },
    { id: 'team', label: 'Team', icon: Users },
    { id: 'contact', label: 'Contact', icon: Mail },
    { id: 'privacy', label: 'Privacy Policy', icon: Shield },
    { id: 'terms', label: 'Terms of Service', icon: FileText },
  ];

  return (
    <AdminLayout>
      <div className="p-6 max-w-[1600px] mx-auto">
        {/* Toast */}
        {toastMessage && (
          <div className="fixed top-4 right-4 z-50 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 animate-fade-in">
            <Check className="w-5 h-5" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Business Settings</h1>
          <p className="text-gray-600">Manage design system, website content, media library, and navigation</p>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl border border-gray-200 mb-6">
          <div className="flex border-b border-gray-200 overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-4 font-semibold text-sm whitespace-nowrap transition-colors flex items-center gap-2 ${
                    activeTab === tab.id
                      ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/50'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content */}
        <div className="space-y-6">
          {/* TAB 1: Design System */}
          {activeTab === 'design' && (
            <div className="space-y-6">
              {/* Info Banner */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start gap-3">
                <Info className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-blue-900">
                  Configure your platform's visual identity. Changes will apply across all pages and components.
                </p>
              </div>

              {/* Color System */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <button
                  onClick={() => setExpandedSection(expandedSection === 'colors' ? '' : 'colors')}
                  className="flex items-center justify-between w-full mb-4"
                >
                  <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                    <Palette className="w-5 h-5 text-blue-600" />
                    Color System
                  </h3>
                  {expandedSection === 'colors' ? <ChevronDown className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                </button>

                {expandedSection === 'colors' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {/* Primary Color */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Primary Color (Blue)</label>
                        <div className="flex items-center gap-3">
                          <input
                            type="color"
                            value={primaryColor}
                            onChange={(e) => setPrimaryColor(e.target.value)}
                            className="w-16 h-16 rounded-lg border-2 border-gray-300 cursor-pointer"
                          />
                          <div className="flex-1">
                            <input
                              type="text"
                              value={primaryColor}
                              onChange={(e) => setPrimaryColor(e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg font-mono text-sm"
                            />
                            <p className="text-xs text-gray-500 mt-1">Used for headers, buttons, links</p>
                          </div>
                        </div>
                      </div>

                      {/* Secondary Color */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Secondary Color (Maroon)</label>
                        <div className="flex items-center gap-3">
                          <input
                            type="color"
                            value={secondaryColor}
                            onChange={(e) => setSecondaryColor(e.target.value)}
                            className="w-16 h-16 rounded-lg border-2 border-gray-300 cursor-pointer"
                          />
                          <div className="flex-1">
                            <input
                              type="text"
                              value={secondaryColor}
                              onChange={(e) => setSecondaryColor(e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg font-mono text-sm"
                            />
                            <p className="text-xs text-gray-500 mt-1">Used for accents, highlights</p>
                          </div>
                        </div>
                      </div>

                      {/* Accent Color */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Accent Color (Teal)</label>
                        <div className="flex items-center gap-3">
                          <input
                            type="color"
                            value={accentColor}
                            onChange={(e) => setAccentColor(e.target.value)}
                            className="w-16 h-16 rounded-lg border-2 border-gray-300 cursor-pointer"
                          />
                          <div className="flex-1">
                            <input
                              type="text"
                              value={accentColor}
                              onChange={(e) => setAccentColor(e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg font-mono text-sm"
                            />
                            <p className="text-xs text-gray-500 mt-1">Used for CTAs, badges</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Color Preview */}
                    <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                      <p className="text-sm font-semibold text-gray-700 mb-3">Preview</p>
                      <div className="flex gap-3">
                        <button style={{ backgroundColor: primaryColor }} className="px-4 py-2 text-white rounded-lg font-semibold">
                          Primary Button
                        </button>
                        <button style={{ backgroundColor: secondaryColor }} className="px-4 py-2 text-white rounded-lg font-semibold">
                          Secondary Button
                        </button>
                        <button style={{ backgroundColor: accentColor }} className="px-4 py-2 text-white rounded-lg font-semibold">
                          Accent Button
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Typography */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <button
                  onClick={() => setExpandedSection(expandedSection === 'typography' ? '' : 'typography')}
                  className="flex items-center justify-between w-full mb-4"
                >
                  <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                    <Type className="w-5 h-5 text-blue-600" />
                    Typography
                  </h3>
                  {expandedSection === 'typography' ? <ChevronDown className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                </button>

                {expandedSection === 'typography' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Heading Font */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Heading Font</label>
                        <select
                          value={headingFont}
                          onChange={(e) => setHeadingFont(e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white text-gray-900"
                        >
                          <option value="Inter">Inter</option>
                          <option value="Poppins">Poppins</option>
                          <option value="Montserrat">Montserrat</option>
                          <option value="Roboto">Roboto</option>
                          <option value="Lato">Lato</option>
                          <option value="Open Sans">Open Sans</option>
                        </select>
                      </div>

                      {/* Body Font */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Body Font</label>
                        <select
                          value={bodyFont}
                          onChange={(e) => setBodyFont(e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white text-gray-900"
                        >
                          <option value="Inter">Inter</option>
                          <option value="Poppins">Poppins</option>
                          <option value="Roboto">Roboto</option>
                          <option value="Lato">Lato</option>
                          <option value="Open Sans">Open Sans</option>
                          <option value="Source Sans Pro">Source Sans Pro</option>
                        </select>
                      </div>
                    </div>

                    {/* Typography Preview */}
                    <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                      <p className="text-sm font-semibold text-gray-700 mb-3">Preview</p>
                      <div className="space-y-2">
                        <h1 style={{ fontFamily: headingFont }} className="text-3xl font-bold text-gray-900">
                          Heading 1 - {headingFont}
                        </h1>
                        <h2 style={{ fontFamily: headingFont }} className="text-2xl font-bold text-gray-900">
                          Heading 2 - {headingFont}
                        </h2>
                        <p style={{ fontFamily: bodyFont }} className="text-base text-gray-700">
                          Body text - {bodyFont}. This is how your content will appear across the platform.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Button Styles */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <button
                  onClick={() => setExpandedSection(expandedSection === 'buttons' ? '' : 'buttons')}
                  className="flex items-center justify-between w-full mb-4"
                >
                  <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                    <MousePointer className="w-5 h-5 text-blue-600" />
                    Button Styles
                  </h3>
                  {expandedSection === 'buttons' ? <ChevronDown className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                </button>

                {expandedSection === 'buttons' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Button Style */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Button Style</label>
                        <select
                          value={buttonStyle}
                          onChange={(e) => setButtonStyle(e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white text-gray-900"
                        >
                          <option value="rounded">Rounded (8px)</option>
                          <option value="squared">Squared (0px)</option>
                          <option value="pill">Pill (full rounded)</option>
                          <option value="slight">Slight Rounded (4px)</option>
                        </select>
                      </div>

                      {/* Button Size */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Default Button Size</label>
                        <select
                          value={buttonSize}
                          onChange={(e) => setButtonSize(e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white text-gray-900"
                        >
                          <option value="small">Small (py-2 px-4)</option>
                          <option value="medium">Medium (py-3 px-6)</option>
                          <option value="large">Large (py-4 px-8)</option>
                        </select>
                      </div>
                    </div>

                    {/* Button Preview */}
                    <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                      <p className="text-sm font-semibold text-gray-700 mb-3">Preview</p>
                      <div className="flex gap-3 flex-wrap">
                        <button 
                          className={`bg-blue-600 text-white font-semibold ${
                            buttonStyle === 'rounded' ? 'rounded-lg' :
                            buttonStyle === 'squared' ? 'rounded-none' :
                            buttonStyle === 'pill' ? 'rounded-full' : 'rounded'
                          } ${
                            buttonSize === 'small' ? 'py-2 px-4 text-sm' :
                            buttonSize === 'medium' ? 'py-3 px-6' : 'py-4 px-8 text-lg'
                          }`}
                        >
                          Primary Button
                        </button>
                        <button 
                          className={`border-2 border-blue-600 text-blue-600 font-semibold ${
                            buttonStyle === 'rounded' ? 'rounded-lg' :
                            buttonStyle === 'squared' ? 'rounded-none' :
                            buttonStyle === 'pill' ? 'rounded-full' : 'rounded'
                          } ${
                            buttonSize === 'small' ? 'py-2 px-4 text-sm' :
                            buttonSize === 'medium' ? 'py-3 px-6' : 'py-4 px-8 text-lg'
                          }`}
                        >
                          Secondary Button
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Save Button */}
              <div className="flex items-center justify-between p-6 bg-gray-50 border border-gray-200 rounded-xl">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <AlertCircle className="w-4 h-4" />
                  <span>Changes will apply across the entire platform</span>
                </div>
                <button
                  onClick={handleSaveDesign}
                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-lg hover:from-blue-700 hover:to-teal-700 font-bold flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  Save Design Settings
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: Website Pages */}
          {activeTab === 'pages' && (
            <div className="grid grid-cols-12 gap-6">
              {/* Page Selector Sidebar */}
              <div className="col-span-12 lg:col-span-3">
                <div className="bg-white rounded-xl border border-gray-200 p-4">
                  <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider mb-3">Select Page</h3>
                  <div className="space-y-1">
                    {pages.map((page) => {
                      const Icon = page.icon;
                      return (
                        <button
                          key={page.id}
                          onClick={() => setSelectedPage(page.id)}
                          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                            selectedPage === page.id
                              ? 'bg-blue-50 text-blue-700 font-semibold'
                              : 'text-gray-700 hover:bg-gray-50'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                          <span className="text-sm">{page.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Page Editor */}
              <div className="col-span-12 lg:col-span-9">
                <div className="bg-white rounded-xl border border-gray-200 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">{pageContent[selectedPage]?.title}</h2>
                      <p className="text-sm text-gray-600 mt-1">Edit content sections for this page</p>
                    </div>
                    <button
                      onClick={() => handleAddSection(selectedPage)}
                      className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold text-sm"
                    >
                      <Plus className="w-4 h-4" />
                      Add Section
                    </button>
                  </div>

                  {/* Sections */}
                  <div className="space-y-4">
                    {pageContent[selectedPage]?.sections.map((section, index) => (
                      <div key={section.id} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-xs font-bold text-gray-500 uppercase">Section {index + 1}</span>
                          <button
                            onClick={() => handleDeleteSection(selectedPage, section.id)}
                            className="text-red-600 hover:text-red-700 p-1"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        
                        {/* Heading Input */}
                        <div className="mb-3">
                          <label className="block text-sm font-semibold text-gray-700 mb-1">Section Heading</label>
                          <input
                            type="text"
                            value={section.heading}
                            onChange={(e) => handleUpdateSection(selectedPage, section.id, 'heading', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 font-semibold"
                            placeholder="Enter section heading..."
                          />
                        </div>

                        {/* Content Textarea */}
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-1">Section Content</label>
                          <textarea
                            value={section.content}
                            onChange={(e) => handleUpdateSection(selectedPage, section.id, 'content', e.target.value)}
                            rows={4}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-900 resize-none"
                            placeholder="Enter section content..."
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Save Button */}
                  <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-200">
                    <p className="text-sm text-gray-600">
                      <Eye className="w-4 h-4 inline mr-1" />
                      Changes will be visible immediately on the live site
                    </p>
                    <button
                      onClick={handleSavePage}
                      className="px-6 py-3 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-lg hover:from-blue-700 hover:to-teal-700 font-bold flex items-center gap-2"
                    >
                      <Save className="w-4 h-4" />
                      Save Page Content
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: Media Library */}
          {activeTab === 'media' && (
            <div className="space-y-6">
              {/* Upload Section */}
              <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl border border-purple-200 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">Upload Media</h3>
                    <p className="text-sm text-gray-600">Add YouTube videos, event recordings, or images</p>
                  </div>
                  <button
                    onClick={handleAddMedia}
                    className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 font-bold"
                  >
                    <Upload className="w-4 h-4" />
                    Upload New Media
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-white rounded-lg p-4 border-2 border-dashed border-gray-300 hover:border-purple-400 cursor-pointer transition-colors">
                    <Youtube className="w-8 h-8 text-red-600 mx-auto mb-2" />
                    <p className="text-sm font-semibold text-center text-gray-700">YouTube Video</p>
                    <p className="text-xs text-center text-gray-500">Paste URL</p>
                  </div>
                  <div className="bg-white rounded-lg p-4 border-2 border-dashed border-gray-300 hover:border-blue-400 cursor-pointer transition-colors">
                    <Video className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <p className="text-sm font-semibold text-center text-gray-700">Event Recording</p>
                    <p className="text-xs text-center text-gray-500">Upload MP4/WebM</p>
                  </div>
                  <div className="bg-white rounded-lg p-4 border-2 border-dashed border-gray-300 hover:border-green-400 cursor-pointer transition-colors">
                    <Image className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <p className="text-sm font-semibold text-center text-gray-700">Images</p>
                    <p className="text-xs text-center text-gray-500">Upload JPG/PNG</p>
                  </div>
                </div>
              </div>

              {/* Media Grid */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Media Library</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {mediaItems.map((item) => (
                    <div key={item.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                      {/* Thumbnail */}
                      <div className="relative h-40 bg-gray-100">
                        {item.thumbnail && (
                          <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover" />
                        )}
                        <div className="absolute top-2 right-2">
                          <span className={`px-2 py-1 rounded text-xs font-bold text-white ${
                            item.type === 'youtube' ? 'bg-red-600' :
                            item.type === 'recording' ? 'bg-blue-600' : 'bg-green-600'
                          }`}>
                            {item.type === 'youtube' ? 'YouTube' : item.type === 'recording' ? 'Recording' : 'Image'}
                          </span>
                        </div>
                      </div>

                      {/* Info */}
                      <div className="p-4">
                        <h4 className="font-semibold text-gray-900 text-sm mb-1 truncate">{item.title}</h4>
                        <p className="text-xs text-gray-500 mb-3">
                          <Clock className="w-3 h-3 inline mr-1" />
                          {new Date(item.uploadDate).toLocaleDateString()}
                        </p>
                        
                        {/* Actions */}
                        <div className="flex gap-2">
                          <button className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-blue-50 text-blue-700 rounded text-xs font-semibold hover:bg-blue-100">
                            <Eye className="w-3 h-3" />
                            View
                          </button>
                          <button className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-gray-50 text-gray-700 rounded text-xs font-semibold hover:bg-gray-100">
                            <Edit3 className="w-3 h-3" />
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteMedia(item.id)}
                            className="px-3 py-2 bg-red-50 text-red-700 rounded text-xs font-semibold hover:bg-red-100"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: Navigation & Footer */}
          {activeTab === 'navigation' && (
            <div className="space-y-6">
              {/* Navigation Menu */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Menu className="w-5 h-5 text-blue-600" />
                  Main Navigation Menu
                </h3>
                <p className="text-sm text-gray-600 mb-4">Configure your website's main navigation links</p>

                <div className="space-y-2">
                  {navItems.map((item) => (
                    <div key={item.id} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg bg-gray-50">
                      <Menu className="w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        value={item.label}
                        onChange={(e) => {
                          setNavItems(prev => prev.map(navItem =>
                            navItem.id === item.id ? { ...navItem, label: e.target.value } : navItem
                          ));
                        }}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded font-semibold text-sm"
                      />
                      <input
                        type="text"
                        value={item.path}
                        onChange={(e) => {
                          setNavItems(prev => prev.map(navItem =>
                            navItem.id === item.id ? { ...navItem, path: e.target.value } : navItem
                          ));
                        }}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded font-mono text-sm"
                        placeholder="/path"
                      />
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={item.visible}
                          onChange={(e) => {
                            setNavItems(prev => prev.map(navItem =>
                              navItem.id === item.id ? { ...navItem, visible: e.target.checked } : navItem
                            ));
                          }}
                          className="w-4 h-4"
                        />
                        <span className="text-sm text-gray-600">Visible</span>
                      </label>
                      <button className="p-2 text-red-600 hover:bg-red-50 rounded">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                <button className="mt-4 flex items-center gap-2 px-4 py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-400 hover:text-blue-600 font-semibold w-full justify-center">
                  <Plus className="w-4 h-4" />
                  Add Navigation Item
                </button>
              </div>

              {/* Footer Content */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Layout className="w-5 h-5 text-blue-600" />
                  Footer Content
                </h3>
                <p className="text-sm text-gray-600 mb-4">Configure your website footer information</p>

                <div className="space-y-4">
                  {/* Description */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Footer Description</label>
                    <textarea
                      value={footerContent.description}
                      onChange={(e) => setFooterContent(prev => ({ ...prev, description: e.target.value }))}
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg resize-none"
                    />
                  </div>

                  {/* Contact Info */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        <Mail className="w-4 h-4 inline mr-1" />
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={footerContent.email}
                        onChange={(e) => setFooterContent(prev => ({ ...prev, email: e.target.value }))}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        <Phone className="w-4 h-4 inline mr-1" />
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={footerContent.phone}
                        onChange={(e) => setFooterContent(prev => ({ ...prev, phone: e.target.value }))}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      <MapPin className="w-4 h-4 inline mr-1" />
                      Office Address
                    </label>
                    <input
                      type="text"
                      value={footerContent.address}
                      onChange={(e) => setFooterContent(prev => ({ ...prev, address: e.target.value }))}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>

                  {/* Social Links */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Social Media Links</label>
                    <div className="space-y-2">
                      <input
                        type="url"
                        value={footerContent.socialLinks.twitter}
                        onChange={(e) => setFooterContent(prev => ({
                          ...prev,
                          socialLinks: { ...prev.socialLinks, twitter: e.target.value }
                        }))}
                        placeholder="Twitter URL"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                      />
                      <input
                        type="url"
                        value={footerContent.socialLinks.linkedin}
                        onChange={(e) => setFooterContent(prev => ({
                          ...prev,
                          socialLinks: { ...prev.socialLinks, linkedin: e.target.value }
                        }))}
                        placeholder="LinkedIn URL"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                      />
                      <input
                        type="url"
                        value={footerContent.socialLinks.facebook}
                        onChange={(e) => setFooterContent(prev => ({
                          ...prev,
                          socialLinks: { ...prev.socialLinks, facebook: e.target.value }
                        }))}
                        placeholder="Facebook URL"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Save Button */}
              <div className="flex items-center justify-between p-6 bg-gray-50 border border-gray-200 rounded-xl">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <AlertCircle className="w-4 h-4" />
                  <span>Navigation and footer changes apply site-wide</span>
                </div>
                <button
                  onClick={handleSaveNavigation}
                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-lg hover:from-blue-700 hover:to-teal-700 font-bold flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  Save Navigation Settings
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
