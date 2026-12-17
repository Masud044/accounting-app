// Vendor-payments specific helpers. The common Tailwind class constants + Page shell already exist in the
// shared AP/AR file, so they are re-exported from there instead of being duplicated.
export * from '../aparUi.jsx';

export const TODAY = new Date().toISOString().slice(0, 10);
export const METHODS = ['Bank transfer', 'Cheque', 'Cash', 'Card'];
// Advance lines always post to this one fixed control account — see
// record_advance on the server for the full rationale.
export const AP_ADVANCE_ACCOUNT_CODE = '1020120000';

export function an(list, code) {
  const f = list.find((a) => a.code === code);
  return f ? f.name : code;
}

/* ---------- GL period message under a date input (uses this page's apar-* theme) ---------- */
export function GlDateNote({ gl, date }) {
  if (gl.validating) return <div className="mt-[4px] text-[12px] text-apar-mute">Checking ledger period…</div>;
  if (gl.rejected) return <div className="mt-[4px] text-[12px] text-apar-err">{gl.rejected.date} is not in an open AP period. Pick a valid date.</div>;
  if (gl.isPeriodClosed) return <div className="mt-[4px] text-[12px] text-apar-err">AP period "{gl.periodStatus?.PERIOD_NAME}" is closed. Choose a date within an open period.</div>;
  if (gl.noPeriodDefined) return <div className="mt-[4px] text-[12px] text-apar-warn">No ledger period is defined for {date}. Set up the period calendar first.</div>;
  return null;
}

export const glRejectMsg = (info) =>
  info.closed
    ? `AP period "${info.periodName}" is closed. Pick a date within an open period.`
    : `No AP ledger period for ${info.date}. Pick a date within a defined period.`;
