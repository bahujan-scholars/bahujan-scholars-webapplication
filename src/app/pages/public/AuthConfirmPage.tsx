import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { PublicLayout } from '@/app/components/PublicLayout';
import { Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { supabase } from '../../../lib/supabase';
import { authAPI } from '@/app/utils/api';

type Status = 'verifying' | 'success' | 'error';

export default function AuthConfirmPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState<Status>('verifying');
  const [message, setMessage] = useState('Verifying your email confirmation link...');

  const nextPath = useMemo(() => {
    const rawPath = searchParams.get('next') || '/application-pending';
    return rawPath.startsWith('/') ? rawPath : '/application-pending';
  }, [searchParams]);

  useEffect(() => {
    const confirm = async () => {
      try {
        const hash = window.location.hash.startsWith('#')
          ? window.location.hash.slice(1)
          : window.location.hash;
        const hashParams = new URLSearchParams(hash);

        const accessToken = hashParams.get('access_token');
        const refreshToken = hashParams.get('refresh_token');
        const code = searchParams.get('code');
        const tokenHash = searchParams.get('token_hash');
        const tokenType = searchParams.get('type');
        let isConfirmed = false;

        if (code) {
          const { error } = await supabase.auth.exchangeCodeForSession(code);
          if (error) throw error;
          isConfirmed = true;
        } else if (tokenHash && tokenType) {
          const { error } = await supabase.auth.verifyOtp({
            token_hash: tokenHash,
            type: tokenType as 'signup' | 'recovery' | 'invite' | 'magiclink' | 'email_change' | 'sms' | 'phone_change'
          });
          if (error) throw error;
          isConfirmed = true;
        } else if (accessToken && refreshToken) {
          const { error } = await supabase.auth.setSession({
            access_token: accessToken,
            refresh_token: refreshToken
          });
          if (error) throw error;
          isConfirmed = true;
        }

        if (!isConfirmed) {
          throw new Error('Email confirmation failed. Please try the link again.');
        }

        // Persist full signup fields into role-specific profile tables.
        try {
          await authAPI.syncSignupProfile();
        } catch (syncError) {
          console.warn('Profile sync warning (non-blocking):', syncError);
        }

        setStatus('success');
        setMessage('Email verified successfully. Redirecting to Application Submitted...');
        setTimeout(() => {
          navigate(nextPath, { replace: true });
        }, 1200);
      } catch (error: any) {
        setStatus('error');
        setMessage(error?.message || 'Unable to verify email confirmation link.');
      }
    };

    confirm();
  }, [navigate, nextPath, searchParams]);

  return (
    <PublicLayout>
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 lg:p-10 text-center">
            {status === 'verifying' && (
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                <Loader2 className="w-8 h-8 text-blue-700 animate-spin" />
              </div>
            )}
            {status === 'success' && (
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                <CheckCircle2 className="w-8 h-8 text-green-700" />
              </div>
            )}
            {status === 'error' && (
              <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
                <AlertCircle className="w-8 h-8 text-red-700" />
              </div>
            )}

            <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-3">
              {status === 'verifying' && 'Confirming your email'}
              {status === 'success' && 'Email confirmed'}
              {status === 'error' && 'Confirmation failed'}
            </h1>
            <p className="text-gray-600">{message}</p>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
