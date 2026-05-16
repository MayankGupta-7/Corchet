import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API_BASE_URL from '../config';
import { motion, AnimatePresence } from 'framer-motion';

export default function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState(1); // 1: details, 2: otp
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      return setError('Passwords do not match');
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password
        })
      });

      const data = await response.json();

      if (response.ok) {
        setStep(2);
      } else {
        setError(data.message || 'Registration failed');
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
      const response = await fetch(`${API_BASE_URL}/auth/verify-registration`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: formData.email,
          otp: otp
        })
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

  const handleResendOTP = async () => {
    setError('');
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/auth/resend-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: formData.email })
      });
      const data = await response.json();
      if (response.ok) {
        // Success notification or just wait for user to check email
      } else {
        setError(data.message || 'Failed to resend OTP');
      }
    } catch (err) {
      setError('Error resending OTP');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="w-full min-h-[80vh] flex items-center justify-center px-gutter py-xl bg-surface">
      <div className="w-full max-w-[440px] mx-auto bg-surface-container rounded-3xl p-xl shadow-lg border border-outline-variant/30 overflow-hidden">
        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <div className="text-center mb-xl">
                <h1 className="font-display-md text-display-md text-on-surface mb-xs">Create Account</h1>
                <p className="text-on-surface-variant font-body-md">Join Rainbow Crochet and start your artisanal journey.</p>
              </div>

              {error && (
                <div className="bg-error-container text-on-error-container p-md rounded-2xl mb-md text-sm flex items-center gap-sm">
                  <span className="material-symbols-outlined text-[20px]">error</span>
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="flex flex-col gap-md">
                <div className="flex flex-col gap-xs">
                  <label className="font-label-md text-on-surface ml-sm" htmlFor="name">Full Name</label>
                  <input
                    id="name"
                    type="text"
                    className="bg-surface border border-outline focus:border-primary rounded-2xl px-xl py-sm outline-none transition-all focus:ring-4 focus:ring-primary/10"
                    placeholder="Jane Doe"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="flex flex-col gap-xs">
                  <label className="font-label-md text-on-surface ml-sm" htmlFor="email">Email Address</label>
                  <input
                    id="email"
                    type="email"
                    className="bg-surface border border-outline focus:border-primary rounded-2xl px-xl py-sm outline-none transition-all focus:ring-4 focus:ring-primary/10"
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={handleChange}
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
                    value={formData.password}
                    onChange={handleChange}
                    required
                    minLength="6"
                  />
                </div>

                <div className="flex flex-col gap-xs">
                  <label className="font-label-md text-on-surface ml-sm" htmlFor="confirmPassword">Confirm Password</label>
                  <input
                    id="confirmPassword"
                    type="password"
                    className="bg-surface border border-outline focus:border-primary rounded-2xl px-xl py-sm outline-none transition-all focus:ring-4 focus:ring-primary/10"
                    placeholder="••••••••"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="mt-md bg-primary text-on-primary font-label-lg py-sm rounded-full hover:bg-primary/90 transition-all shadow-md active:scale-95 disabled:opacity-50"
                >
                  {loading ? 'Creating account...' : 'Create Account'}
                </button>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <div className="text-center mb-xl">
                <h1 className="font-display-md text-display-md text-on-surface mb-xs">Verify Email</h1>
                <p className="text-on-surface-variant font-body-md">We've sent a 6-digit code to {formData.email}</p>
              </div>

              {error && (
                <div className="bg-error-container text-on-error-container p-md rounded-2xl mb-md text-sm flex items-center gap-sm">
                  <span className="material-symbols-outlined text-[20px]">error</span>
                  {error}
                </div>
              )}

              <form onSubmit={handleVerifyOTP} className="flex flex-col gap-md">
                <div className="flex flex-col gap-xs">
                  <label className="font-label-md text-on-surface ml-sm" htmlFor="otp">Enter 6-Digit OTP</label>
                  <input
                    id="otp"
                    type="text"
                    maxLength="6"
                    className="bg-surface border border-outline focus:border-primary rounded-2xl px-xl py-sm outline-none transition-all focus:ring-4 focus:ring-primary/10 text-center tracking-[1rem] font-display-md text-display-md"
                    placeholder="000000"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="mt-md bg-secondary text-on-secondary font-label-lg py-sm rounded-full hover:bg-secondary/90 transition-all shadow-md active:scale-95 disabled:opacity-50"
                >
                  {loading ? 'Verifying...' : 'Verify & Complete'}
                </button>

                <div className="text-center mt-md">
                  <p className="text-on-surface-variant font-body-sm">
                    Didn't receive the code?{' '}
                    <button 
                      type="button" 
                      onClick={handleResendOTP} 
                      disabled={loading}
                      className="text-primary hover:underline font-bold disabled:opacity-50"
                    >
                      Resend OTP
                    </button>
                  </p>
                  <button 
                    type="button" 
                    onClick={() => setStep(1)} 
                    className="mt-sm text-secondary text-[12px] hover:underline"
                  >
                    Back to Registration
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        <p className="mt-xl text-center text-on-surface-variant font-body-md">
          Already have an account?{' '}
          <Link to="/login" className="text-primary hover:underline font-bold">Sign in</Link>
        </p>
      </div>
    </section>
  );
}

