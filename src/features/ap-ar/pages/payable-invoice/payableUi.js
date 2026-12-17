export const card = 'rounded-2xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]';
export const title = 'text-[15px] font-semibold text-slate-800';
export const lbl = 'mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-slate-500';
export const cell = 'rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/10 disabled:bg-slate-100 disabled:text-slate-400';
export const inp = `w-full ${cell}`;
export const TBLW = 'mb-3 overflow-x-auto';
export const TABLE = 'w-full border-collapse text-sm';
export const TH = 'border-y border-slate-200 bg-slate-50 px-3 py-2.5 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-500 whitespace-nowrap';
export const THN = `${TH} !text-right`;
export const TD = 'border-b border-slate-100 px-3 py-2.5 align-middle text-slate-700';
export const TDN = `${TD} text-right tabular-nums`;
export const TD_CR = `${TD} !pl-8`;
export const TD_EMPTY = 'px-3 py-6 text-center text-slate-400';
export const TFN = 'bg-slate-50 px-3 py-2.5 text-right font-semibold text-slate-900';

export const accountStyles = {
  control: (b, s) => ({
    ...b,
    borderColor: s.isFocused ? '#818cf8' : '#e2e8f0',
    borderRadius: '0.5rem',
    minHeight: '38px',
    backgroundColor: s.isFocused ? '#fff' : '#f8fafc',
    boxShadow: s.isFocused ? '0 0 0 4px rgba(99,102,241,0.1)' : 'none',
    '&:hover': { borderColor: '#cbd5e1' },
  }),
  menuPortal: (b) => ({ ...b, zIndex: 9999 }),
  menu: (b) => ({ ...b, backgroundColor: 'white', border: '1px solid #e2e8f0', boxShadow: '0 10px 24px rgba(15,23,42,0.08)' }),
};