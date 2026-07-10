import { useState } from 'react';
import { Plus, CheckCircle2, Circle, Clock, User, Filter, X, Flag, Calendar } from 'lucide-react';

type Priority = 'High' | 'Medium' | 'Low';
type TaskStatus = 'Pending' | 'In Progress' | 'Done';

interface Task {
  id: string;
  title: string;
  assignee: string;
  priority: Priority;
  status: TaskStatus;
  due: string;
  project: string;
}

const initialTasks: Task[] = [
  { id: 't1', title: 'Prepare wireframes for GS Gold v2', assignee: 'Karan Shah', priority: 'High', status: 'In Progress', due: 'Mar 15', project: 'GS Gold' },
  { id: 't2', title: 'Fix authentication bug in Authentix', assignee: 'Priya Nair', priority: 'High', status: 'In Progress', due: 'Mar 12', project: 'Authentix' },
  { id: 't3', title: 'Deploy Satvika to staging server', assignee: 'Rahul Dev', priority: 'Medium', status: 'Pending', due: 'Mar 18', project: 'Satvika Organic' },
  { id: 't4', title: 'Client call – TechVision Inc. product review', assignee: 'Arjun', priority: 'Medium', status: 'Done', due: 'Mar 14', project: 'TechVision' },
  { id: 't5', title: 'Code review for CodeX Blocks v3', assignee: 'Vikram', priority: 'High', status: 'Pending', due: 'Mar 13', project: 'CodeX Blocks' },
  { id: 't6', title: 'SEO audit for new client website', assignee: 'Neha', priority: 'Low', status: 'Pending', due: 'Mar 20', project: 'Marketing' },
  { id: 't7', title: 'Update portfolio section with new projects', assignee: 'Sarah', priority: 'Low', status: 'In Progress', due: 'Mar 25', project: 'Company Website' },
  { id: 't8', title: 'Setup CI/CD pipeline for Python Notebook', assignee: 'Dev', priority: 'Medium', status: 'Pending', due: 'Mar 16', project: 'Python Notebook' },
  { id: 't9', title: 'Write proposal for Global Solutions', assignee: 'Arjun', priority: 'High', status: 'Done', due: 'Mar 11', project: 'Sales' },
  { id: 't10', title: 'Create social media calendar Q2', assignee: 'Priya', priority: 'Low', status: 'Pending', due: 'Mar 28', project: 'Marketing' },
  { id: 't11', title: 'Implement dark mode for Satvika app', assignee: 'Rahul Dev', priority: 'Medium', status: 'In Progress', due: 'Mar 22', project: 'Satvika Organic' },
  { id: 't12', title: 'Security audit – Authentix smart contracts', assignee: 'Vikram', priority: 'High', status: 'Pending', due: 'Mar 30', project: 'Authentix' },
];

const priorityConfig = {
  High: { bg: 'rgba(239,68,68,0.15)', text: '#f87171', icon: '🔴' },
  Medium: { bg: 'rgba(245,158,11,0.15)', text: '#fbbf24', icon: '🟡' },
  Low: { bg: 'rgba(16,185,129,0.15)', text: '#34d399', icon: '🟢' },
};

const statusConfig = {
  Pending: { bg: 'rgba(100,116,139,0.15)', text: '#94a3b8' },
  'In Progress': { bg: 'rgba(99,102,241,0.15)', text: '#818cf8' },
  Done: { bg: 'rgba(16,185,129,0.15)', text: '#34d399' },
};

