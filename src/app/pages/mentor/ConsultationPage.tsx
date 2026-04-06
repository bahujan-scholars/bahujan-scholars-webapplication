import { MentorLayout } from '@/app/components/MentorLayout';
import { useState } from 'react';
import { MessageCircle, Plus, Search, Filter, Heart, MessageSquare, Clock, User, ArrowRight } from 'lucide-react';

interface Post {
  id: string;
  author: {
    name: string;
    role: 'Mentor' | 'Scholar' | 'Community Member';
    institution?: string;
  };
  type: 'offering_help' | 'seeking_collaborators' | 'question' | 'discussion';
  title: string;
  content: string;
  tags: string[];
  createdAt: string;
  replies: number;
  likes: number;
}

export default function ConsultationPage() {
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [postType, setPostType] = useState<Post['type']>('offering_help');
  const [postTitle, setPostTitle] = useState('');
  const [postContent, setPostContent] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | Post['type']>('all');

  // Mock posts data
  const posts: Post[] = [
    {
      id: '1',
      author: {
        name: 'Dr. Priya Sharma',
        role: 'Mentor',
        institution: 'Stanford University'
      },
      type: 'offering_help',
      title: 'Offering Help with PhD Applications to US Universities',
      content: 'I have experience with PhD applications to top US universities in Computer Science. Happy to review SOPs and provide guidance on the application process. Feel free to reach out!',
      tags: ['PhD Applications', 'Computer Science', 'USA'],
      createdAt: '2026-02-08',
      replies: 12,
      likes: 24
    },
    {
      id: '2',
      author: {
        name: 'Rahul Mehta',
        role: 'Scholar',
        institution: 'IIT Bombay'
      },
      type: 'seeking_collaborators',
      title: 'Looking for Co-authors for Machine Learning Research Paper',
      content: 'Working on a research paper about neural networks for image classification. Looking for collaborators with experience in deep learning and computer vision. Timeline: 3-4 months.',
      tags: ['Machine Learning', 'Research Collaboration', 'Computer Vision'],
      createdAt: '2026-02-07',
      replies: 8,
      likes: 15
    },
    {
      id: '3',
      author: {
        name: 'Prof. Amit Kumar',
        role: 'Mentor',
        institution: 'MIT'
      },
      type: 'offering_help',
      title: 'Guidance Available for Research Proposal Writing',
      content: 'Can help with structuring research proposals for fellowship applications. Particularly experienced with NSF, Fulbright, and Chevening fellowships.',
      tags: ['Research Proposals', 'Fellowships', 'Writing'],
      createdAt: '2026-02-06',
      replies: 18,
      likes: 32
    },
    {
      id: '4',
      author: {
        name: 'Ananya Singh',
        role: 'Scholar',
        institution: 'DU'
      },
      type: 'question',
      title: 'How to Choose Between Multiple PhD Offers?',
      content: 'I have received PhD offers from 3 universities in Europe. What factors should I consider while making my decision? Looking for advice from mentors who have navigated this process.',
      tags: ['PhD', 'Career Advice', 'Europe'],
      createdAt: '2026-02-05',
      replies: 22,
      likes: 18
    },
    {
      id: '5',
      author: {
        name: 'Dr. Meena Iyer',
        role: 'Mentor',
        institution: 'Oxford University'
      },
      type: 'discussion',
      title: 'Best Practices for Remote Research Collaborations',
      content: 'Let\'s discuss effective strategies for maintaining productive research collaborations across different time zones and cultures. Share your experiences!',
      tags: ['Research', 'Collaboration', 'Remote Work'],
      createdAt: '2026-02-04',
      replies: 15,
      likes: 28
    }
  ];

  const availableTags = [
    'PhD Applications', 'Research', 'Fellowships', 'Writing', 'Career Advice',
    'Computer Science', 'Machine Learning', 'Data Science', 'Social Sciences',
    'USA', 'UK', 'Europe', 'Collaboration', 'Mentorship'
  ];

  const getTypeColor = (type: Post['type']) => {
    switch (type) {
      case 'offering_help':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'seeking_collaborators':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'question':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'discussion':
        return 'bg-amber-100 text-amber-800 border-amber-200';
    }
  };

  const getTypeLabel = (type: Post['type']) => {
    switch (type) {
      case 'offering_help':
        return 'Offering Help';
      case 'seeking_collaborators':
        return 'Seeking Collaborators';
      case 'question':
        return 'Question';
      case 'discussion':
        return 'Discussion';
    }
  };

  const getRoleBadgeColor = (role: Post['author']['role']) => {
    switch (role) {
      case 'Mentor':
        return 'bg-blue-100 text-blue-700';
      case 'Scholar':
        return 'bg-teal-100 text-teal-700';
      case 'Community Member':
        return 'bg-gray-100 text-gray-700';
    }
  };

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterType === 'all' || post.type === filterType;
    return matchesSearch && matchesFilter;
  });

  const handleCreatePost = () => {
    // In real app, this would submit to backend
    console.log('Creating post:', { postType, postTitle, postContent, selectedTags });
    setShowCreatePost(false);
    setPostType('offering_help');
    setPostTitle('');
    setPostContent('');
    setSelectedTags([]);
  };

  return (
    <MentorLayout>
      <div className="max-w-6xl mx-auto">
        {/* Header with Create Button */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Consultation</h1>
            <p className="text-gray-600">
              Community help & collaboration space for mentors and scholars
            </p>
          </div>
          <button
            onClick={() => setShowCreatePost(true)}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white font-semibold rounded-xl shadow-md transition-all whitespace-nowrap"
          >
            <Plus className="w-5 h-5" />
            Create Post
          </button>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-xl border-2 border-gray-200 p-6 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search posts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Filter */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value as typeof filterType)}
                className="pl-10 pr-8 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white min-w-[200px]"
              >
                <option value="all">All Types</option>
                <option value="offering_help">Offering Help</option>
                <option value="seeking_collaborators">Seeking Collaborators</option>
                <option value="question">Questions</option>
                <option value="discussion">Discussions</option>
              </select>
            </div>
          </div>
        </div>

        {/* Posts List */}
        <div className="space-y-4">
          {filteredPosts.map((post) => (
            <div
              key={post.id}
              className="bg-white rounded-xl border-2 border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all p-6"
            >
              {/* Post Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-3 flex-1">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-lg">
                      {post.author.name.charAt(0)}
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-gray-900">{post.author.name}</h3>
                      <span className={`px-2 py-0.5 rounded text-xs font-semibold ${getRoleBadgeColor(post.author.role)}`}>
                        {post.author.role}
                      </span>
                    </div>
                    {post.author.institution && (
                      <p className="text-sm text-gray-600">{post.author.institution}</p>
                    )}
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getTypeColor(post.type)}`}>
                  {getTypeLabel(post.type)}
                </span>
              </div>

              {/* Post Content */}
              <div className="mb-4">
                <h2 className="text-xl font-bold text-gray-900 mb-2">{post.title}</h2>
                <p className="text-gray-700 leading-relaxed">{post.content}</p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Post Footer */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{new Date(post.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MessageSquare className="w-4 h-4" />
                    <span>{post.replies} replies</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Heart className="w-4 h-4" />
                    <span>{post.likes} likes</span>
                  </div>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg font-semibold transition-colors">
                  <span>View & Reply</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredPosts.length === 0 && (
          <div className="bg-white rounded-xl border-2 border-gray-200 p-12 text-center">
            <MessageCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">No posts found</h3>
            <p className="text-gray-600">Try adjusting your search or filter</p>
          </div>
        )}
      </div>

      {/* Create Post Modal */}
      {showCreatePost && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Create New Post</h2>
              <button
                onClick={() => setShowCreatePost(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <span className="text-2xl text-gray-400">×</span>
              </button>
            </div>

            <div className="space-y-6">
              {/* Post Type */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                  Post Type
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { value: 'offering_help', label: 'Offering Help' },
                    { value: 'seeking_collaborators', label: 'Seeking Collaborators' },
                    { value: 'question', label: 'Question' },
                    { value: 'discussion', label: 'Discussion' }
                  ].map((type) => (
                    <button
                      key={type.value}
                      onClick={() => setPostType(type.value as Post['type'])}
                      className={`px-4 py-3 rounded-lg border-2 font-medium transition-all ${
                        postType === type.value
                          ? 'border-blue-600 bg-blue-50 text-blue-900'
                          : 'border-gray-200 hover:border-gray-300 text-gray-700'
                      }`}
                    >
                      {type.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Title */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Title
                </label>
                <input
                  type="text"
                  value={postTitle}
                  onChange={(e) => setPostTitle(e.target.value)}
                  placeholder="Brief, descriptive title for your post"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Content */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Content
                </label>
                <textarea
                  value={postContent}
                  onChange={(e) => setPostContent(e.target.value)}
                  placeholder="Provide details about your post..."
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
              </div>

              {/* Tags */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Tags (Select up to 5)
                </label>
                <div className="flex flex-wrap gap-2">
                  {availableTags.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => {
                        if (selectedTags.includes(tag)) {
                          setSelectedTags(selectedTags.filter(t => t !== tag));
                        } else if (selectedTags.length < 5) {
                          setSelectedTags([...selectedTags, tag]);
                        }
                      }}
                      className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-all ${
                        selectedTags.includes(tag)
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'bg-gray-100 text-gray-700 border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  {selectedTags.length}/5 tags selected
                </p>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-4 border-t">
                <button
                  onClick={() => setShowCreatePost(false)}
                  className="flex-1 px-4 py-3 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg font-semibold transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreatePost}
                  disabled={!postTitle || !postContent}
                  className={`flex-1 px-4 py-3 rounded-lg font-semibold transition-colors ${
                    postTitle && postContent
                      ? 'bg-blue-600 hover:bg-blue-700 text-white'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  Create Post
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </MentorLayout>
  );
}