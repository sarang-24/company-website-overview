import { useState, useCallback } from 'react';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { Plus, MoreHorizontal, User, DollarSign, Calendar, Tag, X } from 'lucide-react';

type LeadStatus = 'New' | 'Contacted' | 'Proposal' | 'Negotiation' | 'Won';

interface Lead {
  id: string;
  title: string;
  contact: string;
  value: string;
  valueNum: number;
  date: string;
  tags: string[];
  priority: 'High' | 'Medium' | 'Low';
  status: LeadStatus;
}

const ITEM_TYPE = 'LEAD';

const initialLeads: Lead[] = [
  { id: 'l1', title: 'Startup Web App', contact: 'Rohan Verma', value: '₹2.5L', valueNum: 25000, date: 'Mar 18', tags: ['Web Dev'], priority: 'High', status: 'New' },
  { id: 'l2', title: 'E-commerce Platform', contact: 'Lisa Park', value: '$15,000', valueNum: 15000, date: 'Mar 22', tags: ['Full Stack'], priority: 'Medium', status: 'New' },
  { id: 'l3', title: 'AI Chatbot Integration', contact: 'Dev Patel', value: '₹1.8L', valueNum: 18000, date: 'Mar 25', tags: ['AI', 'Web Dev'], priority: 'High', status: 'New' },
  { id: 'l4', title: 'Mobile App Development', contact: 'Anika Singh', value: '₹4L', valueNum: 40000, date: 'Mar 15', tags: ['App Dev'], priority: 'High', status: 'Contacted' },
  { id: 'l5', title: 'Corporate Website Redesign', contact: 'Tom Harris', value: '$8,000', valueNum: 8000, date: 'Mar 20', tags: ['Web Dev', 'UI/UX'], priority: 'Medium', status: 'Contacted' },
  { id: 'l6', title: 'Digital Marketing Campaign', contact: 'Priyanka Joshi', value: '₹1.2L', valueNum: 12000, date: 'Apr 1', tags: ['Marketing'], priority: 'Low', status: 'Contacted' },
  { id: 'l7', title: 'Blockchain Solution', contact: 'Zhang Wei', value: '$25,000', valueNum: 25000, date: 'Mar 28', tags: ['Web3', 'AI'], priority: 'High', status: 'Proposal' },
  { id: 'l8', title: 'ERP System Integration', contact: 'Sunita Rao', value: '₹8L', valueNum: 80000, date: 'Apr 5', tags: ['Enterprise'], priority: 'High', status: 'Proposal' },
  { id: 'l9', title: 'Full-Stack SaaS Platform', contact: 'Michael Brown', value: '$45,000', valueNum: 45000, date: 'Mar 16', tags: ['SaaS', 'Full Stack'], priority: 'High', status: 'Negotiation' },
  { id: 'l10', title: 'AI Analytics Tool', contact: 'Kavya Reddy', value: '₹12L', valueNum: 120000, date: 'Mar 30', tags: ['AI', 'Analytics'], priority: 'Medium', status: 'Negotiation' },
  { id: 'l11', title: 'Photography Package', contact: 'Ananya Das', value: '₹85K', valueNum: 8500, date: 'Apr 10', tags: ['Digital Creation'], priority: 'Low', status: 'Won' },
  { id: 'l12', title: 'SEO & Content Strategy', contact: 'Marcus Lee', value: '$6,500', valueNum: 6500, date: 'Apr 15', tags: ['Marketing'], priority: 'Medium', status: 'Won' },
];

const columns: { status: LeadStatus; label: string; color: string; bg: string }[] = [
  { status: 'New', label: 'New Leads', color: '#64748b', bg: 'rgba(100,116,139,0.1)' },
  { status: 'Contacted', label: 'Contacted', color: '#6366f1', bg: 'rgba(99,102,241,0.1)' },
  { status: 'Proposal', label: 'Proposal', color: '#f59e0b', bg: 'rgba(245,158,11,0.1)' },
  { status: 'Negotiation', label: 'Negotiation', color: '#a855f7', bg: 'rgba(168,85,247,0.1)' },
  { status: 'Won', label: 'Won', color: '#10b981', bg: 'rgba(16,185,129,0.1)' },
];

const priorityColors = {
  High: { bg: 'rgba(239,68,68,0.15)', text: '#f87171' },
  Medium: { bg: 'rgba(245,158,11,0.15)', text: '#fbbf24' },
  Low: { bg: 'rgba(16,185,129,0.15)', text: '#34d399' },
};

