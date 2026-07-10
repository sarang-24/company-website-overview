import { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { Zap, Eye, EyeOff, Shield, AlertCircle } from 'lucide-react';

export default function CRMLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    if (email === 'admin@codexa.com' && password === 'admin123') {
      localStorage.setItem('crmAuth', JSON.stringify({ email, name: 'Admin', role: 'Super Admin' }));
      navigate('/crm/dashboard');
    } else {
      setError('Invalid credentials. Use admin@codexa.com / admin123');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden" style={{ background: '#050510', fontFamily: "'Inter', sans-serif" }}>
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full opacity-20 blur-3xl" style={{ background: 'radial-gradient(circle, #6366f1, transparent)' }} />
        <div className="absolute bottom-0 -right-32 w-80 h-80 rounded-full opacity-15 blur-3xl" style={{ background: 'radial-gradient(circle, #8b5cf6, transparent)' }} />
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(99,102,241,0.5) 1px, transparent 0)', backgroundSize: '36px 36px' }} />
      </div>

      <div className="relative w-full max-w-md px-6">
        {/* Back to site */}
        <div className="mb-8 text-center">
          <Link to="/" className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:text-blue-400 text-sm transition-colors">
            ← Back to website
          </Link>
        </div>

        {/* Card */}
        <div className="rounded-2xl border border-border dark:border-slate-800 p-8" style={{ background: 'rgba(10,10,24,0.95)' }}>
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-4 bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600">
              <Zap size={26} className="text-white" />
            </div>
            <h1 className="text-white mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: '1.5rem' }}>
              CodeXa CRM
            </h1>
            <p className="text-slate-600 dark:text-slate-400 text-sm">Sign in to your dashboard</p>
          </div>

          {/* Demo hint */}
          <div className="mb-6 p-3 rounded-xl border border-indigo-500/20 flex items-start gap-3" style={{ background: 'rgba(99,102,241,0.08)' }}>
            <Shield size={16} className="text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
            <div className="text-xs text-slate-600 dark:text-slate-400">
              <span className="text-indigo-300 font-medium">Demo Credentials:</span><br />
              Email: <span className="text-white">admin@codexa.com</span> &nbsp;|&nbsp; Pass: <span className="text-white">admin123</span>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="mb-5 p-3 rounded-xl border border-red-500/30 flex items-center gap-3" style={{ background: 'rgba(239,68,68,0.1)' }}>
              <AlertCircle size={16} className="text-red-400 flex-shrink-0" />
              <span className="text-sm text-red-300">{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-slate-700 dark:text-slate-300 text-sm mb-2">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@codexa.com"
                className="w-full px-4 py-3 rounded-xl text-white placeholder-slate-600 text-sm border border-slate-700 focus:border-primary focus:dark:border-white focus:outline-none transition-colors"
                style={{ background: 'rgba(255,255,255,0.04)' }}
              />
            </div>
            <div>
              <label className="block text-slate-700 dark:text-slate-300 text-sm mb-2">Password</label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full px-4 py-3 pr-12 rounded-xl text-white placeholder-slate-600 text-sm border border-slate-700 focus:border-primary focus:dark:border-white focus:outline-none transition-colors"
                  style={{ background: 'rgba(255,255,255,0.04)' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:text-slate-300 transition-colors"
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl text-white flex items-center justify-center gap-2 transition-all duration-200 hover:opacity-90 hover:shadow-lg hover:shadow-indigo-500/30 disabled:opacity-60"
              style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', fontWeight: 600 }}
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                'Sign In to CRM'
              )}
            </button>
          </form>
        </div>

        <p className="text-center text-slate-600 text-xs mt-6">
          © 2026 CodeXa Infotech LLP · Premium Digital Agency
        </p>
      </div>
    </div>
  );
}
