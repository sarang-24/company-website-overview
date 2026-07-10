import { useState } from 'react';
import { Search, Plus, Filter, MoreHorizontal, TrendingUp, Mail, Phone, MapPin, Star } from 'lucide-react';

const customers = [
  { id: 1, name: 'Arjun Sharma', company: 'TechVision Inc.', email: 'arjun@techvision.com', phone: '+91 98765 43210', revenue: 45000, status: 'Active', projects: 3, location: 'Mumbai', joined: 'Jan 2024' },
  { id: 2, name: 'Sarah Johnson', company: 'Global Solutions', email: 'sarah@globalsol.com', phone: '+1 555 234 5678', revenue: 78000, status: 'Active', projects: 5, location: 'New York', joined: 'Mar 2023' },
  { id: 3, name: 'Rahul Mehta', company: 'StartupXcel', email: 'rahul@startupxcel.com', phone: '+91 99887 76655', revenue: 12000, status: 'Active', projects: 1, location: 'Pune', joined: 'Aug 2024' },
  { id: 4, name: 'Emily Chen', company: 'Nexus Digital', email: 'emily@nexusdigital.com', phone: '+1 555 876 5432', revenue: 95000, status: 'Premium', projects: 7, location: 'San Francisco', joined: 'Dec 2022' },
  { id: 5, name: 'Vikram Patel', company: 'InnovateCo', email: 'vikram@innovateco.in', phone: '+91 97654 32109', revenue: 28000, status: 'Active', projects: 2, location: 'Bangalore', joined: 'May 2024' },
  { id: 6, name: 'Maria Garcia', company: 'DigitalFirst', email: 'maria@digitalfirst.es', phone: '+34 612 345 678', revenue: 55000, status: 'Premium', projects: 4, location: 'Barcelona', joined: 'Feb 2024' },
  { id: 7, name: 'Priya Nair', company: 'Blaze Commerce', email: 'priya@blazecommerce.in', phone: '+91 95432 10987', revenue: 18000, status: 'Active', projects: 2, location: 'Chennai', joined: 'Sep 2024' },
  { id: 8, name: 'James Wilson', company: 'Momentum Labs', email: 'james@momentumlabs.io', phone: '+44 7700 123456', revenue: 135000, status: 'Enterprise', projects: 9, location: 'London', joined: 'Apr 2022' },
  { id: 9, name: 'Neha Gupta', company: 'FinEdge Tech', email: 'neha@finedgetech.com', phone: '+91 93210 98765', revenue: 42000, status: 'Active', projects: 3, location: 'Delhi', joined: 'Jul 2024' },
  { id: 10, name: 'Alex Thompson', company: 'Growth Hive', email: 'alex@growthhive.co', phone: '+1 555 345 6789', revenue: 62000, status: 'Premium', projects: 5, location: 'Austin', joined: 'Nov 2023' },
  { id: 11, name: 'Kavya Reddy', company: 'CloudPeak Tech', email: 'kavya@cloudpeak.io', phone: '+91 91234 56789', revenue: 33000, status: 'Active', projects: 2, location: 'Hyderabad', joined: 'Oct 2024' },
  { id: 12, name: 'Tom Harris', company: 'PixelCraft Studios', email: 'tom@pixelcraft.co', phone: '+44 7811 234567', revenue: 22000, status: 'Active', projects: 3, location: 'Manchester', joined: 'Jun 2024' },
];

const statusColors: Record<string, { bg: string; text: string }> = {
  Active: { bg: 'rgba(16,185,129,0.15)', text: '#34d399' },
  Premium: { bg: 'rgba(99,102,241,0.15)', text: '#818cf8' },
  Enterprise: { bg: 'rgba(245,158,11,0.15)', text: '#fbbf24' },
  Inactive: { bg: 'rgba(100,116,139,0.15)', text: '#94a3b8' },
};

const avatarColors = [
  ['#6366f1', '#312e81'], ['#8b5cf6', '#3b0764'], ['#22d3ee', '#0e7490'],
  ['#10b981', '#065f46'], ['#f59e0b', '#78350f'], ['#ef4444', '#7f1d1d'],
];

