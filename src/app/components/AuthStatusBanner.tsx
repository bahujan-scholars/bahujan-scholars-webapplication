import { AlertCircle, CheckCircle2, X } from 'lucide-react';
import { useState, useEffect } from 'react';

export function AuthStatusBanner() {
  // Disabled - silent authentication mode
  return null;
}

export function BackendConnectedBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Check if backend is connected
    const checkBackend = async () => {
      try {
        const response = await fetch(
          'https://etavqyrrlfmhuftuhkfg.supabase.co/functions/v1/make-server-929e102c/health'
        );
        
        if (response.ok) {
          const data = await response.json();
          if (data.version?.includes('auth-integrated')) {
            setShow(true);
            setTimeout(() => setShow(false), 5000);
          }
        }
      } catch (error) {
        // Backend not available, don't show anything
      }
    };

    checkBackend();
  }, []);

  if (!show) return null;

  return (
    <div className="fixed top-4 right-4 z-[9999] max-w-md animate-in slide-in-from-top-2">
      <div className="bg-emerald-50 border border-emerald-200 rounded-lg shadow-lg p-4 flex items-start gap-3">
        <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
        <div className="flex-1">
          <h3 className="font-semibold text-emerald-900 mb-1">
            Backend Connected
          </h3>
          <p className="text-sm text-emerald-800">
            Authentication server is live and running.
          </p>
        </div>
        <button
          onClick={() => setShow(false)}
          className="text-emerald-600 hover:text-emerald-800 flex-shrink-0"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}