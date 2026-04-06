import { useState } from 'react';
import { projectId, publicAnonKey } from '/utils/supabase/info';
import { Loader, CheckCircle, XCircle } from 'lucide-react';

export default function YouTubeDebugPage() {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<any>(null);

  const findChannelId = async () => {
    try {
      setLoading(true);
      
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-929e102c/youtube/debug-channel`,
        {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`,
            'Content-Type': 'application/json'
          }
        }
      );

      const text = await response.text();
      console.log('Raw response:', text);
      
      let data;
      try {
        data = JSON.parse(text);
      } catch (e) {
        // Not JSON, show the raw response
        data = {
          error: 'Response is not JSON',
          rawResponse: text,
          parseError: e instanceof Error ? e.message : 'Unknown parse error'
        };
      }
      
      setResults(data);
    } catch (err) {
      console.error('Error:', err);
      setResults({ error: err instanceof Error ? err.message : 'Unknown error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            YouTube Channel ID Finder
          </h1>
          
          <p className="text-gray-600 mb-6">
            Click the button below to search for the Bahujan Scholars YouTube channel ID.
          </p>

          <button
            onClick={findChannelId}
            disabled={loading}
            className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {loading && <Loader className="w-5 h-5 animate-spin" />}
            {loading ? 'Searching...' : 'Find Channel ID'}
          </button>

          {results && (
            <div className="mt-8 space-y-6">
              {results.error ? (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <div className="flex items-center gap-2 text-red-800 font-semibold mb-2">
                    <XCircle className="w-5 h-5" />
                    Error
                  </div>
                  <p className="text-red-700">{results.error}</p>
                  {results.rawResponse && (
                    <details className="mt-3">
                      <summary className="cursor-pointer text-xs text-gray-500 hover:text-gray-700">
                        View Raw Response
                      </summary>
                      <pre className="mt-2 text-xs bg-gray-100 p-2 rounded overflow-auto max-h-60">
                        {results.rawResponse}
                      </pre>
                    </details>
                  )}
                  {results.parseError && (
                    <details className="mt-3">
                      <summary className="cursor-pointer text-xs text-gray-500 hover:text-gray-700">
                        View Parse Error
                      </summary>
                      <pre className="mt-2 text-xs bg-gray-100 p-2 rounded overflow-auto max-h-60">
                        {results.parseError}
                      </pre>
                    </details>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  <h2 className="text-xl font-bold text-gray-900">Results:</h2>
                  
                  {results.attempts?.map((attempt: any, index: number) => (
                    <div 
                      key={index}
                      className={`border rounded-lg p-4 ${
                        attempt.data?.items?.length > 0 
                          ? 'bg-green-50 border-green-200' 
                          : 'bg-gray-50 border-gray-200'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-3">
                        {attempt.data?.items?.length > 0 ? (
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        ) : (
                          <XCircle className="w-5 h-5 text-gray-400" />
                        )}
                        <h3 className="font-bold text-gray-900">
                          Method: {attempt.method}
                        </h3>
                        {attempt.status && (
                          <span className={`ml-auto px-2 py-1 rounded text-xs font-semibold ${
                            attempt.status === 200 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-red-100 text-red-800'
                          }`}>
                            Status: {attempt.status}
                          </span>
                        )}
                      </div>

                      {attempt.error && (
                        <p className="text-red-600 text-sm mb-2">Error: {attempt.error}</p>
                      )}

                      {attempt.data && (
                        <div className="bg-white rounded border border-gray-200 p-3">
                          {attempt.data.items?.length > 0 ? (
                            <div className="space-y-2">
                              {attempt.data.items.map((item: any, itemIndex: number) => (
                                <div key={itemIndex} className="border-b last:border-b-0 pb-2 last:pb-0">
                                  <div className="font-mono text-sm bg-green-100 text-green-800 px-2 py-1 rounded mb-2">
                                    <strong>Channel ID:</strong> {item.id?.channelId || item.id || 'N/A'}
                                  </div>
                                  {item.snippet && (
                                    <div className="text-sm text-gray-700">
                                      <p><strong>Title:</strong> {item.snippet.title}</p>
                                      <p><strong>Description:</strong> {item.snippet.description?.substring(0, 100)}...</p>
                                    </div>
                                  )}
                                </div>
                              ))}
                            </div>
                          ) : (
                            <p className="text-gray-500 text-sm">No items found</p>
                          )}
                          
                          <details className="mt-3">
                            <summary className="cursor-pointer text-xs text-gray-500 hover:text-gray-700">
                              View Raw Data
                            </summary>
                            <pre className="mt-2 text-xs bg-gray-100 p-2 rounded overflow-auto max-h-60">
                              {JSON.stringify(attempt.data, null, 2)}
                            </pre>
                          </details>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}