// Lead Card
function LeadCard({ lead, onRemove }: { lead: Lead; onRemove: (id: string) => void }) {
  const [{ isDragging }, drag] = useDrag<{ id: string }, void, { isDragging: boolean }>({
    type: ITEM_TYPE,
    item: { id: lead.id },
    collect: (monitor) => ({ isDragging: monitor.isDragging() }),
  });

  return (
    <div
      ref={drag as any}
      className="group p-4 rounded-xl border border-border dark:border-slate-800 hover:border-indigo-500/40 transition-all duration-150 cursor-grab active:cursor-grabbing"
      style={{
        background: 'rgba(15,15,34,0.9)',
        opacity: isDragging ? 0.4 : 1,
        transform: isDragging ? 'scale(1.02)' : 'scale(1)',
      }}
    >
      <div className="flex items-start justify-between mb-3">
        <h4 className="text-white text-sm leading-snug flex-1 pr-2" style={{ fontWeight: 500 }}>{lead.title}</h4>
        <button
          onClick={(e) => { e.stopPropagation(); onRemove(lead.id); }}
          className="opacity-0 group-hover:opacity-100 text-slate-600 hover:text-red-400 transition-all flex-shrink-0"
        >
          <X size={12} />
        </button>
      </div>

      <div className="flex items-center gap-2 mb-3">
        <div className="w-5 h-5 rounded flex items-center justify-center" style={{ background: 'rgba(99,102,241,0.2)' }}>
          <User size={10} className="text-blue-600 dark:text-blue-400" />
        </div>
        <span className="text-slate-600 dark:text-slate-400 text-xs">{lead.contact}</span>
      </div>

      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-1.5 text-xs text-emerald-400">
          <DollarSign size={11} />
          <span style={{ fontWeight: 600 }}>{lead.value}</span>
        </div>
        <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
          <Calendar size={10} />
          {lead.date}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex flex-wrap gap-1">
          {lead.tags.map((tag) => (
            <span key={tag} className="text-xs px-1.5 py-0.5 rounded text-indigo-300" style={{ background: 'rgba(99,102,241,0.15)' }}>
              {tag}
            </span>
          ))}
        </div>
        <span className="text-xs px-1.5 py-0.5 rounded ml-1 flex-shrink-0" style={{ background: priorityColors[lead.priority].bg, color: priorityColors[lead.priority].text }}>
          {lead.priority}
        </span>
      </div>
    </div>
  );
}

// Drop Column
function Column({ column, leads, onDrop, onRemove, onAdd }: {
  column: typeof columns[0];
  leads: Lead[];
  onDrop: (id: string, status: LeadStatus) => void;
  onRemove: (id: string) => void;
  onAdd: (status: LeadStatus) => void;
}) {
  const [{ isOver }, drop] = useDrop<{ id: string }, void, { isOver: boolean }>({
    accept: ITEM_TYPE,
    drop: (item) => onDrop(item.id, column.status),
    collect: (monitor) => ({ isOver: monitor.isOver() }),
  });

  const totalValue = leads.reduce((s, l) => s + l.valueNum, 0);

  return (
    <div
      ref={drop as any}
      className="flex flex-col rounded-2xl p-3 min-w-[240px] flex-shrink-0 transition-all duration-200"
      style={{
        background: isOver ? 'rgba(99,102,241,0.08)' : 'rgba(10,10,24,0.8)',
        border: isOver ? '1.5px dashed rgba(99,102,241,0.5)' : '1px solid rgba(99,102,241,0.12)',
        minHeight: 200,
      }}
    >
      {/* Column header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: column.color }} />
          <span className="text-sm text-white" style={{ fontWeight: 600 }}>{column.label}</span>
          <span className="w-5 h-5 rounded-full flex items-center justify-center text-xs" style={{ background: column.bg, color: column.color }}>
            {leads.length}
          </span>
        </div>
        <button
          onClick={() => onAdd(column.status)}
          className="w-6 h-6 rounded-lg flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:text-blue-400 transition-colors"
          style={{ background: 'rgba(255,255,255,0.05)' }}
        >
          <Plus size={13} />
        </button>
      </div>

      {/* Total value */}
      {leads.length > 0 && (
        <div className="mb-3 text-xs text-slate-500 dark:text-slate-400 px-1">
          Total: <span className="text-slate-700 dark:text-slate-300">${(totalValue / 1000).toFixed(1)}k</span>
        </div>
      )}

      {/* Cards */}
      <div className="space-y-2.5 flex-1">
        {leads.map((lead) => (
          <LeadCard key={lead.id} lead={lead} onRemove={onRemove} />
        ))}
        {leads.length === 0 && (
          <div className="py-8 text-center text-slate-700 text-xs">
            Drop leads here
          </div>
        )}
      </div>
    </div>
  );
}

