import { PublicLayout } from '@/app/components/PublicLayout';
import { Link, useSearchParams } from 'react-router-dom';
import { Mail, ShieldCheck } from 'lucide-react';
import { useMemo, useState } from 'react';
import { supabase } from '../../../lib/supabase';

export default function ConfirmEmailSentPage() {
  const [searchParams] = useSearchParams();
  const email = searchParams.get('email') || 'your email address';
  const role = searchParams.get('role') || 'mentee';
  const [isResending, setIsResending] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const nextPath = useMemo(() => (role === 'member' ? '/member-home' : '/application-pending'), [role]);

  const handleResend = async () => {
    if (!email || email === 'your email address') {
      setFeedback({ type: 'error', text: 'Missing email address. Please sign up again.' });
      return;
    }

    setIsResending(true);
    setFeedback(null);
    try {
      const emailRedirectTo = `${window.location.origin}/auth/confirm?next=${encodeURIComponent(nextPath)}`;
      const { error } = await supabase.auth.resend({
        type: 'signup',
        email,
        options: { emailRedirectTo }
      });

      if (error) throw error;
      setFeedback({ type: 'success', text: 'Confirmation email sent again. Please check your inbox.' });
    } catch (error: any) {
      setFeedback({ type: 'error', text: error?.message || 'Could not resend confirmation email.' });
    } finally {
      setIsResending(false);
    }
  };

  return (
    <PublicLayout>
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 lg:p-10 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-100 rounded-full mb-4">
              <Mail className="w-8 h-8 text-teal-700" />
            </div>

            <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-3">
              Check your email
            </h1>
            <p className="text-gray-600 mb-6">
              We sent a confirmation link to <span className="font-semibold text-gray-900">{email}</span>.
              Please click that link to verify your account.
            </p>

            <div className="bg-teal-50 border border-teal-200 rounded-xl p-4 mb-6 text-left">
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-teal-700 mt-0.5" />
                <p className="text-sm text-teal-900">
                  After you confirm from your inbox, we will validate your account and then take you to the Application Submitted page.
                </p>
              </div>
            </div>

            {feedback && (
              <div
                className={`mb-6 rounded-xl p-4 text-sm ${
                  feedback.type === 'success'
                    ? 'bg-green-50 border border-green-200 text-green-800'
                    : 'bg-red-50 border border-red-200 text-red-800'
                }`}
              >
                {feedback.text}
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={handleResend}
                disabled={isResending}
                className="flex-1 px-6 py-3 text-center border-2 border-teal-600 text-teal-700 font-semibold rounded-xl hover:bg-teal-50 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isResending ? 'Resending...' : 'Resend Confirmation Email'}
              </button>
              <Link
                to="/login"
                className="flex-1 px-6 py-3 text-center bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white font-semibold rounded-xl transition-all"
              >
                Go to Login
              </Link>
              <Link
                to="/"
                className="flex-1 px-6 py-3 text-center border-2 border-teal-600 text-teal-700 font-semibold rounded-xl hover:bg-teal-50 transition-colors"
              >
                Return Home
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
