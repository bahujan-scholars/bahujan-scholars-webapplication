import { Video, Mic, MicOff, VideoOff, Phone, Users, MessageSquare, Share2, MoreVertical, Monitor } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/app/contexts/AuthContext';

export default function ZoomMeetingPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [meetingTime, setMeetingTime] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setMeetingTime(prev => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleEndMeeting = () => {
    if (window.opener) {
      window.close();
    } else {
      // Redirect based on user role
      if (user?.role === 'mentor') {
        navigate('/mentor');
      } else if (user?.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/mentee');
      }
    }
  };

  return (
    <div className="h-screen bg-gray-900 flex flex-col">
      {/* Top Bar */}
      <div className="bg-gray-800 px-4 py-3 flex items-center justify-between border-b border-gray-700">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
            <span className="text-white text-sm font-medium">{formatTime(meetingTime)}</span>
          </div>
          <span className="text-gray-300 text-sm">|</span>
          <span className="text-white text-sm font-medium">Application Essay Review</span>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-3 py-1.5 bg-gray-700 text-white rounded text-sm hover:bg-gray-600 transition-colors">
            Security
          </button>
          <button className="px-3 py-1.5 bg-gray-700 text-white rounded text-sm hover:bg-gray-600 transition-colors flex items-center gap-2">
            <Users className="w-4 h-4" />
            <span>2</span>
          </button>
        </div>
      </div>

      {/* Main Video Area */}
      <div className="flex-1 relative p-4 flex items-center justify-center">
        {/* Mentor Video (Main) */}
        <div className="relative w-full max-w-5xl aspect-video bg-gray-800 rounded-lg overflow-hidden shadow-2xl">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-32 h-32 bg-purple-600 rounded-full flex items-center justify-center">
              <span className="text-white text-5xl font-bold">PS</span>
            </div>
          </div>
          <div className="absolute bottom-4 left-4 bg-black/60 px-3 py-2 rounded">
            <span className="text-white text-sm font-medium">Dr. Priya Sharma</span>
          </div>
          <div className="absolute top-4 right-4 flex items-center gap-2 bg-green-600 px-3 py-1.5 rounded">
            <Mic className="w-4 h-4 text-white" />
            <span className="text-white text-sm font-medium">Speaking</span>
          </div>
        </div>

        {/* Your Video (Small) */}
        <div className="absolute top-8 right-8 w-48 aspect-video bg-gray-700 rounded-lg overflow-hidden border-2 border-gray-600 shadow-xl">
          <div className="relative h-full flex items-center justify-center">
            {isVideoOff ? (
              <div className="w-16 h-16 bg-gray-600 rounded-full flex items-center justify-center">
                <span className="text-white text-2xl font-bold">You</span>
              </div>
            ) : (
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white text-2xl font-bold">You</span>
              </div>
            )}
            <div className="absolute bottom-2 left-2 bg-black/60 px-2 py-1 rounded">
              <span className="text-white text-xs font-medium">You</span>
            </div>
            {isVideoOff && (
              <div className="absolute top-2 right-2 bg-red-600 rounded-full p-1">
                <VideoOff className="w-3 h-3 text-white" />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="bg-gray-800 px-6 py-4 flex items-center justify-between border-t border-gray-700">
        <div className="flex items-center gap-2">
          {/* Mute/Unmute */}
          <button
            onClick={() => setIsMuted(!isMuted)}
            className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors ${
              isMuted ? 'bg-red-600 hover:bg-red-700' : 'bg-gray-700 hover:bg-gray-600'
            }`}
          >
            {isMuted ? (
              <MicOff className="w-5 h-5 text-white" />
            ) : (
              <Mic className="w-5 h-5 text-white" />
            )}
            <span className="text-white text-xs">{isMuted ? 'Unmute' : 'Mute'}</span>
          </button>

          {/* Start/Stop Video */}
          <button
            onClick={() => setIsVideoOff(!isVideoOff)}
            className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors ${
              isVideoOff ? 'bg-red-600 hover:bg-red-700' : 'bg-gray-700 hover:bg-gray-600'
            }`}
          >
            {isVideoOff ? (
              <VideoOff className="w-5 h-5 text-white" />
            ) : (
              <Video className="w-5 h-5 text-white" />
            )}
            <span className="text-white text-xs">{isVideoOff ? 'Start Video' : 'Stop Video'}</span>
          </button>

          {/* Share Screen */}
          <button className="flex flex-col items-center gap-1 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors">
            <Monitor className="w-5 h-5 text-white" />
            <span className="text-white text-xs">Share</span>
          </button>

          {/* Chat */}
          <button className="flex flex-col items-center gap-1 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors">
            <MessageSquare className="w-5 h-5 text-white" />
            <span className="text-white text-xs">Chat</span>
          </button>

          {/* More */}
          <button className="flex flex-col items-center gap-1 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors">
            <MoreVertical className="w-5 h-5 text-white" />
            <span className="text-white text-xs">More</span>
          </button>
        </div>

        {/* End Meeting */}
        <button
          onClick={handleEndMeeting}
          className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-colors flex items-center gap-2"
        >
          <Phone className="w-5 h-5 rotate-[135deg]" />
          End Meeting
        </button>
      </div>

      {/* Meeting Info Banner */}
      <div className="absolute top-20 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white px-6 py-3 rounded-lg shadow-lg">
        <p className="text-sm font-medium">
          ✓ You have joined the meeting with Dr. Priya Sharma
        </p>
      </div>
    </div>
  );
}