import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell, Legend
} from 'recharts';
import { TrendingUp, ArrowUpRight, Users, Zap, Target } from 'lucide-react';

const monthlyRevenue = [
  { month: 'Jan', revenue: 45000, expenses: 18000 },
  { month: 'Feb', revenue: 52000, expenses: 21000 },
  { month: 'Mar', revenue: 48000, expenses: 19000 },
  { month: 'Apr', revenue: 61000, expenses: 22000 },
  { month: 'May', revenue: 58000, expenses: 24000 },
  { month: 'Jun', revenue: 72000, expenses: 26000 },
  { month: 'Jul', revenue: 68000, expenses: 25000 },
  { month: 'Aug', revenue: 79000, expenses: 28000 },
  { month: 'Sep', revenue: 85000, expenses: 30000 },
  { month: 'Oct', revenue: 92000, expenses: 32000 },
  { month: 'Nov', revenue: 88000, expenses: 31000 },
  { month: 'Dec', revenue: 105000, expenses: 35000 },
];

const leadFunnel = [
  { stage: 'New', leads: 47 },
  { stage: 'Contacted', leads: 36 },
  { stage: 'Proposal', leads: 24 },
  { stage: 'Negotiation', leads: 15 },
  { stage: 'Won', leads: 9 },
];

const serviceRevenue = [
  { name: 'Web Dev', revenue: 324000, color: '#6366f1' },
  { name: 'App Dev', revenue: 188000, color: '#8b5cf6' },
  { name: 'AI Solutions', value: 154000, color: '#22d3ee' },
  { name: 'Digital Mktg', revenue: 111000, color: '#f59e0b' },
  { name: 'Digital Creation', revenue: 76900, color: '#10b981' },
];

const customerGrowth = [
  { month: 'Jan', new: 4, churned: 1 },
  { month: 'Feb', new: 6, churned: 0 },
  { month: 'Mar', new: 5, churned: 2 },
  { month: 'Apr', new: 8, churned: 1 },
  { month: 'May', new: 7, churned: 1 },
  { month: 'Jun', new: 10, churned: 2 },
  { month: 'Jul', new: 9, churned: 1 },
  { month: 'Aug', new: 12, churned: 2 },
  { month: 'Sep', new: 11, churned: 1 },
  { month: 'Oct', new: 15, churned: 3 },
  { month: 'Nov', new: 13, churned: 2 },
  { month: 'Dec', new: 18, churned: 1 },
];

const pieData = [
  { name: 'Web Dev', value: 38, color: '#6366f1' },
  { name: 'App Dev', value: 22, color: '#8b5cf6' },
  { name: 'AI Solutions', value: 18, color: '#22d3ee' },
  { name: 'Digital Mktg', value: 13, color: '#f59e0b' },
  { name: 'Digital Creation', value: 9, color: '#10b981' },
];

const tooltipStyle = {
  contentStyle: { background: '#0f0f22', border: '1px solid #334155', borderRadius: 10, fontSize: 12 },
  labelStyle: { color: '#94a3b8' },
};

function ChartCard({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <div className="p-5 rounded-2xl border border-border dark:border-slate-800" style={{ background: '#0f0f22' }}>
      <div className="mb-4">
        <h3 className="text-white" style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600 }}>{title}</h3>
        {subtitle && <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}

