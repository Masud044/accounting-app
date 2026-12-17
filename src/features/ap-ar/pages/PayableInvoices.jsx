// // import { useEffect, useMemo, useState } from 'react';
// // import { api, money, round2 } from '../api';
// // import AccountPicker from '../components/AccountPicker.jsx';
// // import AttachmentsButton from '../components/AttachmentsButton.jsx';
// // import { useValidatedGlDate } from '@/hooks/use-validated-gl-date';
// // import {
// //   Page, GlDateNote, glRejectMsg, an,
// //   TODAY, METHODS,
// //   GRID, PANEL, ROW, ROW2, ROW3, ADDBAR, ADDBOX, TBLW, TABLE, TABLE_SM, TH, THN, TD, TDN, TD_CR, TD_EMPTY, TFN,
// //   NT, TAG, TAG_COLOR, LINE, LINE_BIG, CHK, STAT, STAT_BOX, STAT_LABEL, LI, LI_EMPTY, LED_SMALL, LNX, XLINK, ERR, MONO,
// // } from '../components/vendor-payments/ui.jsx';
// // import { useVendorData } from '../components/vendor-payments/useVendorData';
// // import { VendorHeader, NoVendorView, Toast } from '../components/vendor-payments/VendorShell.jsx';
// // import { TransactionDialog } from '../components/vendor-payments/TransactionDialog.jsx';

// // const TITLE = 'Payable invoices';
// // const SUBTITLE = 'Add payable invoices and settle them (cash, bank or from an advance).';

// // export default function PayableInvoices() {
// //   const v = useVendorData();
// //   const { coa, venId, cur, toast, showToast, saving, guard, loadVendor, bal, status, outstanding } = v;

// //   // settle
// //   const [sel, setSel] = useState({});
// //   const [useAdv, setUseAdv] = useState(false);
// //   const [meth, setMeth] = useState('Bank transfer');
// //   const [bankSel, setBankSel] = useState('');
// //   const [dt, setDt] = useState(TODAY);
// //   const [settling, setSettling] = useState(false);

// //   // add / edit invoice
// //   const [addOpen, setAddOpen] = useState(false);
// //   const [nNo, setNNo] = useState('');
// //   const [nDate, setNDate] = useState(TODAY);
// //   const [nDue, setNDue] = useState('');
// //   const [nNote, setNNote] = useState('');
// //   const [IL, setIL] = useState([{ a: '', d: '', n: '' }]);
// //   const [nLink, setNLink] = useState('');
// //   const [nApply, setNApply] = useState('');
// //   const [touched, setTouched] = useState(false);
// //   const [nErr, setNErr] = useState('');

// //   // edit mode: { type: 'INVOICE', id, no, advNo?, applied? }
// //   const [editing, setEditing] = useState(null);
// //   // advance-only settlement edit (date only)
// //   const [settleEdit, setSettleEdit] = useState(null);
// //   // read-only transaction details dialog
// //   const [viewTx, setViewTx] = useState(null);

// //   // the advance control account the server really posts to
// //   const advCode = coa.advanceAccount?.code || '1020120000';

// //   // AP ledger period validation (Payment date + Invoice date). Must stay above the early return below.
// //   const glPay = useValidatedGlDate('AP', dt, setDt, (info) => showToast(glRejectMsg(info)));
// //   const glInv = useValidatedGlDate('AP', nDate, setNDate, (info) => showToast(glRejectMsg(info)));

// //   // default invoice line once the chart of accounts is loaded
// //   useEffect(() => {
// //     if (coa.invoiceExpense.length) setIL([{ a: coa.invoiceExpense[0].code, d: '', n: '' }]);
// //   }, [coa]);

// //   // Vendor data (re)loaded: clear selection and close the add box (same as before the split).
// //   useEffect(() => { setSel({}); setAddOpen(false); }, [cur]);

// //   // Vendor changed: drop the previous vendor's form state.
// //   useEffect(() => {
// //     setUseAdv(false); setNLink(''); setNApply(''); setTouched(false);
// //     setAddOpen(false); setViewTx(null); setNErr(''); setEditing(null);
// //   }, [venId]);

// //   const totals = useMemo(() => {
// //     let s = 0; Object.values(sel).forEach((x) => (s += x)); s = round2(s);
// //     const a = useAdv && cur ? Math.min(cur.advanceBalance, s) : 0;
// //     return { s, a, c: round2(s - a) };
// //   }, [sel, useAdv, cur]);

// //   function toggleInvoice(inv, checked) {
// //     setSel((prev) => {
// //       const next = { ...prev };
// //       if (checked) next[inv.id] = bal(inv); else delete next[inv.id];
// //       return next;
// //     });
// //   }
// //   function setInvoiceAmount(inv, raw) {
// //     let x = parseFloat(raw);
// //     if (!(x > 0)) x = bal(inv);
// //     x = Math.min(x, bal(inv));
// //     setSel((prev) => ({ ...prev, [inv.id]: x }));
// //   }

// //   async function doSettle() {
// //     if (totals.s <= 0) return;
// //     if (glPay.blocked) { showToast('Pick a payment date within an open AP period.'); return; }
// //     const applications = Object.keys(sel).map((k) => ({ invoiceId: k, payNow: 0, fromAdvance: 0 }));
// //     let leftAdv = totals.a, leftCash = totals.c;
// //     for (const a of applications) {
// //       const need = sel[a.invoiceId];
// //       const fromAdv = Math.min(need, leftAdv); a.fromAdvance = round2(fromAdv); leftAdv = round2(leftAdv - fromAdv);
// //       const fromCash = Math.min(need - fromAdv, leftCash); a.payNow = round2(fromCash); leftCash = round2(leftCash - fromCash);
// //     }
// //     setSettling(true);
// //     let res;
// //     try {
// //       res = await api.post('/ap/settle', { supplier_id: cur.id, date: dt || TODAY, method: meth, bank_account_code: bankSel, applications });
// //     } catch (e) {
// //       showToast(e.message || 'Settle failed');
// //       return;
// //     } finally {
// //       setSettling(false);
// //     }
// //     if (!res.data.ok) { showToast(res.data.error || 'Settle failed'); return; }
// //     setSel({}); setUseAdv(false);
// //     await loadVendor(cur.id);
// //     showToast(`Settled ${money(totals.s)}: ${money(totals.a)} from advance and ${money(totals.c)} by ${meth.toLowerCase()}.`);
// //   }

// //   async function cancelInvoice(id) {
// //     const res = await api.post('/ap/cancel_invoice', { invoice_id: id });
// //     if (!res.data.ok) { showToast(res.data.error || 'Cancel failed'); return; }
// //     await loadVendor(cur.id);
// //     showToast(`Invoice ${res.data.invoiceNo} cancelled.`);
// //   }
// //   async function cancelPayment(id) {
// //     const res = await api.post('/ap/cancel_payment', { payment_id: id });
// //     if (!res.data.ok) { showToast(res.data.error || 'Cancel failed'); return; }
// //     await loadVendor(cur.id);
// //     showToast(`Payment ${res.data.paymentNo} cancelled and reversed.`);
// //   }

// //   // ---------------- add invoice ----------------
// //   const ilTot = useMemo(() => round2(IL.reduce((s, x) => s + (parseFloat(x.n) > 0 ? parseFloat(x.n) : 0), 0)), [IL]);
// //   const advSel = useMemo(() => (nLink && cur ? cur.advances.find((x) => String(x.id) === String(nLink)) : null), [nLink, cur]);
// //   useEffect(() => {
// //     if (!advSel) { setNApply(''); setTouched(false); return; }
// //     if (!touched) { const x = Math.min(advSel.balance, ilTot); setNApply(x > 0 ? String(x) : ''); }
// //     // eslint-disable-next-line react-hooks/exhaustive-deps
// //   }, [advSel, ilTot]);

// //   function updateIL(i, k, x) { setIL((prev) => prev.map((r, idx) => (idx === i ? { ...r, [k]: x } : r))); }
// //   function addIL() { setIL((prev) => [...prev, { a: coa.invoiceExpense[0]?.code || '', d: '', n: '' }]); }
// //   function removeIL(i) { setIL((prev) => prev.filter((_, idx) => idx !== i)); }

// //   function openAddBox(open) {
// //     setAddOpen(open); setNErr('');
// //     if (open) {
// //       setNDate(TODAY);
// //       const d = new Date(); d.setDate(d.getDate() + 30);
// //       setNDue(d.toISOString().slice(0, 10));
// //       setNNo('INV-' + Date.now().toString().slice(-6));
// //       setIL([{ a: coa.invoiceExpense[0]?.code || '', d: '', n: '' }]);
// //       setTouched(false); setNNote(''); setNLink('');
// //     }
// //   }

// //   async function saveInvoice() {
// //     const no = nNo.trim(), e = setNErr;
// //     let badIdx = null;
// //     IL.forEach((x, i) => { if (!(parseFloat(x.n) > 0) && badIdx === null) badIdx = i; });
// //     if (glInv.blocked) { e('Pick an invoice date within an open AP period.'); return; }
// //     if (!no) { e('Enter an invoice number.'); return; }
// //     if (!nNote.trim()) { e('Enter a description.'); return; }
// //     if (!nDate || !nDue) { e('Set both the invoice date and the due date.'); return; }
// //     if (nDue < nDate) { e("The due date can't be before the invoice date."); return; }
// //     if (badIdx !== null) { e(`Line ${badIdx + 1} needs an amount greater than zero. Fill it in or remove the line.`); return; }

// //     // Editing: the advance that was linked at creation keeps its applied amount.
// //     if (editing?.type === 'INVOICE') {
// //       if (editing.applied > 0 && ilTot + 0.001 < editing.applied) {
// //         e(`Invoice total can't be less than the advance already applied (${money(editing.applied)}).`);
// //         return;
// //       }
// //       e('');
// //       const r = await api.post('/ap/update_invoice', {
// //         invoice_id: editing.id, invoice_date: nDate, due_date: nDue, note: nNote.trim(),
// //         lines: IL.map((x) => ({ account: x.a, desc: x.d, amount: x.n })),
// //       });
// //       if (!r.data.ok) { e(r.data.error || 'Update failed'); return; }
// //       const eno = editing.no;
// //       setEditing(null);
// //       openAddBox(false);
// //       await loadVendor(cur.id);
// //       showToast(`Invoice ${eno} updated.`);
// //       return;
// //     }

// //     const t = ilTot, a = advSel, ap = a ? round2(parseFloat(nApply) || 0) : 0;
// //     if (a && !(ap > 0)) { e(`Enter how much to apply from ${a.no}, or choose no advance link.`); return; }
// //     if (a && ap > Math.min(a.balance, t)) { e(`You can apply at most ${money(Math.min(a.balance, t))} from ${a.no} (${money(a.balance)} available, invoice total ${money(t)}).`); return; }
// //     e('');

// //     const res = await api.post('/ap/save_invoice', {
// //       supplier_id: cur.id, invoice_no: no, invoice_date: nDate, due_date: nDue, note: nNote.trim(),
// //       lines: IL.map((x) => ({ account: x.a, desc: x.d, amount: x.n })),
// //       link_advance_id: a ? a.id : '', apply_amount: a ? ap : 0,
// //     });
// //     if (!res.data.ok) { e(res.data.error || 'Failed to save invoice'); return; }
// //     openAddBox(false);
// //     await loadVendor(cur.id);
// //     showToast(`Invoice ${no} for ${money(t)} added` + (a ? ` and linked to ${a.no}: ${money(ap)} applied.` : '. Select it to pay.'));
// //   }

