import { useState } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Line
} from 'recharts';
import { TrendingUp, Users, Kanban, CheckSquare, ArrowUpRight, ArrowDownRight, DollarSign, Clock } from 'lucide-react';

const monthlyRevenue = [
  { month: 'Jan', revenue: 45000, target: 40000 },
  { month: 'Feb', revenue: 52000, target: 48000 },
  { month: 'Mar', revenue: 48000, target: 50000 },
  { month: 'Apr', revenue: 61000, target: 55000 },
  { month: 'May', revenue: 58000, target: 58000 },
  { month: 'Jun', revenue: 72000, target: 65000 },
  { month: 'Jul', revenue: 68000, target: 70000 },
  { month: 'Aug', revenue: 79000, target: 72000 },
  { month: 'Sep', revenue: 85000, target: 78000 },
  { month: 'Oct', revenue: 92000, target: 85000 },
  { month: 'Nov', revenue: 88000, target: 90000 },
  { month: 'Dec', revenue: 105000, target: 95000 },
];

const serviceBreakdown = [
  { name: 'Web Dev', value: 38, color: '#6366f1' },
  { name: 'App Dev', value: 22, color: '#8b5cf6' },
  { name: 'AI Solutions', value: 18, color: '#22d3ee' },
  { name: 'Digital Mktg', value: 13, color: '#f59e0b' },
  { name: 'Digital Creation', value: 9, color: '#10b981' },
];

const recentActivities = [
  { id: 1, action: 'New lead added', detail: 'Startup Web App – Rohan Verma', time: '5 min ago', type: 'lead', color: '#6366f1' },
  { id: 2, action: 'Invoice paid', detail: '$8,500 – Global Solutions Ltd.', time: '42 min ago', type: 'payment', color: '#10b981' },
  { id: 3, action: 'Task completed', detail: 'Deploy Satvika to Production', time: '1 hr ago', type: 'task', color: '#22d3ee' },
  { id: 4, action: 'New customer', detail: 'FinEdge Tech – Neha Gupta', time: '3 hrs ago', type: 'customer', color: '#8b5cf6' },
  { id: 5, action: 'Proposal sent', detail: 'Blockchain Solution – Zhang Wei', time: '5 hrs ago', type: 'proposal', color: '#f59e0b' },
  { id: 6, action: 'Meeting scheduled', detail: 'TechVision Inc. – Product Review', time: '1 day ago', type: 'meeting', color: '#a855f7' },
  { id: 7, action: 'Lead moved', detail: 'AI Analytics – Negotiation stage', time: '1 day ago', type: 'lead', color: '#6366f1' },
];

const topCustomers = [
  { name: 'James Wilson', company: 'Momentum Labs', revenue: 135000, status: 'Enterprise' },
  { name: 'Emily Chen', company: 'Nexus Digital', revenue: 95000, status: 'Premium' },
  { name: 'Sarah Johnson', company: 'Global Solutions', revenue: 78000, status: 'Premium' },
  { name: 'Alex Thompson', company: 'Growth Hive', revenue: 62000, status: 'Premium' },
  { name: 'Maria Garcia', company: 'DigitalFirst', revenue: 55000, status: 'Premium' },
];