export default function CRMAnalytics() {
  const totalRevenue = monthlyRevenue.reduce((s, m) => s + m.revenue, 0);
  const totalExpenses = monthlyRevenue.reduce((s, m) => s + m.expenses, 0);
  const profit = totalRevenue - totalExpenses;

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: TrendingUp, label: 'Annual Revenue', value: `$${(totalRevenue / 1000).toFixed(0)}k`, change: '+24%', color: '#6366f1' },
          { icon: Target, label: 'Gross Profit', value: `$${(profit / 1000).toFixed(0)}k`, change: '+31%', color: '#10b981' },
          { icon: Users, label: 'Total Customers', value: '248', change: '+18%', color: '#8b5cf6' },
          { icon: Zap, label: 'Conversion Rate', value: '19.1%', change: '+4.2%', color: '#f59e0b' },
        ].map((kpi) => (
          <div key={kpi.label} className="p-5 rounded-2xl border border-border dark:border-slate-800 hover:border-primary/30 hover:dark:border-white/30 transition-all duration-200" style={{ background: '#0f0f22' }}>
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${kpi.color}20` }}>
                <kpi.icon size={18} style={{ color: kpi.color }} />
              </div>
              <div className="flex items-center gap-1 text-xs text-emerald-400 px-2 py-0.5 rounded-full" style={{ background: 'rgba(16,185,129,0.1)' }}>
                <ArrowUpRight size={11} />
                {kpi.change}
              </div>
            </div>
            <div className="text-white" style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: '1.6rem' }}>{kpi.value}</div>
            <div className="text-slate-600 dark:text-slate-400 text-xs mt-0.5">{kpi.label}</div>
          </div>
        ))}
      </div>

      {/* Revenue vs Expenses */}
      <ChartCard title="Revenue & Expenses" subtitle="Monthly financial performance — 2025">
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={monthlyRevenue}>
            <defs>
              <linearGradient id="revGrad2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="expGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.08)" />
            <XAxis dataKey="month" tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
            <Tooltip {...tooltipStyle} formatter={(v: any) => [`$${(v / 1000).toFixed(1)}k`, '']} />
            <Legend formatter={(v) => <span style={{ color: '#94a3b8', fontSize: 12 }}>{v}</span>} />
            <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#6366f1" strokeWidth={2} fill="url(#revGrad2)" />
            <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#ef4444" strokeWidth={2} fill="url(#expGrad)" />
          </AreaChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Lead Funnel */}
        <ChartCard title="Lead Funnel" subtitle="Conversion by pipeline stage">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={leadFunnel} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.08)" horizontal={false} />
              <XAxis type="number" tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="stage" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} width={80} />
              <Tooltip {...tooltipStyle} />
              <Bar dataKey="leads" name="Leads" radius={[0, 6, 6, 0]}>
                {leadFunnel.map((entry, i) => (
                  <Cell key={entry.stage} fill={`hsl(${230 + i * 20}, 70%, ${55 - i * 5}%)`} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Service Breakdown Pie */}
        <ChartCard title="Revenue by Service" subtitle="Share of total annual revenue">
          <div className="flex items-center gap-4">
            <ResponsiveContainer width="50%" height={200}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} dataKey="value" paddingAngle={3}>
                  {pieData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(v: any) => [`${v}%`, '']} {...tooltipStyle} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2.5 flex-1">
              {pieData.map((item) => (
                <div key={item.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: item.color }} />
                    <span className="text-slate-600 dark:text-slate-400">{item.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 rounded-full" style={{ width: `${item.value * 2}px`, background: item.color, opacity: 0.7 }} />
                    <span className="text-white w-8 text-right" style={{ fontWeight: 500 }}>{item.value}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ChartCard>
      </div>

      {/* Customer Growth */}
      <ChartCard title="Customer Growth" subtitle="New vs churned customers per month">
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={customerGrowth}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.08)" />
            <XAxis dataKey="month" tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip {...tooltipStyle} />
            <Legend formatter={(v) => <span style={{ color: '#94a3b8', fontSize: 12 }}>{v}</span>} />
            <Bar dataKey="new" name="New Customers" fill="#6366f1" radius={[4, 4, 0, 0]} />
            <Bar dataKey="churned" name="Churned" fill="#ef4444" radius={[4, 4, 0, 0]} opacity={0.7} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Performance table */}
      <ChartCard title="Service Performance Breakdown" subtitle="Revenue, projects, and growth by service line">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(99,102,241,0.1)' }}>
                {['Service', 'Revenue', 'Projects', 'Avg. Value', 'Growth'].map((h) => (
                  <th key={h} className="pb-3 text-left text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { service: 'Web & Software Dev', color: '#6366f1', revenue: 324000, projects: 22, growth: '+28%' },
                { service: 'App Development', color: '#8b5cf6', revenue: 188000, projects: 11, growth: '+19%' },
                { service: 'AI Solutions', color: '#22d3ee', revenue: 154000, projects: 8, growth: '+45%' },
                { service: 'Digital Marketing', color: '#f59e0b', revenue: 111000, projects: 15, growth: '+12%' },
                { service: 'Digital Creation', color: '#10b981', revenue: 76900, projects: 18, growth: '+8%' },
              ].map((row) => (
                <tr key={row.service} className="border-b border-border dark:border-slate-800/50 last:border-0">
                  <td className="py-3.5">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ background: row.color }} />
                      <span className="text-white text-sm" style={{ fontWeight: 500 }}>{row.service}</span>
                    </div>
                  </td>
                  <td className="py-3.5 text-slate-700 dark:text-slate-300">${(row.revenue / 1000).toFixed(0)}k</td>
                  <td className="py-3.5 text-slate-700 dark:text-slate-300">{row.projects}</td>
                  <td className="py-3.5 text-slate-700 dark:text-slate-300">${(row.revenue / row.projects / 1000).toFixed(1)}k</td>
                  <td className="py-3.5">
                    <span className="text-xs px-2 py-0.5 rounded-full text-emerald-400" style={{ background: 'rgba(16,185,129,0.1)' }}>
                      {row.growth}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ChartCard>
    </div>
  );
}