// //   // ---------------- edit (invoice / advance-only settlement) ----------------
// //   // Not reachable from the Recent activity pencil today (it only shows for ADVANCE rows, which are edited
// //   // on the Advance page), kept so the invoice/settlement edit flow keeps working if the pencil is enabled.
// //   async function openEdit(l) {
// //     const isSettle = l.sourceType === 'PAYMENT' && Number(l.sourceId) === 0;
// //     const res = await api.get(isSettle ? `/ap/edit_data/SETTLEMENT/${l.journalId}` : `/ap/edit_data/${l.sourceType}/${l.sourceId}`);
// //     if (!res.ok || !res.data?.ok) { showToast(res.data?.error || 'This record cannot be edited'); return; }
// //     const d = res.data;
// //     if (d.type === 'SETTLEMENT') {
// //       setSettleEdit({ id: d.id, no: d.no, date: d.date, description: d.description, amount: Number(d.amount), err: '' });
// //       return;
// //     }
// //     if (d.type === 'INVOICE') {
// //       setEditing({ type: d.type, id: d.id, no: d.no, advNo: d.advNo || null, applied: Number(d.advanceApplied || 0) });
// //       setNErr('');
// //       setAddOpen(true);
// //       setNNo(d.no); setNDate(d.date); setNDue(d.due || d.date); setNNote(d.note || ''); setNLink(''); setTouched(false);
// //       setIL(d.lines.map((x) => ({ a: x.a, d: x.d || '', n: String(x.n) })));
// //       return;
// //     }
// //     showToast('This record cannot be edited here');
// //   }
// //   function cancelEdit() {
// //     setEditing(null); setAddOpen(false); setNErr('');
// //     setIL([{ a: coa.invoiceExpense[0]?.code || '', d: '', n: '' }]);
// //   }

// //   // ---------------- journal preview ----------------
// //   function invoiceJournalRows() {
// //     const rows = []; const t = ilTot;
// //     // While editing, the linked advance (if any) comes from the saved record, not from the form.
// //     const isEdit = editing?.type === 'INVOICE';
// //     const ap = isEdit ? Number(editing.applied || 0) : (parseFloat(nApply) || 0);
// //     const linkedNo = isEdit ? editing.advNo : nLink;
// //     IL.forEach((x) => { const n = parseFloat(x.n); if (n > 0 && x.a) rows.push({ label: `${x.a} · ${an(coa.invoiceExpense, x.a)}`, dr: n, cr: 0 }); });
// //     let total = t;
// //     if (t > 0) {
// //       rows.push({ label: '3020020000 · Accounts Payable - Trade', dr: 0, cr: t, isCredit: true });
// //       if (linkedNo && ap > 0) {
// //         total = t + ap;
// //         rows.push({ label: '3020020000 · Accounts Payable - Trade (advance applied)', dr: ap, cr: 0 });
// //         rows.push({ label: `${advCode} · Advances to Suppliers (${linkedNo})`, dr: 0, cr: ap, isCredit: true });
// //       }
// //     }
// //     return { rows, total };
// //   }

// //   async function saveSettleEdit() {
// //     const s = settleEdit;
// //     if (!s) return;
// //     if (!s.date) { setSettleEdit({ ...s, err: 'Select a date.' }); return; }
// //     const r = await api.post('/ap/update_settlement', { journal_id: s.id, date: s.date });
// //     if (!r.data.ok) { setSettleEdit({ ...s, err: r.data.error || 'Update failed' }); return; }
// //     setSettleEdit(null);
// //     await loadVendor(cur.id);
// //     showToast(`Settlement ${s.no} updated.`);
// //   }

// //   const onSaveInvoice = guard(saveInvoice);
// //   const onSaveSettleEdit = guard(saveSettleEdit);

// //   if (!cur) return <NoVendorView title={TITLE} subtitle={SUBTITLE} v={v} />;

// //   const open = cur.invoices.filter((i) => bal(i) > 0.001);
// //   const invJrn = invoiceJournalRows();

// //   return (
// //     <Page>
// //       <VendorHeader title={TITLE} subtitle={SUBTITLE} v={v} />

// //       <div className={GRID}>
// //         <main className={PANEL}>
// //               <section>
// //                 <div className={ADDBAR}>
// //                   <b className="text-[15px]">Payable invoices</b>
// //                   <button type="button" className="apar-ghost" onClick={() => (editing ? cancelEdit() : openAddBox(!addOpen))}>Add payable invoice</button>
// //                 </div>
  
// //                 {addOpen && (
// //                   <div className={ADDBOX}>
// //                     {editing?.type === 'INVOICE' && (
// //                       <div className="mb-[12px] text-[13px] font-medium text-apar-warn">Editing invoice {editing.no}</div>
// //                     )}
// //                     {editing?.type === 'INVOICE' && editing.advNo && (
// //                       <div className="mb-[12px] text-[13px] text-apar-mute">
// //                         Advance {editing.advNo} ({money(editing.applied)}) is linked to this invoice. The applied amount stays the same.
// //                       </div>
// //                     )}
// //                     <div className={ROW3}>
// //                       <div><label className="apar-label">Invoice number</label><input className={`apar-input ${MONO}`} value={nNo} disabled={!!editing} onChange={(e) => setNNo(e.target.value)} placeholder="INV-2100" /></div>
// //                       <div>
// //                         <label className="apar-label">Invoice date</label>
// //                         <input className="apar-input" type="date" value={glInv.draft} onChange={(e) => glInv.onInputChange(e.target.value)} />
// //                         <GlDateNote gl={glInv} date={nDate} />
// //                       </div>
// //                       <div><label className="apar-label">Due date</label><input className="apar-input" type="date" value={nDue} onChange={(e) => setNDue(e.target.value)} /></div>
// //                     </div>
// //                     <div className={ROW}>
// //                       <div><label className="apar-label">Description <span className="text-apar-err">*</span></label><input className="apar-input" required value={nNote} onChange={(e) => setNNote(e.target.value)} placeholder="e.g. October packaging supplies" /></div>
// //                     </div>
  
// //                     <div className={ADDBAR}>
// //                       <b className="text-[15px]">Invoice lines</b>
// //                       <button type="button" className="apar-ghost" onClick={addIL}>Add line</button>
// //                     </div>
// //                     <div className={TBLW}>
// //                       <table className={TABLE_SM}>
// //                         <thead>
// //                           <tr>
// //                             <th className={`${TH} w-[48%]`}>Account</th>
// //                             <th className={TH}>Description</th>
// //                             <th className={`${THN} w-[120px]`}>Amount</th>
// //                             <th className={`${TH} w-[36px]`}></th>
// //                           </tr>
// //                         </thead>
// //                         <tbody>
// //                           {IL.map((x, i) => (
// //                             <tr key={i}>
// //                               <td className={TD}><AccountPicker options={coa.invoiceExpense} value={x.a} onChange={(code) => updateIL(i, 'a', code)} /></td>
// //                               <td className={TD}><input className="apar-input" value={x.d} onChange={(e) => updateIL(i, 'd', e.target.value)} placeholder="Optional. Defaults to the description above" /></td>
// //                               <td className={TDN}><input className={`apar-input ${MONO} text-right`} type="number" min="0" step="0.01" value={x.n} onChange={(e) => updateIL(i, 'n', e.target.value)} placeholder="0.00" /></td>
// //                               <td className={TD}>{IL.length > 1 && <button type="button" className={LNX} onClick={() => removeIL(i)}>&times;</button>}</td>
// //                             </tr>
// //                           ))}
// //                         </tbody>
// //                         <tfoot>
// //                           <tr>
// //                             <td colSpan={2} className={TFN}>Invoice total</td>
// //                             <td className={`${TFN} ${MONO}`}>{money(ilTot)}</td>
// //                             <td></td>
// //                           </tr>
// //                         </tfoot>
// //                       </table>
// //                     </div>
  
// //                     <div className={`${ROW2} mt-[14px]`}>
// //                       <div>
// //                         <label className="apar-label">Link advance payment</label>
// //                         <select className="apar-select" value={nLink} onChange={(e) => { setNLink(e.target.value); setTouched(false); }} disabled={!!editing || !cur.advances.some((a) => a.balance > 0)}>
// //                           <option value="">{cur.advances.some((a) => a.balance > 0) ? 'No advance link' : 'No open advance for this vendor'}</option>
// //                           {cur.advances.filter((a) => a.balance > 0).map((a) => <option key={a.id} value={a.id}>{a.no} · {money(a.balance)} available ({a.date})</option>)}
// //                         </select>
// //                       </div>
// //                       <div>
// //                         <label className="apar-label">Apply from advance</label>
// //                         <input className={`apar-input ${MONO}`} type="number" min="0" step="0.01" value={nApply} disabled={!advSel || !!editing} onChange={(e) => { setTouched(true); setNApply(e.target.value); }} placeholder="0.00" />
// //                       </div>
// //                     </div>
  
// //                     <h2 className="apar-h2">Journal entry preview</h2>
// //                     <div className={TBLW}>
// //                       <table className={TABLE_SM}>
// //                         <thead><tr><th className={TH}>Account</th><th className={THN}>Debit</th><th className={THN}>Credit</th></tr></thead>
// //                         <tbody>
// //                           {invJrn.rows.length ? invJrn.rows.map((r, i) => (
// //                             <tr key={i}>
// //                               <td className={r.isCredit ? TD_CR : TD}>{r.label}</td>
// //                               <td className={`${TDN} ${MONO}`}>{r.dr ? money(r.dr) : ''}</td>
// //                               <td className={`${TDN} ${MONO}`}>{r.cr ? money(r.cr) : ''}</td>
// //                             </tr>
// //                           )) : <tr><td colSpan={3} className={TD_EMPTY}>Add an amount to a line to see the entry.</td></tr>}
// //                           {invJrn.total > 0 && (
// //                             <tr className="font-bold">
// //                               <td className={TD}>Total</td>
// //                               <td className={`${TDN} ${MONO}`}>{money(invJrn.total)}</td>
// //                               <td className={`${TDN} ${MONO}`}>{money(invJrn.total)}</td>
// //                             </tr>
// //                           )}
// //                         </tbody>
// //                       </table>
// //                     </div>
  
// //                     <div className={ERR} role="alert">{nErr}</div>
// //                     <div className="flex gap-[10px]">
// //                       <button type="button" className="apar-btn" disabled={saving || glInv.blocked} onClick={onSaveInvoice}>{editing?.type === 'INVOICE' ? 'Save changes' : 'Save invoice'}</button>
// //                       <button type="button" className="apar-ghost" onClick={() => (editing ? cancelEdit() : openAddBox(false))}>Cancel</button>
// //                     </div>
// //                   </div>
// //                 )}
  
// //                 <div className={TBLW}>
// //                   <table className={TABLE}>
// //                     <thead>
// //                       <tr>
// //                         <th className={TH}></th>
// //                         <th className={TH}>Invoice</th>
// //                         <th className={TH}>Due</th>
// //                         <th className={TH}>Status</th>
// //                         <th className={THN}>Balance</th>
// //                         <th className={THN}>Pay now</th>
// //                         <th className={TH}></th>
// //                       </tr>
// //                     </thead>
// //                     <tbody>
// //                       {cur.invoices.map((i) => {
// //                         const b = bal(i), st = status(i), on = sel[i.id] !== undefined;
// //                         const canCancel = Number(i.paid) <= 0.001;
// //                         return (
// //                           <tr key={i.id}>
// //                             <td className={TD}><input type="checkbox" disabled={b <= 0.001} checked={on} onChange={(e) => toggleInvoice(i, e.target.checked)} /></td>
// //                             <td className={TD}>
// //                               <span className={MONO}>{i.no}</span>
// //                               {i.note && <small className={`${NT} text-apar-mute`}>{i.note}</small>}
// //                               {i.links?.length > 0 && <small className={`${NT} text-apar-ok`}>Linked to {i.links.map((l) => `${l.advNo} (${money(l.amt)})`).join(', ')}</small>}
// //                             </td>
// //                             <td className={TD}>{i.due}</td>
// //                             <td className={TD}><span className={`${TAG} ${TAG_COLOR[st[1]]}`}>{st[0]}</span></td>
// //                             <td className={`${TDN} ${MONO}`}>{money(b)}</td>
// //                             <td className={TDN}>
// //                               <input className={`apar-input w-[104px] text-right ${MONO}`} type="number" min="0" max={b} step="0.01" disabled={!on} value={on ? sel[i.id] : ''} onChange={(e) => on && setInvoiceAmount(i, e.target.value)} />
// //                             </td>
// //                             <td className={TD}>
// //                               <div className="flex items-center justify-end gap-[8px]">
// //                                 <AttachmentsButton entityType="AP_INVOICE" entityId={i.id} />
// //                                 {canCancel && <button type="button" className={XLINK} onClick={() => cancelInvoice(i.id)}>Cancel</button>}
// //                               </div>
// //                             </td>
// //                           </tr>
// //                         );
// //                       })}
// //                       {!open.length && <tr><td colSpan={7} className={TD_EMPTY}>All invoices for this vendor are paid.</td></tr>}
// //                     </tbody>
// //                   </table>
// //                 </div>
  
