import { DashboardLayout } from '@/app/components/DashboardLayout';
import { Briefcase, Sparkles, Filter, Search, MapPin, Calendar, ExternalLink, Bookmark, BookmarkCheck, Clock, Info, Tag, BookOpen, DollarSign, Award, GraduationCap } from 'lucide-react';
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
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/app/components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/app/components/ui/dialog';

type Opportunity = {
  id: number;
  title: string;
  type: 'Fellowship' | 'Scholarship' | 'Grant' | 'Postdoc' | 'Funding';
  disciplines: string[];
  deadline: string;
  location: string;
  source: string;
  description: string;
  careerStage: string;
  amount?: string;
  duration?: string;
};

export default function OpportunitiesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedDiscipline, setSelectedDiscipline] = useState<string>('all');
  const [selectedStage, setSelectedStage] = useState<string>('all');
  const [selectedLocation, setSelectedLocation] = useState<string>('all');
  const [savedIds, setSavedIds] = useState<number[]>([1, 3, 5]); // Pre-saved some for demo
  const [activeTab, setActiveTab] = useState('all');
  const [selectedOpportunity, setSelectedOpportunity] = useState<Opportunity | null>(null);

  const opportunities: Opportunity[] = [
    {
      id: 1,
      title: 'Fulbright-Nehru Doctoral Research Fellowship 2026',
      type: 'Fellowship',
      disciplines: ['All Disciplines', 'Research'],
      deadline: '2026-07-15',
      location: 'United States',
      source: 'Fulbright India',
      description: 'Provides funding for outstanding Indian doctoral students to conduct research in U.S. universities for 6-9 months. Includes stipend, health insurance, and travel allowance.',
      careerStage: 'PhD',
      amount: '$25,000',
      duration: '6-9 months',
    },
    {
      id: 2,
      title: 'Gates Cambridge Scholarship',
      type: 'Scholarship',
      disciplines: ['All Disciplines'],
      deadline: '2026-10-05',
      location: 'United Kingdom',
      source: 'University of Cambridge',
      description: 'Full scholarship for outstanding applicants from outside the UK to pursue a full-time postgraduate degree at Cambridge. Covers full tuition, maintenance allowance, and airfare.',
      careerStage: 'Masters/PhD',
      amount: 'Full funding',
      duration: '1-4 years',
    },
    {
      id: 3,
      title: 'National Science Foundation Research Grant',
      type: 'Grant',
      disciplines: ['STEM', 'Computer Science', 'Engineering'],
      deadline: '2026-05-20',
      location: 'United States',
      source: 'NSF',
      description: 'Research funding for innovative projects in science and engineering fields. Supports equipment, personnel, and research-related travel expenses.',
      careerStage: 'Postdoc/Faculty',
      amount: '$50,000-$500,000',
      duration: '3-5 years',
    },
    {
      id: 4,
      title: 'Marie Skłodowska-Curie Postdoctoral Fellowship',
      type: 'Postdoc',
      disciplines: ['All Disciplines', 'Research'],
      deadline: '2026-09-12',
      location: 'Europe',
      source: 'European Commission',
      description: 'Individual fellowships for researchers looking to enhance their career development through mobility. Includes attractive salary, research costs, and career development training.',
      careerStage: 'Postdoc',
      amount: '€60,000-€80,000/year',
      duration: '1-2 years',
    },
    {
      id: 5,
      title: 'Prime Minister Research Fellowship (PMRF)',
      type: 'Fellowship',
      disciplines: ['Science', 'Engineering', 'Technology'],
      deadline: '2026-04-30',
      location: 'India',
      source: 'Government of India',
      description: 'Attractive fellowship for outstanding BTech/MTech/MSc students to pursue doctoral research in IITs and IISc. Monthly stipend with annual increments and research grant.',
      careerStage: 'PhD',
      amount: '₹70,000-₹80,000/month',
      duration: '5 years',
    },
    {
      id: 6,
      title: 'Rhodes Scholarship',
      type: 'Scholarship',
      disciplines: ['All Disciplines'],
      deadline: '2026-08-01',
      location: 'United Kingdom',
      source: 'Rhodes Trust',
      description: 'Prestigious international scholarship for exceptional students to pursue postgraduate studies at Oxford. Covers all university and college fees, personal stipend, and one return airfare.',
      careerStage: 'Masters/PhD',
      amount: 'Full funding',
      duration: '2-4 years',
    },
    {
      id: 7,
      title: 'Wellcome Trust Research Grant',
      type: 'Grant',
      disciplines: ['Life Sciences', 'Health', 'Biomedical'],
      deadline: '2026-06-15',
      location: 'Global',
      source: 'Wellcome Trust',
      description: 'Supports innovative research projects in biomedical science and health. Flexible funding for equipment, staff costs, and consumables to advance global health challenges.',
      careerStage: 'Postdoc/Faculty',
      amount: '£100,000-£3,000,000',
      duration: '3-7 years',
    },
    {
      id: 8,
      title: 'DAAD Research Grant for Doctoral Programmes',
      type: 'Fellowship',
      disciplines: ['All Disciplines'],
      deadline: '2026-11-30',
      location: 'Germany',
      source: 'DAAD',
      description: 'Research grants for doctoral candidates to conduct research in Germany. Monthly scholarship, health insurance, and travel allowance included.',
      careerStage: 'PhD',
      amount: '€1,200/month',
      duration: '12-36 months',
    },
    {
      id: 9,
      title: 'Ford Foundation Postdoctoral Fellowship',
      type: 'Postdoc',
      disciplines: ['Humanities', 'Social Sciences'],
      deadline: '2026-12-10',
      location: 'United States',
      source: 'Ford Foundation',
      description: 'Supports underrepresented scholars in achieving excellence in teaching and research. One-year stipend with research allowance at a U.S. institution.',
      careerStage: 'Postdoc',
      amount: '$45,000',
      duration: '1 year',
    },
    {
      id: 10,
      title: 'Chevening Scholarship',
      type: 'Scholarship',
      disciplines: ['All Disciplines'],
      deadline: '2026-11-02',
      location: 'United Kingdom',
      source: 'UK Government',
      description: 'UK government global scholarship programme for future leaders. Fully-funded one-year Master\'s degree including tuition, living costs, and return flights.',
      careerStage: 'Masters',
      amount: 'Full funding',
      duration: '1 year',
    },
  ];

  const toggleSave = (id: number) => {
    setSavedIds(prev => 
      prev.includes(id) ? prev.filter(savedId => savedId !== id) : [...prev, id]
    );
  };

  const getDeadlineStatus = (deadline: string) => {
    const deadlineDate = new Date(deadline);
    const today = new Date();
    const daysUntil = Math.ceil((deadlineDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    
    if (daysUntil < 0) return { text: 'Expired', color: 'bg-gray-100 text-gray-600' };
    if (daysUntil <= 30) return { text: `${daysUntil} days left`, color: 'bg-red-100 text-red-700' };
    if (daysUntil <= 60) return { text: `${daysUntil} days left`, color: 'bg-amber-100 text-amber-700' };
    return { text: `${daysUntil} days left`, color: 'bg-green-100 text-green-700' };
  };

  const filteredOpportunities = opportunities.filter(opp => {
    const matchesSearch = searchQuery === '' || 
      opp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      opp.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      opp.source.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesType = selectedType === 'all' || opp.type === selectedType;
    const matchesDiscipline = selectedDiscipline === 'all' || 
      opp.disciplines.some(d => d.toLowerCase().includes(selectedDiscipline.toLowerCase()));
    const matchesStage = selectedStage === 'all' || opp.careerStage.includes(selectedStage);
    const matchesLocation = selectedLocation === 'all' || opp.location.toLowerCase().includes(selectedLocation.toLowerCase());
    
    return matchesSearch && matchesType && matchesDiscipline && matchesStage && matchesLocation;
  });

  const displayedOpportunities = activeTab === 'saved' 
    ? filteredOpportunities.filter(opp => savedIds.includes(opp.id))
    : filteredOpportunities;

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Fellowship': return Award;
      case 'Scholarship': return GraduationCap;
      case 'Grant': return DollarSign;
      case 'Postdoc': return BookOpen;
      case 'Funding': return Briefcase;
      default: return Briefcase;
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Opportunities Board</h1>
          <p className="text-gray-600">Discover fellowships, funding, grants, and postdoc positions</p>
        </div>

        {/* AI-Curated Banner */}
        <div className="bg-gradient-to-r from-purple-50 to-blue-50 border-2 border-purple-200 rounded-lg p-6 mb-8">
          <div className="flex items-start gap-3">
            <Sparkles className="w-6 h-6 text-purple-600 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-purple-900 mb-2">AI-Curated Opportunities</h3>
              <p className="text-sm text-purple-800">
                Personalized recommendations based on your discipline, interests, and academic stage. 
                Updated in real-time from trusted public academic sources worldwide.
              </p>
            </div>
          </div>
        </div>

        {/* Tabs: All Opportunities vs Saved */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
          <TabsList>
            <TabsTrigger value="all" className="gap-2">
              <Briefcase className="w-4 h-4" />
              All Opportunities
              <Badge variant="secondary" className="ml-1">{filteredOpportunities.length}</Badge>
            </TabsTrigger>
            <TabsTrigger value="saved" className="gap-2">
              <BookmarkCheck className="w-4 h-4" />
              Saved
              <Badge variant="secondary" className="ml-1">{savedIds.length}</Badge>
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Search & Filters */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-gray-600" />
            <h2 className="text-lg font-semibold">Search & Filter Opportunities</h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-4">
            {/* Search Bar */}
            <div className="lg:col-span-2 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search by keywords, institutions, topics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            
            {/* Type Filter */}
            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger>
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="Fellowship">Fellowship</SelectItem>
                <SelectItem value="Scholarship">Scholarship</SelectItem>
                <SelectItem value="Grant">Grant</SelectItem>
                <SelectItem value="Postdoc">Postdoc</SelectItem>
                <SelectItem value="Funding">Funding</SelectItem>
              </SelectContent>
            </Select>
            
            {/* Discipline Filter */}
            <Select value={selectedDiscipline} onValueChange={setSelectedDiscipline}>
              <SelectTrigger>
                <SelectValue placeholder="Discipline" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Disciplines</SelectItem>
                <SelectItem value="stem">STEM</SelectItem>
                <SelectItem value="social">Social Sciences</SelectItem>
                <SelectItem value="humanities">Humanities</SelectItem>
                <SelectItem value="life">Life Sciences</SelectItem>
                <SelectItem value="engineering">Engineering</SelectItem>
              </SelectContent>
            </Select>
            
            {/* Career Stage Filter */}
            <Select value={selectedStage} onValueChange={setSelectedStage}>
              <SelectTrigger>
                <SelectValue placeholder="Career Stage" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Stages</SelectItem>
                <SelectItem value="Masters">Masters</SelectItem>
                <SelectItem value="PhD">PhD</SelectItem>
                <SelectItem value="Postdoc">Postdoc</SelectItem>
                <SelectItem value="Faculty">Faculty</SelectItem>
              </SelectContent>
            </Select>
            
            {/* Location Filter */}
            <Select value={selectedLocation} onValueChange={setSelectedLocation}>
              <SelectTrigger>
                <SelectValue placeholder="Location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                <SelectItem value="india">India</SelectItem>
                <SelectItem value="united states">United States</SelectItem>
                <SelectItem value="united kingdom">United Kingdom</SelectItem>
                <SelectItem value="europe">Europe</SelectItem>
                <SelectItem value="global">Global</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          {/* Active Filters */}
          {(searchQuery || selectedType !== 'all' || selectedDiscipline !== 'all' || selectedStage !== 'all' || selectedLocation !== 'all') && (
            <div className="mt-4 flex items-center gap-2 flex-wrap">
              <span className="text-sm text-gray-600">Active filters:</span>
              {searchQuery && (
                <Badge variant="secondary" className="gap-1">
                  Search: {searchQuery}
                  <button onClick={() => setSearchQuery('')} className="ml-1 hover:text-gray-900">×</button>
                </Badge>
              )}
              {selectedType !== 'all' && (
                <Badge variant="secondary" className="gap-1">
                  Type: {selectedType}
                  <button onClick={() => setSelectedType('all')} className="ml-1 hover:text-gray-900">×</button>
                </Badge>
              )}
              {selectedDiscipline !== 'all' && (
                <Badge variant="secondary" className="gap-1">
                  Discipline: {selectedDiscipline}
                  <button onClick={() => setSelectedDiscipline('all')} className="ml-1 hover:text-gray-900">×</button>
                </Badge>
              )}
              {selectedStage !== 'all' && (
                <Badge variant="secondary" className="gap-1">
                  Stage: {selectedStage}
                  <button onClick={() => setSelectedStage('all')} className="ml-1 hover:text-gray-900">×</button>
                </Badge>
              )}
              {selectedLocation !== 'all' && (
                <Badge variant="secondary" className="gap-1">
                  Location: {selectedLocation}
                  <button onClick={() => setSelectedLocation('all')} className="ml-1 hover:text-gray-900">×</button>
                </Badge>
              )}
              <button 
                onClick={() => {
                  setSearchQuery('');
                  setSelectedType('all');
                  setSelectedDiscipline('all');
                  setSelectedStage('all');
                  setSelectedLocation('all');
                }}
                className="text-sm text-blue-900 hover:text-blue-700 underline"
              >
                Clear all
              </button>
            </div>
          )}
        </div>

        {/* Opportunities Feed */}
        <div className="space-y-4 mb-8">
          {displayedOpportunities.length === 0 ? (
            <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
              <Briefcase className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">
                {activeTab === 'saved' ? 'No saved opportunities yet' : 'No opportunities found'}
              </h3>
              <p className="text-gray-600 text-sm">
                {activeTab === 'saved' 
                  ? 'Start saving opportunities to track them here'
                  : 'Try adjusting your search or filters'
                }
              </p>
            </div>
          ) : (
            displayedOpportunities.map((opp) => {
              const TypeIcon = getTypeIcon(opp.type);
              const deadlineStatus = getDeadlineStatus(opp.deadline);
              const isSaved = savedIds.includes(opp.id);
              
              return (
                <div key={opp.id} className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4 flex-1">
                      {/* Icon */}
                      <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                        <TypeIcon className="w-6 h-6 text-blue-900" />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        {/* Title & Type */}
                        <div className="flex items-start justify-between gap-3 mb-2">
                          <h3 className="font-semibold text-gray-900 text-lg">{opp.title}</h3>
                        </div>
                        
                        {/* Metadata Row */}
                        <div className="flex items-center gap-3 text-sm text-gray-600 mb-3 flex-wrap">
                          <Badge variant="outline" className="bg-blue-50 text-blue-900 border-blue-200">
                            {opp.type}
                          </Badge>
                          <Badge variant="outline" className="bg-purple-50 text-purple-900 border-purple-200">
                            {opp.careerStage}
                          </Badge>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5" />
                            {opp.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" />
                            {new Date(opp.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                          </span>
                          <Badge className={deadlineStatus.color}>
                            <Clock className="w-3 h-3 mr-1" />
                            {deadlineStatus.text}
                          </Badge>
                        </div>
                        
                        {/* Discipline Tags */}
                        <div className="flex gap-2 mb-3 flex-wrap">
                          {opp.disciplines.map((disc, idx) => (
                            <Badge key={idx} variant="secondary" className="text-xs">
                              <Tag className="w-3 h-3 mr-1" />
                              {disc}
                            </Badge>
                          ))}
                        </div>
                        
                        {/* AI-Generated Description */}
                        <div className="bg-purple-50 border border-purple-200 rounded-md p-3 mb-3">
                          <div className="flex items-start gap-2">
                            <Sparkles className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" />
                            <p className="text-sm text-purple-900">{opp.description}</p>
                          </div>
                        </div>
                        
                        {/* Additional Details */}
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          {opp.amount && (
                            <span className="flex items-center gap-1">
                              <DollarSign className="w-3.5 h-3.5" />
                              {opp.amount}
                            </span>
                          )}
                          {opp.duration && (
                            <span className="flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5" />
                              {opp.duration}
                            </span>
                          )}
                          <span className="text-gray-500">Source: {opp.source}</span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Actions */}
                    <div className="flex flex-col gap-2 flex-shrink-0">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => toggleSave(opp.id)}
                        className={isSaved ? 'bg-blue-50 border-blue-300' : ''}
                      >
                        {isSaved ? (
                          <>
                            <BookmarkCheck className="w-4 h-4 mr-2 text-blue-900" />
                            Saved
                          </>
                        ) : (
                          <>
                            <Bookmark className="w-4 h-4 mr-2" />
                            Save
                          </>
                        )}
                      </Button>
                      
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="default"
                            size="sm"
                            onClick={() => setSelectedOpportunity(opp)}
                            className="bg-blue-900 hover:bg-blue-800"
                          >
                            <ExternalLink className="w-4 h-4 mr-2" />
                            View Details
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle>{opp.title}</DialogTitle>
                            <DialogDescription>
                              {opp.type} • {opp.careerStage} • {opp.location}
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4 mt-4">
                            <div>
                              <h4 className="font-semibold mb-2">Description</h4>
                              <p className="text-sm text-gray-700">{opp.description}</p>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <h4 className="font-semibold mb-2 text-sm">Deadline</h4>
                                <p className="text-sm text-gray-700">
                                  {new Date(opp.deadline).toLocaleDateString('en-US', { 
                                    month: 'long', 
                                    day: 'numeric', 
                                    year: 'numeric' 
                                  })}
                                </p>
                              </div>
                              
                              {opp.amount && (
                                <div>
                                  <h4 className="font-semibold mb-2 text-sm">Funding Amount</h4>
                                  <p className="text-sm text-gray-700">{opp.amount}</p>
                                </div>
                              )}
                              
                              {opp.duration && (
                                <div>
                                  <h4 className="font-semibold mb-2 text-sm">Duration</h4>
                                  <p className="text-sm text-gray-700">{opp.duration}</p>
                                </div>
                              )}
                              
                              <div>
                                <h4 className="font-semibold mb-2 text-sm">Source</h4>
                                <p className="text-sm text-gray-700">{opp.source}</p>
                              </div>
                            </div>
                            
                            <div>
                              <h4 className="font-semibold mb-2 text-sm">Relevant Disciplines</h4>
                              <div className="flex gap-2 flex-wrap">
                                {opp.disciplines.map((disc, idx) => (
                                  <Badge key={idx} variant="secondary">{disc}</Badge>
                                ))}
                              </div>
                            </div>
                            
                            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                              <h4 className="font-semibold text-amber-900 mb-2 flex items-center gap-2">
                                <Info className="w-4 h-4" />
                                Important
                              </h4>
                              <p className="text-sm text-amber-800">
                                Please visit the official source website for complete application details, 
                                eligibility criteria, and submission requirements.
                              </p>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Ethics & Transparency Note */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-gray-600 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Ethics & Transparency</h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                Opportunities are aggregated from public academic sources for informational purposes. 
                The Bahujan Scholars Platform does not endorse any specific opportunity and is not responsible 
                for application processes or outcomes. Please verify all details directly with the funding organization 
                before applying.
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}