function StatCard({ icon: Icon, label, value, change, positive, color, sub }: {
  icon: any; label: string; value: string; change: string; positive: boolean; color: string; sub?: string;
}) {
  return (
    <div className="p-5 rounded-2xl border border-border dark:border-slate-800 hover:border-primary/30 hover:dark:border-white/30 transition-all duration-200" style={{ background: '#0f0f22' }}>
      <div className="flex items-start justify-between mb-4">
        <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: `${color}20` }}>
          <Icon size={20} style={{ color }} />
        </div>
        <div className={`flex items-center gap-1 text-xs px-2 py-0.5 rounded-full ${positive ? 'text-emerald-400' : 'text-red-400'}`} style={{ background: positive ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)' }}>
          {positive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
          {change}
        </div>
      </div>
      <div className="text-white mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: '1.7rem' }}>
        {value}
      </div>
      <div className="text-slate-600 dark:text-slate-400 text-sm">{label}</div>
      {sub && <div className="text-slate-600 text-xs mt-1">{sub}</div>}
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-3 rounded-xl border border-slate-700 text-xs" style={{ background: '#0f0f22' }}>
        <p className="text-slate-600 dark:text-slate-400 mb-2">{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} style={{ color: p.color }}>
            {p.name}: <span className="text-white">${(p.value / 1000).toFixed(1)}k</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function CRMDashboard() {
  const [period] = useState('2025');

  return (
    <div className="space-y-6">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard icon={DollarSign} label="Total Revenue" value="$853K" change="+18.2%" positive color="#10b981" sub="vs last year" />
        <StatCard icon={Users} label="Active Customers" value="248" change="+12.5%" positive color="#6366f1" sub="10 new this month" />
        <StatCard icon={Kanban} label="Open Leads" value="47" change="+5.3%" positive color="#8b5cf6" sub="12 in negotiation" />
        <StatCard icon={CheckSquare} label="Tasks Pending" value="23" change="-8.1%" positive={false} color="#f59e0b" sub="5 overdue" />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Area Chart */}
        <div className="lg:col-span-2 p-5 rounded-2xl border border-border dark:border-slate-800" style={{ background: '#0f0f22' }}>
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-white" style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600 }}>Revenue Overview</h3>
              <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">Monthly revenue vs target — {period}</p>
            </div>
            <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1.5"><span className="w-3 h-1 rounded-full inline-block" style={{ background: '#6366f1' }} />Revenue</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-1 rounded-full inline-block border border-dashed border-primary-400" style={{ background: 'transparent' }} />Target</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={monthlyRevenue}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.1)" />
              <XAxis dataKey="month" tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#6366f1" strokeWidth={2} fill="url(#revGrad)" />
              <Line type="monotone" dataKey="target" name="Target" stroke="#8b5cf6" strokeWidth={1.5} strokeDasharray="4 4" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Service Breakdown Pie */}
        <div className="p-5 rounded-2xl border border-border dark:border-slate-800" style={{ background: '#0f0f22' }}>
          <h3 className="text-white mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600 }}>Revenue by Service</h3>
          <p className="text-slate-500 dark:text-slate-400 text-xs mb-4">Share of total revenue</p>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={serviceBreakdown} cx="50%" cy="50%" innerRadius={50} outerRadius={75} dataKey="value" paddingAngle={3}>
                {serviceBreakdown.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(v: any) => [`${v}%`, '']} contentStyle={{ background: '#0f0f22', border: '1px solid #334155', borderRadius: 8, fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-3 space-y-2">
            {serviceBreakdown.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: item.color }} />
                  <span className="text-slate-600 dark:text-slate-400">{item.name}</span>
                </div>
                <span className="text-white" style={{ fontWeight: 500 }}>{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="p-5 rounded-2xl border border-border dark:border-slate-800" style={{ background: '#0f0f22' }}>
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-white" style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600 }}>Recent Activity</h3>
            <button className="text-xs text-blue-600 dark:text-blue-400 hover:text-indigo-300 transition-colors">View all</button>
          </div>
          <div className="space-y-3">
            {recentActivities.map((act) => (
              <div key={act.id} className="flex items-start gap-3 py-2 border-b border-border dark:border-slate-800/60 last:border-0">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `${act.color}20` }}>
                  <Clock size={14} style={{ color: act.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-slate-200 text-sm" style={{ fontWeight: 500 }}>{act.action}</div>
                  <div className="text-slate-500 dark:text-slate-400 text-xs truncate mt-0.5">{act.detail}</div>
                </div>
                <div className="text-slate-600 text-xs flex-shrink-0">{act.time}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Customers */}
        <div className="p-5 rounded-2xl border border-border dark:border-slate-800" style={{ background: '#0f0f22' }}>
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-white" style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600 }}>Top Customers</h3>
            <button className="text-xs text-blue-600 dark:text-blue-400 hover:text-indigo-300 transition-colors">View all</button>
          </div>
          <div className="space-y-3">
            {topCustomers.map((c, i) => (
              <div key={c.name} className="flex items-center gap-3 py-2 border-b border-border dark:border-slate-800/60 last:border-0">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-bold" style={{ background: `hsl(${i * 50 + 230}, 70%, 30%)`, color: `hsl(${i * 50 + 230}, 80%, 75%)` }}>
                  {c.name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-slate-200 text-sm truncate" style={{ fontWeight: 500 }}>{c.name}</div>
                  <div className="text-slate-500 dark:text-slate-400 text-xs truncate">{c.company}</div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="text-white text-sm" style={{ fontWeight: 600 }}>${(c.revenue / 1000).toFixed(0)}k</div>
                  <div className="text-xs px-1.5 py-0.5 rounded text-emerald-400" style={{ background: 'rgba(16,185,129,0.1)' }}>{c.status}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}