// //                 <div className={CHK}>
// //                   <input className="h-[17px] w-[17px] accent-apar-acc" type="checkbox" id="useAdv" checked={useAdv} disabled={cur.advanceBalance <= 0} onChange={(e) => setUseAdv(e.target.checked)} />
// //                   <label htmlFor="useAdv">{cur.advanceBalance > 0 ? `Apply advance balance (${money(cur.advanceBalance)} available)` : 'No advance balance available'}</label>
// //                 </div>
  
// //                 <div className={ROW2}>
// //                   <div>
// //                     <label className="apar-label">Method</label>
// //                     <select className="apar-select" value={meth} onChange={(e) => setMeth(e.target.value)}>{METHODS.map((m) => <option key={m}>{m}</option>)}</select>
// //                   </div>
// //                   <div>
// //                     <label className="apar-label">Paid from account</label>
// //                     <select className="apar-select" value={bankSel} onChange={(e) => setBankSel(e.target.value)}>
// //                       <option value="">Not needed if fully from advance</option>
// //                       {coa.bank.map((a) => <option key={a.code} value={a.code}>{a.code} · {a.name}</option>)}
// //                     </select>
// //                   </div>
// //                 </div>
// //                 <div className={ROW2}>
// //                   <div>
// //                     <label className="apar-label">Payment date</label>
// //                     <input className="apar-input" type="date" value={glPay.draft} onChange={(e) => glPay.onInputChange(e.target.value)} />
// //                     <GlDateNote gl={glPay} date={dt} />
// //                   </div>
// //                   <div></div>
// //                 </div>
  
// //                 <div className="ml-auto max-w-[380px]">
// //                   <div className={LINE}><span>Selected invoices</span><span className={MONO}>{money(totals.s)}</span></div>
// //                   <div className={LINE}><span>Advance applied</span><span className={`${MONO} text-apar-ok`}>-{money(totals.a)}</span></div>
// //                   <div className={LINE_BIG}><span>Cash to pay</span><span className={MONO}>{money(totals.c)}</span></div>
// //                   <button className="apar-btn mt-[6px] w-full" disabled={totals.s <= 0 || settling || glPay.blocked} onClick={doSettle}>Settle selected invoices</button>
// //                 </div>
// //               </section>
// //         </main>

// //         <aside className={PANEL}>
// //           <h2 className="apar-h2">{cur.name}</h2>
// //           <div className={STAT}>
// //             <div className={STAT_BOX}><span className={STAT_LABEL}>Outstanding</span><b className={`text-[18px] ${MONO}`}>{money(outstanding)}</b></div>
// //             <div className={STAT_BOX}><span className={STAT_LABEL}>Advance balance</span><b className={`text-[18px] ${MONO} text-apar-ok`}>{money(cur.advanceBalance)}</b></div>
// //           </div>

// //           <h2 className="apar-h2 mt-[18px]">Payments</h2>
// //           <ul>
// //             {cur.payments?.length ? cur.payments.map((p) => {
// //               const cancelled = p.status === 'Cancelled';
// //               return (
// //                 <li key={p.id} className={LI}>
// //                   <span>{p.no}<small className={LED_SMALL}>{p.date}{cancelled ? ' · cancelled' : ''}</small>{p.note && <small className={LED_SMALL}>{p.note}</small>}</span>
// //                   <b className={`flex items-center gap-[8px] ${MONO}`}>
// //                     <AttachmentsButton entityType="AP_PAYMENT" entityId={p.id} />
// //                     {money(p.total)} {!cancelled && <button type="button" className={XLINK} onClick={() => cancelPayment(p.id)}>Cancel</button>}
// //                   </b>
// //                 </li>
// //               );
// //             }) : <li className={LI_EMPTY}>No payments yet.</li>}
// //           </ul>

// //           <h2 className="apar-h2 mt-[18px]">Recent activity</h2>
// //           <ul>
// //             {cur.ledger.length ? cur.ledger.map((l, i) => (
// //               <li key={l.journalId || i} className={LI}>
// //                 <span>{l.description}<small className={LED_SMALL}>{l.date}</small></span>
// //                 <b className={`flex items-center gap-[8px] ${MONO} ${l.positive ? 'text-apar-ok' : 'text-apar-err'}`}>
// //                                     <button
// //                     type="button"
// //                     title="View details"
// //                     aria-label="View details"
// //                     className="cursor-pointer bg-transparent p-0 text-apar-mute hover:text-apar-ink"
// //                     onClick={() => setViewTx({ sourceType: l.sourceType, sourceId: l.sourceId, journalId: Number(l.sourceId) === 0 || l.sourceType === 'INVOICE' ? l.journalId : 0 })}
// //                   >
// //                     <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
// //                       <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" /><circle cx="12" cy="12" r="3" />
// //                     </svg>
// //                   </button>
// //                   <span>{l.positive ? '+' : '-'}{money(l.amount)}</span>
// //                 </b>
// //               </li>
// //             )) : <li className={LI_EMPTY}>No activity yet.</li>}
// //           </ul>
// //         </aside>
// //       </div>

// //       <Toast text={toast} />

// //       {settleEdit && (
// //         <div className="fixed inset-0 z-120 flex items-center justify-center bg-black/40 p-[16px]" onClick={(e) => e.target === e.currentTarget && setSettleEdit(null)}>
// //           <div className="max-h-[90vh] w-full max-w-[420px] overflow-auto rounded-xl border border-apar-line bg-apar-panel p-[20px]">
// //             <h2 className="apar-h2">Edit settlement <span className={MONO}>{settleEdit.no}</span></h2>
// //             <div className="mb-[12px] text-[13px] text-apar-mute">{settleEdit.description}</div>
// //             <div className={ROW2}>
// //               <div><label className="apar-label">Amount</label><div className={`rounded-[9px] border border-apar-line bg-apar-field px-[12px] py-[9px] ${MONO}`}>{money(settleEdit.amount)}</div></div>
// //               <div><label className="apar-label">Date</label><input className="apar-input" type="date" value={settleEdit.date} onChange={(e) => setSettleEdit({ ...settleEdit, date: e.target.value, err: '' })} /></div>
// //             </div>
// //             <div className="mb-[12px] text-[12.5px] text-apar-mute">Only the date can be changed for a settlement paid fully from an advance.</div>
// //             <div className={ERR} role="alert">{settleEdit.err}</div>
// //             <div className="flex gap-[10px]">
// //               <button type="button" className="apar-btn" disabled={saving} onClick={onSaveSettleEdit}>Save changes</button>
// //               <button type="button" className="apar-ghost" onClick={() => setSettleEdit(null)}>Cancel</button>
// //             </div>
// //           </div>
// //         </div>
// //       )}

// //       {viewTx && <TransactionDialog tx={viewTx} onClose={() => setViewTx(null)} />}
// //     </Page>
// //   );
// // }

// import { useEffect, useMemo, useState } from 'react';
// import { api, money, round2 } from '../api';
// import AccountPicker from '../components/AccountPicker.jsx';
// import AttachmentsButton from '../components/AttachmentsButton.jsx';
// import { useValidatedGlDate } from '@/hooks/use-validated-gl-date';
// import { FileText, Receipt, Wallet } from 'lucide-react';
// import { Button } from '@/components/ui/button';
// import { PageGuideSheet } from '../vendor-guide/page-guide-sheet';
// import { vendorPaymentsGuide } from '../vendor-guide/vendor-payment-guide';
// import {
//   Page, GlDateNote, glRejectMsg, an,
//   TODAY, METHODS,
//   ROW, ROW2, ROW3, ADDBAR,
//   NT, TAG, TAG_COLOR, LINE, LINE_BIG, LI, LI_EMPTY, LED_SMALL, LNX, XLINK, ERR, MONO,
// } from '../components/vendor-payments/ui.jsx';
// import { useVendorData } from '../components/vendor-payments/useVendorData';
// import { NoVendorView, Toast } from '../components/vendor-payments/VendorShell.jsx';
// import { TransactionDialog } from '../components/vendor-payments/TransactionDialog.jsx';

// const TITLE = 'Payable invoices';
// const SUBTITLE = 'Add payable invoices and settle them (cash, bank or from an advance).';

// /* same look as the Create Payment Voucher page */
// const card = 'rounded-2xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]';
// const title = 'text-[15px] font-semibold text-slate-800';
// const lbl = 'mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-slate-500';
// const cell = 'rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/10 disabled:bg-slate-100 disabled:text-slate-400';
// const inp = `w-full ${cell}`;
// const S_TBLW = 'mb-3 overflow-x-auto';
// const S_TABLE = 'w-full border-collapse text-sm';
// const S_TABLE_SM = S_TABLE;
// const S_TH = 'border-y border-slate-200 bg-slate-50 px-3 py-2.5 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-500';
// const S_THN = `${S_TH} !text-right`;
// const S_TD = 'border-b border-slate-100 px-3 py-2.5 align-middle text-slate-700';
// const S_TDN = `${S_TD} text-right tabular-nums`;
// const S_TD_CR = `${S_TD} !pl-8`;
// const S_TD_EMPTY = 'px-3 py-4 text-center text-slate-400';
// const S_TFN = 'bg-slate-50 px-3 py-2.5 text-right font-semibold text-slate-900';

// function SectionHead({ icon: Icon, heading, sub, children }) {
//   return (
//     <div className="flex items-center gap-3 border-b border-slate-100 px-6 py-4">
//       <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600"><Icon size={16} /></div>
//       <div className="mr-auto">
//         <h3 className={title}>{heading}</h3>
//         <p className="mt-1 text-xs text-slate-400">{sub}</p>
//       </div>
//       {children}
//     </div>
//   );
// }

// export default function PayableInvoices() {
//   const v = useVendorData();
//   const { coa, venId, cur, toast, showToast, saving, guard, loadVendor, bal, status, outstanding } = v;

//   // settle
//   const [sel, setSel] = useState({});
//   const [useAdv, setUseAdv] = useState(false);
//   const [meth, setMeth] = useState('Bank transfer');
//   const [bankSel, setBankSel] = useState('');
//   const [dt, setDt] = useState(TODAY);
//   const [settling, setSettling] = useState(false);

//   // add / edit invoice
//   const [addOpen, setAddOpen] = useState(false);
//   const [nNo, setNNo] = useState('');
//   const [nDate, setNDate] = useState(TODAY);
//   const [nDue, setNDue] = useState('');
//   const [nNote, setNNote] = useState('');
//   const [IL, setIL] = useState([{ a: '', d: '', n: '' }]);
//   const [nLink, setNLink] = useState('');
//   const [nApply, setNApply] = useState('');
//   const [touched, setTouched] = useState(false);
//   const [nErr, setNErr] = useState('');

//   // edit mode: { type: 'INVOICE', id, no, advNo?, applied? }
//   const [editing, setEditing] = useState(null);
//   // advance-only settlement edit (date only)
//   const [settleEdit, setSettleEdit] = useState(null);
//   // read-only transaction details dialog
//   const [viewTx, setViewTx] = useState(null);

//   // the advance control account the server really posts to
//   const advCode = coa.advanceAccount?.code || '1020120000';

