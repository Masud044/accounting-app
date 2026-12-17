import { useEffect, useMemo, useState } from 'react';
import { api, money, round2 } from '../api';
import { useValidatedGlDate } from '@/hooks/use-validated-gl-date';
import {
  Page, GlDateNote, glRejectMsg, an,
  TODAY, METHODS, AP_ADVANCE_ACCOUNT_CODE,
  GRID, PANEL, ROW, ROW2, ADDBAR, TBLW, TABLE_SM, TH, THN, TD, TDN, TD_CR, TD_EMPTY, TFN,
  STAT, STAT_BOX, STAT_LABEL, LI, LI_EMPTY, LED_SMALL, LNX, XLINK, ERR, MONO,
} from '../components/vendor-payments/ui.jsx';
import { useVendorData } from '../components/vendor-payments/useVendorData';
import { VendorHeader, NoVendorView, Toast } from '../components/vendor-payments/VendorShell.jsx';
import { TransactionDialog } from '../components/vendor-payments/TransactionDialog.jsx';
import { AdvanceDetailDialog } from '../components/vendor-payments/AdvanceDetailDialog.jsx';

const TITLE = 'Advance to vendor';
const SUBTITLE = 'Record an advance payment to a vendor, then apply it against invoices later.';

export default function AdvanceToVendor() {
  const v = useVendorData();
  const { coa, venId, cur, toast, showToast, saving, guard, loadVendor, outstanding } = v;

  // advance form
  const [aBank, setABank] = useState('');
  const [aDt, setADt] = useState(TODAY);
  const [aMeth, setAMeth] = useState('Bank transfer');
  const [aRef, setARef] = useState('');
  const [L, setL] = useState([{ a: AP_ADVANCE_ACCOUNT_CODE, d: '', n: '' }]);
  const [aErr, setAErr] = useState('');

  // refund modal
  const [refundAdv, setRefundAdv] = useState(null);
  const [refAmt, setRefAmt] = useState('');
  const [refDt, setRefDt] = useState(TODAY);
  const [refBank, setRefBank] = useState('');
  const [refMeth, setRefMeth] = useState('Bank transfer');
  const [refRef, setRefRef] = useState('');
  const [refNote, setRefNote] = useState('');
  const [refErr, setRefErr] = useState('');

  // edit mode: { type: 'ADVANCE' | 'REFUND', id, no }
  const [editing, setEditing] = useState(null);
  // read-only dialogs
  const [viewTx, setViewTx] = useState(null);
  const [viewAdv, setViewAdv] = useState(null);

  // the advance control account the server really posts to (falls back to the default code)
  const advCode = coa.advanceAccount?.code || AP_ADVANCE_ACCOUNT_CODE;

  // AP ledger period validation (must stay above the early return below)
  const glAdv = useValidatedGlDate('AP', aDt, setADt, (info) => showToast(glRejectMsg(info)));

  // default bank accounts once the chart of accounts is loaded
  useEffect(() => {
    if (coa.bank.length) {
      setABank((p) => p || coa.bank[0].code);
      setRefBank((p) => p || coa.bank[0].code);
    }
  }, [coa]);

  // Vendor changed: drop the previous vendor's form state.
  useEffect(() => {
    setRefundAdv(null); setViewTx(null); setViewAdv(null); setAErr(''); setEditing(null);
  }, [venId]);

  const lineTotal = useMemo(() => round2(L.reduce((s, x) => s + (parseFloat(x.n) > 0 ? parseFloat(x.n) : 0), 0)), [L]);
  function updateLine(i, k, val) { setL((prev) => prev.map((x, idx) => (idx === i ? { ...x, [k]: val } : x))); }
  function addLine() { setL((prev) => [...prev, { a: AP_ADVANCE_ACCOUNT_CODE, d: '', n: '' }]); }
  function removeLine(i) { setL((prev) => prev.filter((_, idx) => idx !== i)); }

  async function recordAdvance() {
    if (glAdv.blocked) { setAErr('Pick a payment date within an open AP period.'); return; }

    let badIdx = null;
    L.forEach((x, i) => { if (!(parseFloat(x.n) > 0) && badIdx === null) badIdx = i; });
    if (badIdx !== null) { setAErr(`Line ${badIdx + 1} needs an amount greater than zero. Fill it in or remove the line.`); return; }
    const noDesc = L.findIndex((x) => !x.d.trim());
    if (noDesc !== -1) { setAErr(`Line ${noDesc + 1} needs a description.`); return; }
    if (!aBank) { setAErr('Select which account this was paid from.'); return; }
    setAErr('');
    const t = lineTotal;

    if (editing?.type === 'ADVANCE') {
      const r = await api.post('/ap/update_advance', {
        advance_id: editing.id, date: aDt || TODAY, bank_account_code: aBank, method: aMeth, reference_no: aRef.trim(),
        lines: L.map((x) => ({ account: x.a, desc: x.d, amount: x.n })),
      });
      if (!r.data.ok) { setAErr(r.data.error || 'Update failed'); return; }
      const no = editing.no;
      cancelEdit();
      await loadVendor(cur.id);
      showToast(`Advance ${no} updated.`);
      return;
    }

    const res = await api.post('/ap/record_advance', {
      supplier_id: cur.id, date: aDt || TODAY, bank_account_code: aBank, method: aMeth, reference_no: aRef.trim(),
      lines: L.map((x) => ({ account: x.a, desc: x.d, amount: x.n })),
    });
    if (!res.data.ok) { setAErr(res.data.error || 'Failed to save advance'); return; }
    setL([{ a: AP_ADVANCE_ACCOUNT_CODE, d: '', n: '' }]); setARef('');
    await loadVendor(cur.id);
    showToast(`Advance of ${money(t)} posted, credited to ${an(coa.bank, aBank)}.`);
  }

  async function cancelRefund(id) {
    const res = await api.post('/ap/cancel_refund', { refund_id: id });
    if (!res.data.ok) { showToast(res.data.error || 'Cancel failed'); return; }
    await loadVendor(cur.id);
    showToast(`Refund ${res.data.refundNo} cancelled and reversed.`);
  }

  // ---------------- refund ----------------
  function openRefund(adv) {
    setRefundAdv(adv);
    setRefAmt(String(adv.balance)); setRefDt(TODAY); setRefRef(''); setRefNote(''); setRefErr('');
  }
  async function confirmRefund() {
    if (!refundAdv) return;

    if (editing?.type === 'REFUND') {
      if (!refBank) { setRefErr('Select which account the refund goes to.'); return; }
      setRefErr('');
      const r = await api.post('/ap/update_refund', {
        refund_id: editing.id, date: refDt || TODAY, bank_account_code: refBank, method: refMeth,
        reference_no: refRef.trim(), remarks: refNote.trim(),
      });
      if (!r.data.ok) { setRefErr(r.data.error || 'Update failed'); return; }
      const rn = editing.no;
      setEditing(null);
      setRefundAdv(null);
      await loadVendor(cur.id);
      showToast(`Refund ${rn} updated.`);
      return;
    }

    const amt = parseFloat(refAmt) || 0;
    if (!(amt > 0)) { setRefErr('Enter a refund amount greater than zero.'); return; }
    if (amt > refundAdv.balance + 0.001) { setRefErr(`Refund amount exceeds the available balance of ${money(refundAdv.balance)}.`); return; }
    if (!refBank) { setRefErr('Select which account the refund goes to.'); return; }
    setRefErr('');
    const no = refundAdv.no;
    const res = await api.post('/ap/refund_advance', {
      advance_id: refundAdv.id, date: refDt || TODAY, bank_account_code: refBank, method: refMeth, reference_no: refRef.trim(), amount: amt, remarks: refNote.trim(),
    });
    if (!res.data.ok) { setRefErr(res.data.error || 'Refund failed'); return; }
    setRefundAdv(null);
    await loadVendor(cur.id);
    showToast(`Refund of ${money(amt)} recorded for ${no}.`);
  }
  function closeRefundModal() {
    setRefundAdv(null);
    if (editing?.type === 'REFUND') setEditing(null);
  }

  // ---------------- edit (pencil in Recent activity) ----------------
  async function openEdit(l) {
    const res = await api.get(`/ap/edit_data/${l.sourceType}/${l.sourceId}`);
    if (!res.ok || !res.data?.ok) { showToast(res.data?.error || 'This record cannot be edited'); return; }
    const d = res.data;
    if (d.type === 'ADVANCE') {
      setEditing({ type: d.type, id: d.id, no: d.no });
      setAErr('');
      setABank(d.bank); setADt(d.date); setAMeth(d.method || 'Bank transfer'); setARef(d.ref || '');
      setL(d.lines.map((x) => ({ a: AP_ADVANCE_ACCOUNT_CODE, d: x.d || '', n: String(x.n) })));
    } else if (d.type === 'REFUND') {
      setEditing({ type: d.type, id: d.id, no: d.no });
      setRefundAdv({ id: d.advanceId, no: d.no, balance: d.amount });
      setRefAmt(String(d.amount)); setRefDt(d.date); setRefBank(d.bank); setRefMeth(d.method || 'Bank transfer');
      setRefRef(d.ref || ''); setRefNote(d.remarks || ''); setRefErr('');
    } else {
      showToast('This record cannot be edited here');
    }
  }
  function cancelEdit() {
    setEditing(null); setRefundAdv(null); setAErr('');
    setL([{ a: AP_ADVANCE_ACCOUNT_CODE, d: '', n: '' }]); setARef('');
  }

  // ---------------- journal preview ----------------
  function advanceJournalRows() {
    const rows = [];
    L.forEach((x) => { const n = parseFloat(x.n); if (n > 0) rows.push({ label: `${advCode} · Advances to Suppliers`, dr: n, cr: 0 }); });
    const t = lineTotal;
    if (t > 0) rows.push({ label: `${aBank} · ${an(coa.bank, aBank)}`, dr: 0, cr: t, isCredit: true });
    return { rows, total: t };
  }

  const onRecordAdvance = guard(recordAdvance);
  const onConfirmRefund = guard(confirmRefund);

  if (!cur) return <NoVendorView title={TITLE} subtitle={SUBTITLE} v={v} />;

  const advJrn = advanceJournalRows();

  return (
    <Page>
      <VendorHeader title={TITLE} subtitle={SUBTITLE} v={v} />

      <div className={GRID}>
        <main className={PANEL}>
                    <section>
                      {editing?.type === 'ADVANCE' && (
                        <div className="mb-[12px] text-[13px] font-medium text-apar-warn">Editing advance {editing.no}</div>
                      )}
                      <div className={ROW2}>
                        <div>
                          <label className="apar-label">Paid from account</label>
                          <select className="apar-select" value={aBank} onChange={(e) => setABank(e.target.value)}>{coa.bank.map((a) => <option key={a.code} value={a.code}>{a.code} · {a.name}</option>)}</select>
                        </div>
                        <div>
          <label className="apar-label">Payment date</label>
          <input className="apar-input" type="date" value={glAdv.draft} onChange={(e) => glAdv.onInputChange(e.target.value)} />
          <GlDateNote gl={glAdv} date={aDt} />
        </div>
                      </div>
                      <div className={ROW2}>
                        <div>
                          <label className="apar-label">Method</label>
                          <select className="apar-select" value={aMeth} onChange={(e) => setAMeth(e.target.value)}>{METHODS.map((m) => <option key={m}>{m}</option>)}</select>
                        </div>
                        <div><label className="apar-label">Reference</label><input className="apar-input" value={aRef} onChange={(e) => setARef(e.target.value)} placeholder="PO number or note" /></div>
                      </div>
        
                      <div className={`${ADDBAR} mt-[4px]`}>
                        <b className="text-[15px]">Advance lines</b>
                        <button type="button" className="apar-ghost" onClick={addLine}>Add line</button>
                      </div>
                      <div className={TBLW}>
                        <table className={TABLE_SM}>
                          <thead>
                            <tr>
                              <th className={`${TH} w-[38%]`}>Account</th>
                              <th className={TH}>Description <span className="text-apar-err">*</span></th>
                              <th className={`${THN} w-[120px]`}>Amount</th>
                              <th className={`${TH} w-[36px]`}></th>
                            </tr>
                          </thead>
                          <tbody>
                            {L.map((x, i) => (
                              <tr key={i}>
                                <td className={`${TD} ${MONO} text-apar-mute`}>{advCode} · {coa.advanceAccount?.name || 'Advances to Suppliers'}</td>
                                <td className={TD}><input className="apar-input" required value={x.d} onChange={(e) => updateLine(i, 'd', e.target.value)} placeholder="What is this advance for?" /></td>
                                <td className={TDN}><input className={`apar-input ${MONO} text-right`} type="number" min="0" step="0.01" value={x.n} onChange={(e) => updateLine(i, 'n', e.target.value)} placeholder="0.00" /></td>
                                <td className={TD}>{L.length > 1 && <button type="button" className={LNX} onClick={() => removeLine(i)}>&times;</button>}</td>
                              </tr>
                            ))}
                          </tbody>
                          <tfoot>
                            <tr>
                              <td colSpan={2} className={TFN}>Total advance</td>
                              <td className={`${TFN} ${MONO}`}>{money(lineTotal)}</td>
                              <td></td>
                            </tr>
                          </tfoot>
                        </table>
                      </div>
        
                      <h2 className="apar-h2 mt-[18px]">Journal entry preview</h2>
                      <div className={TBLW}>
                        <table className={TABLE_SM}>
                          <thead><tr><th className={TH}>Account</th><th className={THN}>Debit</th><th className={THN}>Credit</th></tr></thead>
                          <tbody>
                            {advJrn.total > 0 ? advJrn.rows.map((r, i) => (
                              <tr key={i}>
                                <td className={r.isCredit ? TD_CR : TD}>{r.label}</td>
                                <td className={`${TDN} ${MONO}`}>{r.dr ? money(r.dr) : ''}</td>
                                <td className={`${TDN} ${MONO}`}>{r.cr ? money(r.cr) : ''}</td>
                              </tr>
                            )) : <tr><td colSpan={3} className={TD_EMPTY}>Add an amount to a line to see the entry.</td></tr>}
                            {advJrn.total > 0 && (
                              <tr className="font-bold">
                                <td className={TD}>Total</td>
                                <td className={`${TDN} ${MONO}`}>{money(advJrn.total)}</td>
                                <td className={`${TDN} ${MONO}`}>{money(advJrn.total)}</td>
                              </tr>
                            )}
                          </tbody>
                        </table>
                      </div>
        
                      <div className={ERR} role="alert">{aErr}</div>
                      <button className="apar-btn mt-[6px] w-full" disabled={saving || glAdv.blocked} onClick={onRecordAdvance}>{editing?.type === 'ADVANCE' ? 'Save changes' : 'Record advance'}</button>
                      {editing?.type === 'ADVANCE' && (
                        <button type="button" className="apar-ghost mt-[6px] w-full" onClick={cancelEdit}>Cancel edit</button>
                      )}
                      <p className="mt-[12px] text-[13px] text-apar-mute">The advance is held as a vendor balance. Apply it from the Payable invoices page when an invoice arrives.</p>
                    </section>
        </main>

        <aside className={PANEL}>
          <h2 className="apar-h2">{cur.name}</h2>
          <div className={STAT}>
            <div className={STAT_BOX}><span className={STAT_LABEL}>Outstanding</span><b className={`text-[18px] ${MONO}`}>{money(outstanding)}</b></div>
            <div className={STAT_BOX}><span className={STAT_LABEL}>Advance balance</span><b className={`text-[18px] ${MONO} text-apar-ok`}>{money(cur.advanceBalance)}</b></div>
          </div>

          <h2 className="apar-h2">Advance payments</h2>
          <ul>
            {cur.advances.length ? cur.advances.map((a) => {
              const appliedTo = [];
              cur.invoices.forEach((i) => (i.links || []).forEach((l) => { if (l.advNo === a.no) appliedTo.push(`${i.no} ${money(l.amt)}`); }));
              const canRefund = a.balance > 0.001 && a.status !== 'Cancelled';
              return (
                <li key={a.id} className={LI}>
                  <span>{a.no}<small className={LED_SMALL}>{a.date} {appliedTo.length ? `· applied to ${appliedTo.join(', ')}` : '· not yet applied'}</small></span>
                  <b className={`flex items-center gap-[8px] ${MONO} text-apar-ok`}>
                    <button
                      type="button"
                      title="View advance details"
                      aria-label="View advance details"
                      className="cursor-pointer bg-transparent p-0 text-apar-mute hover:text-apar-ink"
                      onClick={() => setViewAdv(a.id)}
                    >
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" /><circle cx="12" cy="12" r="3" />
                      </svg>
                    </button>
                    <span>{money(a.balance)}</span>
                    {canRefund && <button type="button" className={XLINK} onClick={() => openRefund(a)}>Refund</button>}
                  </b>
                </li>
              );
            }) : <li className={LI_EMPTY}>No advances yet.</li>}
          </ul>

          <h2 className="apar-h2 mt-[18px]">Refunds</h2>
          <ul>
            {cur.refunds?.length ? cur.refunds.map((r) => {
              const cancelled = r.status === 'Cancelled';
              return (
                <li key={r.id} className={LI}>
                  <span>{r.no}<small className={LED_SMALL}>{r.date} · {r.advNo}{cancelled ? ' · cancelled' : ''}</small></span>
                  <b className={MONO}>{money(r.amount)} {!cancelled && <button type="button" className={XLINK} onClick={() => cancelRefund(r.id)}>Cancel</button>}</b>
                </li>
              );
            }) : <li className={LI_EMPTY}>No refunds yet.</li>}
          </ul>

          <h2 className="apar-h2 mt-[18px]">Recent activity</h2>
          <ul>
            {cur.ledger.length ? cur.ledger.map((l, i) => (
              <li key={l.journalId || i} className={LI}>
                <span>{l.description}<small className={LED_SMALL}>{l.date}</small></span>
                <b className={`flex items-center gap-[8px] ${MONO} ${l.positive ? 'text-apar-ok' : 'text-apar-err'}`}>
                  {l.editable && l.sourceType === 'ADVANCE' && (
                    <button
                      type="button"
                      title="Edit"
                      aria-label="Edit"
                      className="cursor-pointer bg-transparent p-0 text-apar-mute hover:text-apar-ink"
                      onClick={() => openEdit(l)}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />
                      </svg>
                    </button>
                  )}
                  <button
                    type="button"
                    title="View details"
                    aria-label="View details"
                    className="cursor-pointer bg-transparent p-0 text-apar-mute hover:text-apar-ink"
                    onClick={() => setViewTx({ sourceType: l.sourceType, sourceId: l.sourceId, journalId: Number(l.sourceId) === 0 || l.sourceType === 'INVOICE' ? l.journalId : 0 })}
                  >
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" /><circle cx="12" cy="12" r="3" />
                    </svg>
                  </button>
                  <span>{l.positive ? '+' : '-'}{money(l.amount)}</span>
                </b>
              </li>
            )) : <li className={LI_EMPTY}>No activity yet.</li>}
          </ul>
        </aside>
      </div>

      <Toast text={toast} />

      {refundAdv && (
        <div className="fixed inset-0 z-120 flex items-center justify-center bg-black/40 p-[16px]" onClick={(e) => e.target === e.currentTarget && closeRefundModal()}>
          <div className="max-h-[90vh] w-full max-w-[420px] overflow-auto rounded-xl border border-apar-line bg-apar-panel p-[20px]">
            <h2 className="apar-h2">{editing?.type === 'REFUND' ? 'Edit refund' : 'Refund advance'} <span className={MONO}>{refundAdv.no}</span></h2>
            <div className="mb-[12px] text-[13px] text-apar-mute">{editing?.type === 'REFUND' ? 'Refund amount' : 'Available to refund'}: <b className={MONO}>{money(refundAdv.balance)}</b></div>
            <div className={ROW2}>
              <div><label className="apar-label">Refund amount</label><input className={`apar-input ${MONO}`} type="number" min="0" step="0.01" value={refAmt} disabled={editing?.type === 'REFUND'} onChange={(e) => setRefAmt(e.target.value)} /></div>
              <div><label className="apar-label">Date</label><input className="apar-input" type="date" value={refDt} onChange={(e) => setRefDt(e.target.value)} /></div>
            </div>
            <div className={ROW2}>
              <div>
                <label className="apar-label">Refund to account</label>
                <select className="apar-select" value={refBank} onChange={(e) => setRefBank(e.target.value)}>{coa.bank.map((a) => <option key={a.code} value={a.code}>{a.code} · {a.name}</option>)}</select>
              </div>
              <div>
                <label className="apar-label">Method</label>
                <select className="apar-select" value={refMeth} onChange={(e) => setRefMeth(e.target.value)}>{METHODS.map((m) => <option key={m}>{m}</option>)}</select>
              </div>
            </div>
            <div className={ROW}><div><label className="apar-label">Reference</label><input className="apar-input" value={refRef} onChange={(e) => setRefRef(e.target.value)} placeholder="Optional" /></div></div>
            <div className={ROW}><div><label className="apar-label">Remarks</label><input className="apar-input" value={refNote} onChange={(e) => setRefNote(e.target.value)} placeholder="Optional" /></div></div>
            <div className={ERR} role="alert">{refErr}</div>
            <div className="flex gap-[10px]">
              <button type="button" className="apar-btn" disabled={saving} onClick={onConfirmRefund}>{editing?.type === 'REFUND' ? 'Save changes' : 'Confirm refund'}</button>
              <button type="button" className="apar-ghost" onClick={closeRefundModal}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {viewTx && <TransactionDialog tx={viewTx} onClose={() => setViewTx(null)} />}
      {viewAdv && <AdvanceDetailDialog advId={viewAdv} onClose={() => setViewAdv(null)} />}
    </Page>
  );
}
