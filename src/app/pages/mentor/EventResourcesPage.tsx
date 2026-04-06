import { MentorLayout } from '@/app/components/MentorLayout';
import { useState } from 'react';
import { Calendar, Download, FileText, Presentation, Video, Search, Filter, ExternalLink } from 'lucide-react';

interface EventResource {
  id: string;
  eventTitle: string;
  eventDate: string;
  speaker: string;
  resources: {
    type: 'presentation' | 'document' | 'recording' | 'notes';
    name: string;
    size: string;
    downloadUrl: string;
  }[];
  category: 'Webinar' | 'Workshop' | 'Panel Discussion';
}

export default function EventResourcesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState<'all' | EventResource['category']>('all');

  // Mock event resources data
  const eventResources: EventResource[] = [
    {
      id: '1',
      eventTitle: 'Graduate School Applications 101',
      eventDate: '2026-01-15',
      speaker: 'Dr. Priya Sharma',
      category: 'Webinar',
      resources: [
        {
          type: 'presentation',
          name: 'PhD Application Guide Slides.pdf',
          size: '2.4 MB',
          downloadUrl: '#'
        },
        {
          type: 'document',
          name: 'Application Timeline Checklist.docx',
          size: '156 KB',
          downloadUrl: '#'
        },
        {
          type: 'recording',
          name: 'Session Recording.mp4',
          size: '245 MB',
          downloadUrl: '#'
        },
        {
          type: 'notes',
          name: 'Q&A Session Notes.pdf',
          size: '890 KB',
          downloadUrl: '#'
        }
      ]
    },
    {
      id: '2',
      eventTitle: 'Fellowship Funding Strategies',
      eventDate: '2026-01-08',
      speaker: 'Prof. Raj Kumar',
      category: 'Workshop',
      resources: [
        {
          type: 'presentation',
          name: 'Fellowship Opportunities.pptx',
          size: '3.1 MB',
          downloadUrl: '#'
        },
        {
          type: 'document',
          name: 'Fellowship Application Template.docx',
          size: '234 KB',
          downloadUrl: '#'
        },
        {
          type: 'document',
          name: 'Top 50 Fellowships List.pdf',
          size: '567 KB',
          downloadUrl: '#'
        }
      ]
    },
    {
      id: '3',
      eventTitle: 'Writing Strong Research Statements',
      eventDate: '2025-12-20',
      speaker: 'Dr. Anita Patel',
      category: 'Workshop',
      resources: [
        {
          type: 'presentation',
          name: 'Research Statement Workshop.pdf',
          size: '1.8 MB',
          downloadUrl: '#'
        },
        {
          type: 'document',
          name: 'Research Statement Examples.pdf',
          size: '1.2 MB',
          downloadUrl: '#'
        },
        {
          type: 'recording',
          name: 'Workshop Recording.mp4',
          size: '198 MB',
          downloadUrl: '#'
        },
        {
          type: 'notes',
          name: 'Writing Tips Handout.pdf',
          size: '445 KB',
          downloadUrl: '#'
        }
      ]
    },
    {
      id: '4',
      eventTitle: 'Navigating Academic Interviews',
      eventDate: '2025-12-10',
      speaker: 'Dr. Karthik Reddy',
      category: 'Panel Discussion',
      resources: [
        {
          type: 'document',
          name: 'Interview Preparation Guide.pdf',
          size: '1.5 MB',
          downloadUrl: '#'
        },
        {
          type: 'document',
          name: 'Common Interview Questions.docx',
          size: '178 KB',
          downloadUrl: '#'
        },
        {
          type: 'recording',
          name: 'Panel Discussion Recording.mp4',
          size: '312 MB',
          downloadUrl: '#'
        }
      ]
    },
    {
      id: '5',
      eventTitle: 'International PhD Opportunities',
      eventDate: '2025-11-28',
      speaker: 'Prof. Meena Iyer',
      category: 'Webinar',
      resources: [
        {
          type: 'presentation',
          name: 'PhD Opportunities Global Overview.pdf',
          size: '4.2 MB',
          downloadUrl: '#'
        },
        {
          type: 'document',
          name: 'Country-wise PhD Guide.pdf',
          size: '2.1 MB',
          downloadUrl: '#'
        },
        {
          type: 'document',
          name: 'Funding Sources Database.xlsx',
          size: '892 KB',
          downloadUrl: '#'
        }
      ]
    },
    {
      id: '6',
      eventTitle: 'Building Your Academic Network',
      eventDate: '2025-11-15',
      speaker: 'Dr. Suresh Nair',
      category: 'Workshop',
      resources: [
        {
          type: 'presentation',
          name: 'Networking Strategies.pptx',
          size: '2.7 MB',
          downloadUrl: '#'
        },
        {
          type: 'document',
          name: 'Email Templates for Outreach.docx',
          size: '156 KB',
          downloadUrl: '#'
        },
        {
          type: 'notes',
          name: 'Networking Best Practices.pdf',
          size: '678 KB',
          downloadUrl: '#'
        }
      ]
    }
  ];

  const getResourceIcon = (type: EventResource['resources'][0]['type']) => {
    switch (type) {
      case 'presentation':
        return <Presentation className="w-5 h-5 text-blue-600" />;
      case 'document':
        return <FileText className="w-5 h-5 text-gray-600" />;
      case 'recording':
        return <Video className="w-5 h-5 text-purple-600" />;
      case 'notes':
        return <FileText className="w-5 h-5 text-teal-600" />;
    }
  };

  const getResourceTypeLabel = (type: EventResource['resources'][0]['type']) => {
    switch (type) {
      case 'presentation':
        return 'Presentation';
      case 'document':
        return 'Document';
      case 'recording':
        return 'Recording';
      case 'notes':
        return 'Notes';
    }
  };

  const getCategoryColor = (category: EventResource['category']) => {
    switch (category) {
      case 'Webinar':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Workshop':
        return 'bg-teal-100 text-teal-700 border-teal-200';
      case 'Panel Discussion':
        return 'bg-purple-100 text-purple-700 border-purple-200';
    }
  };

  const filteredEvents = eventResources.filter(event => {
    const matchesSearch = event.eventTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.speaker.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterCategory === 'all' || event.category === filterCategory;
    return matchesSearch && matchesFilter;
  });

  return (
    <MentorLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-3">Event Resources</h1>
          <p className="text-lg text-gray-600">
            Access materials, presentations, and recordings from past events
          </p>
        </div>

        {/* Info Banner */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
          <div className="flex items-start gap-3">
            <Calendar className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-blue-900 mb-1">
                Resources from Community Events
              </p>
              <p className="text-sm text-blue-800">
                Download presentations, documents, and recordings from webinars and workshops. 
                All resources are uploaded by admin/speakers.
              </p>
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-xl border-2 border-gray-200 p-6 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by event name or speaker..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Filter */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value as typeof filterCategory)}
                className="pl-10 pr-8 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white min-w-[200px]"
              >
                <option value="all">All Categories</option>
                <option value="Webinar">Webinar</option>
                <option value="Workshop">Workshop</option>
                <option value="Panel Discussion">Panel Discussion</option>
              </select>
            </div>
          </div>
        </div>

        {/* Events List */}
        <div className="space-y-6">
          {filteredEvents.map((event) => (
            <div
              key={event.id}
              className="bg-white rounded-xl border-2 border-gray-200 overflow-hidden"
            >
              {/* Event Header */}
              <div className="bg-gradient-to-r from-blue-50 to-teal-50 border-b border-gray-200 p-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getCategoryColor(event.category)}`}>
                        {event.category}
                      </span>
                      <span className="text-sm text-gray-600">
                        {new Date(event.eventDate).toLocaleDateString('en-US', {
                          month: 'long',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </span>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">
                      {event.eventTitle}
                    </h2>
                    <p className="text-sm text-gray-600">
                      Speaker: <span className="font-semibold">{event.speaker}</span>
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-gray-900 mb-1">
                      {event.resources.length} Resources
                    </p>
                    <p className="text-xs text-gray-500">Available for download</p>
                  </div>
                </div>
              </div>

              {/* Resources List */}
              <div className="p-6">
                <div className="grid md:grid-cols-2 gap-4">
                  {event.resources.map((resource, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 transition-colors group"
                    >
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <div className="flex-shrink-0">
                          {getResourceIcon(resource.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-gray-900 truncate">
                            {resource.name}
                          </p>
                          <div className="flex items-center gap-2 text-xs text-gray-500 mt-0.5">
                            <span>{getResourceTypeLabel(resource.type)}</span>
                            <span>•</span>
                            <span>{resource.size}</span>
                          </div>
                        </div>
                      </div>
                      <a
                        href={resource.downloadUrl}
                        className="flex-shrink-0 p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        download
                      >
                        <Download className="w-5 h-5" />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredEvents.length === 0 && (
          <div className="bg-white rounded-xl border-2 border-gray-200 p-12 text-center">
            <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">No events found</h3>
            <p className="text-gray-600">Try adjusting your search or filter</p>
          </div>
        )}

        {/* Help Section */}
        <div className="mt-8 bg-gradient-to-r from-teal-50 to-blue-50 border-2 border-teal-200 rounded-xl p-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-teal-100 rounded-lg">
              <ExternalLink className="w-6 h-6 text-teal-700" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Looking for Upcoming Events?
              </h3>
              <p className="text-gray-700 mb-4">
                Check the public Events page to register for upcoming webinars, workshops, and panel discussions.
              </p>
              <a
                href="/events"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-lg font-semibold text-sm transition-colors"
              >
                View Upcoming Events
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </MentorLayout>
  );
}