//   // AP ledger period validation (Payment date + Invoice date). Must stay above the early return below.
//   const glPay = useValidatedGlDate('AP', dt, setDt, (info) => showToast(glRejectMsg(info)));
//   const glInv = useValidatedGlDate('AP', nDate, setNDate, (info) => showToast(glRejectMsg(info)));

//   // default invoice line once the chart of accounts is loaded
//   useEffect(() => {
//     if (coa.invoiceExpense.length) setIL([{ a: coa.invoiceExpense[0].code, d: '', n: '' }]);
//   }, [coa]);

//   // Vendor data (re)loaded: clear selection and close the add box (same as before the split).
//   useEffect(() => { setSel({}); setAddOpen(false); }, [cur]);

//   // Vendor changed: drop the previous vendor's form state.
//   useEffect(() => {
//     setUseAdv(false); setNLink(''); setNApply(''); setTouched(false);
//     setAddOpen(false); setViewTx(null); setNErr(''); setEditing(null);
//   }, [venId]);

//   const totals = useMemo(() => {
//     let s = 0; Object.values(sel).forEach((x) => (s += x)); s = round2(s);
//     const a = useAdv && cur ? Math.min(cur.advanceBalance, s) : 0;
//     return { s, a, c: round2(s - a) };
//   }, [sel, useAdv, cur]);

//   function toggleInvoice(inv, checked) {
//     setSel((prev) => {
//       const next = { ...prev };
//       if (checked) next[inv.id] = bal(inv); else delete next[inv.id];
//       return next;
//     });
//   }
//   function setInvoiceAmount(inv, raw) {
//     let x = parseFloat(raw);
//     if (!(x > 0)) x = bal(inv);
//     x = Math.min(x, bal(inv));
//     setSel((prev) => ({ ...prev, [inv.id]: x }));
//   }

//   async function doSettle() {
//     if (totals.s <= 0) return;
//     if (glPay.blocked) { showToast('Pick a payment date within an open AP period.'); return; }
//     const applications = Object.keys(sel).map((k) => ({ invoiceId: k, payNow: 0, fromAdvance: 0 }));
//     let leftAdv = totals.a, leftCash = totals.c;
//     for (const a of applications) {
//       const need = sel[a.invoiceId];
//       const fromAdv = Math.min(need, leftAdv); a.fromAdvance = round2(fromAdv); leftAdv = round2(leftAdv - fromAdv);
//       const fromCash = Math.min(need - fromAdv, leftCash); a.payNow = round2(fromCash); leftCash = round2(leftCash - fromCash);
//     }
//     setSettling(true);
//     let res;
//     try {
//       res = await api.post('/ap/settle', { supplier_id: cur.id, date: dt || TODAY, method: meth, bank_account_code: bankSel, applications });
//     } catch (e) {
//       showToast(e.message || 'Settle failed');
//       return;
//     } finally {
//       setSettling(false);
//     }
//     if (!res.data.ok) { showToast(res.data.error || 'Settle failed'); return; }
//     setSel({}); setUseAdv(false);
//     await loadVendor(cur.id);
//     showToast(`Settled ${money(totals.s)}: ${money(totals.a)} from advance and ${money(totals.c)} by ${meth.toLowerCase()}.`);
//   }

//   async function cancelInvoice(id) {
//     const res = await api.post('/ap/cancel_invoice', { invoice_id: id });
//     if (!res.data.ok) { showToast(res.data.error || 'Cancel failed'); return; }
//     await loadVendor(cur.id);
//     showToast(`Invoice ${res.data.invoiceNo} cancelled.`);
//   }
//   async function cancelPayment(id) {
//     const res = await api.post('/ap/cancel_payment', { payment_id: id });
//     if (!res.data.ok) { showToast(res.data.error || 'Cancel failed'); return; }
//     await loadVendor(cur.id);
//     showToast(`Payment ${res.data.paymentNo} cancelled and reversed.`);
//   }

//   // ---------------- add invoice ----------------
//   const ilTot = useMemo(() => round2(IL.reduce((s, x) => s + (parseFloat(x.n) > 0 ? parseFloat(x.n) : 0), 0)), [IL]);
//   const advSel = useMemo(() => (nLink && cur ? cur.advances.find((x) => String(x.id) === String(nLink)) : null), [nLink, cur]);
//   useEffect(() => {
//     if (!advSel) { setNApply(''); setTouched(false); return; }
//     if (!touched) { const x = Math.min(advSel.balance, ilTot); setNApply(x > 0 ? String(x) : ''); }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [advSel, ilTot]);

//   function updateIL(i, k, x) { setIL((prev) => prev.map((r, idx) => (idx === i ? { ...r, [k]: x } : r))); }
//   function addIL() { setIL((prev) => [...prev, { a: coa.invoiceExpense[0]?.code || '', d: '', n: '' }]); }
//   function removeIL(i) { setIL((prev) => prev.filter((_, idx) => idx !== i)); }

//   function openAddBox(open) {
//     setAddOpen(open); setNErr('');
//     if (open) {
//       setNDate(TODAY);
//       const d = new Date(); d.setDate(d.getDate() + 30);
//       setNDue(d.toISOString().slice(0, 10));
//       setNNo('INV-' + Date.now().toString().slice(-6));
//       setIL([{ a: coa.invoiceExpense[0]?.code || '', d: '', n: '' }]);
//       setTouched(false); setNNote(''); setNLink('');
//     }
//   }

//   async function saveInvoice() {
//     const no = nNo.trim(), e = setNErr;
//     let badIdx = null;
//     IL.forEach((x, i) => { if (!(parseFloat(x.n) > 0) && badIdx === null) badIdx = i; });
//     if (glInv.blocked) { e('Pick an invoice date within an open AP period.'); return; }
//     if (!no) { e('Enter an invoice number.'); return; }
//     if (!nNote.trim()) { e('Enter a description.'); return; }
//     if (!nDate || !nDue) { e('Set both the invoice date and the due date.'); return; }
//     if (nDue < nDate) { e("The due date can't be before the invoice date."); return; }
//     if (badIdx !== null) { e(`Line ${badIdx + 1} needs an amount greater than zero. Fill it in or remove the line.`); return; }

//     // Editing: the advance that was linked at creation keeps its applied amount.
//     if (editing?.type === 'INVOICE') {
//       if (editing.applied > 0 && ilTot + 0.001 < editing.applied) {
//         e(`Invoice total can't be less than the advance already applied (${money(editing.applied)}).`);
//         return;
//       }
//       e('');
//       const r = await api.post('/ap/update_invoice', {
//         invoice_id: editing.id, invoice_date: nDate, due_date: nDue, note: nNote.trim(),
//         lines: IL.map((x) => ({ account: x.a, desc: x.d, amount: x.n })),
//       });
//       if (!r.data.ok) { e(r.data.error || 'Update failed'); return; }
//       const eno = editing.no;
//       setEditing(null);
//       openAddBox(false);
//       await loadVendor(cur.id);
//       showToast(`Invoice ${eno} updated.`);
//       return;
//     }

//     const t = ilTot, a = advSel, ap = a ? round2(parseFloat(nApply) || 0) : 0;
//     if (a && !(ap > 0)) { e(`Enter how much to apply from ${a.no}, or choose no advance link.`); return; }
//     if (a && ap > Math.min(a.balance, t)) { e(`You can apply at most ${money(Math.min(a.balance, t))} from ${a.no} (${money(a.balance)} available, invoice total ${money(t)}).`); return; }
//     e('');

//     const res = await api.post('/ap/save_invoice', {
//       supplier_id: cur.id, invoice_no: no, invoice_date: nDate, due_date: nDue, note: nNote.trim(),
//       lines: IL.map((x) => ({ account: x.a, desc: x.d, amount: x.n })),
//       link_advance_id: a ? a.id : '', apply_amount: a ? ap : 0,
//     });
//     if (!res.data.ok) { e(res.data.error || 'Failed to save invoice'); return; }
//     openAddBox(false);
//     await loadVendor(cur.id);
//     showToast(`Invoice ${no} for ${money(t)} added` + (a ? ` and linked to ${a.no}: ${money(ap)} applied.` : '. Select it to pay.'));
//   }

//   // ---------------- edit (invoice / advance-only settlement) ----------------
//   // Not reachable from the Recent activity pencil today (it only shows for ADVANCE rows, which are edited
//   // on the Advance page), kept so the invoice/settlement edit flow keeps working if the pencil is enabled.
//   async function openEdit(l) {
//     const isSettle = l.sourceType === 'PAYMENT' && Number(l.sourceId) === 0;
//     const res = await api.get(isSettle ? `/ap/edit_data/SETTLEMENT/${l.journalId}` : `/ap/edit_data/${l.sourceType}/${l.sourceId}`);
//     if (!res.ok || !res.data?.ok) { showToast(res.data?.error || 'This record cannot be edited'); return; }
//     const d = res.data;
//     if (d.type === 'SETTLEMENT') {
//       setSettleEdit({ id: d.id, no: d.no, date: d.date, description: d.description, amount: Number(d.amount), err: '' });
//       return;
//     }
//     if (d.type === 'INVOICE') {
//       setEditing({ type: d.type, id: d.id, no: d.no, advNo: d.advNo || null, applied: Number(d.advanceApplied || 0) });
//       setNErr('');
//       setAddOpen(true);
//       setNNo(d.no); setNDate(d.date); setNDue(d.due || d.date); setNNote(d.note || ''); setNLink(''); setTouched(false);
//       setIL(d.lines.map((x) => ({ a: x.a, d: x.d || '', n: String(x.n) })));
//       return;
//     }
//     showToast('This record cannot be edited here');
//   }
//   function cancelEdit() {
//     setEditing(null); setAddOpen(false); setNErr('');
//     setIL([{ a: coa.invoiceExpense[0]?.code || '', d: '', n: '' }]);
//   }

//   // ---------------- journal preview ----------------
//   function invoiceJournalRows() {
//     const rows = []; const t = ilTot;
//     // While editing, the linked advance (if any) comes from the saved record, not from the form.
//     const isEdit = editing?.type === 'INVOICE';
//     const ap = isEdit ? Number(editing.applied || 0) : (parseFloat(nApply) || 0);
//     const linkedNo = isEdit ? editing.advNo : nLink;
//     IL.forEach((x) => { const n = parseFloat(x.n); if (n > 0 && x.a) rows.push({ label: `${x.a} · ${an(coa.invoiceExpense, x.a)}`, dr: n, cr: 0 }); });
//     let total = t;
//     if (t > 0) {
//       rows.push({ label: '3020020000 · Accounts Payable - Trade', dr: 0, cr: t, isCredit: true });
//       if (linkedNo && ap > 0) {
//         total = t + ap;
//         rows.push({ label: '3020020000 · Accounts Payable - Trade (advance applied)', dr: ap, cr: 0 });
//         rows.push({ label: `${advCode} · Advances to Suppliers (${linkedNo})`, dr: 0, cr: ap, isCredit: true });
//       }
//     }
//     return { rows, total };
//   }

//   async function saveSettleEdit() {
//     const s = settleEdit;
//     if (!s) return;
//     if (!s.date) { setSettleEdit({ ...s, err: 'Select a date.' }); return; }
//     const r = await api.post('/ap/update_settlement', { journal_id: s.id, date: s.date });
//     if (!r.data.ok) { setSettleEdit({ ...s, err: r.data.error || 'Update failed' }); return; }
//     setSettleEdit(null);
//     await loadVendor(cur.id);
//     showToast(`Settlement ${s.no} updated.`);
//   }

//   const onSaveInvoice = guard(saveInvoice);
//   const onSaveSettleEdit = guard(saveSettleEdit);

//   if (!cur) return <NoVendorView title={TITLE} subtitle={SUBTITLE} v={v} />;

//   const open = cur.invoices.filter((i) => bal(i) > 0.001);
//   const invJrn = invoiceJournalRows();

