'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { apiClient } from '@/lib/api';
import { CheckCircle, XCircle, Loader, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function VerifyEmailPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get('token');
  
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('Verifying your email...');

  useEffect(() => {
    if (!token) {
      setStatus('error');
      setMessage('Invalid verification link.');
      return;
    }

    const verifyToken = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/v1/auth/verify-email?token=${token}`);
        const data = await response.json();
        
        if (data.success) {
          setStatus('success');
          setMessage('Your email has been verified successfully!');
        } else {
          setStatus('error');
          setMessage(data.message || 'Verification failed.');
        }
      } catch (err) {
        setStatus('error');
        setMessage('An error occurred during verification. Please try again later.');
      }
    };

    verifyToken();
  }, [token]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-white to-secondary/5 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-10 text-center border border-gray-100">
        <div className="mb-8 flex justify-center">
          {status === 'loading' && (
            <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center text-primary animate-pulse">
              <Loader className="w-10 h-10 animate-spin" />
            </div>
          )}
          {status === 'success' && (
            <div className="w-20 h-20 bg-green-100 rounded-2xl flex items-center justify-center text-green-600">
              <CheckCircle className="w-10 h-10" />
            </div>
          )}
          {status === 'error' && (
            <div className="w-20 h-20 bg-red-100 rounded-2xl flex items-center justify-center text-red-600">
              <XCircle className="w-10 h-10" />
            </div>
          )}
        </div>

        <h1 className="text-3xl font-black text-gray-900 mb-4 tracking-tight uppercase">
          {status === 'loading' ? 'Verifying' : status === 'success' ? 'Verified!' : 'Failed'}
        </h1>
        <p className="text-gray-600 font-medium mb-10 leading-relaxed">
          {message}
        </p>

        {status !== 'loading' && (
          <Link
            href="/login"
            className="w-full bg-primary text-white font-bold py-4 rounded-2xl hover:bg-secondary transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-3 group"
          >
            Go to Login
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        )}
      </div>
    </div>
  );
}
