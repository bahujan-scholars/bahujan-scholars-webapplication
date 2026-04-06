import { DashboardLayout } from '@/app/components/DashboardLayout';
import { 
  PlayCircle, Calendar, Clock, Users, Download, Search, Filter, Eye,
  FileText, Sparkles, List, BookOpen, Tag, Building2, CheckCircle,
  FileCheck, MessageSquare, ArrowRight, Info, Play
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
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

type Recording = {
  id: number;
  title: string;
  speaker: string;
  speakerTitle: string;
  institution: string;
  date: string;
  duration: string;
  views: number;
  topic: string;
  discipline: string;
  thumbnail: string;
  description: string;
  topics: string[];
  materials: string[];
  hasTranscript?: boolean;
  hasAISummary?: boolean;
  hasKeyTakeaways?: boolean;
};

export default function GroupRecordingsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDiscipline, setSelectedDiscipline] = useState<string>('all');
  const [selectedTopic, setSelectedTopic] = useState<string>('all');
  const [selectedDuration, setSelectedDuration] = useState<string>('all');

  const recordings: Recording[] = [
    {
      id: 1,
      title: 'Writing a Compelling Personal Statement',
      speaker: 'Dr. Priya Menon',
      speakerTitle: 'Professor, English',
      institution: 'Columbia University',
      date: '2026-01-20',
      duration: '95 min',
      views: 234,
      topic: 'Graduate School',
      discipline: 'Cross-Disciplinary',
      thumbnail: 'https://images.unsplash.com/photo-1517842645767-c639042777db?w=800',
      description: 'Learn how to craft a personal statement that stands out and effectively communicates your unique story and academic goals.',
      topics: ['Story Structure', 'Academic Voice', 'Common Mistakes', 'Editing Tips'],
      materials: ['Slides PDF', 'Template', 'Example Statements', 'Checklist'],
      hasTranscript: true,
      hasAISummary: true,
      hasKeyTakeaways: true
    },
    {
      id: 2,
      title: 'Securing Research Funding as a Graduate Student',
      speaker: 'Prof. Carlos Martinez',
      speakerTitle: 'Associate Professor, Physics',
      institution: 'Caltech',
      date: '2026-01-15',
      duration: '110 min',
      views: 189,
      topic: 'Funding',
      discipline: 'STEM',
      thumbnail: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800',
      description: 'Comprehensive guide to finding and applying for research grants and fellowships during your graduate studies.',
      topics: ['Grant Databases', 'Proposal Writing', 'Budgeting', 'Timelines'],
      materials: ['Resource List', 'Proposal Template', 'Budget Guide'],
      hasTranscript: true,
      hasAISummary: true,
      hasKeyTakeaways: false
    },
    {
      id: 3,
      title: 'Literature Review Best Practices',
      speaker: 'Dr. Anjali Krishnan',
      speakerTitle: 'Assistant Professor, Sociology',
      institution: 'Princeton University',
      date: '2026-01-10',
      duration: '85 min',
      views: 312,
      topic: 'Research Skills',
      discipline: 'Social Sciences',
      thumbnail: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800',
      description: 'Master the art of conducting thorough literature reviews and synthesizing academic research effectively.',
      topics: ['Search Strategies', 'Note-taking', 'Citation Management', 'Synthesis'],
      materials: ['Search Guide', 'Note Template', 'Citation Tools List'],
      hasTranscript: true,
      hasAISummary: true,
      hasKeyTakeaways: true
    },
    {
      id: 4,
      title: 'Preparing for Academic Job Interviews',
      speaker: 'Prof. Michael Chen',
      speakerTitle: 'Professor, History',
      institution: 'Duke University',
      date: '2026-01-05',
      duration: '120 min',
      views: 267,
      topic: 'Career Development',
      discipline: 'Humanities',
      thumbnail: 'https://images.unsplash.com/photo-1560439514-4e9645039924?w=800',
      description: 'Navigate the academic job market with confidence. Learn interview strategies, job talk preparation, and negotiation tactics.',
      topics: ['Job Talk', 'Teaching Demo', 'Research Questions', 'Negotiation'],
      materials: ['Interview Checklist', 'Sample Questions', 'Negotiation Guide'],
      hasTranscript: true,
      hasAISummary: false,
      hasKeyTakeaways: true
    },
    {
      id: 5,
      title: 'Imposter Syndrome in Academia',
      speaker: 'Dr. Lakshmi Patel',
      speakerTitle: 'Clinical Psychologist',
      institution: 'Northwestern University',
      date: '2025-12-18',
      duration: '75 min',
      views: 428,
      topic: 'Well-being',
      discipline: 'Cross-Disciplinary',
      thumbnail: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800',
      description: 'Understand and overcome imposter syndrome, a common challenge for scholars from underrepresented backgrounds.',
      topics: ['Recognition', 'Coping Strategies', 'Building Confidence', 'Support Networks'],
      materials: ['Self-Assessment', 'Reflection Journal', 'Resource List'],
      hasTranscript: true,
      hasAISummary: true,
      hasKeyTakeaways: true
    },
    {
      id: 6,
      title: 'Publishing Your First Academic Paper',
      speaker: 'Prof. Ravi Sundaram',
      speakerTitle: 'Professor, Computer Science',
      institution: 'Cornell University',
      date: '2025-12-10',
      duration: '100 min',
      views: 356,
      topic: 'Research Skills',
      discipline: 'STEM',
      thumbnail: 'https://images.unsplash.com/photo-1456324504439-367cee3b3c32?w=800',
      description: 'Step-by-step guide to writing, submitting, and successfully publishing your first peer-reviewed paper.',
      topics: ['Journal Selection', 'Paper Structure', 'Peer Review', 'Revisions'],
      materials: ['Journal Database', 'Writing Template', 'Submission Checklist'],
      hasTranscript: true,
      hasAISummary: true,
      hasKeyTakeaways: true
    },
    {
      id: 7,
      title: 'Introduction to Graduate Education: What to Expect',
      speaker: 'Dr. Priya Sharma',
      speakerTitle: 'Dean of Graduate Studies',
      institution: 'University of Michigan',
      date: '2025-12-10',
      duration: '75 min',
      views: 487,
      topic: 'Graduate School',
      discipline: 'Cross-Disciplinary',
      thumbnail: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=800',
      description: 'An introductory session covering what to expect in graduate programs, key differences from undergraduate education, and tips for success.',
      topics: ['Program Structure', 'Coursework', 'Research Expectations', 'Time Management'],
      materials: ['Slides PDF', 'Checklist', 'Resources Guide'],
      hasTranscript: true,
      hasAISummary: true,
      hasKeyTakeaways: true
    },
    {
      id: 8,
      title: 'Crafting Your Research Proposal',
      speaker: 'Prof. Vikram Deshmukh',
      speakerTitle: 'Professor, Political Science',
      institution: 'Princeton University',
      date: '2025-11-28',
      duration: '90 min',
      views: 394,
      topic: 'Research Skills',
      discipline: 'Social Sciences',
      thumbnail: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800',
      description: 'Learn how to develop a strong research proposal including problem formulation, literature review, methodology, and timeline.',
      topics: ['Problem Formulation', 'Literature Review', 'Methodology', 'Timeline'],
      materials: ['Sample Proposals', 'Template', 'Evaluation Rubric'],
      hasTranscript: false,
      hasAISummary: true,
      hasKeyTakeaways: true
    },
  ];

  const filteredRecordings = recordings.filter(recording => {
    const matchesSearch = searchQuery === '' || 
      recording.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      recording.speaker.toLowerCase().includes(searchQuery.toLowerCase()) ||
      recording.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesDiscipline = selectedDiscipline === 'all' || recording.discipline === selectedDiscipline;
    const matchesTopic = selectedTopic === 'all' || recording.topic === selectedTopic;
    
    // Duration filter logic
    let matchesDuration = true;
    if (selectedDuration !== 'all') {
      const durationMins = parseInt(recording.duration);
      if (selectedDuration === 'short') matchesDuration = durationMins <= 60;
      else if (selectedDuration === 'medium') matchesDuration = durationMins > 60 && durationMins <= 90;
      else if (selectedDuration === 'long') matchesDuration = durationMins > 90;
    }
    
    return matchesSearch && matchesDiscipline && matchesTopic && matchesDuration;
  });

  const getDurationInMinutes = (duration: string) => {
    return parseInt(duration);
  };

  const totalContentHours = Math.round(
    recordings.reduce((sum, r) => sum + getDurationInMinutes(r.duration), 0) / 60
  );

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Session Recordings</h1>
          <p className="text-gray-600">
            Access past group mentoring sessions and downloadable resources
          </p>
        </div>

        {/* Navigation Helper Banner */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-lg p-4 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm text-blue-900">
                  <strong>Looking for upcoming live sessions?</strong> Join interactive webinars and connect with mentors in real-time.
                </p>
              </div>
            </div>
            <Link to="/mentorship/sessions">
              <Button size="sm" variant="outline" className="border-blue-300 text-blue-900 hover:bg-blue-100 flex-shrink-0">
                View Live Sessions
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-gray-600" />
            <h2 className="text-lg font-semibold">Search & Filter Recordings</h2>
          </div>
          
          <div className="grid md:grid-cols-5 gap-4">
            {/* Search */}
            <div className="md:col-span-2 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search by topic or speaker..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            
            {/* Discipline Filter */}
            <Select value={selectedDiscipline} onValueChange={setSelectedDiscipline}>
              <SelectTrigger>
                <SelectValue placeholder="Discipline" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Disciplines</SelectItem>
                <SelectItem value="Cross-Disciplinary">Cross-Disciplinary</SelectItem>
                <SelectItem value="STEM">STEM</SelectItem>
                <SelectItem value="Social Sciences">Social Sciences</SelectItem>
                <SelectItem value="Humanities">Humanities</SelectItem>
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

            {/* Duration Filter */}
            <Select value={selectedDuration} onValueChange={setSelectedDuration}>
              <SelectTrigger>
                <SelectValue placeholder="Duration" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Durations</SelectItem>
                <SelectItem value="short">Short (≤60 min)</SelectItem>
                <SelectItem value="medium">Medium (60-90 min)</SelectItem>
                <SelectItem value="long">Long (90+ min)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Active Filters */}
          {(searchQuery || selectedDiscipline !== 'all' || selectedTopic !== 'all' || selectedDuration !== 'all') && (
            <div className="mt-4 flex items-center gap-2 flex-wrap">
              <span className="text-sm text-gray-600">Active filters:</span>
              {searchQuery && (
                <Badge variant="secondary" className="gap-1">
                  Search: {searchQuery}
                  <button onClick={() => setSearchQuery('')} className="ml-1 hover:text-gray-900">×</button>
                </Badge>
              )}
              {selectedDiscipline !== 'all' && (
                <Badge variant="secondary" className="gap-1">
                  {selectedDiscipline}
                  <button onClick={() => setSelectedDiscipline('all')} className="ml-1 hover:text-gray-900">×</button>
                </Badge>
              )}
              {selectedTopic !== 'all' && (
                <Badge variant="secondary" className="gap-1">
                  {selectedTopic}
                  <button onClick={() => setSelectedTopic('all')} className="ml-1 hover:text-gray-900">×</button>
                </Badge>
              )}
              {selectedDuration !== 'all' && (
                <Badge variant="secondary" className="gap-1">
                  {selectedDuration === 'short' ? '≤60 min' : selectedDuration === 'medium' ? '60-90 min' : '90+ min'}
                  <button onClick={() => setSelectedDuration('all')} className="ml-1 hover:text-gray-900">×</button>
                </Badge>
              )}
              <button 
                onClick={() => {
                  setSearchQuery('');
                  setSelectedDiscipline('all');
                  setSelectedTopic('all');
                  setSelectedDuration('all');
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
            Showing <span className="font-semibold text-gray-900">{filteredRecordings.length}</span> of {recordings.length} recordings
          </p>
        </div>

        {/* Recordings Grid */}
        {filteredRecordings.length === 0 ? (
          <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
            <PlayCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="font-semibold text-gray-900 mb-2">No recordings found</h3>
            <p className="text-gray-600 text-sm">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {filteredRecordings.map((recording) => (
              <div
                key={recording.id}
                className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow group flex flex-col"
              >
                {/* Thumbnail */}
                <div className="relative aspect-video bg-gray-200 overflow-hidden">
                  <img
                    src={recording.thumbnail}
                    alt={recording.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center backdrop-blur-sm">
                      <Play className="w-8 h-8 text-white ml-1" />
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-2 px-2 py-1 bg-black bg-opacity-75 text-white text-xs font-medium rounded flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {recording.duration}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-1">
                  <div className="mb-3">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <Badge variant="outline" className="bg-blue-50 text-blue-900 border-blue-200 text-xs">
                        {recording.topic}
                      </Badge>
                      <Badge variant="outline" className="bg-purple-50 text-purple-900 border-purple-200 text-xs">
                        {recording.discipline}
                      </Badge>
                    </div>
                    <h3 className="font-semibold text-gray-900 line-clamp-2 mb-2">
                      {recording.title}
                    </h3>
                  </div>

                  {/* Speaker Info */}
                  <div className="mb-3 pb-3 border-b border-gray-200">
                    <div className="flex items-start gap-2">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-xs font-semibold text-blue-900">
                          {recording.speaker.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-gray-900 truncate">{recording.speaker}</p>
                        <p className="text-xs text-gray-600 truncate">{recording.speakerTitle}</p>
                        <p className="text-xs text-gray-600 truncate flex items-center gap-1">
                          <Building2 className="w-3 h-3 flex-shrink-0" />
                          {recording.institution}
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-gray-700 mb-3 line-clamp-2">
                    {recording.description}
                  </p>

                  {/* AI Learning Enhancements */}
                  {(recording.hasTranscript || recording.hasAISummary || recording.hasKeyTakeaways) && (
                    <div className="mb-3">
                      <p className="text-xs font-semibold text-gray-900 mb-2 flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-purple-600" />
                        AI Learning Features
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {recording.hasTranscript && (
                          <Badge variant="secondary" className="text-xs bg-purple-50 text-purple-700 border-purple-200">
                            <FileText className="w-3 h-3 mr-1" />
                            Transcript
                          </Badge>
                        )}
                        {recording.hasAISummary && (
                          <Badge variant="secondary" className="text-xs bg-indigo-50 text-indigo-700 border-indigo-200">
                            <Sparkles className="w-3 h-3 mr-1" />
                            AI Summary
                          </Badge>
                        )}
                        {recording.hasKeyTakeaways && (
                          <Badge variant="secondary" className="text-xs bg-blue-50 text-blue-700 border-blue-200">
                            <List className="w-3 h-3 mr-1" />
                            Key Takeaways
                          </Badge>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Session Details */}
                  <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {new Date(recording.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </div>
                    <div className="flex items-center gap-1">
                      <Eye className="w-3 h-3" />
                      {recording.views} views
                    </div>
                  </div>

                  {/* Materials Preview */}
                  <div className="mb-4">
                    <p className="text-xs font-semibold text-gray-900 mb-2 flex items-center gap-1">
                      <Download className="w-3 h-3" />
                      Downloadable Materials ({recording.materials.length})
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {recording.materials.slice(0, 2).map((material, i) => (
                        <Badge key={i} variant="secondary" className="text-xs">
                          {material}
                        </Badge>
                      ))}
                      {recording.materials.length > 2 && (
                        <Badge variant="secondary" className="text-xs">
                          +{recording.materials.length - 2} more
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-auto space-y-2">
                    <Button className="w-full bg-blue-900 hover:bg-blue-800">
                      <PlayCircle className="w-4 h-4 mr-2" />
                      Watch Recording
                    </Button>
                    <div className="grid grid-cols-2 gap-2">
                      <Button variant="outline" size="sm" className="text-xs">
                        <Download className="w-3 h-3 mr-1" />
                        Download PPT
                      </Button>
                      <Button variant="outline" size="sm" className="text-xs">
                        <FileText className="w-3 h-3 mr-1" />
                        Resources
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Stats */}
        <div className="grid sm:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
            <PlayCircle className="w-8 h-8 text-blue-900 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">{recordings.length}</p>
            <p className="text-sm text-gray-600">Total Recordings</p>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
            <Clock className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">{totalContentHours}h</p>
            <p className="text-sm text-gray-600">Total Content</p>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
            <Eye className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">
              {recordings.reduce((sum, r) => sum + r.views, 0).toLocaleString()}
            </p>
            <p className="text-sm text-gray-600">Total Views</p>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
            <Sparkles className="w-8 h-8 text-indigo-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">
              {recordings.filter(r => r.hasAISummary).length}
            </p>
            <p className="text-sm text-gray-600">AI-Enhanced</p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}