//   return (
//     <Page>
//       <div className="mx-auto w-full max-w-6xl space-y-6">
//         {/* Header */}
//         <div className="flex flex-wrap items-end justify-between gap-3">
//           <div>
//             <div className="mb-1 flex items-center gap-2 text-xs font-medium text-indigo-600">
//               <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
//               Accounts Payable
//             </div>
//             <h2 className="text-xl font-bold tracking-tight text-slate-900">{TITLE}</h2>
//             <p className="mt-0.5 text-sm text-slate-500">{SUBTITLE}</p>
//           </div>
//           <PageGuideSheet guide={vendorPaymentsGuide} />
//         </div>

//         {/* Vendor */}
//         <div className={card}>
//           <SectionHead icon={FileText} heading="Vendor details" sub="Vendor and current balances" />
//           <div className="grid grid-cols-1 gap-x-6 gap-y-5 p-6 md:grid-cols-3">
//             <div>
//               <label className={lbl}>Vendor</label>
//               <select className={inp} value={venId} onChange={(e) => v.setVenId(e.target.value)}>
//                 {v.vendors.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
//               </select>
//             </div>
//             <div>
//               <label className={lbl}>Outstanding</label>
//               <input className={`${inp} font-semibold`} value={money(outstanding)} readOnly />
//             </div>
//             <div>
//               <label className={lbl}>Advance balance</label>
//               <input className={`${inp} font-semibold`} value={money(cur.advanceBalance)} readOnly />
//             </div>
//           </div>
//         </div>

//         {/* Invoices */}
//         <div className={card}>
//           <SectionHead icon={Receipt} heading="Payable invoices" sub="Select invoices and enter the amount to pay">
//             <Button type="button" variant="outline" onClick={() => (editing ? cancelEdit() : openAddBox(!addOpen))}>Add payable invoice</Button>
//           </SectionHead>
//                 {addOpen && (
//                   <div className="border-b border-slate-100 bg-slate-50/40 p-6">
//                     {editing?.type === 'INVOICE' && (
//                       <div className="mb-[12px] text-[13px] font-medium text-apar-warn">Editing invoice {editing.no}</div>
//                     )}
//                     {editing?.type === 'INVOICE' && editing.advNo && (
//                       <div className="mb-[12px] text-[13px] text-apar-mute">
//                         Advance {editing.advNo} ({money(editing.applied)}) is linked to this invoice. The applied amount stays the same.
//                       </div>
//                     )}
//                     <div className={ROW3}>
//                       <div><label className={lbl}>Invoice number</label><input className={`${inp} ${MONO}`} value={nNo} disabled={!!editing} onChange={(e) => setNNo(e.target.value)} placeholder="INV-2100" /></div>
//                       <div>
//                         <label className={lbl}>Invoice date</label>
//                         <input className={inp} type="date" value={glInv.draft} onChange={(e) => glInv.onInputChange(e.target.value)} />
//                         <GlDateNote gl={glInv} date={nDate} />
//                       </div>
//                       <div><label className={lbl}>Due date</label><input className={inp} type="date" value={nDue} onChange={(e) => setNDue(e.target.value)} /></div>
//                     </div>
//                     <div className={ROW}>
//                       <div><label className={lbl}>Description <span className="text-apar-err">*</span></label><input className={inp} required value={nNote} onChange={(e) => setNNote(e.target.value)} placeholder="e.g. October packaging supplies" /></div>
//                     </div>
  
//                     <div className={ADDBAR}>
//                       <b className="text-[15px]">Invoice lines</b>
//                       <Button type="button" variant="outline" size="sm" onClick={addIL}>Add line</Button>
//                     </div>
//                     <div className={S_TBLW}>
//                       <table className={S_TABLE_SM}>
//                         <thead>
//                           <tr>
//                             <th className={`${S_TH} w-[48%]`}>Account</th>
//                             <th className={S_TH}>Description</th>
//                             <th className={`${S_THN} w-[120px]`}>Amount</th>
//                             <th className={`${S_TH} w-[36px]`}></th>
//                           </tr>
//                         </thead>
//                         <tbody>
//                           {IL.map((x, i) => (
//                             <tr key={i}>
//                               <td className={S_TD}><AccountPicker options={coa.invoiceExpense} value={x.a} onChange={(code) => updateIL(i, 'a', code)} /></td>
//                               <td className={S_TD}><input className={inp} value={x.d} onChange={(e) => updateIL(i, 'd', e.target.value)} placeholder="Optional. Defaults to the description above" /></td>
//                               <td className={S_TDN}><input className={`${inp} ${MONO} text-right`} type="number" min="0" step="0.01" value={x.n} onChange={(e) => updateIL(i, 'n', e.target.value)} placeholder="0.00" /></td>
//                               <td className={S_TD}>{IL.length > 1 && <button type="button" className={LNX} onClick={() => removeIL(i)}>&times;</button>}</td>
//                             </tr>
//                           ))}
//                         </tbody>
//                         <tfoot>
//                           <tr>
//                             <td colSpan={2} className={S_TFN}>Invoice total</td>
//                             <td className={`${S_TFN} ${MONO}`}>{money(ilTot)}</td>
//                             <td></td>
//                           </tr>
//                         </tfoot>
//                       </table>
//                     </div>
  
//                     <div className={`${ROW2} mt-[14px]`}>
//                       <div>
//                         <label className={lbl}>Link advance payment</label>
//                         <select className={inp} value={nLink} onChange={(e) => { setNLink(e.target.value); setTouched(false); }} disabled={!!editing || !cur.advances.some((a) => a.balance > 0)}>
//                           <option value="">{cur.advances.some((a) => a.balance > 0) ? 'No advance link' : 'No open advance for this vendor'}</option>
//                           {cur.advances.filter((a) => a.balance > 0).map((a) => <option key={a.id} value={a.id}>{a.no} · {money(a.balance)} available ({a.date})</option>)}
//                         </select>
//                       </div>
//                       <div>
//                         <label className={lbl}>Apply from advance</label>
//                         <input className={`${inp} ${MONO}`} type="number" min="0" step="0.01" value={nApply} disabled={!advSel || !!editing} onChange={(e) => { setTouched(true); setNApply(e.target.value); }} placeholder="0.00" />
//                       </div>
//                     </div>
  
//                     <h3 className={`${title} my-3`}>Journal entry preview</h3>
//                     <div className={S_TBLW}>
//                       <table className={S_TABLE_SM}>
//                         <thead><tr><th className={S_TH}>Account</th><th className={S_THN}>Debit</th><th className={S_THN}>Credit</th></tr></thead>
//                         <tbody>
//                           {invJrn.rows.length ? invJrn.rows.map((r, i) => (
//                             <tr key={i}>
//                               <td className={r.isCredit ? S_TD_CR : S_TD}>{r.label}</td>
//                               <td className={`${S_TDN} ${MONO}`}>{r.dr ? money(r.dr) : ''}</td>
//                               <td className={`${S_TDN} ${MONO}`}>{r.cr ? money(r.cr) : ''}</td>
//                             </tr>
//                           )) : <tr><td colSpan={3} className={S_TD_EMPTY}>Add an amount to a line to see the entry.</td></tr>}
//                           {invJrn.total > 0 && (
//                             <tr className="font-bold">
//                               <td className={S_TD}>Total</td>
//                               <td className={`${S_TDN} ${MONO}`}>{money(invJrn.total)}</td>
//                               <td className={`${S_TDN} ${MONO}`}>{money(invJrn.total)}</td>
//                             </tr>
//                           )}
//                         </tbody>
//                       </table>
//                     </div>
  
//                     <div className={ERR} role="alert">{nErr}</div>
//                     <div className="flex gap-[10px]">
//                       <Button type="button" className="text-white shadow-sm" disabled={saving || glInv.blocked} onClick={onSaveInvoice}>{editing?.type === 'INVOICE' ? 'Save changes' : 'Save invoice'}</Button>
//                       <Button type="button" variant="outline" onClick={() => (editing ? cancelEdit() : openAddBox(false))}>Cancel</Button>
//                     </div>
//                   </div>
//                 )}
  
//           <div className="p-6">
//                 <div className={S_TBLW}>
//                   <table className={S_TABLE}>
//                     <thead>
//                       <tr>
//                         <th className={S_TH}></th>
//                         <th className={S_TH}>Invoice</th>
//                         <th className={S_TH}>Due</th>
//                         <th className={S_TH}>Status</th>
//                         <th className={S_THN}>Balance</th>
//                         <th className={S_THN}>Pay now</th>
//                         <th className={S_TH}></th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {cur.invoices.map((i) => {
//                         const b = bal(i), st = status(i), on = sel[i.id] !== undefined;
//                         const canCancel = Number(i.paid) <= 0.001;
//                         return (
//                           <tr key={i.id}>
//                             <td className={S_TD}><input type="checkbox" disabled={b <= 0.001} checked={on} onChange={(e) => toggleInvoice(i, e.target.checked)} /></td>
//                             <td className={S_TD}>
//                               <span className={MONO}>{i.no}</span>
//                               {i.note && <small className={`${NT} text-apar-mute`}>{i.note}</small>}
//                               {i.links?.length > 0 && <small className={`${NT} text-apar-ok`}>Linked to {i.links.map((l) => `${l.advNo} (${money(l.amt)})`).join(', ')}</small>}
//                             </td>
//                             <td className={S_TD}>{i.due}</td>
//                             <td className={S_TD}><span className={`${TAG} ${TAG_COLOR[st[1]]}`}>{st[0]}</span></td>
//                             <td className={`${S_TDN} ${MONO}`}>{money(b)}</td>
//                             <td className={S_TDN}>
//                               <input className={`${cell} w-[104px] text-right ${MONO}`} type="number" min="0" max={b} step="0.01" disabled={!on} value={on ? sel[i.id] : ''} onChange={(e) => on && setInvoiceAmount(i, e.target.value)} />
//                             </td>
//                             <td className={S_TD}>
//                               <div className="flex items-center justify-end gap-[8px]">
//                                 <AttachmentsButton entityType="AP_INVOICE" entityId={i.id} />
//                                 {canCancel && <button type="button" className={XLINK} onClick={() => cancelInvoice(i.id)}>Cancel</button>}
//                               </div>
//                             </td>
//                           </tr>
//                         );
//                       })}
//                       {!open.length && <tr><td colSpan={7} className={S_TD_EMPTY}>All invoices for this vendor are paid.</td></tr>}
//                     </tbody>
//                   </table>
//                 </div>
  
//           </div>
//         </div>

//         {/* Payment */}
//         <div className={card}>
//           <SectionHead icon={Wallet} heading="Payment details" sub="Method, account and payment date" />
//           <div className="grid grid-cols-1 gap-x-6 gap-y-5 p-6 md:grid-cols-3">
//                 <label htmlFor="useAdv" className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-700 md:col-span-3">
//                   <input className="h-[17px] w-[17px] accent-indigo-600" type="checkbox" id="useAdv" checked={useAdv} disabled={cur.advanceBalance <= 0} onChange={(e) => setUseAdv(e.target.checked)} />
//                   <span>{cur.advanceBalance > 0 ? `Apply advance balance (${money(cur.advanceBalance)} available)` : 'No advance balance available'}</span>
//                 </label>
  
//                                   <div>
//                     <label className={lbl}>Method</label>
//                     <select className={inp} value={meth} onChange={(e) => setMeth(e.target.value)}>{METHODS.map((m) => <option key={m}>{m}</option>)}</select>
//                   </div>
//                   <div>
//                     <label className={lbl}>Paid from account</label>
//                     <select className={inp} value={bankSel} onChange={(e) => setBankSel(e.target.value)}>
//                       <option value="">Not needed if fully from advance</option>
//                       {coa.bank.map((a) => <option key={a.code} value={a.code}>{a.code} · {a.name}</option>)}
//                     </select>
//                   </div>
//                                   <div>
//                     <label className={lbl}>Payment date</label>
//                     <input className={inp} type="date" value={glPay.draft} onChange={(e) => glPay.onInputChange(e.target.value)} />
//                     <GlDateNote gl={glPay} date={dt} />
//                   </div>
  
