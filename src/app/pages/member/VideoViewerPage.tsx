import { MemberLayout } from '@/app/components/MemberLayout';
import { ArrowLeft, Bookmark, Share2, Download, ThumbsUp, MessageSquare, Calendar, User, CheckCircle, X } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useState } from 'react';

export default function VideoViewerPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isSaved, setIsSaved] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Get video data from navigation state or use default
  const videoData = location.state?.video || {
    id: 1,
    title: 'Mastering the PhD Application Process',
    mentor: 'Dr. Anjali Mehta',
    mentorTitle: 'Professor, Stanford University',
    date: '2026-01-15',
    duration: '85 min',
    views: 342,
    description: 'A comprehensive guide to the PhD application process, covering everything from choosing the right programs to writing compelling statements of purpose and preparing for interviews.',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
  };

  const toggleSave = () => {
    setIsSaved(!isSaved);
    setToastMessage(isSaved ? 'Removed from saved recordings' : 'Saved to your profile');
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  const handleShare = () => {
    setToastMessage('Link copied to clipboard');
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  const handleDownload = () => {
    setToastMessage('Download started');
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  const relatedVideos = [
    {
      id: 2,
      title: 'Writing Compelling Research Proposals',
      mentor: 'Dr. Rajesh Kumar',
      duration: '60 min',
      views: 287
    },
    {
      id: 3,
      title: 'Building Your Academic Network',
      mentor: 'Dr. Priya Sharma',
      duration: '75 min',
      views: 195
    },
    {
      id: 4,
      title: 'Fellowship Application Masterclass',
      mentor: 'Dr. Amit Patel',
      duration: '90 min',
      views: 428
    }
  ];

  return (
    <MemberLayout>
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 font-medium"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Recordings
        </button>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Video Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Video Player */}
            <div className="bg-black rounded-xl overflow-hidden aspect-video">
              <iframe
                src={videoData.videoUrl}
                title={videoData.title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            {/* Video Info */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h1 className="text-2xl font-bold text-gray-900 mb-3">{videoData.title}</h1>
              
              <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-200">
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <span>{videoData.views} views</span>
                  <span>•</span>
                  <span>{new Date(videoData.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                  <span>•</span>
                  <span>{videoData.duration}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 mb-6">
                <button
                  onClick={toggleSave}
                  className={`flex-1 px-4 py-2.5 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 ${
                    isSaved
                      ? 'bg-blue-100 text-blue-700'
                      : 'border border-gray-300 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                  {isSaved ? 'Saved' : 'Save'}
                </button>
                <button
                  onClick={handleShare}
                  className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                >
                  <Share2 className="w-4 h-4" />
                  Share
                </button>
                <button
                  onClick={handleDownload}
                  className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download
                </button>
              </div>

              {/* Mentor Info */}
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg mb-6">
                <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center">
                  <span className="text-lg font-bold text-purple-600">
                    {videoData.mentor.charAt(0)}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">{videoData.mentor}</p>
                  <p className="text-sm text-gray-600">{videoData.mentorTitle}</p>
                </div>
              </div>

              {/* Description */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">About this session</h3>
                <p className="text-gray-700 leading-relaxed">{videoData.description}</p>
              </div>
            </div>

            {/* Comments Section */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center gap-2 mb-4">
                <MessageSquare className="w-5 h-5 text-gray-700" />
                <h3 className="font-semibold text-gray-900">Discussion</h3>
              </div>
              <div className="text-center py-8 text-gray-500">
                <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-sm">Comments are available for Scholar members</p>
                <p className="text-xs text-gray-400 mt-1">Apply for Scholar status to join the discussion</p>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Related Videos */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Related Sessions</h3>
              <div className="space-y-4">
                {relatedVideos.map((video) => (
                  <div
                    key={video.id}
                    className="flex gap-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
                    onClick={() => {
                      // Navigate to this video
                      setToastMessage(`Loading: ${video.title}`);
                      setShowToast(true);
                      setTimeout(() => setShowToast(false), 2000);
                    }}
                  >
                    <div className="w-32 h-20 bg-gray-200 rounded flex-shrink-0 flex items-center justify-center">
                      <span className="text-xs text-gray-500">{video.duration}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-gray-900 text-sm mb-1 line-clamp-2">
                        {video.title}
                      </h4>
                      <p className="text-xs text-gray-600 mb-1">{video.mentor}</p>
                      <p className="text-xs text-gray-500">{video.views} views</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link
                to="/member/recordings"
                className="block mt-4 text-center px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg text-sm font-medium transition-colors"
              >
                View All Recordings
              </Link>
            </div>

            {/* Session Info */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">
              <h3 className="font-semibold text-blue-900 mb-3">Session Information</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-2">
                  <Calendar className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-blue-900">Recorded on</p>
                    <p className="text-blue-700">
                      {new Date(videoData.date).toLocaleDateString('en-US', {
                        weekday: 'long',
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <User className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-blue-900">Facilitator</p>
                    <p className="text-blue-700">{videoData.mentor}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-20 right-4 z-50 animate-slide-in-right">
          <div className="bg-gray-900 text-white px-6 py-4 rounded-lg shadow-xl flex items-center gap-3">
            <CheckCircle className="w-5 h-5" />
            <p className="font-medium">{toastMessage}</p>
            <button
              onClick={() => setShowToast(false)}
              className="ml-2 p-1 hover:bg-gray-800 rounded transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </MemberLayout>
  );
}