function AddTaskModal({ onClose, onAdd }: { onClose: () => void; onAdd: (task: Task) => void }) {
  const [form, setForm] = useState({ title: '', assignee: '', priority: 'Medium' as Priority, due: '', project: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd({ id: `t${Date.now()}`, ...form, status: 'Pending' });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-sm rounded-2xl border border-slate-700 p-6" style={{ background: '#0f0f22' }}>
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-white" style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600 }}>Add New Task</h3>
          <button onClick={onClose} className="text-slate-600 dark:text-slate-400 hover:text-white"><X size={18} /></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          {[
            { key: 'title', label: 'Task Title', placeholder: 'Describe the task...' },
            { key: 'assignee', label: 'Assignee', placeholder: 'Assigned to' },
            { key: 'project', label: 'Project', placeholder: 'Related project' },
            { key: 'due', label: 'Due Date', placeholder: 'E.g. Mar 30' },
          ].map((f) => (
            <div key={f.key}>
              <label className="block text-slate-700 dark:text-slate-300 text-xs mb-1.5">{f.label}</label>
              <input
                required={f.key !== 'due' && f.key !== 'project'}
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
              onChange={(e) => setForm({ ...form, priority: e.target.value as Priority })}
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
            <button type="submit" className="flex-1 py-2.5 rounded-xl text-white text-sm" style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', fontWeight: 500 }}>Add Task</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function CRMTasks() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [filterPriority, setFilterPriority] = useState<string>('All');
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [showModal, setShowModal] = useState(false);

  const filtered = tasks.filter((t) => {
    const matchP = filterPriority === 'All' || t.priority === filterPriority;
    const matchS = filterStatus === 'All' || t.status === filterStatus;
    return matchP && matchS;
  });

  const toggleStatus = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const next: Record<TaskStatus, TaskStatus> = { Pending: 'In Progress', 'In Progress': 'Done', Done: 'Pending' };
        return { ...t, status: next[t.status] };
      })
    );
  };

  const removeTask = (id: string) => setTasks((prev) => prev.filter((t) => t.id !== id));

  const countByStatus = (s: string) => tasks.filter((t) => t.status === s).length;
  const countByPriority = (p: string) => tasks.filter((t) => t.priority === p).length;

  return (
    <div className="space-y-5">
      {/* Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-3">
        {[
          { label: 'Total', value: tasks.length, color: '#6366f1' },
          { label: 'Pending', value: countByStatus('Pending'), color: '#94a3b8' },
          { label: 'In Progress', value: countByStatus('In Progress'), color: '#818cf8' },
          { label: 'Done', value: countByStatus('Done'), color: '#34d399' },
          { label: 'High Priority', value: countByPriority('High'), color: '#f87171' },
          { label: 'Medium', value: countByPriority('Medium'), color: '#fbbf24' },
        ].map((s) => (
          <div key={s.label} className="p-3.5 rounded-xl border border-border dark:border-slate-800" style={{ background: '#0f0f22' }}>
            <div className="text-slate-500 dark:text-slate-400 text-xs mb-1">{s.label}</div>
            <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: '1.3rem', color: s.color }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Filters + Add */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1">
          <Flag size={13} className="text-slate-500 dark:text-slate-400" />
          {['All', 'High', 'Medium', 'Low'].map((p) => (
            <button
              key={p}
              onClick={() => setFilterPriority(p)}
              className="px-2.5 py-1 rounded-lg text-xs transition-all"
              style={{
                background: filterPriority === p ? 'rgba(99,102,241,0.25)' : 'rgba(255,255,255,0.04)',
                color: filterPriority === p ? '#818cf8' : '#64748b',
                border: `1px solid ${filterPriority === p ? 'rgba(99,102,241,0.5)' : '#334155'}`,
              }}
            >
              {p}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1">
          <Filter size={13} className="text-slate-500 dark:text-slate-400" />
          {['All', 'Pending', 'In Progress', 'Done'].map((s) => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className="px-2.5 py-1 rounded-lg text-xs transition-all"
              style={{
                background: filterStatus === s ? 'rgba(99,102,241,0.25)' : 'rgba(255,255,255,0.04)',
                color: filterStatus === s ? '#818cf8' : '#64748b',
                border: `1px solid ${filterStatus === s ? 'rgba(99,102,241,0.5)' : '#334155'}`,
              }}
            >
              {s}
            </button>
          ))}
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="ml-auto flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm"
          style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', fontWeight: 500 }}
        >
          <Plus size={14} />
          Add Task
        </button>
      </div>

      {/* Task List */}
      <div className="rounded-2xl border border-border dark:border-slate-800 overflow-hidden" style={{ background: '#0f0f22' }}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(99,102,241,0.1)', background: 'rgba(99,102,241,0.05)' }}>
                {['', 'Task', 'Assignee', 'Project', 'Priority', 'Due', 'Status', ''].map((h, i) => (
                  <th key={i} className="px-4 py-3 text-left text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((task) => (
                <tr
                  key={task.id}
                  className="border-b border-border dark:border-slate-800/50 last:border-0 group transition-all duration-100"
                  onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  <td className="px-4 py-3 w-10">
                    <button onClick={() => toggleStatus(task.id)} className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:text-blue-400 transition-colors">
                      {task.status === 'Done' ? (
                        <CheckCircle2 size={18} className="text-emerald-400" />
                      ) : task.status === 'In Progress' ? (
                        <Circle size={18} className="text-blue-600 dark:text-blue-400" />
                      ) : (
                        <Circle size={18} />
                      )}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-white" style={{ fontWeight: 500, textDecoration: task.status === 'Done' ? 'line-through' : 'none', opacity: task.status === 'Done' ? 0.5 : 1 }}>
                      {task.title}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-lg flex items-center justify-center text-xs" style={{ background: 'rgba(99,102,241,0.2)', color: '#818cf8' }}>
                        {task.assignee[0]}
                      </div>
                      <span className="text-slate-600 dark:text-slate-400 text-xs">{task.assignee}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-500 dark:text-slate-400 text-xs">{task.project || '—'}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-0.5 rounded text-xs" style={{ background: priorityConfig[task.priority].bg, color: priorityConfig[task.priority].text }}>
                      {task.priority}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400 text-xs">
                      <Calendar size={11} />
                      {task.due || '—'}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="px-2.5 py-1 rounded-full text-xs" style={{ background: statusConfig[task.status].bg, color: statusConfig[task.status].text }}>
                      {task.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => removeTask(task.id)}
                      className="opacity-0 group-hover:opacity-100 text-slate-600 hover:text-red-400 transition-all p-1"
                    >
                      <X size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="py-12 text-center text-slate-500 dark:text-slate-400 text-sm">No tasks found with current filters</div>
          )}
        </div>
      </div>

      {showModal && <AddTaskModal onClose={() => setShowModal(false)} onAdd={(t) => setTasks((p) => [t, ...p])} />}
    </div>
  );
}
