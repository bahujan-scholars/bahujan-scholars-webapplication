import { projectId, publicAnonKey } from '/utils/supabase/info';

export type EmailAvailabilityResult = {
  available: boolean;
  reason: 'available' | 'taken' | 'error';
  message: string;
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function checkSignupEmailAvailability(email: string): Promise<EmailAvailabilityResult> {
  const normalizedEmail = email.trim().toLowerCase();

  if (!normalizedEmail || !EMAIL_REGEX.test(normalizedEmail)) {
    return {
      available: false,
      reason: 'error',
      message: 'Please enter a valid email address.'
    };
  }

  try {
    const registered = JSON.parse(localStorage.getItem('registered_users') || '[]');
    const existsLocally = registered.some((u: any) => u.email && u.email.toLowerCase() === normalizedEmail);
    if (existsLocally) {
      return {
        available: false,
        reason: 'taken',
        message: 'This email is already registered.'
      };
    }
  } catch {
    // Ignore local cache parse issues and continue with backend check.
  }

  try {
    const response = await fetch(
      `https://${projectId}.supabase.co/functions/v1/make-server-929e102c/check-email`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${publicAnonKey}`
        },
        body: JSON.stringify({ email: normalizedEmail })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return {
        available: false,
        reason: 'error',
        message: 'Unable to verify email availability right now. Please try again.'
      };
    }

    if (data.available) {
      return {
        available: true,
        reason: 'available',
        message: 'Email is available.'
      };
    }

    return {
      available: false,
      reason: 'taken',
      message: data.message || 'This email is already registered.'
    };
  } catch {
    return {
      available: false,
      reason: 'error',
      message: 'Unable to verify email availability right now. Please try again.'
    };
  }
}
