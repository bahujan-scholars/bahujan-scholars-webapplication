import { DashboardLayout } from '@/app/components/DashboardLayout';
import { 
  Calendar, Download, Play, FileText, Search, Filter, ChevronDown,
  ChevronUp, Users, Clock, Building2, Sparkles, List, File,
  Video, Presentation, FileCheck, Eye, Tag, Info
} from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/app/components/ui/badge';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/app/components/ui/select';

type Resource = {
  id: number;
  type: 'slides' | 'recording' | 'document';
  name: string;
  size?: string;
  url?: string;
};

type Event = {
  id: number;
  title: string;
  date: string;
  speakers: string[];
  speakerAffiliations: string[];
  description: string;
  topic: string;
  year: string;
  attendees: number;
  resources: Resource[];
  hasAISummary?: boolean;
  hasKeyTakeaways?: boolean;
  aiSummary?: string;
  keyTakeaways?: string[];
};

export default function EventResourcesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [selectedTopic, setSelectedTopic] = useState<string>('all');
  const [selectedResourceType, setSelectedResourceType] = useState<string>('all');
  const [expandedEvents, setExpandedEvents] = useState<number[]>([]);

  const events: Event[] = [
    {
      id: 1,
      title: 'Navigating PhD Applications: Complete Workshop',
      date: '2026-01-20',
      speakers: ['Dr. Priya Sharma', 'Prof. Amit Patel'],
      speakerAffiliations: ['MIT', 'Stanford University'],
      description: 'Comprehensive workshop covering all aspects of PhD applications, from university selection to statement of purpose writing, securing recommendations, and application timeline management.',
      topic: 'Graduate School',
      year: '2026',
      attendees: 156,
      resources: [
        { id: 1, type: 'slides', name: 'PhD Application Workshop Slides.pdf', size: '4.2 MB' },
        { id: 2, type: 'recording', name: 'Full Workshop Recording', size: '850 MB' },
        { id: 3, type: 'document', name: 'Application Timeline Checklist.pdf', size: '245 KB' },
        { id: 4, type: 'document', name: 'University Research Guide.pdf', size: '1.8 MB' },
        { id: 5, type: 'document', name: 'Sample SOP Templates.docx', size: '156 KB' },
      ],
      hasAISummary: true,
      hasKeyTakeaways: true,
      aiSummary: 'This comprehensive workshop covered the complete PhD application process, emphasizing the importance of early preparation, strategic university selection, and authentic storytelling in application materials. Key discussion points included identifying research fit, crafting compelling SOPs, and building relationships with potential recommenders.',
      keyTakeaways: [
        'Start application prep at least 12 months before deadlines',
        'Research fit is more important than university rankings',
        'Your SOP should tell a cohesive story connecting past experience to future goals',
        'Build genuine relationships with recommenders early',
        'Apply to 8-12 programs with a balanced reach/match/safety distribution'
      ]
    },
    {
      id: 2,
      title: 'Funding Strategies & Fellowship Applications',
      date: '2026-01-10',
      speakers: ['Prof. Sunita Kumar'],
      speakerAffiliations: ['UC Berkeley'],
      description: 'Expert session on securing fellowship funding including NSF, Fulbright, Ford Foundation, and other prestigious opportunities for graduate students.',
      topic: 'Funding',
      year: '2026',
      attendees: 128,
      resources: [
        { id: 6, type: 'slides', name: 'Fellowship Funding Strategies.pdf', size: '3.5 MB' },
        { id: 7, type: 'recording', name: 'Session Recording', size: '720 MB' },
        { id: 8, type: 'document', name: 'Fellowship Database.xlsx', size: '89 KB' },
        { id: 9, type: 'document', name: 'Budget Planning Template.xlsx', size: '45 KB' },
      ],
      hasAISummary: true,
      hasKeyTakeaways: true,
      aiSummary: 'Prof. Kumar provided comprehensive guidance on navigating the fellowship landscape, from identifying suitable opportunities to crafting competitive applications. The session emphasized the importance of early preparation, strong research narratives, and understanding each fellowship\'s unique mission.',
      keyTakeaways: [
        'Most fellowship deadlines are 8-12 months before funding period',
        'Align your application narrative with the fellowship\'s mission',
        'Strong recommendation letters are crucial for fellowship success',
        'Plan to apply to 5-8 fellowships to maximize chances',
        'Reuse and adapt materials across applications efficiently'
      ]
    },
    {
      id: 3,
      title: 'Research Ethics & Integrity Symposium',
      date: '2025-12-15',
      speakers: ['Dr. Rajesh Mehta', 'Dr. Maya Chen'],
      speakerAffiliations: ['Harvard University', 'Yale University'],
      description: 'Symposium on ethical research practices, IRB processes, data management, authorship guidelines, and navigating ethical dilemmas in academic research.',
      topic: 'Research Skills',
      year: '2025',
      attendees: 203,
      resources: [
        { id: 10, type: 'slides', name: 'Research Ethics Overview.pdf', size: '5.1 MB' },
        { id: 11, type: 'slides', name: 'IRB Process Guide.pdf', size: '2.8 MB' },
        { id: 12, type: 'recording', name: 'Symposium Recording - Part 1', size: '920 MB' },
        { id: 13, type: 'recording', name: 'Symposium Recording - Part 2', size: '880 MB' },
        { id: 14, type: 'document', name: 'Ethics Case Studies.pdf', size: '1.2 MB' },
        { id: 15, type: 'document', name: 'Data Management Checklist.pdf', size: '340 KB' },
      ],
      hasAISummary: false,
      hasKeyTakeaways: true,
      keyTakeaways: [
        'Understand IRB requirements before starting any human subjects research',
        'Maintain detailed records of all research decisions and data',
        'Discuss authorship expectations at project inception',
        'When in doubt about ethical issues, consult your advisor and IRB',
        'Ethical research is about transparency, integrity, and respect'
      ]
    },
    {
      id: 4,
      title: 'Academic Networking & Conference Success',
      date: '2025-11-28',
      speakers: ['Prof. Lakshmi Iyer'],
      speakerAffiliations: ['Columbia University'],
      description: 'Workshop on building academic networks, presenting at conferences, leveraging social media, and creating meaningful professional relationships.',
      topic: 'Career Development',
      year: '2025',
      attendees: 142,
      resources: [
        { id: 16, type: 'slides', name: 'Networking Strategies.pdf', size: '3.2 MB' },
        { id: 17, type: 'recording', name: 'Workshop Recording', size: '690 MB' },
        { id: 18, type: 'document', name: 'Conference Preparation Guide.pdf', size: '780 KB' },
        { id: 19, type: 'document', name: 'Email Templates for Networking.docx', size: '67 KB' },
      ],
      hasAISummary: true,
      hasKeyTakeaways: false,
      aiSummary: 'This practical workshop focused on demystifying academic networking and conference participation. Prof. Iyer emphasized that networking is about building genuine relationships, not collecting business cards. The session covered everything from preparing for conferences to maintaining long-term professional connections.'
    },
    {
      id: 5,
      title: 'Mental Health & Well-being in Graduate School',
      date: '2025-11-10',
      speakers: ['Dr. Anika Sharma', 'Dr. Karan Singh'],
      speakerAffiliations: ['Northwestern University', 'University of Chicago'],
      description: 'Panel discussion on mental health challenges in graduate education, stress management techniques, building support systems, and maintaining work-life balance.',
      topic: 'Well-being',
      year: '2025',
      attendees: 187,
      resources: [
        { id: 20, type: 'slides', name: 'Mental Health Resources.pdf', size: '2.9 MB' },
        { id: 21, type: 'recording', name: 'Panel Discussion Recording', size: '810 MB' },
        { id: 22, type: 'document', name: 'Self-Care Toolkit.pdf', size: '1.5 MB' },
        { id: 23, type: 'document', name: 'Campus Mental Health Resources List.pdf', size: '445 KB' },
      ],
      hasAISummary: true,
      hasKeyTakeaways: true,
      aiSummary: 'The panel provided candid discussion about mental health challenges in academia and practical strategies for maintaining well-being. Speakers emphasized that seeking help is a sign of strength, not weakness, and shared personal experiences navigating stress and burnout.',
      keyTakeaways: [
        'Graduate school stress is normal - you\'re not alone',
        'Build a support network both inside and outside academia',
        'Set clear boundaries between work and personal time',
        'Utilize campus mental health resources early and often',
        'Practice regular self-care activities that work for you'
      ]
    },
    {
      id: 6,
      title: 'Writing for Academic Publication',
      date: '2025-10-22',
      speakers: ['Prof. Vikram Deshmukh'],
      speakerAffiliations: ['Princeton University'],
      description: 'Workshop on academic writing, journal selection, peer review process, responding to reviews, and navigating the publication journey.',
      topic: 'Research Skills',
      year: '2025',
      attendees: 165,
      resources: [
        { id: 24, type: 'slides', name: 'Academic Writing Workshop.pdf', size: '4.7 MB' },
        { id: 25, type: 'recording', name: 'Workshop Recording', size: '750 MB' },
        { id: 26, type: 'document', name: 'Journal Selection Guide.pdf', size: '890 KB' },
        { id: 27, type: 'document', name: 'Revision Response Template.docx', size: '78 KB' },
        { id: 28, type: 'document', name: 'Publication Timeline.pdf', size: '320 KB' },
      ],
      hasAISummary: true,
      hasKeyTakeaways: true,
      aiSummary: 'Prof. Deshmukh guided participants through the academic publication process, from selecting appropriate journals to handling rejection and responding to peer reviews. The workshop emphasized that publication is a skill that improves with practice and that rejection is a normal part of the process.',
      keyTakeaways: [
        'Choose journals that align with your research and career stage',
        'Read the journal\'s author guidelines carefully before submitting',
        'Rejection is normal - even top scholars face it regularly',
        'Respond to reviewer comments professionally and thoroughly',
        'Start writing for publication early in your graduate career'
      ]
    },
  ];

  const filteredEvents = events.filter(event => {
    const matchesSearch = searchQuery === '' || 
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.speakers.some(s => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
      event.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesYear = selectedYear === 'all' || event.year === selectedYear;
    const matchesTopic = selectedTopic === 'all' || event.topic === selectedTopic;
    
    let matchesResourceType = true;
    if (selectedResourceType !== 'all') {
      matchesResourceType = event.resources.some(r => {
        if (selectedResourceType === 'slides') return r.type === 'slides';
        if (selectedResourceType === 'recording') return r.type === 'recording';
        if (selectedResourceType === 'document') return r.type === 'document';
        return true;
      });
    }
    
    return matchesSearch && matchesYear && matchesTopic && matchesResourceType;
  });

  const toggleEvent = (eventId: number) => {
    if (expandedEvents.includes(eventId)) {
      setExpandedEvents(expandedEvents.filter(id => id !== eventId));
    } else {
      setExpandedEvents([...expandedEvents, eventId]);
    }
  };

  const getResourceIcon = (type: string) => {
    switch (type) {
      case 'slides': return Presentation;
      case 'recording': return Video;
      case 'document': return FileText;
      default: return File;
    }
  };

  const getResourceTypeLabel = (type: string) => {
    switch (type) {
      case 'slides': return 'Presentation';
      case 'recording': return 'Recording';
      case 'document': return 'Document';
      default: return 'File';
    }
  };

  const totalResources = events.reduce((sum, e) => sum + e.resources.length, 0);
  const totalRecordings = events.reduce((sum, e) => sum + e.resources.filter(r => r.type === 'recording').length, 0);

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Event Resources</h1>
          <p className="text-gray-600">
            Access presentation materials, recordings, and documents from past events
          </p>
        </div>

        {/* Info Banner */}
        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border-2 border-indigo-200 rounded-lg p-4 mb-8">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-indigo-600 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm text-indigo-900">
                <strong>Event Resources Library:</strong> Download presentation slides, watch event recordings, and access supplementary materials from all past Bahujan Scholars events and workshops.
              </p>
            </div>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-gray-600" />
            <h2 className="text-lg font-semibold">Search & Filter Events</h2>
          </div>
          
          <div className="grid md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="md:col-span-2 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search by event name or speaker..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            
            {/* Year Filter */}
            <Select value={selectedYear} onValueChange={setSelectedYear}>
              <SelectTrigger>
                <SelectValue placeholder="Year" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Years</SelectItem>
                <SelectItem value="2026">2026</SelectItem>
                <SelectItem value="2025">2025</SelectItem>
                <SelectItem value="2024">2024</SelectItem>
              </SelectContent>
            </Select>
            
            {/* Topic Filter */}
            <Select value={selectedTopic} onValueChange={setSelectedTopic}>
              <SelectTrigger>
                <SelectValue placeholder="Topic" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Topics</SelectItem>
                <SelectItem value="Graduate School">Graduate School</SelectItem>
                <SelectItem value="Funding">Funding</SelectItem>
                <SelectItem value="Research Skills">Research Skills</SelectItem>
                <SelectItem value="Career Development">Career Development</SelectItem>
                <SelectItem value="Well-being">Well-being</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Resource Type Filter */}
          <div className="mt-4">
            <p className="text-sm font-medium text-gray-700 mb-2">Resource Type</p>
            <div className="flex gap-2 flex-wrap">
              <Button
                variant={selectedResourceType === 'all' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedResourceType('all')}
                className={selectedResourceType === 'all' ? 'bg-blue-900 hover:bg-blue-800' : ''}
              >
                All Resources
              </Button>
              <Button
                variant={selectedResourceType === 'slides' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedResourceType('slides')}
                className={selectedResourceType === 'slides' ? 'bg-blue-900 hover:bg-blue-800' : ''}
              >
                <Presentation className="w-3 h-3 mr-1" />
                Slides
              </Button>
              <Button
                variant={selectedResourceType === 'recording' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedResourceType('recording')}
                className={selectedResourceType === 'recording' ? 'bg-blue-900 hover:bg-blue-800' : ''}
              >
                <Video className="w-3 h-3 mr-1" />
                Recordings
              </Button>
              <Button
                variant={selectedResourceType === 'document' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedResourceType('document')}
                className={selectedResourceType === 'document' ? 'bg-blue-900 hover:bg-blue-800' : ''}
              >
                <FileText className="w-3 h-3 mr-1" />
                Documents
              </Button>
            </div>
          </div>

          {/* Active Filters */}
          {(searchQuery || selectedYear !== 'all' || selectedTopic !== 'all' || selectedResourceType !== 'all') && (
            <div className="mt-4 flex items-center gap-2 flex-wrap">
              <span className="text-sm text-gray-600">Active filters:</span>
              {searchQuery && (
                <Badge variant="secondary" className="gap-1">
                  Search: {searchQuery}
                  <button onClick={() => setSearchQuery('')} className="ml-1 hover:text-gray-900">×</button>
                </Badge>
              )}
              {selectedYear !== 'all' && (
                <Badge variant="secondary" className="gap-1">
                  {selectedYear}
                  <button onClick={() => setSelectedYear('all')} className="ml-1 hover:text-gray-900">×</button>
                </Badge>
              )}
              {selectedTopic !== 'all' && (
                <Badge variant="secondary" className="gap-1">
                  {selectedTopic}
                  <button onClick={() => setSelectedTopic('all')} className="ml-1 hover:text-gray-900">×</button>
                </Badge>
              )}
              {selectedResourceType !== 'all' && (
                <Badge variant="secondary" className="gap-1">
                  {getResourceTypeLabel(selectedResourceType)}
                  <button onClick={() => setSelectedResourceType('all')} className="ml-1 hover:text-gray-900">×</button>
                </Badge>
              )}
              <button 
                onClick={() => {
                  setSearchQuery('');
                  setSelectedYear('all');
                  setSelectedTopic('all');
                  setSelectedResourceType('all');
                }}
                className="text-sm text-blue-900 hover:text-blue-700 underline"
              >
                Clear all
              </button>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="mb-4">
          <p className="text-sm text-gray-600">
            Showing <span className="font-semibold text-gray-900">{filteredEvents.length}</span> of {events.length} events
          </p>
        </div>

        {/* Event List */}
        {filteredEvents.length === 0 ? (
          <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
            <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="font-semibold text-gray-900 mb-2">No event resources found</h3>
            <p className="text-gray-600 text-sm mb-4">Try adjusting your search or filters to find what you're looking for</p>
            <Button 
              variant="outline"
              onClick={() => {
                setSearchQuery('');
                setSelectedYear('all');
                setSelectedTopic('all');
                setSelectedResourceType('all');
              }}
            >
              Clear all filters
            </Button>
          </div>
        ) : (
          <div className="space-y-4 mb-8">
            {filteredEvents.map((event) => {
              const isExpanded = expandedEvents.includes(event.id);
              const slidesCount = event.resources.filter(r => r.type === 'slides').length;
              const recordingsCount = event.resources.filter(r => r.type === 'recording').length;
              const documentsCount = event.resources.filter(r => r.type === 'document').length;

              return (
                <div
                  key={event.id}
                  className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
                >
                  {/* Event Header - Clickable */}
                  <button
                    onClick={() => toggleEvent(event.id)}
                    className="w-full p-6 text-left hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        {/* Title and Date */}
                        <div className="flex items-start justify-between gap-3 mb-2">
                          <h3 className="text-xl font-semibold text-gray-900">{event.title}</h3>
                          {isExpanded ? (
                            <ChevronUp className="w-5 h-5 text-gray-600 flex-shrink-0 mt-1" />
                          ) : (
                            <ChevronDown className="w-5 h-5 text-gray-600 flex-shrink-0 mt-1" />
                          )}
                        </div>

                        {/* Badges */}
                        <div className="flex items-center gap-2 mb-3 flex-wrap">
                          <Badge variant="outline" className="bg-blue-50 text-blue-900 border-blue-200">
                            {event.topic}
                          </Badge>
                          <Badge variant="secondary" className="text-xs">
                            {event.resources.length} resources
                          </Badge>
                          {event.hasAISummary && (
                            <Badge variant="secondary" className="text-xs bg-purple-50 text-purple-700 border-purple-200">
                              <Sparkles className="w-3 h-3 mr-1" />
                              AI Summary
                            </Badge>
                          )}
                          {event.hasKeyTakeaways && (
                            <Badge variant="secondary" className="text-xs bg-indigo-50 text-indigo-700 border-indigo-200">
                              <List className="w-3 h-3 mr-1" />
                              Key Takeaways
                            </Badge>
                          )}
                        </div>

                        {/* Speakers */}
                        <div className="mb-3">
                          <p className="text-sm text-gray-600">
                            <span className="font-medium text-gray-900">
                              {event.speakers.join(', ')}
                            </span>
                            {' • '}
                            <span>{event.speakerAffiliations.join(', ')}</span>
                          </p>
                        </div>

                        {/* Description */}
                        <p className="text-sm text-gray-700 mb-3 line-clamp-2">
                          {event.description}
                        </p>

                        {/* Meta Info */}
                        <div className="flex items-center gap-4 text-xs text-gray-500 flex-wrap">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {new Date(event.date).toLocaleDateString('en-US', {
                              month: 'long',
                              day: 'numeric',
                              year: 'numeric',
                            })}
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="w-3 h-3" />
                            {event.attendees} attendees
                          </div>
                          {slidesCount > 0 && (
                            <div className="flex items-center gap-1">
                              <Presentation className="w-3 h-3" />
                              {slidesCount} {slidesCount === 1 ? 'slide deck' : 'slide decks'}
                            </div>
                          )}
                          {recordingsCount > 0 && (
                            <div className="flex items-center gap-1">
                              <Video className="w-3 h-3" />
                              {recordingsCount} {recordingsCount === 1 ? 'recording' : 'recordings'}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </button>

                  {/* Expanded Content */}
                  {isExpanded && (
                    <div className="border-t border-gray-200 p-6 bg-gray-50">
                      {/* AI Summary */}
                      {event.hasAISummary && event.aiSummary && (
                        <div className="mb-6 bg-purple-50 border border-purple-200 rounded-lg p-4">
                          <div className="flex items-start gap-2 mb-2">
                            <Sparkles className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                            <h4 className="font-semibold text-purple-900">AI-Generated Summary</h4>
                          </div>
                          <p className="text-sm text-purple-800">{event.aiSummary}</p>
                        </div>
                      )}

                      {/* Key Takeaways */}
                      {event.hasKeyTakeaways && event.keyTakeaways && event.keyTakeaways.length > 0 && (
                        <div className="mb-6 bg-indigo-50 border border-indigo-200 rounded-lg p-4">
                          <div className="flex items-start gap-2 mb-3">
                            <List className="w-5 h-5 text-indigo-600 mt-0.5 flex-shrink-0" />
                            <h4 className="font-semibold text-indigo-900">Key Takeaways</h4>
                          </div>
                          <ul className="space-y-2">
                            {event.keyTakeaways.map((takeaway, index) => (
                              <li key={index} className="flex items-start gap-2 text-sm text-indigo-800">
                                <span className="text-indigo-600 font-semibold mt-0.5">•</span>
                                <span>{takeaway}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Resources */}
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                          <Download className="w-5 h-5 text-blue-900" />
                          Available Resources ({event.resources.length})
                        </h4>
                        
                        <div className="grid md:grid-cols-2 gap-3">
                          {event.resources.map((resource) => {
                            const ResourceIcon = getResourceIcon(resource.type);
                            const isRecording = resource.type === 'recording';
                            
                            return (
                              <div
                                key={resource.id}
                                className="bg-white border border-gray-200 rounded-lg p-4 hover:border-blue-300 hover:bg-blue-50 transition-all group"
                              >
                                <div className="flex items-start gap-3">
                                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                                    isRecording 
                                      ? 'bg-red-100 group-hover:bg-red-200' 
                                      : 'bg-blue-100 group-hover:bg-blue-200'
                                  }`}>
                                    <ResourceIcon className={`w-5 h-5 ${
                                      isRecording ? 'text-red-700' : 'text-blue-900'
                                    }`} />
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <p className="font-medium text-gray-900 text-sm mb-1 truncate">
                                      {resource.name}
                                    </p>
                                    <div className="flex items-center gap-2 mb-2">
                                      <Badge variant="secondary" className="text-xs">
                                        {getResourceTypeLabel(resource.type)}
                                      </Badge>
                                      {resource.size && (
                                        <span className="text-xs text-gray-500">{resource.size}</span>
                                      )}
                                    </div>
                                    <Button 
                                      size="sm" 
                                      className={`w-full ${
                                        isRecording 
                                          ? 'bg-red-600 hover:bg-red-700' 
                                          : 'bg-blue-900 hover:bg-blue-800'
                                      }`}
                                    >
                                      {isRecording ? (
                                        <>
                                          <Play className="w-3 h-3 mr-1" />
                                          Watch Recording
                                        </>
                                      ) : (
                                        <>
                                          <Download className="w-3 h-3 mr-1" />
                                          Download
                                        </>
                                      )}
                                    </Button>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Stats */}
        <div className="grid sm:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
            <Calendar className="w-8 h-8 text-blue-900 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">{events.length}</p>
            <p className="text-sm text-gray-600">Total Events</p>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
            <FileText className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">{totalResources}</p>
            <p className="text-sm text-gray-600">Total Resources</p>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
            <Video className="w-8 h-8 text-red-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">{totalRecordings}</p>
            <p className="text-sm text-gray-600">Video Recordings</p>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
            <Sparkles className="w-8 h-8 text-indigo-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">
              {events.filter(e => e.hasAISummary).length}
            </p>
            <p className="text-sm text-gray-600">AI-Enhanced</p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