// Add Lead Modal
function AddLeadModal({ status, onClose, onAdd }: { status: LeadStatus; onClose: () => void; onAdd: (lead: Lead) => void }) {
  const [form, setForm] = useState({ title: '', contact: '', value: '', tags: '', priority: 'Medium' as Lead['priority'] });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd({
      id: `l${Date.now()}`,
      title: form.title,
      contact: form.contact,
      value: form.value,
      valueNum: parseFloat(form.value.replace(/[^0-9.]/g, '')) || 0,
      date: 'TBD',
      tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
      priority: form.priority,
      status,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-sm rounded-2xl border border-slate-700 p-6" style={{ background: '#0f0f22' }}>
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-white" style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600 }}>Add New Lead</h3>
          <button onClick={onClose} className="text-slate-600 dark:text-slate-400 hover:text-white"><X size={18} /></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          {[
            { key: 'title', label: 'Project Title', placeholder: 'E.g. Mobile App Development' },
            { key: 'contact', label: 'Contact Name', placeholder: 'E.g. John Doe' },
            { key: 'value', label: 'Deal Value', placeholder: 'E.g. $10,000 or ₹5L' },
            { key: 'tags', label: 'Tags (comma separated)', placeholder: 'E.g. Web Dev, AI' },
          ].map((f) => (
            <div key={f.key}>
              <label className="block text-slate-700 dark:text-slate-300 text-xs mb-1.5">{f.label}</label>
              <input
                required={f.key !== 'tags'}
                value={form[f.key as keyof typeof form]}
                onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                placeholder={f.placeholder}
                className="w-full px-3 py-2.5 rounded-lg text-white text-sm border border-slate-700 focus:border-primary focus:dark:border-white focus:outline-none"
                style={{ background: 'rgba(255,255,255,0.04)' }}
              />
            </div>
          ))}
          <div>
            <label className="block text-slate-700 dark:text-slate-300 text-xs mb-1.5">Priority</label>
            <select
              value={form.priority}
              onChange={(e) => setForm({ ...form, priority: e.target.value as Lead['priority'] })}
              className="w-full px-3 py-2.5 rounded-lg text-white text-sm border border-slate-700 focus:border-primary focus:dark:border-white focus:outline-none"
              style={{ background: '#0f0f22' }}
            >
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 py-2.5 rounded-xl text-slate-700 dark:text-slate-300 text-sm border border-slate-700 hover:border-slate-500 transition-colors">Cancel</button>
            <button type="submit" className="flex-1 py-2.5 rounded-xl text-white text-sm" style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', fontWeight: 500 }}>Add Lead</button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Main
function LeadsBoard() {
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [modal, setModal] = useState<LeadStatus | null>(null);

  const moveLead = useCallback((id: string, status: LeadStatus) => {
    setLeads((prev) => prev.map((l) => l.id === id ? { ...l, status } : l));
  }, []);

  const removeLead = useCallback((id: string) => {
    setLeads((prev) => prev.filter((l) => l.id !== id));
  }, []);

  const addLead = useCallback((lead: Lead) => {
    setLeads((prev) => [...prev, lead]);
  }, []);

  const totalPipeline = leads.filter((l) => l.status !== 'Won').reduce((s, l) => s + l.valueNum, 0);
  const wonValue = leads.filter((l) => l.status === 'Won').reduce((s, l) => s + l.valueNum, 0);

  return (
    <div className="space-y-5">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl border border-border dark:border-slate-800" style={{ background: '#0f0f22' }}>
          <div className="text-slate-600 dark:text-slate-400 text-xs mb-1">Total Leads</div>
          <div className="text-blue-600 dark:text-blue-400" style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: '1.5rem' }}>{leads.length}</div>
        </div>
        <div className="p-4 rounded-xl border border-border dark:border-slate-800" style={{ background: '#0f0f22' }}>
          <div className="text-slate-600 dark:text-slate-400 text-xs mb-1">Pipeline Value</div>
          <div className="text-blue-600 dark:text-blue-400" style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: '1.5rem' }}>${(totalPipeline / 1000).toFixed(1)}k</div>
        </div>
        <div className="p-4 rounded-xl border border-border dark:border-slate-800" style={{ background: '#0f0f22' }}>
          <div className="text-slate-600 dark:text-slate-400 text-xs mb-1">Won Value</div>
          <div className="text-emerald-400" style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: '1.5rem' }}>${(wonValue / 1000).toFixed(1)}k</div>
        </div>
        <div className="p-4 rounded-xl border border-border dark:border-slate-800" style={{ background: '#0f0f22' }}>
          <div className="text-slate-600 dark:text-slate-400 text-xs mb-1">In Negotiation</div>
          <div className="text-amber-400" style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: '1.5rem' }}>{leads.filter((l) => l.status === 'Negotiation').length}</div>
        </div>
      </div>

      <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
        <Tag size={12} />
        Drag & drop leads between stages to update pipeline status
      </div>

      {/* Kanban */}
      <div className="overflow-x-auto pb-4">
        <div className="flex gap-4" style={{ minWidth: 'max-content' }}>
          {columns.map((col) => (
            <div key={col.status} style={{ width: 260 }}>
              <Column
                column={col}
                leads={leads.filter((l) => l.status === col.status)}
                onDrop={moveLead}
                onRemove={removeLead}
                onAdd={(s) => setModal(s)}
              />
            </div>
          ))}
        </div>
      </div>

      {modal && (
        <AddLeadModal
          status={modal}
          onClose={() => setModal(null)}
          onAdd={addLead}
        />
      )}
    </div>
  );
}

export default function CRMLeads() {
  return (
    <DndProvider backend={HTML5Backend}>
      <LeadsBoard />
    </DndProvider>
  );
}
