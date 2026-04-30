'use client';

import { useState } from 'react';
import { apiClient } from '@/lib/api';
import { Mail, ArrowLeft, Loader, CheckCircle, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setIsLoading(true);
    setStatus('idle');
    try {
      await apiClient.forgotPassword(email);
      setStatus('success');
      setMessage('If an account exists with this email, you will receive a reset link shortly.');
    } catch (err: any) {
      setStatus('error');
      setMessage(err.message || 'Failed to send reset link. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-white to-secondary/5 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/login" className="inline-flex items-center text-sm font-bold text-primary hover:text-secondary transition mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Login
          </Link>
          <h1 className="text-4xl font-black text-gray-900 mb-2 tracking-tight uppercase">Forgot Password</h1>
          <p className="text-gray-600 font-medium">Enter your email to reset your password</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
          {status === 'success' ? (
            <div className="text-center py-6">
              <div className="w-20 h-20 bg-green-100 rounded-2xl flex items-center justify-center text-green-600 mx-auto mb-6">
                <CheckCircle className="w-10 h-10" />
              </div>
              <p className="text-gray-700 font-medium mb-8 leading-relaxed">
                {message}
              </p>
              <Link
                href="/login"
                className="inline-block bg-primary text-white font-bold px-8 py-3 rounded-xl hover:bg-secondary transition-all shadow-lg shadow-primary/20"
              >
                Return to Login
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {status === 'error' && (
                <div className="p-4 bg-red-50 border border-red-100 rounded-xl flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <p className="text-red-700 text-sm font-medium">{message}</p>
                </div>
              )}

              <div>
                <label htmlFor="email" className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-2 ml-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your registered email"
                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium text-gray-900"
                    disabled={isLoading}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading || !email}
                className="w-full bg-primary text-white font-black py-4 rounded-2xl hover:bg-secondary disabled:bg-gray-200 transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-3 uppercase tracking-widest text-sm"
              >
                {isLoading ? (
                  <>
                    <Loader className="w-5 h-5 animate-spin" />
                    Sending Link...
                  </>
                ) : (
                  'Send Reset Link'
                )}
              </button>
            </form>
          )}
        </div>

        {/* Support */}
        <p className="text-center text-gray-500 text-sm mt-8 font-medium">
          Didn't receive the email? <button onClick={handleSubmit} className="text-primary font-bold hover:underline">Resend</button> or <Link href="/contact" className="text-primary font-bold hover:underline">Contact Support</Link>
        </p>
      </div>
    </div>
  );
}
