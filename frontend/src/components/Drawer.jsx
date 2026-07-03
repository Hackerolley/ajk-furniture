import { X } from 'lucide-react';

export default function Drawer({ open, page, navItems, onNavigate, onClose }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm">
      <div className="absolute right-0 top-0 h-full w-[320px] bg-white p-6 shadow-2xl">
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Menu</p>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-border bg-slate-50 text-slate-700"
            onClick={onClose}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-3">
          {navItems.map(([id, label]) => (
            <button
              type="button"
              key={id}
              className={`flex w-full items-center rounded-3xl px-4 py-4 text-left text-sm font-semibold transition ${page === id ? 'bg-slate-950 text-white' : 'bg-slate-50 text-slate-700 hover:bg-slate-100'}`}
              onClick={() => onNavigate(id)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