export default function CRMCustomers() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState<number | null>(null);

  const filtered = customers.filter((c) => {
    const q = search.toLowerCase();
    const matchSearch = c.name.toLowerCase().includes(q) || c.company.toLowerCase().includes(q) || c.email.toLowerCase().includes(q);
    const matchFilter = filter === 'All' || c.status === filter;
    return matchSearch && matchFilter;
  });

  const selectedCustomer = customers.find((c) => c.id === selected);

  return (
    <div className="space-y-5">
      {/* Top bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-slate-700 flex-1 max-w-xs" style={{ background: 'rgba(255,255,255,0.03)' }}>
          <Search size={15} className="text-slate-500 dark:text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search customers..."
            className="bg-transparent text-sm text-white placeholder-slate-600 focus:outline-none flex-1"
          />
        </div>

        <div className="flex items-center gap-2">
          {['All', 'Active', 'Premium', 'Enterprise'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className="px-3 py-1.5 rounded-lg text-xs transition-all duration-150"
              style={{
                background: filter === f ? 'linear-gradient(135deg, #6366f1, #8b5cf6)' : 'rgba(255,255,255,0.04)',
                color: filter === f ? 'white' : '#64748b',
                border: `1px solid ${filter === f ? 'transparent' : '#334155'}`,
              }}
            >
              {f}
            </button>
          ))}
        </div>

        <button
          className="ml-auto flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm"
          style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', fontWeight: 500 }}
        >
          <Plus size={15} />
          Add Customer
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Customers', value: customers.length, color: '#6366f1' },
          { label: 'Active', value: customers.filter((c) => c.status === 'Active').length, color: '#10b981' },
          { label: 'Premium+', value: customers.filter((c) => c.status === 'Premium' || c.status === 'Enterprise').length, color: '#8b5cf6' },
          { label: 'Total Revenue', value: `$${(customers.reduce((s, c) => s + c.revenue, 0) / 1000).toFixed(0)}k`, color: '#f59e0b' },
        ].map((stat) => (
          <div key={stat.label} className="p-4 rounded-xl border border-border dark:border-slate-800" style={{ background: '#0f0f22' }}>
            <div className="text-slate-600 dark:text-slate-400 text-xs mb-1">{stat.label}</div>
            <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: '1.4rem', color: stat.color }}>
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      {/* Table + Detail */}
      <div className={`grid gap-5 ${selectedCustomer ? 'lg:grid-cols-3' : 'grid-cols-1'}`}>
        {/* Table */}
        <div className={`rounded-2xl border border-border dark:border-slate-800 overflow-hidden ${selectedCustomer ? 'lg:col-span-2' : ''}`} style={{ background: '#0f0f22' }}>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(99,102,241,0.1)', background: 'rgba(99,102,241,0.05)' }}>
                  {['Customer', 'Revenue', 'Projects', 'Status', ''].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((c, i) => {
                  const [fg, bg] = avatarColors[i % avatarColors.length];
                  const isSelected = selected === c.id;
                  return (
                    <tr
                      key={c.id}
                      onClick={() => setSelected(isSelected ? null : c.id)}
                      className="cursor-pointer transition-all duration-150 border-b border-border dark:border-slate-800/50 last:border-0"
                      style={{ background: isSelected ? 'rgba(99,102,241,0.12)' : 'transparent' }}
                      onMouseEnter={(e) => !isSelected && (e.currentTarget.style.background = 'rgba(255,255,255,0.02)')}
                      onMouseLeave={(e) => !isSelected && (e.currentTarget.style.background = 'transparent')}
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs flex-shrink-0" style={{ background: bg, color: fg, fontWeight: 700 }}>
                            {c.name[0]}
                          </div>
                          <div>
                            <div className="text-white text-sm" style={{ fontWeight: 500 }}>{c.name}</div>
                            <div className="text-slate-500 dark:text-slate-400 text-xs">{c.company}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-white text-sm" style={{ fontWeight: 600 }}>${(c.revenue / 1000).toFixed(0)}k</div>
                      </td>
                      <td className="px-4 py-3 text-slate-700 dark:text-slate-300 text-sm">{c.projects}</td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-0.5 rounded-full text-xs" style={{ background: statusColors[c.status]?.bg, color: statusColors[c.status]?.text }}>
                          {c.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <button className="text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:text-slate-300 p-1">
                          <MoreHorizontal size={16} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="py-12 text-center text-slate-500 dark:text-slate-400 text-sm">No customers found</div>
            )}
          </div>
        </div>

        {/* Customer Detail */}
        {selectedCustomer && (
          <div className="rounded-2xl border border-indigo-500/30 p-5 space-y-5" style={{ background: '#0f0f22' }}>
            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-3 text-2xl font-bold" style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: 'white', fontFamily: "'Space Grotesk', sans-serif" }}>
                {selectedCustomer.name[0]}
              </div>
              <h3 className="text-white" style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600 }}>{selectedCustomer.name}</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm">{selectedCustomer.company}</p>
              <span className="inline-block mt-2 px-2.5 py-0.5 rounded-full text-xs" style={{ background: statusColors[selectedCustomer.status]?.bg, color: statusColors[selectedCustomer.status]?.text }}>
                {selectedCustomer.status}
              </span>
            </div>

            <div className="space-y-3">
              {[
                { icon: Mail, label: selectedCustomer.email },
                { icon: Phone, label: selectedCustomer.phone },
                { icon: MapPin, label: selectedCustomer.location },
                { icon: Star, label: `${selectedCustomer.projects} Projects` },
                { icon: TrendingUp, label: `$${(selectedCustomer.revenue / 1000).toFixed(0)}k Total Revenue` },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3 text-sm">
                  <item.icon size={14} className="text-blue-600 dark:text-blue-400 flex-shrink-0" />
                  <span className="text-slate-700 dark:text-slate-300">{item.label}</span>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-border dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
              Member since {selectedCustomer.joined}
            </div>

            <div className="flex gap-2">
              <button className="flex-1 py-2 rounded-xl text-white text-sm" style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', fontWeight: 500 }}>
                Edit
              </button>
              <button className="flex-1 py-2 rounded-xl text-slate-700 dark:text-slate-300 text-sm border border-slate-700 hover:border-red-500/50 hover:text-red-400 transition-colors">
                Remove
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