//           </div>
//           <div className="ml-auto max-w-[380px] px-6 pb-6">
//             <div className={LINE}><span>Selected invoices</span><span className={MONO}>{money(totals.s)}</span></div>
//             <div className={LINE}><span>Advance applied</span><span className={`${MONO} text-emerald-600`}>-{money(totals.a)}</span></div>
//             <div className={LINE_BIG}><span>Cash to pay</span><span className={MONO}>{money(totals.c)}</span></div>
//           </div>
//         </div>

//         {/* History: replaces the old sidebar, closed by default */}
//         <details className={card}>
//           <summary className="cursor-pointer px-6 py-4 text-[15px] font-semibold text-slate-800">Payment history and recent activity</summary>
//           <div className="grid grid-cols-1 gap-6 border-t border-slate-100 p-6 md:grid-cols-2">
//             <div>
//           <h3 className={`${title} mb-2`}>Payments</h3>
//           <ul>
//             {cur.payments?.length ? cur.payments.map((p) => {
//               const cancelled = p.status === 'Cancelled';
//               return (
//                 <li key={p.id} className={LI}>
//                   <span>{p.no}<small className={LED_SMALL}>{p.date}{cancelled ? ' · cancelled' : ''}</small>{p.note && <small className={LED_SMALL}>{p.note}</small>}</span>
//                   <b className={`flex items-center gap-[8px] ${MONO}`}>
//                     <AttachmentsButton entityType="AP_PAYMENT" entityId={p.id} />
//                     {money(p.total)} {!cancelled && <button type="button" className={XLINK} onClick={() => cancelPayment(p.id)}>Cancel</button>}
//                   </b>
//                 </li>
//               );
//             }) : <li className={LI_EMPTY}>No payments yet.</li>}
//           </ul>

//           </div>
//             <div>
//           <h3 className={`${title} mb-2`}>Recent activity</h3>
//           <ul>
//             {cur.ledger.length ? cur.ledger.map((l, i) => (
//               <li key={l.journalId || i} className={LI}>
//                 <span>{l.description}<small className={LED_SMALL}>{l.date}</small></span>
//                 <b className={`flex items-center gap-[8px] ${MONO} ${l.positive ? 'text-apar-ok' : 'text-apar-err'}`}>
//                                     <button
//                     type="button"
//                     title="View details"
//                     aria-label="View details"
//                     className="cursor-pointer bg-transparent p-0 text-apar-mute hover:text-apar-ink"
//                     onClick={() => setViewTx({ sourceType: l.sourceType, sourceId: l.sourceId, journalId: Number(l.sourceId) === 0 || l.sourceType === 'INVOICE' ? l.journalId : 0 })}
//                   >
//                     <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                       <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" /><circle cx="12" cy="12" r="3" />
//                     </svg>
//                   </button>
//                   <span>{l.positive ? '+' : '-'}{money(l.amount)}</span>
//                 </b>
//               </li>
//             )) : <li className={LI_EMPTY}>No activity yet.</li>}
//           </ul>
//             </div>
//           </div>
//         </details>

//         {/* Footer action bar */}
//         <div className="sticky bottom-0 z-40 flex items-center justify-between border-t border-slate-200 bg-white/95 px-6 py-3.5 backdrop-blur">
//           <span className="text-sm text-slate-500">Cash to pay: <b className="text-slate-900">{money(totals.c)}</b></span>
//           <Button type="button" className="text-white shadow-sm" disabled={totals.s <= 0 || settling || glPay.blocked} onClick={doSettle}>
//             {settling ? 'Settling...' : 'Settle selected invoices'}
//           </Button>
//         </div>
//       </div>

//       <Toast text={toast} />

//       {settleEdit && (
//         <div className="fixed inset-0 z-120 flex items-center justify-center bg-black/40 p-[16px]" onClick={(e) => e.target === e.currentTarget && setSettleEdit(null)}>
//           <div className="max-h-[90vh] w-full max-w-[420px] overflow-auto rounded-xl border border-apar-line bg-apar-panel p-[20px]">
//             <h2 className="apar-h2">Edit settlement <span className={MONO}>{settleEdit.no}</span></h2>
//             <div className="mb-[12px] text-[13px] text-apar-mute">{settleEdit.description}</div>
//             <div className={ROW2}>
//               <div><label className="apar-label">Amount</label><div className={`rounded-[9px] border border-apar-line bg-apar-field px-[12px] py-[9px] ${MONO}`}>{money(settleEdit.amount)}</div></div>
//               <div><label className="apar-label">Date</label><input className="apar-input" type="date" value={settleEdit.date} onChange={(e) => setSettleEdit({ ...settleEdit, date: e.target.value, err: '' })} /></div>
//             </div>
//             <div className="mb-[12px] text-[12.5px] text-apar-mute">Only the date can be changed for a settlement paid fully from an advance.</div>
//             <div className={ERR} role="alert">{settleEdit.err}</div>
//             <div className="flex gap-[10px]">
//               <button type="button" className="apar-btn" disabled={saving} onClick={onSaveSettleEdit}>Save changes</button>
//               <button type="button" className="apar-ghost" onClick={() => setSettleEdit(null)}>Cancel</button>
//             </div>
//           </div>
//         </div>
//       )}

//       {viewTx && <TransactionDialog tx={viewTx} onClose={() => setViewTx(null)} />}
//     </Page>
//   );
// }


import { useEffect, useMemo, useRef, useState } from 'react';
import { api, money, round2 } from '../api';
import Select from 'react-select';
import AttachmentsButton from '../components/AttachmentsButton.jsx';
import { useValidatedGlDate } from '@/hooks/use-validated-gl-date';
import { FileText, Receipt, Wallet } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PageGuideSheet } from '../vendor-guide/page-guide-sheet';
import { vendorPaymentsGuide } from '../vendor-guide/vendor-payment-guide';
import {
  Page, GlDateNote, glRejectMsg, an,
  TODAY, METHODS,
  ROW, ROW2, ROW3, ADDBAR,
  NT, TAG, TAG_COLOR, LINE, LINE_BIG, LNX, XLINK, ERR, MONO,
} from '../components/vendor-payments/ui.jsx';
import { useVendorData } from '../components/vendor-payments/useVendorData';
import { NoVendorView, Toast } from '../components/vendor-payments/VendorShell.jsx';

const TITLE = 'Payable invoices';
const SUBTITLE = 'Add payable invoices and settle them (cash, bank or from an advance).';

/* same look as the Create Payment Voucher page */
const card = 'rounded-2xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]';
const title = 'text-[15px] font-semibold text-slate-800';
const lbl = 'mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-slate-500';
const cell = 'rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/10 disabled:bg-slate-100 disabled:text-slate-400';
const inp = `w-full ${cell}`;
const S_TBLW = 'mb-3 overflow-x-auto';
const S_TABLE = 'w-full border-collapse text-sm';
const S_TABLE_SM = S_TABLE;
const S_TH = 'border-y border-slate-200 bg-slate-50 px-3 py-2.5 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-500';
const S_THN = `${S_TH} !text-right`;
const S_TD = 'border-b border-slate-100 px-3 py-2.5 align-middle text-slate-700';
const S_TDN = `${S_TD} text-right tabular-nums`;
const S_TD_CR = `${S_TD} !pl-8`;
const S_TD_EMPTY = 'px-3 py-4 text-center text-slate-400';
const S_TFN = 'bg-slate-50 px-3 py-2.5 text-right font-semibold text-slate-900';

const accountStyles = {
  control: (b, state) => ({
    ...b,
    borderColor: state.isFocused ? '#818cf8' : '#e2e8f0',
    borderRadius: '0.5rem',
    minHeight: '38px',
    backgroundColor: state.isFocused ? '#fff' : '#f8fafc',
    boxShadow: state.isFocused ? '0 0 0 4px rgba(99,102,241,0.1)' : 'none',
    '&:hover': { borderColor: '#cbd5e1' },
  }),
  menuPortal: (b) => ({ ...b, zIndex: 9999 }),
  menu: (b) => ({ ...b, backgroundColor: 'white', border: '1px solid #e2e8f0', boxShadow: '0 10px 24px rgba(15,23,42,0.08)' }),
};

function SectionHead({ icon: Icon, heading, sub, children }) {
  return (
    <div className="flex items-center gap-3 border-b border-slate-100 px-6 py-4">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600"><Icon size={16} /></div>
      <div className="mr-auto">
        <h3 className={title}>{heading}</h3>
        <p className="mt-1 text-xs text-slate-400">{sub}</p>
      </div>
      {children}
    </div>
  );
}

