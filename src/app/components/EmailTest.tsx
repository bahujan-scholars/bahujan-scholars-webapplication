import { useState } from 'react';
import { projectId, publicAnonKey } from '/utils/supabase/info';

export function EmailTest() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string>('');

  const testEmail = async () => {
    if (!email) {
      setError('Please enter an email address');
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    try {
      console.log('📧 Testing email to:', email);
      console.log('🔗 Using project ID:', projectId);
      console.log('🔑 Using anon key:', publicAnonKey ? 'Present' : 'Missing');
      
      const url = `https://${projectId}.supabase.co/functions/v1/make-server-929e102c/test-email`;
      console.log('🌐 Fetching URL:', url);
      
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`,
        },
        body: JSON.stringify({ recipientEmail: email }),
      });

      console.log('📨 Response status:', response.status);
      console.log('📨 Response ok:', response.ok);

      const data = await response.json();
      console.log('📨 Response data:', data);
      
      if (response.ok) {
        setResult(data);
      } else {
        setError(data.error || `Request failed with status ${response.status}`);
      }
    } catch (err: any) {
      console.error('❌ Email test error:', err);
      setError(`Failed to connect to server: ${err.message}. Please check that your Edge Function is deployed.`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-3xl font-bold text-blue-900 mb-2">
            📧 Email System Test
          </h1>
          <p className="text-gray-600 mb-8">
            Test the Bahujan Scholars email notification system
          </p>

          <div className="space-y-6">
            {/* Input Section */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Test Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your-email@example.com"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <p className="mt-1 text-sm text-gray-500">
                Enter an email address where you want to receive the test email
              </p>
            </div>

            {/* Test Button */}
            <button
              onClick={testEmail}
              disabled={loading}
              className="w-full bg-blue-900 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-800 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? 'Testing...' : 'Send Test Email'}
            </button>

            {/* Error Display */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-start">
                  <span className="text-2xl mr-3">❌</span>
                  <div>
                    <h3 className="font-semibold text-red-900 mb-1">Error</h3>
                    <p className="text-red-700 text-sm">{error}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Result Display */}
            {result && (
              <div className={`border rounded-lg p-6 ${
                result.success 
                  ? 'bg-green-50 border-green-200' 
                  : 'bg-yellow-50 border-yellow-200'
              }`}>
                <h3 className={`font-semibold text-lg mb-4 ${
                  result.success ? 'text-green-900' : 'text-yellow-900'
                }`}>
                  {result.success ? '✅ Success!' : '⚠️ Configuration Issue'}
                </h3>

                {/* Environment Variables Check */}
                {result.results?.envVarsCheck && (
                  <div className="mb-4">
                    <h4 className="font-medium text-gray-900 mb-2">
                      Environment Variables Status:
                    </h4>
                    <div className="bg-white rounded p-3 space-y-1 text-sm font-mono">
                      {Object.entries(result.results.envVarsCheck).map(([key, value]) => (
                        <div key={key} className="flex justify-between">
                          <span className="text-gray-700">{key}:</span>
                          <span>{value as string}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Configuration Values */}
                {result.results?.envVarsValues && (
                  <div className="mb-4">
                    <h4 className="font-medium text-gray-900 mb-2">
                      Current Configuration:
                    </h4>
                    <div className="bg-white rounded p-3 space-y-1 text-sm font-mono">
                      {Object.entries(result.results.envVarsValues).map(([key, value]) => (
                        <div key={key} className="flex justify-between">
                          <span className="text-gray-700">{key}:</span>
                          <span className={value === 'NOT SET' ? 'text-red-600 font-semibold' : 'text-gray-900'}>
                            {value as string}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Email Send Test Result */}
                {result.results?.emailSendTest && (
                  <div className="mb-4">
                    <h4 className="font-medium text-gray-900 mb-2">
                      Email Send Test:
                    </h4>
                    <div className="bg-white rounded p-3">
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-700">Status:</span>
                          <span className={`font-semibold ${
                            result.results.emailSendTest.status === 'success' 
                              ? 'text-green-600' 
                              : 'text-red-600'
                          }`}>
                            {result.results.emailSendTest.status}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-700">To:</span>
                          <span className="font-mono text-xs">
                            {result.results.emailSendTest.recipientEmail}
                          </span>
                        </div>
                        {result.results.emailSendTest.error && (
                          <div className="mt-2 pt-2 border-t">
                            <span className="text-red-600 text-xs">
                              Error: {result.results.emailSendTest.error}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Success Message */}
                {result.success && (
                  <div className="bg-green-100 border border-green-300 rounded p-4 mt-4">
                    <p className="text-green-900 font-medium mb-2">
                      🎉 Test email sent successfully!
                    </p>
                    <p className="text-green-800 text-sm">
                      Check your inbox at <strong>{email}</strong>
                      <br />
                      (Don't forget to check your spam folder!)
                    </p>
                  </div>
                )}

                {/* Configuration Instructions */}
                {!result.success && result.results?.configurationStatus === 'incomplete' && (
                  <div className="bg-yellow-100 border border-yellow-300 rounded p-4 mt-4">
                    <p className="text-yellow-900 font-medium mb-2">
                      ⚙️ Configuration Required
                    </p>
                    <p className="text-yellow-800 text-sm mb-3">
                      Some SMTP environment variables are missing. Please set them in your Supabase Edge Function secrets:
                    </p>
                    <ol className="list-decimal list-inside text-sm text-yellow-800 space-y-1">
                      <li>Go to Supabase Dashboard → Edge Functions → Secrets</li>
                      <li>Add the missing environment variables shown above</li>
                      <li>Use port 587 for Gmail with STARTTLS</li>
                      <li>Use a Gmail App Password (not your regular password)</li>
                      <li>Test again after setting the secrets</li>
                    </ol>
                  </div>
                )}
              </div>
            )}

            {/* Instructions */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
              <h4 className="font-semibold text-blue-900 mb-2">
                📝 Setup Instructions
              </h4>
              <ol className="list-decimal list-inside text-sm text-blue-800 space-y-2">
                <li>
                  <strong>Set Edge Function Secrets</strong> in Supabase:
                  <ul className="list-disc list-inside ml-6 mt-1 space-y-1">
                    <li>SMTP_HOST = smtp.gmail.com</li>
                    <li>SMTP_PORT = 587</li>
                    <li>SMTP_USER = your-gmail@gmail.com</li>
                    <li>SMTP_PASSWORD = your-app-password</li>
                    <li>SMTP_FROM_EMAIL = your-gmail@gmail.com</li>
                    <li>SMTP_FROM_NAME = Bahujan Scholars</li>
                  </ul>
                </li>
                <li>
                  <strong>Generate Gmail App Password:</strong>
                  <ul className="list-disc list-inside ml-6 mt-1">
                    <li>Visit: https://myaccount.google.com/apppasswords</li>
                    <li>Create a new app password for "Mail"</li>
                    <li>Use this password (not your Gmail password)</li>
                  </ul>
                </li>
                <li>Enter your email above and click "Send Test Email"</li>
                <li>Check your inbox (and spam folder!)</li>
              </ol>
            </div>

            {/* Debug Info */}
            {result && (
              <details className="mt-6">
                <summary className="cursor-pointer text-sm text-gray-600 hover:text-gray-900">
                  View Full Debug Info
                </summary>
                <pre className="mt-2 p-4 bg-gray-900 text-green-400 rounded text-xs overflow-auto">
                  {JSON.stringify(result, null, 2)}
                </pre>
              </details>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}