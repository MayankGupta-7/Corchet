import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API_BASE_URL from '../config';
import { motion, AnimatePresence } from 'framer-motion';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [loginMethod, setLoginMethod] = useState('password'); // 'password' or 'otp'
  const [otpStep, setOtpStep] = useState(1); // 1: enter email, 2: enter otp
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handlePasswordLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (response.ok) {
        login(data.user, data.token);
        navigate('/');
      } else if (response.status === 401 && data.unverified) {
        setError('Your email is not verified. Sending OTP...');
        // Automatically switch to OTP step 2 for this email
        setLoginMethod('otp');
        handleSendOTP(e); 
      } else {
        setError(data.message || 'Login failed');
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSendOTP = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/auth/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });

      const data = await response.json();

      if (response.ok) {
        setOtpStep(2);
      } else {
        setError(data.message || 'Failed to send OTP');
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/auth/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp })
      });

      const data = await response.json();

      if (response.ok) {
        login(data.user, data.token);
        navigate('/');
      } else {
        setError(data.message || 'Invalid OTP');
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="w-full min-h-[80vh] flex items-center justify-center px-gutter py-xl bg-surface">
      <div className="w-full max-w-[440px] mx-auto bg-surface-container rounded-3xl p-xl shadow-lg border border-outline-variant/30 overflow-hidden">
        <div className="text-center mb-xl">
          <h1 className="font-display-md text-display-md text-on-surface mb-xs">Welcome Back</h1>
          <p className="text-on-surface-variant font-body-md">Choose your preferred login method</p>
        </div>

        <div className="flex bg-surface rounded-2xl p-xs border border-outline-variant mb-xl">
          <button 
            onClick={() => { setLoginMethod('password'); setError(''); setOtpStep(1); }}
            className={`flex-1 py-sm rounded-xl font-label-lg transition-all ${loginMethod === 'password' ? 'bg-primary text-on-primary shadow-md' : 'text-on-surface-variant hover:bg-surface-container'}`}
          >
            Password
          </button>
          <button 
            onClick={() => { setLoginMethod('otp'); setError(''); setOtpStep(1); }}
            className={`flex-1 py-sm rounded-xl font-label-lg transition-all ${loginMethod === 'otp' ? 'bg-primary text-on-primary shadow-md' : 'text-on-surface-variant hover:bg-surface-container'}`}
          >
            OTP Login
          </button>
        </div>

        {error && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-error-container text-on-error-container p-md rounded-2xl mb-md text-sm flex items-center gap-sm"
          >
            <span className="material-symbols-outlined text-[20px]">error</span>
            {error}
          </motion.div>
        )}

        <AnimatePresence mode="wait">
          {loginMethod === 'password' ? (
            <motion.form 
              key="password-form"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              onSubmit={handlePasswordLogin} 
              className="flex flex-col gap-md"
            >
              <div className="flex flex-col gap-xs">
                <label className="font-label-md text-on-surface ml-sm" htmlFor="email">Email Address</label>
                <input
                  id="email"
                  type="email"
                  className="bg-surface border border-outline focus:border-primary rounded-2xl px-xl py-sm outline-none transition-all focus:ring-4 focus:ring-primary/10"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="flex flex-col gap-xs">
                <label className="font-label-md text-on-surface ml-sm" htmlFor="password">Password</label>
                <input
                  id="password"
                  type="password"
                  className="bg-surface border border-outline focus:border-primary rounded-2xl px-xl py-sm outline-none transition-all focus:ring-4 focus:ring-primary/10"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="mt-md bg-primary text-on-primary font-label-lg py-sm rounded-full hover:bg-primary/90 transition-all shadow-md active:scale-95 disabled:opacity-50"
              >
                {loading ? 'Signing in...' : 'Sign In with Password'}
              </button>
            </motion.form>
          ) : (
            <motion.div 
              key="otp-container"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              {otpStep === 1 ? (
                <form onSubmit={handleSendOTP} className="flex flex-col gap-md">
                  <div className="flex flex-col gap-xs">
                    <label className="font-label-md text-on-surface ml-sm" htmlFor="otp-email">Email Address</label>
                    <input
                      id="otp-email"
                      type="email"
                      className="bg-surface border border-outline focus:border-primary rounded-2xl px-xl py-sm outline-none transition-all focus:ring-4 focus:ring-primary/10"
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="mt-md bg-primary text-on-primary font-label-lg py-sm rounded-full hover:bg-primary/90 transition-all shadow-md active:scale-95 disabled:opacity-50"
                  >
                    {loading ? 'Sending...' : 'Send OTP to Email'}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleVerifyOTP} className="flex flex-col gap-md">
                  <div className="flex flex-col gap-xs">
                    <div className="flex justify-between items-center ml-sm">
                      <label className="font-label-md text-on-surface" htmlFor="otp-code">Enter 6-Digit OTP</label>
                      <button type="button" onClick={() => setOtpStep(1)} className="text-primary text-[12px] hover:underline">Change Email</button>
                    </div>
                    <input
                      id="otp-code"
                      type="text"
                      maxLength="6"
                      className="bg-surface border border-outline focus:border-primary rounded-2xl px-xl py-sm outline-none transition-all focus:ring-4 focus:ring-primary/10 text-center tracking-[1rem] font-display-md text-display-md"
                      placeholder="000000"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                      required
                    />
                    <p className="text-center text-[12px] text-on-surface-variant mt-xs">OTP sent to {email}</p>
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="mt-md bg-secondary text-on-secondary font-label-lg py-sm rounded-full hover:bg-secondary/90 transition-all shadow-md active:scale-95 disabled:opacity-50"
                  >
                    {loading ? 'Verifying...' : 'Verify & Login'}
                  </button>
                </form>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        <p className="mt-xl text-center text-on-surface-variant font-body-md">
          Don't have an account?{' '}
          <Link to="/register" className="text-primary hover:underline font-bold">Create one</Link>
        </p>
      </div>
    </section>
  );
}
