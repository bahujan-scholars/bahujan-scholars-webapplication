import { PublicLayout } from '@/app/components/PublicLayout';
import { Youtube, Play, Clock, Eye, AlertCircle, Loader, X } from 'lucide-react';
import { useState, useEffect } from 'react';

const YOUTUBE_API_KEY = 'AIzaSyBKe4rXViYFp25pemj84bSUkPDaRXeQ6AI';
const CHANNEL_ID = 'UCUWv9bz0X-enhn5REVtz4jw';

interface YouTubeVideo {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  thumbnailHigh: string;
  publishedAt: string;
  duration: string;
  viewCount: string;
  likeCount: string;
  videoUrl: string;
}

export default function YouTubePage() {
  const [videos, setVideos] = useState<YouTubeVideo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [featuredVideo, setFeaturedVideo] = useState<YouTubeVideo | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<YouTubeVideo | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchVideos();
  }, []);

  const openVideoModal = (video: YouTubeVideo) => {
    setSelectedVideo(video);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden'; // Prevent scrolling when modal is open
  };

  const closeVideoModal = () => {
    setIsModalOpen(false);
    setSelectedVideo(null);
    document.body.style.overflow = 'unset'; // Restore scrolling
  };

  // Close modal on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeVideoModal();
      }
    };

    if (isModalOpen) {
      window.addEventListener('keydown', handleEscape);
    }

    return () => {
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isModalOpen]);

  const fetchVideos = async () => {
    try {
      setLoading(true);
      setError(null);

      // Step 1: Get the list of video IDs from the channel
      const searchResponse = await fetch(
        `https://www.googleapis.com/youtube/v3/search?key=${YOUTUBE_API_KEY}&channelId=${CHANNEL_ID}&part=snippet,id&order=date&maxResults=20&type=video`
      );

      if (!searchResponse.ok) {
        throw new Error('Failed to fetch videos from YouTube');
      }

      const searchData = await searchResponse.json();

      if (!searchData.items || searchData.items.length === 0) {
        setVideos([]);
        return;
      }

      // Extract video IDs
      const videoIds = searchData.items.map((item: any) => item.id.videoId).join(',');

      // Step 2: Get detailed video information including duration and view count
      const detailsResponse = await fetch(
        `https://www.googleapis.com/youtube/v3/videos?key=${YOUTUBE_API_KEY}&id=${videoIds}&part=snippet,contentDetails,statistics`
      );

      if (!detailsResponse.ok) {
        throw new Error('Failed to fetch video details');
      }

      const detailsData = await detailsResponse.json();

      // Process videos
      const processedVideos: YouTubeVideo[] = detailsData.items.map((item: any) => {
        const duration = formatDuration(item.contentDetails.duration);
        const viewCount = formatViewCount(item.statistics.viewCount);

        return {
          id: item.id,
          title: item.snippet.title,
          description: item.snippet.description,
          thumbnail: item.snippet.thumbnails.medium.url,
          thumbnailHigh: item.snippet.thumbnails.high.url,
          publishedAt: item.snippet.publishedAt,
          duration: duration,
          viewCount: viewCount,
          likeCount: item.statistics.likeCount || '0',
          videoUrl: `https://www.youtube.com/watch?v=${item.id}`
        };
      });

      setVideos(processedVideos);
      
      // Set the first video as featured
      if (processedVideos.length > 0) {
        setFeaturedVideo(processedVideos[0]);
      }
    } catch (err) {
      console.error('Error fetching YouTube videos:', err);
      setError(err instanceof Error ? err.message : 'Failed to load videos');
    } finally {
      setLoading(false);
    }
  };

  // Convert ISO 8601 duration to readable format
  const formatDuration = (duration: string): string => {
    const match = duration.match(/PT(\d+H)?(\d+M)?(\d+S)?/);
    if (!match) return '0:00';

    const hours = (match[1] || '').replace('H', '');
    const minutes = (match[2] || '').replace('M', '');
    const seconds = (match[3] || '').replace('S', '');

    if (hours) {
      return `${hours}:${minutes.padStart(2, '0')}:${seconds.padStart(2, '0')}`;
    }
    return `${minutes || '0'}:${seconds.padStart(2, '0')}`;
  };

  // Format view count
  const formatViewCount = (count: string): string => {
    const num = parseInt(count);
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`;
    } else if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`;
    }
    return num.toString();
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 7) {
      return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    } else if (diffDays < 30) {
      const weeks = Math.floor(diffDays / 7);
      return `${weeks} week${weeks > 1 ? 's' : ''} ago`;
    } else if (diffDays < 365) {
      const months = Math.floor(diffDays / 30);
      return `${months} month${months > 1 ? 's' : ''} ago`;
    } else {
      const years = Math.floor(diffDays / 365);
      return `${years} year${years > 1 ? 's' : ''} ago`;
    }
  };

  const featuredVideos = videos.slice(0, 3);
  const recentVideos = videos.slice(3);

  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-red-50 via-white to-red-50 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto space-y-4">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-16 h-16 bg-red-600 rounded-2xl flex items-center justify-center shadow-lg">
                <Youtube className="w-9 h-9 text-white" />
              </div>
            </div>
            <h1 className="font-bold text-gray-900 text-[36px]">
              Bahujan Scholars YouTube Channel
            </h1>
            <p className="text-gray-600 text-[16px] max-w-2xl mx-auto">
              Access our library of educational webinars, mentorship sessions, success stories, and guidance on navigating graduate education globally.
            </p>
            <div className="pt-4">
              <a
                href="https://www.youtube.com/@BahujanScholars-up6ek"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all"
              >
                <Youtube className="w-5 h-5" />
                Subscribe to Our Channel
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Videos Section */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
              Featured Videos
            </h2>
            <p className="text-gray-600">
              Popular content from our mentorship community
            </p>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader className="w-8 h-8 animate-spin text-emerald-600" />
              <span className="ml-3 text-gray-600">Loading videos...</span>
            </div>
          ) : error ? (
            <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
              <AlertCircle className="w-12 h-12 text-red-600 mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-red-900 mb-2">Unable to Load Videos</h3>
              <p className="text-red-700 mb-4">{error}</p>
              <button 
                onClick={fetchVideos}
                className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-colors"
              >
                Try Again
              </button>
            </div>
          ) : videos.length === 0 ? (
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 text-center">
              <Youtube className="w-16 h-16 text-gray-400 mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No videos available</h3>
              <p className="text-gray-600">Check back soon for new content!</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {featuredVideos.map((video) => (
                <div 
                  key={video.id} 
                  onClick={() => openVideoModal(video)}
                  className="group cursor-pointer"
                >
                  <div className="relative rounded-xl overflow-hidden shadow-lg mb-4">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                      <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Play className="w-8 h-8 text-white ml-1" />
                      </div>
                    </div>
                    <div className="absolute bottom-3 right-3 bg-black/80 px-2 py-1 rounded text-white text-xs font-semibold flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {video.duration}
                    </div>
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2 group-hover:text-emerald-800 transition-colors line-clamp-2">
                    {video.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                    {video.description}
                  </p>
                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <Eye className="w-3 h-3" />
                      {video.viewCount} views
                    </span>
                    <span>•</span>
                    <span>{formatDate(video.publishedAt)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Recent Uploads Section */}
      <section className="py-12 lg:py-16 bg-gradient-to-br from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
              Recent Uploads
            </h2>
            <p className="text-gray-600">
              Latest videos from our community
            </p>
          </div>

          {!loading && !error && recentVideos.length > 0 && (
            <div className="grid md:grid-cols-3 gap-6">
              {recentVideos.map((video) => (
                <div 
                  key={video.id}
                  onClick={() => openVideoModal(video)}
                  className="group cursor-pointer"
                >
                  <div className="relative rounded-xl overflow-hidden shadow-lg mb-4">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                      <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Play className="w-8 h-8 text-white ml-1" />
                      </div>
                    </div>
                    <div className="absolute bottom-3 right-3 bg-black/80 px-2 py-1 rounded text-white text-xs font-semibold flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {video.duration}
                    </div>
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2 group-hover:text-emerald-800 transition-colors line-clamp-2">
                    {video.title}
                  </h3>
                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <Eye className="w-3 h-3" />
                      {video.viewCount} views
                    </span>
                    <span>•</span>
                    <span>{formatDate(video.publishedAt)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* YouTube Embed Section - Show featured video */}
      {featuredVideo && (
        <section className="py-12 lg:py-16 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
                Watch Our Latest Video
              </h2>
              <p className="text-gray-600">
                {featuredVideo.title}
              </p>
            </div>

            <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl">
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${featuredVideo.id}`}
                title={featuredVideo.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </div>
          </div>
        </section>
      )}

      {/* Call to Action */}
      
      {/* Video Modal */}
      {isModalOpen && selectedVideo && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 overflow-y-auto"
          onClick={closeVideoModal}
        >
          <div 
            className="relative w-full max-w-4xl my-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={closeVideoModal}
              className="absolute -top-10 right-0 text-white hover:text-red-400 transition-colors flex items-center gap-2 text-sm"
            >
              <span className="hidden sm:inline">Press ESC or click to close</span>
              <X className="w-6 h-6" />
            </button>

            {/* Video Player */}
            <div className="bg-black rounded-lg overflow-hidden shadow-2xl">
              <div className="aspect-video">
                <iframe
                  width="100%"
                  height="100%"
                  src={`https://www.youtube.com/embed/${selectedVideo.id}?autoplay=1`}
                  title={selectedVideo.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                ></iframe>
              </div>

              {/* Video Info */}
              <div className="bg-gray-900 p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                  {selectedVideo.title}
                </h3>
                <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-gray-300 mb-3">
                  <span className="flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    {selectedVideo.viewCount} views
                  </span>
                  <span>•</span>
                  <span>{formatDate(selectedVideo.publishedAt)}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {selectedVideo.duration}
                  </span>
                </div>
                {selectedVideo.description && (
                  null
                )}
                <div className="pt-3 border-t border-gray-700">
                  <a
                    href={selectedVideo.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-red-400 hover:text-red-300 transition-colors text-sm"
                  >
                    <Youtube className="w-4 h-4" />
                    Watch on YouTube
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </PublicLayout>
  );
}