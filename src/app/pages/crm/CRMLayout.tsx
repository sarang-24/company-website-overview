import { useState, useEffect } from 'react';
import { Outlet, useNavigate, useLocation, Link } from 'react-router';
import {
  LayoutDashboard, Users, Kanban, CheckSquare, BarChart2,
  Zap, Menu, X, LogOut, Bell, Search, ChevronRight,
  Settings, User
} from 'lucide-react';

const navItems = [
  { path: '/crm/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/crm/customers', icon: Users, label: 'Customers' },
  { path: '/crm/leads', icon: Kanban, label: 'Leads Pipeline' },
  { path: '/crm/tasks', icon: CheckSquare, label: 'Tasks' },
  { path: '/crm/analytics', icon: BarChart2, label: 'Analytics' },
];

export default function CRMLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [user, setUser] = useState<{ name: string; email: string; role: string } | null>(null);

  useEffect(() => {
    const auth = localStorage.getItem('crmAuth');
    if (!auth) {
      navigate('/crm/login');
      return;
    }
    setUser(JSON.parse(auth));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('crmAuth');
    navigate('/crm/login');
  };

  const currentPage = navItems.find((n) => n.path === location.pathname)?.label || 'Dashboard';

  if (!user) return null;

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: '#080813', fontFamily: "'Inter', sans-serif" }}>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/60 z-20 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-30 w-64 flex flex-col transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
        style={{ background: '#0a0a1a', borderRight: '1px solid rgba(99,102,241,0.12)' }}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-6 py-5" style={{ borderBottom: '1px solid rgba(99,102,241,0.1)' }}>
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600">
              <Zap size={16} className="text-white" />
            </div>
            <div>
              <div className="text-white text-sm" style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700 }}>CodeXa</div>
              <div className="text-blue-600 dark:text-blue-400 text-xs" style={{ letterSpacing: '0.1em' }}>CRM PLATFORM</div>
            </div>
          </Link>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-slate-600 dark:text-slate-400 hover:text-white">
            <X size={18} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 overflow-y-auto">
          <div className="mb-2">
            <span className="px-3 text-xs text-slate-600 uppercase tracking-widest">Main Menu</span>
          </div>
          {navItems.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl mb-1 transition-all duration-150 group"
                style={{
                  background: active ? 'linear-gradient(135deg, rgba(99,102,241,0.25), rgba(139,92,246,0.15))' : 'transparent',
                  border: active ? '1px solid rgba(99,102,241,0.3)' : '1px solid transparent',
                }}
              >
                <item.icon
                  size={18}
                  style={{ color: active ? '#818cf8' : '#475569' }}
                  className="group-hover:text-blue-600 dark:text-blue-400 transition-colors flex-shrink-0"
                />
                <span
                  className="text-sm"
                  style={{ color: active ? '#e0e7ff' : '#64748b', fontWeight: active ? 500 : 400 }}
                >
                  {item.label}
                </span>
                {active && <ChevronRight size={14} className="ml-auto text-blue-600 dark:text-blue-400" />}
              </Link>
            );
          })}

          <div className="mt-6 mb-2">
            <span className="px-3 text-xs text-slate-600 uppercase tracking-widest">System</span>
          </div>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-card dark:bg-slate-800/50 transition-all duration-150 text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:text-slate-300">
            <Settings size={18} />
            <span className="text-sm">Settings</span>
          </button>
        </nav>

        {/* User Profile */}
        <div className="px-3 py-4" style={{ borderTop: '1px solid rgba(99,102,241,0.1)' }}>
          <div className="flex items-center gap-3 p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)' }}>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600">
              <User size={16} className="text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-white text-sm truncate" style={{ fontWeight: 500 }}>{user.name}</div>
              <div className="text-slate-500 dark:text-slate-400 text-xs truncate">{user.role}</div>
            </div>
            <button onClick={handleLogout} className="text-slate-500 dark:text-slate-400 hover:text-red-400 transition-colors flex-shrink-0" title="Logout">
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="flex items-center gap-4 px-6 py-4 flex-shrink-0" style={{ background: '#0a0a1a', borderBottom: '1px solid rgba(99,102,241,0.1)' }}>
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-slate-600 dark:text-slate-400 hover:text-white p-1">
            <Menu size={20} />
          </button>

          <div>
            <h1 className="text-white" style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: '1.1rem' }}>
              {currentPage}
            </h1>
            <div className="text-slate-500 dark:text-slate-400 text-xs">
              Welcome back, <span className="text-blue-600 dark:text-blue-400">{user.name}</span>
            </div>
          </div>

          <div className="flex-1" />

          {/* Search */}
          <div className="hidden md:flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-700 w-52">
            <Search size={14} className="text-slate-500 dark:text-slate-400" />
            <input
              placeholder="Search..."
              className="bg-transparent text-sm text-white placeholder-slate-600 focus:outline-none flex-1 w-full"
            />
          </div>

          {/* Bell */}
          <button className="relative p-2 rounded-xl text-slate-600 dark:text-slate-400 hover:text-white border border-slate-700 hover:border-indigo-500/50 transition-all">
            <Bell size={16} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full" style={{ background: '#6366f1' }} />
          </button>

          {/* Avatar */}
          <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600">
            <User size={16} className="text-white" />
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6" style={{ background: '#080813' }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
