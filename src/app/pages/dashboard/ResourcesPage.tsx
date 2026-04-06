import { DashboardLayout } from '@/app/components/DashboardLayout';
import { Folder, FileText, Download, Upload, Sparkles, Search, Filter, ChevronDown, Info, BookOpen, GraduationCap, FileCheck, ClipboardList } from 'lucide-react';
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
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/app/components/ui/collapsible';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/app/components/ui/dialog';

export default function ResourcesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedDiscipline, setSelectedDiscipline] = useState<string>('all');
  const [selectedUploader, setSelectedUploader] = useState<string>('all');
  const [guidelinesOpen, setGuidelinesOpen] = useState(false);

  const categories = [
    { name: 'Exam Papers', count: 45, icon: FileCheck, description: 'GRE, TOEFL, IELTS practice materials' },
    { name: 'Proposal Samples', count: 32, icon: FileText, description: 'Research and PhD proposals' },
    { name: 'Research Statements', count: 28, icon: BookOpen, description: 'Academic research statements' },
    { name: 'Templates', count: 18, icon: ClipboardList, description: 'CVs, SOPs, and application templates' },
  ];

  const recentResources = [
    { 
      id: 1,
      name: 'GRE Quantitative Practice Test 2025', 
      category: 'Exam Papers',
      discipline: 'General',
      date: '2026-01-15', 
      tags: ['GRE', 'Quantitative', 'Practice'],
      uploadedBy: 'Mentor',
      summary: 'Comprehensive GRE quantitative reasoning practice test with detailed solutions and scoring guide. Covers algebra, geometry, and data analysis.'
    },
    { 
      id: 2,
      name: 'PhD Computer Science Proposal Sample', 
      category: 'Proposal Samples',
      discipline: 'Computer Science',
      date: '2026-01-12', 
      tags: ['PhD', 'Computer Science', 'Research'],
      uploadedBy: 'Scholar',
      summary: 'Successful PhD research proposal in machine learning and AI ethics. Includes methodology, timeline, and budget considerations.'
    },
    { 
      id: 3,
      name: 'Research Statement Template - Social Sciences', 
      category: 'Research Statements',
      discipline: 'Social Sciences',
      date: '2026-01-10', 
      tags: ['Social Sciences', 'Template', 'Research'],
      uploadedBy: 'Mentor',
      summary: 'Structured template for crafting research statements in social sciences with examples and annotations for clarity.'
    },
    { 
      id: 4,
      name: 'Academic CV Template - Graduate Applications', 
      category: 'Templates',
      discipline: 'General',
      date: '2026-01-08', 
      tags: ['CV', 'Template', 'Graduate'],
      uploadedBy: 'Mentor',
      summary: 'Professional academic CV template optimized for graduate school applications with sections for research, publications, and teaching.'
    },
    { 
      id: 5,
      name: 'TOEFL Writing Sample Essays', 
      category: 'Exam Papers',
      discipline: 'General',
      date: '2026-01-05', 
      tags: ['TOEFL', 'Writing', 'Practice'],
      uploadedBy: 'Scholar',
      summary: 'Collection of high-scoring TOEFL independent and integrated writing task samples with examiner feedback.'
    },
    { 
      id: 6,
      name: 'Biology PhD Research Proposal - Genetics', 
      category: 'Proposal Samples',
      discipline: 'Life Sciences',
      date: '2026-01-03', 
      tags: ['PhD', 'Biology', 'Genetics'],
      uploadedBy: 'Mentor',
      summary: 'Detailed research proposal for a genetics PhD program with experimental design, literature review, and expected outcomes.'
    },
    { 
      id: 7,
      name: 'Economics Research Statement - Development Studies', 
      category: 'Research Statements',
      discipline: 'Economics',
      date: '2025-12-28', 
      tags: ['Economics', 'Development', 'Research'],
      uploadedBy: 'Scholar',
      summary: 'Research statement focusing on development economics with emphasis on poverty alleviation and policy impact analysis.'
    },
  ];

  // Filter resources based on search and filters
  const filteredResources = recentResources.filter(resource => {
    const matchesSearch = searchQuery === '' || 
      resource.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
      resource.summary.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesType = selectedType === 'all' || resource.category === selectedType;
    const matchesDiscipline = selectedDiscipline === 'all' || resource.discipline === selectedDiscipline;
    const matchesUploader = selectedUploader === 'all' || resource.uploadedBy === selectedUploader;
    
    return matchesSearch && matchesType && matchesDiscipline && matchesUploader;
  });

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">Resource Repository</h1>
            <p className="text-gray-600">Access curated academic resources and materials</p>
          </div>
          <div className="flex gap-3">
            <Dialog open={guidelinesOpen} onOpenChange={setGuidelinesOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" className="flex items-center gap-2">
                  <Info className="w-4 h-4" />
                  Upload Guidelines
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Upload Guidelines</DialogTitle>
                  <DialogDescription>
                    Please follow these guidelines when sharing resources with the community
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-6 mt-4">
                  <div>
                    <h3 className="font-semibold mb-2">Accepted Formats</h3>
                    <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
                      <li>PDF (.pdf) - Preferred format for most documents</li>
                      <li>Word Documents (.docx, .doc)</li>
                      <li>PowerPoint Presentations (.pptx, .ppt)</li>
                      <li>Plain Text (.txt)</li>
                      <li>Maximum file size: 25 MB</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold mb-2">Naming Conventions</h3>
                    <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
                      <li>Use descriptive, clear filenames</li>
                      <li>Include type and subject: "GRE-Math-Practice-Test.pdf"</li>
                      <li>Avoid special characters and spaces (use hyphens or underscores)</li>
                      <li>Include year if applicable: "PhD-Proposal-Sample-2025.pdf"</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold mb-2">Privacy & Ethical Sharing Guidelines</h3>
                    <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
                      <li>Only share resources you have permission to distribute</li>
                      <li>Remove all personal identifiable information (PII) from documents</li>
                      <li>Do not share copyrighted materials without authorization</li>
                      <li>Ensure documents are appropriate for academic use</li>
                      <li>Anonymize personal examples and case studies</li>
                      <li>Respect intellectual property and citation requirements</li>
                    </ul>
                  </div>
                  
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                    <h4 className="font-semibold text-amber-900 mb-2 flex items-center gap-2">
                      <Info className="w-4 h-4" />
                      Important Note
                    </h4>
                    <p className="text-sm text-amber-800">
                      All uploaded resources are reviewed for compliance. Resources that violate 
                      copyright or contain sensitive information will be removed.
                    </p>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
            
            <Button className="flex items-center gap-2 bg-blue-900 hover:bg-blue-800">
              <Upload className="w-5 h-5" />
              Upload Resource
            </Button>
          </div>
        </div>

        {/* AI Features Banner */}
        <div className="bg-gradient-to-r from-purple-50 to-blue-50 border-2 border-purple-200 rounded-lg p-6 mb-8">
          <div className="flex items-start gap-3">
            <Sparkles className="w-6 h-6 text-purple-600 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-purple-900 mb-2">AI-Enhanced Organization</h3>
              <p className="text-sm text-purple-800">
                Resources are automatically tagged, categorized, and summarized using AI. Smart search helps you find exactly what you need based on topics, disciplines, and keywords.
              </p>
            </div>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-gray-600" />
            <h2 className="text-lg font-semibold">Search & Filter Resources</h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* Search Bar */}
            <div className="lg:col-span-2 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search by topic, discipline, or keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            
            {/* Resource Type Filter */}
            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger>
                <SelectValue placeholder="Resource Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="Exam Papers">Exam Papers</SelectItem>
                <SelectItem value="Proposal Samples">Proposal Samples</SelectItem>
                <SelectItem value="Research Statements">Research Statements</SelectItem>
                <SelectItem value="Templates">Templates</SelectItem>
              </SelectContent>
            </Select>
            
            {/* Discipline Filter */}
            <Select value={selectedDiscipline} onValueChange={setSelectedDiscipline}>
              <SelectTrigger>
                <SelectValue placeholder="Discipline" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Disciplines</SelectItem>
                <SelectItem value="General">General</SelectItem>
                <SelectItem value="Computer Science">Computer Science</SelectItem>
                <SelectItem value="Life Sciences">Life Sciences</SelectItem>
                <SelectItem value="Social Sciences">Social Sciences</SelectItem>
                <SelectItem value="Economics">Economics</SelectItem>
                <SelectItem value="Engineering">Engineering</SelectItem>
                <SelectItem value="Humanities">Humanities</SelectItem>
              </SelectContent>
            </Select>
            
            {/* Uploaded By Filter */}
            <Select value={selectedUploader} onValueChange={setSelectedUploader}>
              <SelectTrigger>
                <SelectValue placeholder="Uploaded By" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Contributors</SelectItem>
                <SelectItem value="Mentor">Mentors</SelectItem>
                <SelectItem value="Scholar">Scholars</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          {/* Active Filters Display */}
          {(searchQuery || selectedType !== 'all' || selectedDiscipline !== 'all' || selectedUploader !== 'all') && (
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
              {selectedUploader !== 'all' && (
                <Badge variant="secondary" className="gap-1">
                  By: {selectedUploader}
                  <button onClick={() => setSelectedUploader('all')} className="ml-1 hover:text-gray-900">×</button>
                </Badge>
              )}
              <button 
                onClick={() => {
                  setSearchQuery('');
                  setSelectedType('all');
                  setSelectedDiscipline('all');
                  setSelectedUploader('all');
                }}
                className="text-sm text-blue-900 hover:text-blue-700 underline"
              >
                Clear all
              </button>
            </div>
          )}
        </div>

        {/* Categories */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Resource Categories</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat) => (
              <button 
                key={cat.name} 
                onClick={() => setSelectedType(cat.name)}
                className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg hover:border-blue-300 transition-all text-left group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                    <cat.icon className="w-6 h-6 text-blue-900" />
                  </div>
                  <span className="text-2xl font-bold text-blue-900">{cat.count}</span>
                </div>
                <h3 className="font-semibold mb-1">{cat.name}</h3>
                <p className="text-xs text-gray-600">{cat.description}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Recent Resources */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">
              {searchQuery || selectedType !== 'all' || selectedUploader !== 'all' 
                ? 'Filtered Resources' 
                : 'Recent Resources'}
            </h2>
            <span className="text-sm text-gray-600">
              {filteredResources.length} {filteredResources.length === 1 ? 'resource' : 'resources'}
            </span>
          </div>
          
          {filteredResources.length === 0 ? (
            <div className="text-center py-12">
              <Folder className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">No resources found</h3>
              <p className="text-gray-600 text-sm">Try adjusting your search or filters</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredResources.map((resource) => (
                <div key={resource.id} className="border border-gray-200 rounded-lg p-5 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                        <FileText className="w-6 h-6 text-blue-900" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 mb-1">{resource.name}</h3>
                        
                        <div className="flex items-center gap-3 text-sm text-gray-600 mb-2 flex-wrap">
                          <Badge variant="outline" className="bg-blue-50 text-blue-900 border-blue-200">
                            {resource.category}
                          </Badge>
                          <span className="flex items-center gap-1">
                            <GraduationCap className="w-3.5 h-3.5" />
                            {resource.uploadedBy}
                          </span>
                          <span>•</span>
                          <span>{new Date(resource.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                        </div>
                        
                        {/* Tags */}
                        <div className="flex gap-2 mb-3 flex-wrap">
                          {resource.tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        
                        {/* AI-Generated Summary */}
                        <div className="bg-purple-50 border border-purple-200 rounded-md p-3 mb-2">
                          <div className="flex items-start gap-2">
                            <Sparkles className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" />
                            <p className="text-sm text-purple-900">{resource.summary}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <Button variant="outline" className="flex items-center gap-2 flex-shrink-0">
                      <Download className="w-4 h-4" />
                      Download
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Ethics & Usage Note */}
        <div className="mt-8 bg-gray-50 border border-gray-200 rounded-lg p-6">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-gray-600 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Ethics & Usage</h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                Resources are shared for academic support within the Bahujan Scholars community. 
                Please use these materials ethically and respect intellectual property rights. 
                All resources should be used for educational purposes only and should not be redistributed 
                outside the platform without permission.
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}