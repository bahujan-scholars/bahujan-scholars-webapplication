import { useState } from 'react';
import { projectId, publicAnonKey } from '/utils/supabase/info';
import { Bug, CheckCircle, XCircle, Loader2, RefreshCw } from 'lucide-react';

export default function DebugAuthPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [logs, setLogs] = useState<Array<{ type: 'info' | 'success' | 'error' | 'warning' | 'danger'; message: string; data?: any }>>([]);

  const addLog = (type: 'info' | 'success' | 'error' | 'warning' | 'danger', message: string, data?: any) => {
    setLogs(prev => [...prev, { type, message, data, timestamp: new Date().toISOString() }]);
    console.log(`[${type.toUpperCase()}] ${message}`, data || '');
  };

  const clearLogs = () => {
    setLogs([]);
  };

  const testFullAuthFlow = async () => {
    clearLogs();
    setIsLoading(true);

    const testEmail = 'neelaveniambati184@gmail.com';
    const testPassword = 'Neelu@123';

    try {
      addLog('info', '🚀 Starting comprehensive authentication debug...');
      addLog('info', `📧 Test Email: ${testEmail}`);
      addLog('info', `🔑 Test Password: ${testPassword}`);

      // Step 1: Test health endpoint
      addLog('info', '\n📊 Step 1: Testing health endpoint...');
      try {
        const healthResponse = await fetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-929e102c/health`,
          {
            method: 'GET',
            headers: {
              'Authorization': `Bearer ${publicAnonKey}`
            }
          }
        );
        const healthData = await healthResponse.json();
        if (healthResponse.ok) {
          addLog('success', '✅ Health check passed', healthData);
        } else {
          addLog('error', '❌ Health check failed', healthData);
        }
      } catch (error: any) {
        addLog('error', '❌ Health endpoint error', error.message);
      }

      // Step 2: Debug user - Check if account exists and how it's stored
      addLog('info', '\n📊 Step 2: Debugging user storage...');
      try {
        const debugResponse = await fetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-929e102c/debug-user`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${publicAnonKey}`
            },
            body: JSON.stringify({ email: testEmail })
          }
        );

        const debugData = await debugResponse.json();
        if (debugResponse.ok && debugData.success) {
          addLog('success', '✅ User debug complete', debugData.debug);
          
          if (debugData.debug.checks.foundUser) {
            addLog('success', '✅ User found in database!', {
              key: debugData.debug.userData.key,
              email: debugData.debug.userData.email,
              role: debugData.debug.userData.role
            });
            
            // If user exists but with wrong key, offer to migrate
            if (debugData.debug.userData.key !== `user:${testEmail.toLowerCase()}`) {
              addLog('warning', '⚠️ User stored with incorrect key format', {
                currentKey: debugData.debug.userData.key,
                expectedKey: `user:${testEmail.toLowerCase()}`
              });
            }
          } else {
            addLog('warning', '⚠️ User not found in database - needs to be created');
          }
        } else {
          addLog('error', '❌ User debug failed', debugData);
        }
      } catch (error: any) {
        addLog('error', '❌ Debug endpoint error', error.message);
      }

      // Step 3: Try to migrate user if it exists with wrong key
      addLog('info', '\n📊 Step 3: Attempting user migration...');
      try {
        const migrateResponse = await fetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-929e102c/migrate-user`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${publicAnonKey}`
            },
            body: JSON.stringify({ email: testEmail })
          }
        );

        const migrateData = await migrateResponse.json();
        if (migrateResponse.ok && migrateData.success) {
          addLog('success', '✅ User migrated successfully!', {
            oldKey: migrateData.oldKey,
            newKey: migrateData.newKey
          });
        } else if (migrateData.error?.includes('not found')) {
          addLog('info', 'ℹ️ No user to migrate - will create new account');
        } else {
          addLog('warning', '⚠️ Migration not needed or failed', migrateData.error);
        }
      } catch (error: any) {
        addLog('warning', '⚠️ Migration error (non-critical)', error.message);
      }

      // Step 4: Try to create account (might already exist)
      addLog('info', '\n📊 Step 4: Testing signup endpoint...');
      try {
        const signupResponse = await fetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-929e102c/signup`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${publicAnonKey}`
            },
            body: JSON.stringify({
              email: testEmail,
              password: testPassword,
              name: 'Neelaveni Ambati',
              role: 'mentee',
              firstName: 'Neelaveni',
              lastName: 'Ambati',
              city: 'Guntur',
              country: 'India',
              cellPhone: '9951351124',
              highestDegree: 'bachelor',
              discipline: 'Computer Science',
              institutionOfDegree: 'Acharya Nagarjuna University',
              currentlyPursuing: 'yes',
              pursuingDegreeName: 'Bachelor of Technology',
              pursuingInstitution: 'Acharya Nagarjuna University',
              currentPosition: '',
              professionalInstitution: '',
              areaOfExpertise: 'Computer Science',
              academicAspirations: 'Wanna do masters in abroad',
              supportNeeded: 'Masters in Aboard guidance',
              socialEngagement: 'Interested in connecting with mentors for graduate school guidance',
              mentorInterest: 'no',
              confirmationName: 'Neelaveni Ambati',
              fieldOfStudy: 'Computer Science',
              currentEducationLevel: 'bachelor',
              targetDegree: 'Masters',
              motivation: 'Wanna do masters in abroad',
              menteeApplicationStatus: 'pending',
              profileComplete: true
            })
          }
        );

        const signupData = await signupResponse.json();
        addLog('info', `📡 Signup Response Status: ${signupResponse.status}`);
        
        if (signupResponse.ok && signupData.success) {
          addLog('success', '✅ Account created successfully!', {
            userId: signupData.user?.id,
            email: signupData.user?.email,
            role: signupData.user?.role,
            hasToken: !!signupData.access_token
          });
        } else if (signupData.error && signupData.error.includes('already')) {
          addLog('warning', '⚠️ Account already exists (this is expected)', signupData.error);
        } else {
          addLog('error', '❌ Signup failed', signupData);
        }
      } catch (error: any) {
        addLog('error', '❌ Signup endpoint error', error.message);
      }

      // Step 5: Test login with EXACT email as stored
      addLog('info', '\n📊 Step 5: Testing login endpoint (exact email)...');
      try {
        const loginResponse = await fetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-929e102c/login`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${publicAnonKey}`
            },
            body: JSON.stringify({
              email: testEmail,
              password: testPassword
            })
          }
        );

        const loginData = await loginResponse.json();
        addLog('info', `📡 Login Response Status: ${loginResponse.status}`);
        
        if (loginResponse.ok && loginData.success) {
          addLog('success', '✅ LOGIN SUCCESSFUL!', {
            userId: loginData.user?.id,
            email: loginData.user?.email,
            role: loginData.user?.role,
            name: loginData.user?.name,
            hasToken: !!loginData.access_token,
            tokenPreview: loginData.access_token?.substring(0, 20) + '...'
          });
          
          // Test verify endpoint with the token
          addLog('info', '\n📊 Step 6: Testing token verification...');
          try {
            const verifyResponse = await fetch(
              `https://${projectId}.supabase.co/functions/v1/make-server-929e102c/verify`,
              {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  'Authorization': `Bearer ${loginData.access_token}`
                }
              }
            );
            
            const verifyData = await verifyResponse.json();
            if (verifyResponse.ok && verifyData.success) {
              addLog('success', '✅ Token verification successful!', {
                userId: verifyData.user?.id,
                email: verifyData.user?.email
              });
            } else {
              addLog('error', '❌ Token verification failed', verifyData);
            }
          } catch (error: any) {
            addLog('error', '❌ Token verification error', error.message);
          }
          
        } else {
          addLog('error', '❌ LOGIN FAILED', {
            error: loginData.error,
            fullResponse: loginData
          });
        }
      } catch (error: any) {
        addLog('error', '❌ Login endpoint error', error.message);
      }

      // Step 6: Test login with lowercase email
      addLog('info', '\n📊 Step 7: Testing login with lowercase email...');
      try {
        const loginResponse = await fetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-929e102c/login`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${publicAnonKey}`
            },
            body: JSON.stringify({
              email: testEmail.toLowerCase(),
              password: testPassword
            })
          }
        );

        const loginData = await loginResponse.json();
        if (loginResponse.ok && loginData.success) {
          addLog('success', '✅ Login with lowercase email successful!');
        } else {
          addLog('warning', '⚠️ Login with lowercase email failed', loginData.error);
        }
      } catch (error: any) {
        addLog('error', '❌ Lowercase login error', error.message);
      }

      // Step 7: Test different password variations (to confirm password matching)
      addLog('info', '\n📊 Step 8: Testing password variations...');
      const passwordVariations = [
        testPassword,
        testPassword.trim(),
        testPassword.replace(/\s/g, '')
      ];

      for (const pwd of passwordVariations) {
        if (pwd === testPassword) continue; // Skip the original
        
        try {
          const testResponse = await fetch(
            `https://${projectId}.supabase.co/functions/v1/make-server-929e102c/login`,
            {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${publicAnonKey}`
              },
              body: JSON.stringify({
                email: testEmail,
                password: pwd
              })
            }
          );

          const testData = await testResponse.json();
          if (testResponse.ok && testData.success) {
            addLog('warning', `⚠️ Alternative password worked: "${pwd}"`, testData);
          }
        } catch (error: any) {
          // Silent - we expect most to fail
        }
      }

      addLog('success', '\n🎉 Debugging complete! Review logs above.');

    } catch (error: any) {
      addLog('error', '❌ Fatal error during debug', error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const testQuickLogin = async () => {
    clearLogs();
    setIsLoading(true);

    const testEmail = 'neelaveniambati184@gmail.com';
    const testPassword = 'Neelu@123';

    try {
      addLog('info', '🔐 Quick Login Test...');
      
      const loginResponse = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-929e102c/login`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`
          },
          body: JSON.stringify({ email: testEmail, password: testPassword })
        }
      );

      const loginData = await loginResponse.json();
      
      if (loginResponse.ok && loginData.success) {
        addLog('success', '✅ LOGIN SUCCESSFUL! You can now use /login', {
          email: testEmail,
          password: testPassword
        });
      } else {
        addLog('error', '❌ LOGIN FAILED', loginData);
      }
    } catch (error: any) {
      addLog('error', '❌ Login error', error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const deleteAndRecreate = async () => {
    if (!confirm('⚠️ This will DELETE the existing account and create a new one. Are you sure?')) {
      return;
    }

    clearLogs();
    setIsLoading(true);

    const testEmail = 'neelaveniambati184@gmail.com';
    const testPassword = 'Neelu@123';

    try {
      addLog('info', '🗑️ Step 1: Deleting existing account...');
      
      // Delete existing account
      const deleteResponse = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-929e102c/delete-user/${encodeURIComponent(testEmail)}`,
        {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`
          }
        }
      );

      const deleteData = await deleteResponse.json();
      if (deleteResponse.ok && deleteData.success) {
        addLog('success', `✅ Deleted ${deleteData.deletedEntries} user entries`);
      } else {
        addLog('warning', '⚠️ Delete may have failed (continuing anyway)', deleteData.error);
      }

      // Wait a moment
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Create new account
      addLog('info', '\n📝 Step 2: Creating new account...');
      const signupResponse = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-929e102c/signup`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`
          },
          body: JSON.stringify({
            email: testEmail,
            password: testPassword,
            name: 'Neelaveni Ambati',
            role: 'mentee',
            firstName: 'Neelaveni',
            lastName: 'Ambati',
            city: 'Guntur',
            country: 'India',
            cellPhone: '9951351124',
            highestDegree: 'bachelor',
            discipline: 'Computer Science',
            institutionOfDegree: 'Acharya Nagarjuna University',
            currentlyPursuing: 'yes',
            pursuingDegreeName: 'Bachelor of Technology',
            pursuingInstitution: 'Acharya Nagarjuna University',
            currentPosition: '',
            professionalInstitution: '',
            areaOfExpertise: 'Computer Science',
            academicAspirations: 'Wanna do masters in abroad',
            supportNeeded: 'Masters in Aboard guidance',
            socialEngagement: 'Interested in connecting with mentors for graduate school guidance',
            mentorInterest: 'no',
            confirmationName: 'Neelaveni Ambati',
            fieldOfStudy: 'Computer Science',
            currentEducationLevel: 'bachelor',
            targetDegree: 'Masters',
            motivation: 'Wanna do masters in abroad',
            menteeApplicationStatus: 'pending',
            profileComplete: true
          })
        }
      );

      const signupData = await signupResponse.json();
      if (signupResponse.ok && signupData.success) {
        addLog('success', '✅ Account created successfully!', {
          userId: signupData.user?.id,
          email: signupData.user?.email,
          role: signupData.user?.role
        });

        // Test login immediately
        addLog('info', '\n🔐 Step 3: Testing login with new account...');
        const loginResponse = await fetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-929e102c/login`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${publicAnonKey}`
            },
            body: JSON.stringify({ email: testEmail, password: testPassword })
          }
        );

        const loginData = await loginResponse.json();
        if (loginResponse.ok && loginData.success) {
          addLog('success', '✅ LOGIN SUCCESSFUL! You can now use /login', {
            email: testEmail,
            password: testPassword
          });
        } else {
          addLog('error', '❌ Login still failed', loginData);
        }
      } else {
        addLog('error', '❌ Account creation failed', signupData);
      }

    } catch (error: any) {
      addLog('error', '❌ Error during delete/recreate', error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const getLogIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'error':
        return <XCircle className="w-4 h-4 text-red-600" />;
      case 'warning':
        return <div className="w-4 h-4 text-amber-600">⚠️</div>;
      default:
        return <div className="w-4 h-4 text-blue-600">ℹ️</div>;
    }
  };

  const getLogColor = (type: string) => {
    switch (type) {
      case 'success':
        return 'bg-green-50 border-green-200 text-green-900';
      case 'error':
        return 'bg-red-50 border-red-200 text-red-900';
      case 'warning':
        return 'bg-amber-50 border-amber-200 text-amber-900';
      default:
        return 'bg-blue-50 border-blue-200 text-blue-900';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 mb-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-blue-100 rounded-2xl flex items-center justify-center">
              <Bug className="w-8 h-8 text-purple-900" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Authentication Debugger</h1>
              <p className="text-gray-600 mt-1">Comprehensive testing for Neelaveni's account</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4 border border-blue-200">
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-600 font-semibold">Test Email:</span>
                <p className="font-mono text-blue-900">neelaveniambati184@gmail.com</p>
              </div>
              <div>
                <span className="text-gray-600 font-semibold">Test Password:</span>
                <p className="font-mono text-blue-900">Neelu@123</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="bg-white rounded-2xl shadow-2xl p-6 mb-6">
          <div className="grid sm:grid-cols-3 gap-4">
            <button
              onClick={testFullAuthFlow}
              disabled={isLoading}
              className="px-6 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-semibold hover:from-purple-700 hover:to-blue-700 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-3"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Running...
                </>
              ) : (
                <>
                  <Bug className="w-5 h-5" />
                  Full Debug Test
                </>
              )}
            </button>

            <button
              onClick={testQuickLogin}
              disabled={isLoading}
              className="px-6 py-4 bg-gradient-to-r from-teal-600 to-green-600 text-white rounded-xl font-semibold hover:from-teal-700 hover:to-green-700 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-3"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Testing...
                </>
              ) : (
                <>
                  🔐
                  Quick Login Test
                </>
              )}
            </button>

            <button
              onClick={deleteAndRecreate}
              disabled={isLoading}
              className="px-6 py-4 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl font-semibold hover:from-red-700 hover:to-red-800 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-3"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Deleting...
                </>
              ) : (
                <>
                  🗑️
                  Delete & Recreate
                </>
              )}
            </button>

            <button
              onClick={clearLogs}
              disabled={isLoading || logs.length === 0}
              className="px-6 py-4 bg-gradient-to-r from-gray-600 to-slate-600 text-white rounded-xl font-semibold hover:from-gray-700 hover:to-slate-700 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-3"
            >
              <RefreshCw className="w-5 h-5" />
              Clear Logs
            </button>
          </div>
        </div>

        {/* Logs Display */}
        {logs.length > 0 && (
          <div className="bg-white rounded-2xl shadow-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">Debug Logs</h2>
              <span className="text-sm text-gray-600">{logs.length} entries</span>
            </div>

            <div className="space-y-2 max-h-[600px] overflow-y-auto">
              {logs.map((log, index) => (
                <div
                  key={index}
                  className={`border rounded-lg p-3 ${getLogColor(log.type)}`}
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 mt-0.5">
                      {getLogIcon(log.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium whitespace-pre-wrap break-words">{log.message}</p>
                      {log.data && (
                        <pre className="mt-2 text-xs bg-white bg-opacity-50 rounded p-2 overflow-x-auto">
                          {JSON.stringify(log.data, null, 2)}
                        </pre>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Instructions */}
        {logs.length === 0 && !isLoading && (
          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">📝 How to Use</h2>
            <div className="space-y-4 text-gray-700">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="font-semibold text-blue-900 mb-2">🔍 Full Debug Test</p>
                <p className="text-sm">
                  Runs a comprehensive test including:
                </p>
                <ul className="text-sm list-disc list-inside mt-2 space-y-1">
                  <li>Health check endpoint</li>
                  <li>Signup endpoint (creates account if doesn't exist)</li>
                  <li>Login endpoint with exact email</li>
                  <li>Token verification</li>
                  <li>Login with lowercase email</li>
                  <li>Password variation tests</li>
                </ul>
              </div>

              <div className="bg-teal-50 border border-teal-200 rounded-lg p-4">
                <p className="font-semibold text-teal-900 mb-2">🔐 Quick Login Test</p>
                <p className="text-sm">
                  Performs a simple login attempt to quickly check if authentication works.
                </p>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <p className="font-semibold text-amber-900 mb-2">💡 Troubleshooting Tips</p>
                <ul className="text-sm space-y-1">
                  <li>• Check browser console for additional details</li>
                  <li>• Look for error messages in the logs</li>
                  <li>• Green logs = success, Red = errors, Yellow = warnings</li>
                  <li>• If login fails, check if email case matches exactly</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Back Link */}
        <div className="mt-6 text-center">
          <a
            href="/create-neelaveni"
            className="inline-flex items-center gap-2 text-white hover:text-blue-200 transition-colors"
          >
            ← Back to Account Creation
          </a>
          <span className="text-white mx-3">|</span>
          <a
            href="/login"
            className="inline-flex items-center gap-2 text-white hover:text-blue-200 transition-colors"
          >
            Go to Login Page →
          </a>
        </div>
      </div>
    </div>
  );
}