export default function PayableInvoices() {
  const v = useVendorData();
  const { coa, venId, cur, toast, showToast, saving, guard, loadVendor, bal, status } = v;

  // settle
  const [sel, setSel] = useState({});
  const [useAdv, setUseAdv] = useState(false);
  const [meth, setMeth] = useState('Bank transfer');
  const [bankSel, setBankSel] = useState('');
  const [dt, setDt] = useState(TODAY);
  const [settling, setSettling] = useState(false);

  // add / edit invoice
  const [addOpen, setAddOpen] = useState(false);
  const [nNo, setNNo] = useState('');
  const [nDate, setNDate] = useState(TODAY);
  const [nDue, setNDue] = useState('');
  const [nNote, setNNote] = useState('');
  const [IL, setIL] = useState([{ a: '', d: '', n: '' }]);
  const [nLink, setNLink] = useState('');
  const [nApply, setNApply] = useState('');
  const [touched, setTouched] = useState(false);
  const [nErr, setNErr] = useState('');

  // edit mode: { type: 'INVOICE', id, no, advNo?, applied? }
  const [editing, setEditing] = useState(null);
  // advance-only settlement edit (date only)
  const [settleEdit, setSettleEdit] = useState(null);

  // the advance control account the server really posts to
  const advCode = coa.advanceAccount?.code || '1020120000';

  // AP ledger period validation (Payment date + Invoice date). Must stay above the early return below.
  const glPay = useValidatedGlDate('AP', dt, setDt, (info) => showToast(glRejectMsg(info)));
  const glInv = useValidatedGlDate('AP', nDate, setNDate, (info) => showToast(glRejectMsg(info)));

  const accountOptions = coa.invoiceExpense.map((a) => ({ value: a.code, label: `${a.code} - ${a.name}` }));

  // bring the form into view when Edit is clicked in the table
  useEffect(() => {
    if (editing) document.getElementById('invoice-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [editing]);

  // supplier changed from inside the add form: keep the form open with what was typed
  const keepForm = useRef(false);
  function changeSupplier(id) {
    keepForm.current = true;
    v.setVenId(id);
  }

  // always start with no supplier selected on this page
  useEffect(() => { v.setVenId(''); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // default invoice line once the chart of accounts is loaded
  useEffect(() => {
    if (coa.invoiceExpense.length) setIL([{ a: coa.invoiceExpense[0].code, d: '', n: '' }]);
  }, [coa]);

  // Vendor data (re)loaded: clear selection and close the add box (same as before the split).
  useEffect(() => {
    setSel({}); setEditing(null);
    if (!keepForm.current) setAddOpen(false);
    else if (cur) keepForm.current = false;
  }, [cur]);

  // Vendor changed: drop the previous vendor's form state.
  useEffect(() => {
    setUseAdv(false); setNLink(''); setNApply(''); setTouched(false);
    if (!keepForm.current) setAddOpen(false);
    setNErr(''); setEditing(null);
  }, [venId]);

  const totals = useMemo(() => {
    let s = 0; Object.values(sel).forEach((x) => (s += x)); s = round2(s);
    const a = useAdv && cur ? Math.min(cur.advanceBalance, s) : 0;
    return { s, a, c: round2(s - a) };
  }, [sel, useAdv, cur]);

  function toggleInvoice(inv, checked) {
    setSel((prev) => {
      const next = { ...prev };
      if (checked) next[inv.id] = bal(inv); else delete next[inv.id];
      return next;
    });
  }
  function setInvoiceAmount(inv, raw) {
    let x = parseFloat(raw);
    if (!(x > 0)) x = bal(inv);
    x = Math.min(x, bal(inv));
    setSel((prev) => ({ ...prev, [inv.id]: x }));
  }

  async function doSettle() {
    if (totals.s <= 0) return;
    if (glPay.blocked) { showToast('Pick a payment date within an open AP period.'); return; }
    const applications = Object.keys(sel).map((k) => ({ invoiceId: k, payNow: 0, fromAdvance: 0 }));
    let leftAdv = totals.a, leftCash = totals.c;
    for (const a of applications) {
      const need = sel[a.invoiceId];
      const fromAdv = Math.min(need, leftAdv); a.fromAdvance = round2(fromAdv); leftAdv = round2(leftAdv - fromAdv);
      const fromCash = Math.min(need - fromAdv, leftCash); a.payNow = round2(fromCash); leftCash = round2(leftCash - fromCash);
    }
    setSettling(true);
    let res;
    try {
      res = await api.post('/ap/settle', { supplier_id: cur.id, date: dt || TODAY, method: meth, bank_account_code: bankSel, applications });
    } catch (e) {
      showToast(e.message || 'Settle failed');
      return;
    } finally {
      setSettling(false);
    }
    if (!res.data.ok) { showToast(res.data.error || 'Settle failed'); return; }
    setSel({}); setUseAdv(false);
    await loadVendor(cur.id);
    showToast(`Settled ${money(totals.s)}: ${money(totals.a)} from advance and ${money(totals.c)} by ${meth.toLowerCase()}.`);
  }

  async function cancelInvoice(id) {
    const res = await api.post('/ap/cancel_invoice', { invoice_id: id });
    if (!res.data.ok) { showToast(res.data.error || 'Cancel failed'); return; }
    await loadVendor(cur.id);
    showToast(`Invoice ${res.data.invoiceNo} cancelled.`);
  }
  // ---------------- add invoice ----------------
  const ilTot = useMemo(() => round2(IL.reduce((s, x) => s + (parseFloat(x.n) > 0 ? parseFloat(x.n) : 0), 0)), [IL]);
  const advSel = useMemo(() => (nLink && cur ? cur.advances.find((x) => String(x.id) === String(nLink)) : null), [nLink, cur]);
  useEffect(() => {
    if (!advSel) { setNApply(''); setTouched(false); return; }
    if (!touched) { const x = Math.min(advSel.balance, ilTot); setNApply(x > 0 ? String(x) : ''); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [advSel, ilTot]);

  function updateIL(i, k, x) { setIL((prev) => prev.map((r, idx) => (idx === i ? { ...r, [k]: x } : r))); }
  function addIL() { setIL((prev) => [...prev, { a: coa.invoiceExpense[0]?.code || '', d: '', n: '' }]); }
  function removeIL(i) { setIL((prev) => prev.filter((_, idx) => idx !== i)); }

  function openAddBox(open) {
    setAddOpen(open); setNErr('');
    if (open) {
      setNDate(TODAY);
      const d = new Date(); d.setDate(d.getDate() + 30);
      setNDue(d.toISOString().slice(0, 10));
      setNNo('INV-' + Date.now().toString().slice(-6));
      setIL([{ a: coa.invoiceExpense[0]?.code || '', d: '', n: '' }]);
      setTouched(false); setNNote(''); setNLink('');
    }
  }

  async function saveInvoice() {
    const no = nNo.trim(), e = setNErr;
    let badIdx = null;
    IL.forEach((x, i) => { if (!(parseFloat(x.n) > 0) && badIdx === null) badIdx = i; });
    if (!cur) { e('Select a supplier.'); return; }
    if (glInv.blocked) { e('Pick an invoice date within an open AP period.'); return; }
    if (!no) { e('Enter an invoice number.'); return; }
    if (!nNote.trim()) { e('Enter a description.'); return; }
    if (!nDate || !nDue) { e('Set both the invoice date and the due date.'); return; }
    if (nDue < nDate) { e("The due date can't be before the invoice date."); return; }
    if (badIdx !== null) { e(`Line ${badIdx + 1} needs an amount greater than zero. Fill it in or remove the line.`); return; }

    // Editing: the advance that was linked at creation keeps its applied amount.
    if (editing?.type === 'INVOICE') {
      if (editing.applied > 0 && ilTot + 0.001 < editing.applied) {
        e(`Invoice total can't be less than the advance already applied (${money(editing.applied)}).`);
        return;
      }
      e('');
      const r = await api.post('/ap/update_invoice', {
        invoice_id: editing.id, invoice_date: nDate, due_date: nDue, note: nNote.trim(),
        lines: IL.map((x) => ({ account: x.a, desc: x.d, amount: x.n })),
      });
      if (!r.data.ok) { e(r.data.error || 'Update failed'); return; }
      const eno = editing.no;
      setEditing(null);
      openAddBox(false);
      await loadVendor(cur.id);
      showToast(`Invoice ${eno} updated.`);
      return;
    }

    const t = ilTot, a = advSel, ap = a ? round2(parseFloat(nApply) || 0) : 0;
    if (a && !(ap > 0)) { e(`Enter how much to apply from ${a.no}, or choose no advance link.`); return; }
    if (a && ap > Math.min(a.balance, t)) { e(`You can apply at most ${money(Math.min(a.balance, t))} from ${a.no} (${money(a.balance)} available, invoice total ${money(t)}).`); return; }
    e('');

    const res = await api.post('/ap/save_invoice', {
      supplier_id: cur.id, invoice_no: no, invoice_date: nDate, due_date: nDue, note: nNote.trim(),
      lines: IL.map((x) => ({ account: x.a, desc: x.d, amount: x.n })),
      link_advance_id: a ? a.id : '', apply_amount: a ? ap : 0,
    });
    if (!res.data.ok) { e(res.data.error || 'Failed to save invoice'); return; }
    openAddBox(false);
    await loadVendor(cur.id);
    showToast(`Invoice ${no} for ${money(t)} added` + (a ? ` and linked to ${a.no}: ${money(ap)} applied.` : '. Select it to pay.'));
  }

  // ---------------- edit (invoice / advance-only settlement) ----------------
  // used by the Edit button in the invoice table
  async function openEdit(l) {
    const isSettle = l.sourceType === 'PAYMENT' && Number(l.sourceId) === 0;
    const res = await api.get(isSettle ? `/ap/edit_data/SETTLEMENT/${l.journalId}` : `/ap/edit_data/${l.sourceType}/${l.sourceId}`);
    if (!res.ok || !res.data?.ok) { showToast(res.data?.error || 'This record cannot be edited'); return; }
    const d = res.data;
    if (d.type === 'SETTLEMENT') {
      setSettleEdit({ id: d.id, no: d.no, date: d.date, description: d.description, amount: Number(d.amount), err: '' });
      return;
    }
    if (d.type === 'INVOICE') {
      setEditing({ type: d.type, id: d.id, no: d.no, advNo: d.advNo || null, applied: Number(d.advanceApplied || 0) });
      setNErr('');
      setAddOpen(true);
      setNNo(d.no); setNDate(d.date); setNDue(d.due || d.date); setNNote(d.note || ''); setNLink(''); setTouched(false);
      setIL(d.lines.map((x) => ({ a: x.a, d: x.d || '', n: String(x.n) })));
      return;
    }
    showToast('This record cannot be edited here');
  }
  function cancelEdit() {
    setEditing(null); setAddOpen(false); setNErr('');
    setIL([{ a: coa.invoiceExpense[0]?.code || '', d: '', n: '' }]);
  }

  // ---------------- journal preview ----------------
  function invoiceJournalRows() {
    const rows = []; const t = ilTot;
    // While editing, the linked advance (if any) comes from the saved record, not from the form.
    const isEdit = editing?.type === 'INVOICE';
    const ap = isEdit ? Number(editing.applied || 0) : (parseFloat(nApply) || 0);
    const linkedNo = isEdit ? editing.advNo : nLink;
    IL.forEach((x) => { const n = parseFloat(x.n); if (n > 0 && x.a) rows.push({ label: `${x.a} · ${an(coa.invoiceExpense, x.a)}`, dr: n, cr: 0 }); });
    let total = t;
    if (t > 0) {
      rows.push({ label: '3020020000 · Accounts Payable - Trade', dr: 0, cr: t, isCredit: true });
      if (linkedNo && ap > 0) {
        total = t + ap;
        rows.push({ label: '3020020000 · Accounts Payable - Trade (advance applied)', dr: ap, cr: 0 });
        rows.push({ label: `${advCode} · Advances to Suppliers (${linkedNo})`, dr: 0, cr: ap, isCredit: true });
      }
    }
    return { rows, total };
  }

  async function saveSettleEdit() {
    const s = settleEdit;
    if (!s) return;
    if (!s.date) { setSettleEdit({ ...s, err: 'Select a date.' }); return; }
    const r = await api.post('/ap/update_settlement', { journal_id: s.id, date: s.date });
    if (!r.data.ok) { setSettleEdit({ ...s, err: r.data.error || 'Update failed' }); return; }
    setSettleEdit(null);
    await loadVendor(cur.id);
    showToast(`Settlement ${s.no} updated.`);
  }

  const onSaveInvoice = guard(saveInvoice);
  const onSaveSettleEdit = guard(saveSettleEdit);

  // no supplier at all: show the "add your first one" screen
  if (v.vendorsLoaded && !v.vendors.length) return <NoVendorView title={TITLE} subtitle={SUBTITLE} v={v} />;

  // the page stays on screen while a supplier is loading; only the list waits
  const data = cur || { name: '', invoices: [], advances: [], advanceBalance: 0 };
  const loading = !!venId && !cur && !v.venErr;
  const open = data.invoices.filter((i) => bal(i) > 0.001);
  const invJrn = invoiceJournalRows();

  return (
    <Page>
      <div className="mx-auto w-full max-w-6xl space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="mb-1 flex items-center gap-2 text-xs font-medium text-indigo-600">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
              Accounts Payable
            </div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900">{TITLE}</h2>
            <p className="mt-0.5 text-sm text-slate-500">{SUBTITLE}</p>
          </div>
          <PageGuideSheet guide={vendorPaymentsGuide} />
        </div>

        {/* Invoices */}
        <div className={card}>
          <SectionHead icon={Receipt} heading="Payable invoices" sub={data.name ? `${data.name}: select invoices and enter the amount to pay` : 'Select a supplier in Add payable invoice'}>
            <Button type="button" variant="outline" onClick={() => (editing ? cancelEdit() : openAddBox(!addOpen))}>Add payable invoice</Button>
          </SectionHead>
                {addOpen && (
                  <div id="invoice-form" className="border-b border-slate-100 bg-slate-50/40 p-6">
                    {editing?.type === 'INVOICE' && (
                      <div className="mb-[12px] text-[13px] font-medium text-apar-warn">Editing invoice {editing.no}</div>
                    )}
                    {editing?.type === 'INVOICE' && editing.advNo && (
                      <div className="mb-[12px] text-[13px] text-apar-mute">
                        Advance {editing.advNo} ({money(editing.applied)}) is linked to this invoice. The applied amount stays the same.
                      </div>
                    )}
                    <div className="mb-3 grid grid-cols-1 gap-3 md:grid-cols-4">
                      <div>
                        <label className={lbl}>Supplier</label>
                        <select className={inp} value={venId} disabled={!!editing} onChange={(e) => changeSupplier(e.target.value)}>
                          <option value="">Select supplier</option>
                          {v.vendors.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
                        </select>
                        {loading && <div className="mt-1 text-xs text-slate-400">Loading...</div>}
                      </div>
                      <div><label className={lbl}>Invoice number</label><input className={`${inp} ${MONO}`} value={nNo} disabled={!!editing} onChange={(e) => setNNo(e.target.value)} placeholder="INV-2100" /></div>
                      <div>
                        <label className={lbl}>Invoice date</label>
                        <input className={inp} type="date" value={glInv.draft} onChange={(e) => glInv.onInputChange(e.target.value)} />
                        <GlDateNote gl={glInv} date={nDate} />
                      </div>
                      <div><label className={lbl}>Due date</label><input className={inp} type="date" value={nDue} onChange={(e) => setNDue(e.target.value)} /></div>
                    </div>
                    <div className={ROW}>
                      <div><label className={lbl}>Description <span className="text-apar-err">*</span></label><input className={inp} required value={nNote} onChange={(e) => setNNote(e.target.value)} placeholder="e.g. October packaging supplies" /></div>
                    </div>
  
                    <div className={ADDBAR}>
                      <b className="text-[15px]">Invoice lines</b>
                      <Button type="button" variant="outline" size="sm" onClick={addIL}>Add line</Button>
                    </div>
                    <div className={S_TBLW}>
                      <table className={S_TABLE_SM}>
                        <thead>
                          <tr>
                            <th className={`${S_TH} w-[48%]`}>Account</th>
                            <th className={S_TH}>Description</th>
                            <th className={`${S_THN} w-[120px]`}>Amount</th>
                            <th className={`${S_TH} w-[36px]`}></th>
                          </tr>
                        </thead>
                        <tbody>
                          {IL.map((x, i) => (
                            <tr key={i}>
                              <td className={S_TD}><Select
                                  options={accountOptions}
                                  value={accountOptions.find((o) => o.value === x.a) || null}
                                  onChange={(o) => updateIL(i, 'a', o?.value || '')}
                                  placeholder="Search account..."
                                  isClearable
                                  isSearchable
                                  menuPortalTarget={document.body}
                                  styles={accountStyles}
                                /></td>
                              <td className={S_TD}><input className={inp} value={x.d} onChange={(e) => updateIL(i, 'd', e.target.value)} placeholder="Optional. Defaults to the description above" /></td>
                              <td className={S_TDN}><input className={`${inp} ${MONO} text-right`} type="number" min="0" step="0.01" value={x.n} onChange={(e) => updateIL(i, 'n', e.target.value)} placeholder="0.00" /></td>
                              <td className={S_TD}>{IL.length > 1 && <button type="button" className={LNX} onClick={() => removeIL(i)}>&times;</button>}</td>
                            </tr>
                          ))}
                        </tbody>
                        <tfoot>
                          <tr>
                            <td colSpan={2} className={S_TFN}>Invoice total</td>
                            <td className={`${S_TFN} ${MONO}`}>{money(ilTot)}</td>
                            <td></td>
                          </tr>
                        </tfoot>
                      </table>
                    </div>
  
                    <div className={`${ROW2} mt-[14px]`}>
                      <div>
                        <label className={lbl}>Link advance payment</label>
                        <select className={inp} value={nLink} onChange={(e) => { setNLink(e.target.value); setTouched(false); }} disabled={!!editing || !data.advances.some((a) => a.balance > 0)}>
                          <option value="">{data.advances.some((a) => a.balance > 0) ? 'No advance link' : 'No open advance for this supplier'}</option>
                          {data.advances.filter((a) => a.balance > 0).map((a) => <option key={a.id} value={a.id}>{a.no} · {money(a.balance)} available ({a.date})</option>)}
                        </select>
                      </div>
                      <div>
                        <label className={lbl}>Apply from advance</label>
                        <input className={`${inp} ${MONO}`} type="number" min="0" step="0.01" value={nApply} disabled={!advSel || !!editing} onChange={(e) => { setTouched(true); setNApply(e.target.value); }} placeholder="0.00" />
                      </div>
                    </div>
  
                    <h3 className={`${title} my-3`}>Journal entry preview</h3>
                    <div className={S_TBLW}>
                      <table className={S_TABLE_SM}>
                        <thead><tr><th className={S_TH}>Account</th><th className={S_THN}>Debit</th><th className={S_THN}>Credit</th></tr></thead>
                        <tbody>
                          {invJrn.rows.length ? invJrn.rows.map((r, i) => (
                            <tr key={i}>
                              <td className={r.isCredit ? S_TD_CR : S_TD}>{r.label}</td>
                              <td className={`${S_TDN} ${MONO}`}>{r.dr ? money(r.dr) : ''}</td>
                              <td className={`${S_TDN} ${MONO}`}>{r.cr ? money(r.cr) : ''}</td>
                            </tr>
                          )) : <tr><td colSpan={3} className={S_TD_EMPTY}>Add an amount to a line to see the entry.</td></tr>}
                          {invJrn.total > 0 && (
                            <tr className="font-bold">
                              <td className={S_TD}>Total</td>
                              <td className={`${S_TDN} ${MONO}`}>{money(invJrn.total)}</td>
                              <td className={`${S_TDN} ${MONO}`}>{money(invJrn.total)}</td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
  
                    <div className={ERR} role="alert">{nErr}</div>
                    <div className="flex gap-[10px]">
                      <Button type="button" className="text-white shadow-sm" disabled={saving || glInv.blocked} onClick={onSaveInvoice}>{editing?.type === 'INVOICE' ? 'Save changes' : 'Save invoice'}</Button>
                      <Button type="button" variant="outline" onClick={() => (editing ? cancelEdit() : openAddBox(false))}>Cancel</Button>
                    </div>
                  </div>
                )}
  
          <div className="p-6">
                <div className={S_TBLW}>
                  <table className={S_TABLE}>
                    <thead>
                      <tr>
                        <th className={S_TH}></th>
                        <th className={S_TH}>Invoice</th>
                        <th className={S_TH}>Due</th>
                        <th className={S_TH}>Status</th>
                        <th className={S_THN}>Balance</th>
                        <th className={S_THN}>Pay now</th>
                        <th className={S_TH}></th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.invoices.map((i) => {
                        const b = bal(i), st = status(i), on = sel[i.id] !== undefined;
                        const canCancel = Number(i.paid) <= 0.001;
                        return (
                          <tr key={i.id}>
                            <td className={S_TD}><input type="checkbox" disabled={b <= 0.001} checked={on} onChange={(e) => toggleInvoice(i, e.target.checked)} /></td>
                            <td className={S_TD}>
                              <span className={MONO}>{i.no}</span>
                              {i.note && <small className={`${NT} text-apar-mute`}>{i.note}</small>}
                              {i.links?.length > 0 && <small className={`${NT} text-apar-ok`}>Linked to {i.links.map((l) => `${l.advNo} (${money(l.amt)})`).join(', ')}</small>}
                            </td>
                            <td className={S_TD}>{i.due}</td>
                            <td className={S_TD}><span className={`${TAG} ${TAG_COLOR[st[1]]}`}>{st[0]}</span></td>
                            <td className={`${S_TDN} ${MONO}`}>{money(b)}</td>
                            <td className={S_TDN}>
                              <input className={`${cell} w-[104px] text-right ${MONO}`} type="number" min="0" max={b} step="0.01" disabled={!on} value={on ? sel[i.id] : ''} onChange={(e) => on && setInvoiceAmount(i, e.target.value)} />
                            </td>
                            <td className={S_TD}>
                              <div className="flex items-center justify-end gap-[8px]">
                                <AttachmentsButton entityType="AP_INVOICE" entityId={i.id} />
                                {canCancel && <button type="button" className="cursor-pointer text-sm font-medium text-indigo-600 hover:underline" onClick={() => openEdit({ sourceType: 'INVOICE', sourceId: i.id })}>Edit</button>}
                                {canCancel && <button type="button" className={XLINK} onClick={() => cancelInvoice(i.id)}>Cancel</button>}
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                      {!open.length && <tr><td colSpan={7} className={S_TD_EMPTY}>{loading ? 'Loading...' : v.venErr && venId ? v.venErr : cur ? 'All invoices for this supplier are paid.' : 'No supplier selected.'}</td></tr>}
                    </tbody>
                  </table>
                </div>
  
          </div>
        </div>

        {/* Payment */}
        <div className={card}>
          <SectionHead icon={Wallet} heading="Payment details" sub="Method, account and payment date" />
          <div className="grid grid-cols-1 gap-x-6 gap-y-5 p-6 md:grid-cols-3">
                <label htmlFor="useAdv" className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-700 md:col-span-3">
                  <input className="h-[17px] w-[17px] accent-indigo-600" type="checkbox" id="useAdv" checked={useAdv} disabled={data.advanceBalance <= 0} onChange={(e) => setUseAdv(e.target.checked)} />
                  <span>{data.advanceBalance > 0 ? `Apply advance balance (${money(data.advanceBalance)} available)` : 'No advance balance available'}</span>
                </label>
  
                                  <div>
                    <label className={lbl}>Method</label>
                    <select className={inp} value={meth} onChange={(e) => setMeth(e.target.value)}>{METHODS.map((m) => <option key={m}>{m}</option>)}</select>
                  </div>
                  <div>
                    <label className={lbl}>Paid from account</label>
                    <select className={inp} value={bankSel} onChange={(e) => setBankSel(e.target.value)}>
                      <option value="">Not needed if fully from advance</option>
                      {coa.bank.map((a) => <option key={a.code} value={a.code}>{a.code} · {a.name}</option>)}
                    </select>
                  </div>
                                  <div>
                    <label className={lbl}>Payment date</label>
                    <input className={inp} type="date" value={glPay.draft} onChange={(e) => glPay.onInputChange(e.target.value)} />
                    <GlDateNote gl={glPay} date={dt} />
                  </div>
  
          </div>
          <div className="ml-auto max-w-[380px] px-6 pb-6">
            <div className={LINE}><span>Selected invoices</span><span className={MONO}>{money(totals.s)}</span></div>
            <div className={LINE}><span>Advance applied</span><span className={`${MONO} text-emerald-600`}>-{money(totals.a)}</span></div>
            <div className={LINE_BIG}><span>Cash to pay</span><span className={MONO}>{money(totals.c)}</span></div>
          </div>
        </div>

        {/* Footer action bar */}
        <div className="sticky bottom-0 z-40 flex items-center justify-between border-t border-slate-200 bg-white/95 px-6 py-3.5 backdrop-blur">
          <span className="text-sm text-slate-500">Cash to pay: <b className="text-slate-900">{money(totals.c)}</b></span>
          <Button type="button" className="text-white shadow-sm" disabled={totals.s <= 0 || settling || glPay.blocked} onClick={doSettle}>
            {settling ? 'Settling...' : 'Settle selected invoices'}
          </Button>
        </div>
      </div>

      <Toast text={toast} />

      {settleEdit && (
        <div className="fixed inset-0 z-120 flex items-center justify-center bg-black/40 p-[16px]" onClick={(e) => e.target === e.currentTarget && setSettleEdit(null)}>
          <div className="max-h-[90vh] w-full max-w-[420px] overflow-auto rounded-xl border border-apar-line bg-apar-panel p-[20px]">
            <h2 className="apar-h2">Edit settlement <span className={MONO}>{settleEdit.no}</span></h2>
            <div className="mb-[12px] text-[13px] text-apar-mute">{settleEdit.description}</div>
            <div className={ROW2}>
              <div><label className="apar-label">Amount</label><div className={`rounded-[9px] border border-apar-line bg-apar-field px-[12px] py-[9px] ${MONO}`}>{money(settleEdit.amount)}</div></div>
              <div><label className="apar-label">Date</label><input className="apar-input" type="date" value={settleEdit.date} onChange={(e) => setSettleEdit({ ...settleEdit, date: e.target.value, err: '' })} /></div>
            </div>
            <div className="mb-[12px] text-[12.5px] text-apar-mute">Only the date can be changed for a settlement paid fully from an advance.</div>
            <div className={ERR} role="alert">{settleEdit.err}</div>
            <div className="flex gap-[10px]">
              <button type="button" className="apar-btn" disabled={saving} onClick={onSaveSettleEdit}>Save changes</button>
              <button type="button" className="apar-ghost" onClick={() => setSettleEdit(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

    </Page>
  );
}