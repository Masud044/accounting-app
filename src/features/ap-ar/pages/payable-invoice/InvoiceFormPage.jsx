// // import { useEffect, useMemo, useRef, useState } from 'react';
// // import { useLocation, useNavigate, useParams } from 'react-router-dom';
// // import Select from 'react-select';
// // import { ArrowLeft, Receipt, Wallet } from 'lucide-react';
// // import { Button } from '@/components/ui/button';
// // import { useValidatedGlDate } from '@/hooks/use-validated-gl-date';
// // import { api, money, round2 } from '../../api';
// // import {
// //   Page, GlDateNote, glRejectMsg, an, TODAY, METHODS, MONO, LNX, ERR, LINE, LINE_BIG, TAG, TAG_COLOR,
// // } from '../../components/vendor-payments/ui.jsx';
// // import { useVendorData } from '../../components/vendor-payments/useVendorData';
// // import { Toast } from '../../components/vendor-payments/VendorShell.jsx';
// // import {
// //   card, title, lbl, inp, cell, TBLW, TABLE, TH, THN, TD, TDN, TD_CR, TD_EMPTY, TFN, accountStyles,
// // } from './payableUi';

// // const LIST = '/dashboard/ap-ar/payable';

// // export function PayableInvoiceCreate() { return <InvoiceFormPage mode="create" />; }
// // export function PayableInvoiceEdit() { return <InvoiceFormPage mode="edit" />; }

// // function InvoiceFormPage({ mode }) {
// //   const isEdit = mode === 'edit';
// //   const { invoiceId } = useParams();
// //   const navigate = useNavigate();
// //   const location = useLocation();
// //   const v = useVendorData();
// //   const { coa, venId, cur, toast, showToast, saving, guard, bal, status } = v;

// //   const [nNo, setNNo] = useState('');
// //   const [nDate, setNDate] = useState(TODAY);
// //   const [nDue, setNDue] = useState('');
// //   const [nNote, setNNote] = useState('');
// //   const [IL, setIL] = useState([{ a: '', d: '', n: '' }]);
// //   const [nLink, setNLink] = useState('');
// //   const [nApply, setNApply] = useState('');
// //   const [touched, setTouched] = useState(false);
// //   const [err, setErr] = useState('');
// //   const [editing, setEditing] = useState(null);
// //   const [loadingEdit, setLoadingEdit] = useState(isEdit);
// //   const [editChecked, setEditChecked] = useState(!isEdit);

// //   const [savedNo, setSavedNo] = useState('');
// //   const saved = !!savedNo;
// //   const preselected = useRef(false);

// //   const [sel, setSel] = useState({});
// //   const [useAdv, setUseAdv] = useState(false);
// //   const [meth, setMeth] = useState('Bank transfer');
// //   const [bankSel, setBankSel] = useState('');
// //   const [dt, setDt] = useState(TODAY);
// //   const [settling, setSettling] = useState(false);

// //   const glInv = useValidatedGlDate('AP', nDate, setNDate, (info) => showToast(glRejectMsg(info)));
// //   const glPay = useValidatedGlDate('AP', dt, setDt, (info) => showToast(glRejectMsg(info)));
// //   const advCode = coa.advanceAccount?.code || '1020120000';
// //   const accountOptions = useMemo(
// //     () => coa.invoiceExpense.map((a) => ({ value: a.code, label: `${a.code} - ${a.name}` })),
// //     [coa],
// //   );

// //   // ---- init (create) ----
// //   useEffect(() => {
// //     if (isEdit) return;
// //     v.setVenId('');
// //     const d = new Date(); d.setDate(d.getDate() + 30);
// //     setNDue(d.toISOString().slice(0, 10));
// //     setNNo('INV-' + Date.now().toString().slice(-6));
// //   }, []); // eslint-disable-line react-hooks/exhaustive-deps

// //   useEffect(() => {
// //     if (!isEdit && coa.invoiceExpense.length && !IL[0].a) setIL([{ a: coa.invoiceExpense[0].code, d: '', n: '' }]);
// //   }, [coa]); // eslint-disable-line react-hooks/exhaustive-deps

// //   // ---- init (edit) ----
// //   useEffect(() => {
// //     if (!isEdit) return;
// //     (async () => {
// //       const res = await api.get(`/ap/edit_data/INVOICE/${invoiceId}`);
// //       if (!res.ok || !res.data?.ok) {
// //         showToast(res.data?.error || 'This invoice cannot be edited');
// //         navigate(LIST);
// //         return;
// //       }
// //       const d = res.data;
// //       const st = location.state || {};
// //       const supId = st.supplierId ?? d.supplierId ?? d.vendorId ?? d.supplier_id ?? '';
// //       const supName = st.supplierName || d.supplierName || d.vendorName || '';
// //       setEditing({
// //         id: d.id, no: d.no, advNo: d.advNo || null,
// //         applied: Number(d.advanceApplied || 0),
// //         supplierId: supId, supplierName: supName,
// //       });
// //       if (supId) v.setVenId(String(supId));
// //       setNNo(d.no); setNDate(d.date); setNDue(d.due || d.date); setNNote(d.note || '');
// //       setIL(d.lines.map((x) => ({ a: x.a, d: x.d || '', n: String(x.n) })));
// //       setLoadingEdit(false);
// //     })();
// //   }, [invoiceId]); // eslint-disable-line react-hooks/exhaustive-deps

// //   // edit allowed only until a payment is made
// //   useEffect(() => {
// //     if (!isEdit || !cur || editChecked) return;
// //     const inv = cur.invoices.find((i) => String(i.id) === String(invoiceId));
// //     if (inv && Number(inv.paid) > 0.001) {
// //       showToast('This invoice already has a payment, so it can no longer be edited.');
// //       navigate(LIST);
// //       return;
// //     }
// //     setEditChecked(true);
// //   }, [cur]); // eslint-disable-line react-hooks/exhaustive-deps

// //   const editSupplierName = editing?.supplierName || v.vendors.find((x) => String(x.id) === String(venId))?.name || cur?.name || '';

// //   // ---- totals / advance ----
// //   const ilTot = useMemo(() => round2(IL.reduce((s, x) => s + (parseFloat(x.n) > 0 ? parseFloat(x.n) : 0), 0)), [IL]);
// //   const advances = cur?.advances || [];
// //   const hasAdv = advances.some((a) => a.balance > 0);
// //   const advSel = useMemo(() => (nLink ? advances.find((x) => String(x.id) === String(nLink)) : null), [nLink, advances]);
// //   const supplierLoading = !!venId && !cur && !v.venErr;

// //   useEffect(() => { setNLink(''); setNApply(''); setTouched(false); }, [venId]);
// //   useEffect(() => {
// //     if (!advSel) { setNApply(''); setTouched(false); return; }
// //     if (!touched) { const x = Math.min(advSel.balance, ilTot); setNApply(x > 0 ? String(x) : ''); }
// //     // eslint-disable-next-line react-hooks/exhaustive-deps
// //   }, [advSel, ilTot]);

// //   const updateIL = (i, k, x) => setIL((p) => p.map((r, idx) => (idx === i ? { ...r, [k]: x } : r)));
// //   const addIL = () => setIL((p) => [...p, { a: coa.invoiceExpense[0]?.code || '', d: '', n: '' }]);
// //   const removeIL = (i) => setIL((p) => p.filter((_, idx) => idx !== i));

// //   // ---- journal preview ----
// //   function journalRows() {
// //     const rows = [];
// //     const ap = isEdit ? Number(editing?.applied || 0) : (parseFloat(nApply) || 0);
// //     const linkedNo = isEdit ? editing?.advNo : advSel?.no;
// //     IL.forEach((x) => {
// //       const n = parseFloat(x.n);
// //       if (n > 0 && x.a) rows.push({ label: `${x.a} · ${an(coa.invoiceExpense, x.a)}`, dr: n, cr: 0 });
// //     });
// //     let total = ilTot;
// //     if (ilTot > 0) {
// //       rows.push({ label: '3020020000 · Accounts Payable - Trade', dr: 0, cr: ilTot, isCredit: true });
// //       if (linkedNo && ap > 0) {
// //         total = ilTot + ap;
// //         rows.push({ label: '3020020000 · Accounts Payable - Trade (advance applied)', dr: ap, cr: 0 });
// //         rows.push({ label: `${advCode} · Advances to Suppliers (${linkedNo})`, dr: 0, cr: ap, isCredit: true });
// //       }
// //     }
// //     return { rows, total };
// //   }
// //   const jr = journalRows();

// //   // ---- save ----
// //   async function save() {
// //     const no = nNo.trim();
// //     let badIdx = null;
// //     IL.forEach((x, i) => { if (!(parseFloat(x.n) > 0) && badIdx === null) badIdx = i; });
// //     if (!isEdit && !cur) return setErr('Select a supplier.');
// //     if (glInv.blocked) return setErr('Pick an invoice date within an open AP period.');
// //     if (!no) return setErr('Enter an invoice number.');
// //     if (!nNote.trim()) return setErr('Enter a description.');
// //     if (!nDate || !nDue) return setErr('Set both the invoice date and the due date.');
// //     if (nDue < nDate) return setErr("The due date can't be before the invoice date.");
// //     if (badIdx !== null) return setErr(`Line ${badIdx + 1} needs an amount greater than zero. Fill it in or remove the line.`);
// //     const lines = IL.map((x) => ({ account: x.a, desc: x.d, amount: x.n }));

// //     if (isEdit) {
// //       if (editing.applied > 0 && ilTot + 0.001 < editing.applied)
// //         return setErr(`Invoice total can't be less than the advance already applied (${money(editing.applied)}).`);
// //       setErr('');
// //       const r = await api.post('/ap/update_invoice', {
// //         invoice_id: editing.id, invoice_date: nDate, due_date: nDue, note: nNote.trim(), lines,
// //       });
// //       if (!r.data.ok) return setErr(r.data.error || 'Update failed');
// //       showToast(`Invoice ${editing.no} updated.`);
// //       navigate(LIST);
// //       return;
// //     }

// //     const a = advSel, ap = a ? round2(parseFloat(nApply) || 0) : 0;
// //     if (a && !(ap > 0)) return setErr(`Enter how much to apply from ${a.no}, or choose no advance link.`);
// //     if (a && ap > Math.min(a.balance, ilTot))
// //       return setErr(`You can apply at most ${money(Math.min(a.balance, ilTot))} from ${a.no}.`);
// //     setErr('');
// //     const res = await api.post('/ap/save_invoice', {
// //       supplier_id: cur.id, invoice_no: no, invoice_date: nDate, due_date: nDue, note: nNote.trim(), lines,
// //       link_advance_id: a ? a.id : '', apply_amount: a ? ap : 0,
// //     });
// //     if (!res.data.ok) return setErr(res.data.error || 'Failed to save invoice');
// //     preselected.current = false;
// //     setSavedNo(no);
// //     await v.loadVendor(cur.id);
// //     showToast(`Invoice ${no} for ${money(ilTot)} saved. You can pay it below.`);
// //   }
// //   const onSave = guard(save);

// //   // ---- settle ----
// //   useEffect(() => {
// //     if (!saved || !cur || preselected.current) return;
// //     const inv = cur.invoices.find((i) => i.no === savedNo);
// //     if (inv && bal(inv) > 0.001) setSel({ [inv.id]: bal(inv) });
// //     preselected.current = true;
// //   }, [saved, cur, savedNo]); // eslint-disable-line react-hooks/exhaustive-deps

// //   const openInvoices = useMemo(() => (cur ? cur.invoices.filter((i) => bal(i) > 0.001) : []), [cur]); // eslint-disable-line react-hooks/exhaustive-deps
// //   const totals = useMemo(() => {
// //     let s = 0; Object.values(sel).forEach((x) => (s += x)); s = round2(s);
// //     const a = useAdv && cur ? Math.min(cur.advanceBalance, s) : 0;
// //     return { s, a, c: round2(s - a) };
// //   }, [sel, useAdv, cur]);

// //   function toggle(inv, checked) {
// //     setSel((p) => { const n = { ...p }; if (checked) n[inv.id] = bal(inv); else delete n[inv.id]; return n; });
// //   }
// //   function setAmt(inv, raw) {
// //     let x = parseFloat(raw);
// //     if (!(x > 0)) x = bal(inv);
// //     setSel((p) => ({ ...p, [inv.id]: Math.min(x, bal(inv)) }));
// //   }

// //   async function doSettle() {
// //     if (totals.s <= 0 || !cur) return;
// //     if (glPay.blocked) return showToast('Pick a payment date within an open AP period.');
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
// //     } catch (e) { showToast(e.message || 'Settle failed'); return; } finally { setSettling(false); }
// //     if (!res.data.ok) return showToast(res.data.error || 'Settle failed');
// //     showToast(`Settled ${money(totals.s)}: ${money(totals.a)} from advance and ${money(totals.c)} by ${meth.toLowerCase()}.`);
// //     navigate(LIST);
// //   }
// //   const onSettle = guard(doSettle);

// //   const pageLoading = loadingEdit || (isEdit && !editChecked);

// //   return (
// //     <Page>
// //       <div className="mx-auto w-full max-w-6xl space-y-6">
// //         <div className="flex flex-wrap items-end justify-between gap-3">
// //           <div>
// //             <div className="mb-1 flex items-center gap-2 text-xs font-medium text-indigo-600">
// //               <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" /> Accounts Payable
// //             </div>
// //             <h2 className="text-xl font-bold tracking-tight text-slate-900">
// //               {isEdit ? `Edit Payable Invoice${editing ? ` · ${editing.no}` : ''}` : 'Create Payable Invoice'}
// //             </h2>
// //             <p className="mt-0.5 text-sm text-slate-500">
// //               {isEdit ? 'Edit is allowed until a payment is made on this invoice.' : 'Record a new supplier invoice, then pay it.'}
// //             </p>
// //           </div>
// //           <Button type="button" variant="outline" onClick={() => navigate(LIST)}>
// //             <ArrowLeft size={16} className="mr-1.5" /> Back
// //           </Button>
// //         </div>

// //         {pageLoading ? (
// //           <div className={`${card} p-10 text-center text-sm text-slate-400`}>Loading…</div>
// //         ) : (
// //           <>
// //             <fieldset disabled={saved} className="m-0 min-w-0 space-y-6 border-0 p-0">
// //               {/* Details */}
// //               <div className={card}>
// //                 <div className="flex items-center gap-3 border-b border-slate-100 px-6 py-4">
// //                   <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600"><Receipt size={16} /></div>
// //                   <div>
// //                     <h3 className={title}>Invoice details</h3>
// //                     <p className="mt-1 text-xs text-slate-400">Supplier, references and dates</p>
// //                   </div>
// //                 </div>
// //                 <div className="grid grid-cols-1 gap-x-6 gap-y-5 p-6 md:grid-cols-4">
// //                   <div>
// //                     <label className={lbl}>Supplier <span className="text-red-500">*</span></label>
// //                     {isEdit ? (
// //                       <input className={inp} value={editSupplierName || '—'} disabled readOnly />
// //                     ) : (
// //                       <select className={inp} value={venId} onChange={(e) => v.setVenId(e.target.value)}>
// //                         <option value="">{v.vendorsLoaded ? 'Select supplier' : 'Loading suppliers…'}</option>
// //                         {v.vendors.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
// //                       </select>
// //                     )}
// //                     {supplierLoading && !isEdit && <div className="mt-1 text-xs text-slate-400">Loading supplier…</div>}
// //                   </div>
// //                   <div>
// //                     <label className={lbl}>Invoice number</label>
// //                     <input className={`${inp} ${MONO}`} value={nNo} disabled={isEdit} onChange={(e) => setNNo(e.target.value)} />
// //                   </div>
// //                   <div>
// //                     <label className={lbl}>Invoice date</label>
// //                     <input className={inp} type="date" value={glInv.draft} onChange={(e) => glInv.onInputChange(e.target.value)} />
// //                     <GlDateNote gl={glInv} date={nDate} />
// //                   </div>
// //                   <div>
// //                     <label className={lbl}>Due date</label>
// //                     <input className={inp} type="date" value={nDue} onChange={(e) => setNDue(e.target.value)} />
// //                   </div>
// //                   <div className="md:col-span-4">
// //                     <label className={lbl}>Description <span className="text-red-500">*</span></label>
// //                     <input className={inp} value={nNote} onChange={(e) => setNNote(e.target.value)} placeholder="e.g. October packaging supplies" />
// //                   </div>
// //                 </div>
// //               </div>

// //               {/* Lines */}
// //               <div className={card}>
// //                 <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
// //                   <h3 className={title}>Invoice lines</h3>
// //                   <Button type="button" variant="outline" size="sm" onClick={addIL}>Add line</Button>
// //                 </div>
// //                 <div className="p-6">
// //                   <div className={TBLW}>
// //                     <table className={TABLE}>
// //                       <thead>
// //                         <tr>
// //                           <th className={`${TH} w-[48%]`}>Account</th>
// //                           <th className={TH}>Description</th>
// //                           <th className={`${THN} w-[130px]`}>Amount</th>
// //                           <th className={`${TH} w-[36px]`} />
// //                         </tr>
// //                       </thead>
// //                       <tbody>
// //                         {IL.map((x, i) => (
// //                           <tr key={i}>
// //                             <td className={TD}>
// //                               <Select
// //                                 options={accountOptions}
// //                                 value={accountOptions.find((o) => o.value === x.a) || null}
// //                                 onChange={(o) => updateIL(i, 'a', o?.value || '')}
// //                                 placeholder={accountOptions.length ? 'Search account...' : 'Loading accounts…'}
// //                                 isLoading={!accountOptions.length}
// //                                 isDisabled={saved}
// //                                 isClearable isSearchable
// //                                 menuPortalTarget={document.body}
// //                                 styles={accountStyles}
// //                               />
// //                             </td>
// //                             <td className={TD}><input className={inp} value={x.d} onChange={(e) => updateIL(i, 'd', e.target.value)} placeholder="Optional. Defaults to the description above" /></td>
// //                             <td className={TDN}><input className={`${inp} ${MONO} text-right`} type="number" min="0" step="0.01" value={x.n} onChange={(e) => updateIL(i, 'n', e.target.value)} placeholder="0.00" /></td>
// //                             <td className={TD}>{IL.length > 1 && <button type="button" className={LNX} onClick={() => removeIL(i)}>&times;</button>}</td>
// //                           </tr>
// //                         ))}
// //                       </tbody>
// //                       <tfoot>
// //                         <tr>
// //                           <td colSpan={2} className={TFN}>Invoice total</td>
// //                           <td className={`${TFN} ${MONO}`}>{money(ilTot)}</td>
// //                           <td />
// //                         </tr>
// //                       </tfoot>
// //                     </table>
// //                   </div>

// //                   <div className="grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2">
// //                     <div>
// //                       <label className={lbl}>Link advance payment</label>
// //                       <select
// //                         className={inp} value={nLink}
// //                         onChange={(e) => { setNLink(e.target.value); setTouched(false); }}
// //                         disabled={isEdit || supplierLoading || !hasAdv}
// //                       >
// //                         <option value="">
// //                           {isEdit && editing?.advNo ? `Linked: ${editing.advNo} (${money(editing.applied)})`
// //                             : isEdit ? 'No advance linked'
// //                             : !venId ? 'Select a supplier first'
// //                             : supplierLoading ? 'Loading advances…'
// //                             : hasAdv ? 'No advance link' : 'No open advance for this supplier'}
// //                         </option>
// //                         {advances.filter((a) => a.balance > 0).map((a) => (
// //                           <option key={a.id} value={a.id}>{a.no} · {money(a.balance)} available ({a.date})</option>
// //                         ))}
// //                       </select>
// //                     </div>
// //                     <div>
// //                       <label className={lbl}>Apply from advance</label>
// //                       <input className={`${inp} ${MONO}`} type="number" min="0" step="0.01"
// //                         value={isEdit ? (editing?.applied || '') : nApply} disabled={!advSel || isEdit}
// //                         onChange={(e) => { setTouched(true); setNApply(e.target.value); }} placeholder="0.00" />
// //                     </div>
// //                   </div>
// //                 </div>
// //               </div>

// //               {/* Journal preview */}
// //               <div className={card}>
// //                 <div className="border-b border-slate-100 px-6 py-4"><h3 className={title}>Journal entry preview</h3></div>
// //                 <div className="p-6">
// //                   <div className={TBLW}>
// //                     <table className={TABLE}>
// //                       <thead><tr><th className={TH}>Account</th><th className={THN}>Debit</th><th className={THN}>Credit</th></tr></thead>
// //                       <tbody>
// //                         {jr.rows.length ? jr.rows.map((r, i) => (
// //                           <tr key={i}>
// //                             <td className={r.isCredit ? TD_CR : TD}>{r.label}</td>
// //                             <td className={`${TDN} ${MONO}`}>{r.dr ? money(r.dr) : ''}</td>
// //                             <td className={`${TDN} ${MONO}`}>{r.cr ? money(r.cr) : ''}</td>
// //                           </tr>
// //                         )) : <tr><td colSpan={3} className={TD_EMPTY}>Add an amount to a line to see the entry.</td></tr>}
// //                         {jr.total > 0 && (
// //                           <tr className="font-bold">
// //                             <td className={TD}>Total</td>
// //                             <td className={`${TDN} ${MONO}`}>{money(jr.total)}</td>
// //                             <td className={`${TDN} ${MONO}`}>{money(jr.total)}</td>
// //                           </tr>
// //                         )}
// //                       </tbody>
// //                     </table>
// //                   </div>
// //                   <div className={ERR} role="alert">{err}</div>
// //                 </div>
// //               </div>
// //             </fieldset>

// //             {/* Save / Cancel — comes right after the form, BEFORE Payment details */}
// //             <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white px-6 py-4">
// //               <span className="text-sm text-slate-500">
// //                 {saved ? <>Invoice <b className="text-slate-900">{savedNo}</b> saved.</> : <>Invoice total: <b className="text-slate-900">{money(ilTot)}</b></>}
// //               </span>
// //               <div className="flex gap-3">
// //                 {saved ? (
// //                   <Button type="button" variant="outline" onClick={() => navigate(LIST)}>Back to list</Button>
// //                 ) : (
// //                   <>
// //                     <Button type="button" variant="outline" onClick={() => navigate(LIST)} disabled={saving}>Cancel</Button>
// //                     <Button type="button" className="text-white shadow-sm" disabled={saving || glInv.blocked} onClick={onSave}>
// //                       {saving ? 'Saving…' : isEdit ? 'Update invoice' : 'Save invoice'}
// //                     </Button>
// //                   </>
// //                 )}
// //               </div>
// //             </div>

// //             {/* Payment details — after the Save button; active once the invoice is saved */}
// //             {!isEdit && (
// //               <div className={card}>
// //                 <div className="flex items-center gap-3 border-b border-slate-100 px-6 py-4">
// //                   <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600"><Wallet size={16} /></div>
// //                   <div>
// //                     <h3 className={title}>Payment details</h3>
// //                     <p className="mt-1 text-xs text-slate-400">
// //                       {saved ? (cur ? `Paying ${cur.name}` : 'Loading…') : 'Save the invoice first, then pay it here'}
// //                     </p>
// //                   </div>
// //                 </div>

// //                 <fieldset disabled={!saved} className="m-0 min-w-0 border-0 p-6">
// //                   <div className={TBLW}>
// //                     <table className={TABLE}>
// //                       <thead>
// //                         <tr>
// //                           <th className={TH} />
// //                           <th className={TH}>Invoice</th>
// //                           <th className={TH}>Due</th>
// //                           <th className={TH}>Status</th>
// //                           <th className={THN}>Balance</th>
// //                           <th className={THN}>Pay now</th>
// //                         </tr>
// //                       </thead>
// //                       <tbody>
// //                         {openInvoices.map((i) => {
// //                           const st = status(i), on = sel[i.id] !== undefined, b = bal(i);
// //                           return (
// //                             <tr key={i.id}>
// //                               <td className={TD}><input type="checkbox" checked={on} onChange={(e) => toggle(i, e.target.checked)} /></td>
// //                               <td className={`${TD} ${MONO}`}>{i.no}</td>
// //                               <td className={TD}>{i.due}</td>
// //                               <td className={TD}><span className={`${TAG} ${TAG_COLOR[st[1]]}`}>{st[0]}</span></td>
// //                               <td className={`${TDN} ${MONO}`}>{money(b)}</td>
// //                               <td className={TDN}>
// //                                 <input className={`${cell} w-[104px] text-right ${MONO}`} type="number" min="0" max={b} step="0.01" disabled={!on}
// //                                   value={on ? sel[i.id] : ''} onChange={(e) => on && setAmt(i, e.target.value)} />
// //                               </td>
// //                             </tr>
// //                           );
// //                         })}
// //                         {!openInvoices.length && (
// //                           <tr><td colSpan={6} className={TD_EMPTY}>
// //                             {saved ? (cur ? 'No unpaid invoices.' : 'Loading…') : 'The saved invoice will appear here for payment.'}
// //                           </td></tr>
// //                         )}
// //                       </tbody>
// //                     </table>
// //                   </div>

// //                   <div className="grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-3">
// //                     <label htmlFor="useAdv" className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-700 md:col-span-3">
// //                       <input id="useAdv" type="checkbox" className="h-[17px] w-[17px] accent-indigo-600" checked={useAdv}
// //                         disabled={!cur || cur.advanceBalance <= 0} onChange={(e) => setUseAdv(e.target.checked)} />
// //                       <span>{cur && cur.advanceBalance > 0 ? `Apply advance balance (${money(cur.advanceBalance)} available)` : 'No advance balance available'}</span>
// //                     </label>
// //                     <div>
// //                       <label className={lbl}>Method</label>
// //                       <select className={inp} value={meth} onChange={(e) => setMeth(e.target.value)}>{METHODS.map((m) => <option key={m}>{m}</option>)}</select>
// //                     </div>
// //                     <div>
// //                       <label className={lbl}>Paid from account</label>
// //                       <select className={inp} value={bankSel} onChange={(e) => setBankSel(e.target.value)}>
// //                         <option value="">Not needed if fully from advance</option>
// //                         {coa.bank.map((a) => <option key={a.code} value={a.code}>{a.code} · {a.name}</option>)}
// //                       </select>
// //                     </div>
// //                     <div>
// //                       <label className={lbl}>Payment date</label>
// //                       <input className={inp} type="date" value={glPay.draft} onChange={(e) => glPay.onInputChange(e.target.value)} />
// //                       <GlDateNote gl={glPay} date={dt} />
// //                     </div>
// //                   </div>
// //                 </fieldset>

// //                 <div className="ml-auto max-w-[380px] px-6 pb-4">
// //                   <div className={LINE}><span>Selected invoices</span><span className={MONO}>{money(totals.s)}</span></div>
// //                   <div className={LINE}><span>Advance applied</span><span className={`${MONO} text-emerald-600`}>-{money(totals.a)}</span></div>
// //                   <div className={LINE_BIG}><span>Cash to pay</span><span className={MONO}>{money(totals.c)}</span></div>
// //                 </div>
// //                 <div className="flex justify-end gap-3 border-t border-slate-100 px-6 py-4">
// //                   <Button type="button" className="text-white shadow-sm"
// //                     disabled={!saved || totals.s <= 0 || settling || saving || glPay.blocked} onClick={onSettle}>
// //                     {settling ? 'Settling…' : 'Settle selected invoices'}
// //                   </Button>
// //                 </div>
// //               </div>
// //             )}
// //           </>
// //         )}
// //       </div>
// //       <Toast text={toast} />
// //     </Page>
// //   );
// // }

// import { useEffect, useMemo, useRef, useState } from 'react';
// import { useLocation, useNavigate, useParams } from 'react-router-dom';
// import Select from 'react-select';
// import { ArrowLeft, Receipt, Wallet } from 'lucide-react';
// import { Button } from '@/components/ui/button';
// import { useValidatedGlDate } from '@/hooks/use-validated-gl-date';
// import { api, money, round2 } from '../../api';
// import {
//   Page, GlDateNote, glRejectMsg, an, TODAY, METHODS, MONO, LNX, ERR, LINE, LINE_BIG, TAG, TAG_COLOR,
// } from '../../components/vendor-payments/ui.jsx';
// import { useVendorData } from '../../components/vendor-payments/useVendorData';
// import { Toast } from '../../components/vendor-payments/VendorShell.jsx';
// import {
//   card, title, lbl, inp, cell, TBLW, TABLE, TH, THN, TD, TDN, TD_CR, TD_EMPTY, TFN, accountStyles,
// } from './payableUi';

// const LIST = '/dashboard/ap-ar/payable';

// export function PayableInvoiceCreate() { return <InvoiceFormPage mode="create" />; }
// export function PayableInvoiceEdit() { return <InvoiceFormPage mode="edit" />; }

// function InvoiceFormPage({ mode }) {
//   const isEdit = mode === 'edit';
//   const { invoiceId } = useParams();
//   const navigate = useNavigate();
//   const location = useLocation();
//   const v = useVendorData();
//   const { coa, venId, cur, toast, showToast, saving, guard, bal, status } = v;

//   const [nNo, setNNo] = useState('');
//   const [nDate, setNDate] = useState(TODAY);
//   const [nDue, setNDue] = useState('');
//   const [nNote, setNNote] = useState('');
//   const [IL, setIL] = useState([{ a: '', d: '', n: '' }]);
//   const [nLink, setNLink] = useState('');
//   const [nApply, setNApply] = useState('');
//   const [touched, setTouched] = useState(false);
//   const [err, setErr] = useState('');
//   const [editing, setEditing] = useState(null);
//   const [loadingEdit, setLoadingEdit] = useState(isEdit);
//   const [editChecked, setEditChecked] = useState(!isEdit);

//   const [savedNo, setSavedNo] = useState('');
//   const saved = !!savedNo;
//   const preselected = useRef(false);

//   const [sel, setSel] = useState({});
//   const [useAdv, setUseAdv] = useState(false);
//   const [meth, setMeth] = useState('Bank transfer');
//   const [bankSel, setBankSel] = useState('');
//   const [dt, setDt] = useState(TODAY);
//   const [settling, setSettling] = useState(false);

//   const glInv = useValidatedGlDate('AP', nDate, setNDate, (info) => showToast(glRejectMsg(info)));
//   const glPay = useValidatedGlDate('AP', dt, setDt, (info) => showToast(glRejectMsg(info)));
//   const advCode = coa.advanceAccount?.code || '1020120000';
//   const accountOptions = useMemo(
//     () => coa.invoiceExpense.map((a) => ({ value: a.code, label: `${a.code} - ${a.name}` })),
//     [coa],
//   );

//   // ---- init (create) ----
//   useEffect(() => {
//     if (isEdit) return;
//     v.setVenId('');
//     const d = new Date(); d.setDate(d.getDate() + 30);
//     setNDue(d.toISOString().slice(0, 10));
//     setNNo('INV-' + Date.now().toString().slice(-6));
//   }, []); // eslint-disable-line react-hooks/exhaustive-deps

//   useEffect(() => {
//     if (!isEdit && coa.invoiceExpense.length && !IL[0].a) setIL([{ a: coa.invoiceExpense[0].code, d: '', n: '' }]);
//   }, [coa]); // eslint-disable-line react-hooks/exhaustive-deps

//   // ---- init (edit) ----
//   useEffect(() => {
//     if (!isEdit) return;
//     (async () => {
//       const res = await api.get(`/ap/edit_data/INVOICE/${invoiceId}`);
//       if (!res.ok || !res.data?.ok) {
//         showToast(res.data?.error || 'This invoice cannot be edited');
//         navigate(LIST);
//         return;
//       }
//       const d = res.data;
//       const st = location.state || {};
//       const supId = st.supplierId ?? d.supplierId ?? d.vendorId ?? d.supplier_id ?? '';
//       const supName = st.supplierName || d.supplierName || d.vendorName || '';
//       setEditing({
//         id: d.id, no: d.no, advNo: d.advNo || null,
//         applied: Number(d.advanceApplied || 0),
//         supplierId: supId, supplierName: supName,
//       });
//       if (supId) v.setVenId(String(supId));
//       setNNo(d.no); setNDate(d.date); setNDue(d.due || d.date); setNNote(d.note || '');
//       setIL(d.lines.map((x) => ({ a: x.a, d: x.d || '', n: String(x.n) })));
//       setLoadingEdit(false);
//     })();
//   }, [invoiceId]); // eslint-disable-line react-hooks/exhaustive-deps

//   // edit allowed only until a payment is made
//   useEffect(() => {
//     if (!isEdit || !cur || editChecked) return;
//     const inv = cur.invoices.find((i) => String(i.id) === String(invoiceId));
//     if (inv && Number(inv.paid) > 0.001) {
//       showToast('This invoice already has a payment, so it can no longer be edited.');
//       navigate(LIST);
//       return;
//     }
//     setEditChecked(true);
//   }, [cur]); // eslint-disable-line react-hooks/exhaustive-deps

//   const editSupplierName = editing?.supplierName || v.vendors.find((x) => String(x.id) === String(venId))?.name || cur?.name || '';

//   // ---- totals / advance ----
//   const ilTot = useMemo(() => round2(IL.reduce((s, x) => s + (parseFloat(x.n) > 0 ? parseFloat(x.n) : 0), 0)), [IL]);
//   const advances = cur?.advances || [];
//   const hasAdv = advances.some((a) => a.balance > 0);
//   const advSel = useMemo(() => (nLink ? advances.find((x) => String(x.id) === String(nLink)) : null), [nLink, advances]);
//   const supplierLoading = !!venId && !cur && !v.venErr;

//   useEffect(() => { setNLink(''); setNApply(''); setTouched(false); }, [venId]);
//   useEffect(() => {
//     if (!advSel) { setNApply(''); setTouched(false); return; }
//     if (!touched) { const x = Math.min(advSel.balance, ilTot); setNApply(x > 0 ? String(x) : ''); }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [advSel, ilTot]);

//   const updateIL = (i, k, x) => setIL((p) => p.map((r, idx) => (idx === i ? { ...r, [k]: x } : r)));
//   const addIL = () => setIL((p) => [...p, { a: coa.invoiceExpense[0]?.code || '', d: '', n: '' }]);
//   const removeIL = (i) => setIL((p) => p.filter((_, idx) => idx !== i));

//   // ---- journal preview ----
//   function journalRows() {
//     const rows = [];
//     const ap = isEdit ? Number(editing?.applied || 0) : (parseFloat(nApply) || 0);
//     const linkedNo = isEdit ? editing?.advNo : advSel?.no;
//     IL.forEach((x) => {
//       const n = parseFloat(x.n);
//       if (n > 0 && x.a) rows.push({ label: `${x.a} · ${an(coa.invoiceExpense, x.a)}`, dr: n, cr: 0 });
//     });
//     let total = ilTot;
//     if (ilTot > 0) {
//       rows.push({ label: '3020020000 · Accounts Payable - Trade', dr: 0, cr: ilTot, isCredit: true });
//       if (linkedNo && ap > 0) {
//         total = ilTot + ap;
//         rows.push({ label: '3020020000 · Accounts Payable - Trade (advance applied)', dr: ap, cr: 0 });
//         rows.push({ label: `${advCode} · Advances to Suppliers (${linkedNo})`, dr: 0, cr: ap, isCredit: true });
//       }
//     }
//     return { rows, total };
//   }
//   const jr = journalRows();

//   // ---- save ----
//   async function save() {
//     const no = nNo.trim();
//     let badIdx = null;
//     IL.forEach((x, i) => { if (!(parseFloat(x.n) > 0) && badIdx === null) badIdx = i; });
//     if (!isEdit && !cur) return setErr('Select a supplier.');
//     if (glInv.blocked) return setErr('Pick an invoice date within an open AP period.');
//     if (!no) return setErr('Enter an invoice number.');
//     if (!nNote.trim()) return setErr('Enter a description.');
//     if (!nDate || !nDue) return setErr('Set both the invoice date and the due date.');
//     if (nDue < nDate) return setErr("The due date can't be before the invoice date.");
//     if (badIdx !== null) return setErr(`Line ${badIdx + 1} needs an amount greater than zero. Fill it in or remove the line.`);
//     const lines = IL.map((x) => ({ account: x.a, desc: x.d, amount: x.n }));

//     if (isEdit) {
//       if (editing.applied > 0 && ilTot + 0.001 < editing.applied)
//         return setErr(`Invoice total can't be less than the advance already applied (${money(editing.applied)}).`);
//       setErr('');
//       const r = await api.post('/ap/update_invoice', {
//         invoice_id: editing.id, invoice_date: nDate, due_date: nDue, note: nNote.trim(), lines,
//       });
//       if (!r.data.ok) return setErr(r.data.error || 'Update failed');
//       showToast(`Invoice ${editing.no} updated.`);
//       navigate(LIST);
//       return;
//     }

//     const a = advSel, ap = a ? round2(parseFloat(nApply) || 0) : 0;
//     if (a && !(ap > 0)) return setErr(`Enter how much to apply from ${a.no}, or choose no advance link.`);
//     if (a && ap > Math.min(a.balance, ilTot))
//       return setErr(`You can apply at most ${money(Math.min(a.balance, ilTot))} from ${a.no}.`);
//     setErr('');
//     const res = await api.post('/ap/save_invoice', {
//       supplier_id: cur.id, invoice_no: no, invoice_date: nDate, due_date: nDue, note: nNote.trim(), lines,
//       link_advance_id: a ? a.id : '', apply_amount: a ? ap : 0,
//     });
//     if (!res.data.ok) return setErr(res.data.error || 'Failed to save invoice');
//     preselected.current = false;
//     setSavedNo(no);
//     await v.loadVendor(cur.id);
//     showToast(`Invoice ${no} for ${money(ilTot)} saved. You can pay it below, or come back later from the list.`);
//   }
//   const onSave = guard(save);

//   // ---- settle ----
//   // create: preselect the invoice just saved; edit: preselect the invoice being edited
//   useEffect(() => {
//     if (!cur || preselected.current) return;
//     const inv = isEdit
//       ? cur.invoices.find((i) => String(i.id) === String(invoiceId))
//       : saved ? cur.invoices.find((i) => i.no === savedNo) : null;
//     if (!inv) return;
//     if (bal(inv) > 0.001) setSel({ [inv.id]: bal(inv) });
//     preselected.current = true;
//   }, [saved, cur, savedNo, isEdit, invoiceId]); // eslint-disable-line react-hooks/exhaustive-deps

//   const openInvoices = useMemo(() => (cur ? cur.invoices.filter((i) => bal(i) > 0.001) : []), [cur]); // eslint-disable-line react-hooks/exhaustive-deps
//   const totals = useMemo(() => {
//     let s = 0; Object.values(sel).forEach((x) => (s += x)); s = round2(s);
//     const a = useAdv && cur ? Math.min(cur.advanceBalance, s) : 0;
//     return { s, a, c: round2(s - a) };
//   }, [sel, useAdv, cur]);

//   function toggle(inv, checked) {
//     setSel((p) => { const n = { ...p }; if (checked) n[inv.id] = bal(inv); else delete n[inv.id]; return n; });
//   }
//   function setAmt(inv, raw) {
//     let x = parseFloat(raw);
//     if (!(x > 0)) x = bal(inv);
//     setSel((p) => ({ ...p, [inv.id]: Math.min(x, bal(inv)) }));
//   }

//   async function doSettle() {
//     if (totals.s <= 0 || !cur) return;
//     if (glPay.blocked) return showToast('Pick a payment date within an open AP period.');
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
//     } catch (e) { showToast(e.message || 'Settle failed'); return; } finally { setSettling(false); }
//     if (!res.data.ok) return showToast(res.data.error || 'Settle failed');
//     showToast(`Settled ${money(totals.s)}: ${money(totals.a)} from advance and ${money(totals.c)} by ${meth.toLowerCase()}.`);
//     navigate(LIST);
//   }
//   const onSettle = guard(doSettle);

//   const pageLoading = loadingEdit || (isEdit && !editChecked);
//   const canPay = isEdit ? !!cur : saved;

//   return (
//     <Page>
//       <div className="mx-auto w-full max-w-6xl space-y-6">
//         <div className="flex flex-wrap items-end justify-between gap-3">
//           <div>
//             <div className="mb-1 flex items-center gap-2 text-xs font-medium text-indigo-600">
//               <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" /> Accounts Payable
//             </div>
//             <h2 className="text-xl font-bold tracking-tight text-slate-900">
//               {isEdit ? `Edit Payable Invoice${editing ? ` · ${editing.no}` : ''}` : 'Create Payable Invoice'}
//             </h2>
//             <p className="mt-0.5 text-sm text-slate-500">
//               {isEdit ? 'Edit the invoice, or pay it from Payment details below. Editing stops once a payment is made.' : 'Record a new supplier invoice, then pay it now or later.'}
//             </p>
//           </div>
//           <Button type="button" variant="outline" onClick={() => navigate(LIST)}>
//             <ArrowLeft size={16} className="mr-1.5" /> Back
//           </Button>
//         </div>

//         {pageLoading ? (
//           <div className={`${card} p-10 text-center text-sm text-slate-400`}>Loading…</div>
//         ) : (
//           <>
//             <fieldset disabled={saved} className="m-0 min-w-0 space-y-6 border-0 p-0">
//               {/* Details */}
//               <div className={card}>
//                 <div className="flex items-center gap-3 border-b border-slate-100 px-6 py-4">
//                   <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600"><Receipt size={16} /></div>
//                   <div>
//                     <h3 className={title}>Invoice details</h3>
//                     <p className="mt-1 text-xs text-slate-400">Supplier, references and dates</p>
//                   </div>
//                 </div>
//                 <div className="grid grid-cols-1 gap-x-6 gap-y-5 p-6 md:grid-cols-4">
//                   <div>
//                     <label className={lbl}>Supplier <span className="text-red-500">*</span></label>
//                     {isEdit ? (
//                       <input className={inp} value={editSupplierName || '—'} disabled readOnly />
//                     ) : (
//                       <select className={inp} value={venId} onChange={(e) => v.setVenId(e.target.value)}>
//                         <option value="">{v.vendorsLoaded ? 'Select supplier' : 'Loading suppliers…'}</option>
//                         {v.vendors.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
//                       </select>
//                     )}
//                     {supplierLoading && !isEdit && <div className="mt-1 text-xs text-slate-400">Loading supplier…</div>}
//                   </div>
//                   <div>
//                     <label className={lbl}>Invoice number</label>
//                     <input className={`${inp} ${MONO}`} value={nNo} disabled={isEdit} onChange={(e) => setNNo(e.target.value)} />
//                   </div>
//                   <div>
//                     <label className={lbl}>Invoice date</label>
//                     <input className={inp} type="date" value={glInv.draft} onChange={(e) => glInv.onInputChange(e.target.value)} />
//                     <GlDateNote gl={glInv} date={nDate} />
//                   </div>
//                   <div>
//                     <label className={lbl}>Due date</label>
//                     <input className={inp} type="date" value={nDue} onChange={(e) => setNDue(e.target.value)} />
//                   </div>
//                   <div className="md:col-span-4">
//                     <label className={lbl}>Description <span className="text-red-500">*</span></label>
//                     <input className={inp} value={nNote} onChange={(e) => setNNote(e.target.value)} placeholder="e.g. October packaging supplies" />
//                   </div>
//                 </div>
//               </div>

//               {/* Lines */}
//               <div className={card}>
//                 <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
//                   <h3 className={title}>Invoice lines</h3>
//                   <Button type="button" variant="outline" size="sm" onClick={addIL}>Add line</Button>
//                 </div>
//                 <div className="p-6">
//                   <div className={TBLW}>
//                     <table className={TABLE}>
//                       <thead>
//                         <tr>
//                           <th className={`${TH} w-[48%]`}>Account</th>
//                           <th className={TH}>Description</th>
//                           <th className={`${THN} w-[130px]`}>Amount</th>
//                           <th className={`${TH} w-[36px]`} />
//                         </tr>
//                       </thead>
//                       <tbody>
//                         {IL.map((x, i) => (
//                           <tr key={i}>
//                             <td className={TD}>
//                               <Select
//                                 options={accountOptions}
//                                 value={accountOptions.find((o) => o.value === x.a) || null}
//                                 onChange={(o) => updateIL(i, 'a', o?.value || '')}
//                                 placeholder={accountOptions.length ? 'Search account...' : 'Loading accounts…'}
//                                 isLoading={!accountOptions.length}
//                                 isDisabled={saved}
//                                 isClearable isSearchable
//                                 menuPortalTarget={document.body}
//                                 styles={accountStyles}
//                               />
//                             </td>
//                             <td className={TD}><input className={inp} value={x.d} onChange={(e) => updateIL(i, 'd', e.target.value)} placeholder="Optional. Defaults to the description above" /></td>
//                             <td className={TDN}><input className={`${inp} ${MONO} text-right`} type="number" min="0" step="0.01" value={x.n} onChange={(e) => updateIL(i, 'n', e.target.value)} placeholder="0.00" /></td>
//                             <td className={TD}>{IL.length > 1 && <button type="button" className={LNX} onClick={() => removeIL(i)}>&times;</button>}</td>
//                           </tr>
//                         ))}
//                       </tbody>
//                       <tfoot>
//                         <tr>
//                           <td colSpan={2} className={TFN}>Invoice total</td>
//                           <td className={`${TFN} ${MONO}`}>{money(ilTot)}</td>
//                           <td />
//                         </tr>
//                       </tfoot>
//                     </table>
//                   </div>

//                   <div className="grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2">
//                     <div>
//                       <label className={lbl}>Link advance payment</label>
//                       <select
//                         className={inp} value={nLink}
//                         onChange={(e) => { setNLink(e.target.value); setTouched(false); }}
//                         disabled={isEdit || supplierLoading || !hasAdv}
//                       >
//                         <option value="">
//                           {isEdit && editing?.advNo ? `Linked: ${editing.advNo} (${money(editing.applied)})`
//                             : isEdit ? 'No advance linked (use Apply advance balance below)'
//                             : !venId ? 'Select a supplier first'
//                             : supplierLoading ? 'Loading advances…'
//                             : hasAdv ? 'No advance link' : 'No open advance for this supplier'}
//                         </option>
//                         {advances.filter((a) => a.balance > 0).map((a) => (
//                           <option key={a.id} value={a.id}>{a.no} · {money(a.balance)} available ({a.date})</option>
//                         ))}
//                       </select>
//                     </div>
//                     <div>
//                       <label className={lbl}>Apply from advance</label>
//                       <input className={`${inp} ${MONO}`} type="number" min="0" step="0.01"
//                         value={isEdit ? (editing?.applied || '') : nApply} disabled={!advSel || isEdit}
//                         onChange={(e) => { setTouched(true); setNApply(e.target.value); }} placeholder="0.00" />
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* Journal preview */}
//               <div className={card}>
//                 <div className="border-b border-slate-100 px-6 py-4"><h3 className={title}>Journal entry preview</h3></div>
//                 <div className="p-6">
//                   <div className={TBLW}>
//                     <table className={TABLE}>
//                       <thead><tr><th className={TH}>Account</th><th className={THN}>Debit</th><th className={THN}>Credit</th></tr></thead>
//                       <tbody>
//                         {jr.rows.length ? jr.rows.map((r, i) => (
//                           <tr key={i}>
//                             <td className={r.isCredit ? TD_CR : TD}>{r.label}</td>
//                             <td className={`${TDN} ${MONO}`}>{r.dr ? money(r.dr) : ''}</td>
//                             <td className={`${TDN} ${MONO}`}>{r.cr ? money(r.cr) : ''}</td>
//                           </tr>
//                         )) : <tr><td colSpan={3} className={TD_EMPTY}>Add an amount to a line to see the entry.</td></tr>}
//                         {jr.total > 0 && (
//                           <tr className="font-bold">
//                             <td className={TD}>Total</td>
//                             <td className={`${TDN} ${MONO}`}>{money(jr.total)}</td>
//                             <td className={`${TDN} ${MONO}`}>{money(jr.total)}</td>
//                           </tr>
//                         )}
//                       </tbody>
//                     </table>
//                   </div>
//                   <div className={ERR} role="alert">{err}</div>
//                 </div>
//               </div>
//             </fieldset>

//             {/* Save / Cancel — right after the form, BEFORE Payment details */}
//             <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white px-6 py-4">
//               <span className="text-sm text-slate-500">
//                 {saved ? <>Invoice <b className="text-slate-900">{savedNo}</b> saved.</> : <>Invoice total: <b className="text-slate-900">{money(ilTot)}</b></>}
//               </span>
//               <div className="flex gap-3">
//                 {saved ? (
//                   <Button type="button" variant="outline" onClick={() => navigate(LIST)}>Back to list</Button>
//                 ) : (
//                   <>
//                     <Button type="button" variant="outline" onClick={() => navigate(LIST)} disabled={saving}>Cancel</Button>
//                     <Button type="button" className="text-white shadow-sm" disabled={saving || glInv.blocked} onClick={onSave}>
//                       {saving ? 'Saving…' : isEdit ? 'Update invoice' : 'Save invoice'}
//                     </Button>
//                   </>
//                 )}
//               </div>
//             </div>

//             {/* Payment details — Create: active after save. Edit: always active. */}
//             <div className={card}>
//               <div className="flex items-center gap-3 border-b border-slate-100 px-6 py-4">
//                 <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600"><Wallet size={16} /></div>
//                 <div>
//                   <h3 className={title}>Payment details</h3>
//                   <p className="mt-1 text-xs text-slate-400">
//                     {canPay ? (cur ? `Paying ${cur.name}` : 'Loading…') : 'Save the invoice first, then pay it here'}
//                   </p>
//                 </div>
//               </div>

//               <fieldset disabled={!canPay} className="m-0 min-w-0 border-0 p-6">
//                 <div className={TBLW}>
//                   <table className={TABLE}>
//                     <thead>
//                       <tr>
//                         <th className={TH} />
//                         <th className={TH}>Invoice</th>
//                         <th className={TH}>Due</th>
//                         <th className={TH}>Status</th>
//                         <th className={THN}>Balance</th>
//                         <th className={THN}>Pay now</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {openInvoices.map((i) => {
//                         const st = status(i), on = sel[i.id] !== undefined, b = bal(i);
//                         return (
//                           <tr key={i.id}>
//                             <td className={TD}><input type="checkbox" checked={on} onChange={(e) => toggle(i, e.target.checked)} /></td>
//                             <td className={`${TD} ${MONO}`}>{i.no}</td>
//                             <td className={TD}>{i.due}</td>
//                             <td className={TD}><span className={`${TAG} ${TAG_COLOR[st[1]]}`}>{st[0]}</span></td>
//                             <td className={`${TDN} ${MONO}`}>{money(b)}</td>
//                             <td className={TDN}>
//                               <input className={`${cell} w-[104px] text-right ${MONO}`} type="number" min="0" max={b} step="0.01" disabled={!on}
//                                 value={on ? sel[i.id] : ''} onChange={(e) => on && setAmt(i, e.target.value)} />
//                             </td>
//                           </tr>
//                         );
//                       })}
//                       {!openInvoices.length && (
//                         <tr><td colSpan={6} className={TD_EMPTY}>
//                           {canPay ? (cur ? 'No unpaid invoices.' : 'Loading…') : 'The saved invoice will appear here for payment.'}
//                         </td></tr>
//                       )}
//                     </tbody>
//                   </table>
//                 </div>

//                 <div className="grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-3">
//                   <label htmlFor="useAdv" className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-700 md:col-span-3">
//                     <input id="useAdv" type="checkbox" className="h-[17px] w-[17px] accent-indigo-600" checked={useAdv}
//                       disabled={!cur || cur.advanceBalance <= 0} onChange={(e) => setUseAdv(e.target.checked)} />
//                     <span>{cur && cur.advanceBalance > 0 ? `Apply advance balance (${money(cur.advanceBalance)} available)` : 'No advance balance available. Pay directly below.'}</span>
//                   </label>
//                   <div>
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
//                   <div>
//                     <label className={lbl}>Payment date</label>
//                     <input className={inp} type="date" value={glPay.draft} onChange={(e) => glPay.onInputChange(e.target.value)} />
//                     <GlDateNote gl={glPay} date={dt} />
//                   </div>
//                 </div>
//               </fieldset>

//               <div className="ml-auto max-w-[380px] px-6 pb-4">
//                 <div className={LINE}><span>Selected invoices</span><span className={MONO}>{money(totals.s)}</span></div>
//                 <div className={LINE}><span>Advance applied</span><span className={`${MONO} text-emerald-600`}>-{money(totals.a)}</span></div>
//                 <div className={LINE_BIG}><span>Cash to pay</span><span className={MONO}>{money(totals.c)}</span></div>
//               </div>
//               <div className="flex justify-end gap-3 border-t border-slate-100 px-6 py-4">
//                 <Button type="button" className="text-white shadow-sm"
//                   disabled={!canPay || totals.s <= 0 || settling || saving || glPay.blocked} onClick={onSettle}>
//                   {settling ? 'Settling…' : 'Settle selected invoices'}
//                 </Button>
//               </div>
//             </div>
//           </>
//         )}
//       </div>
//       <Toast text={toast} />
//     </Page>
//   );
// }

import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import Select from 'react-select';
import { ArrowLeft, Receipt, Wallet } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useValidatedGlDate } from '@/hooks/use-validated-gl-date';
import { api, money, round2 } from '../../api';
import {
  Page, GlDateNote, glRejectMsg, an, TODAY, METHODS, MONO, LNX, ERR, LINE, LINE_BIG, TAG, TAG_COLOR,
} from '../../components/vendor-payments/ui.jsx';
import { useVendorData } from '../../components/vendor-payments/useVendorData';
import { Toast } from '../../components/vendor-payments/VendorShell.jsx';
import {
  card, title, lbl, inp, cell, TBLW, TABLE, TH, THN, TD, TDN, TD_CR, TD_EMPTY, TFN, accountStyles,
} from './payableUi';

const LIST = '/dashboard/ap-ar/payable';

export function PayableInvoiceCreate() { return <InvoiceFormPage mode="create" />; }
export function PayableInvoiceEdit() { return <InvoiceFormPage mode="edit" />; }

function InvoiceFormPage({ mode }) {
  const isEdit = mode === 'edit';
  const { invoiceId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const v = useVendorData();
  const { coa, venId, cur, toast, showToast, saving, guard, bal, status } = v;

  const [nNo, setNNo] = useState('');
  const [nDate, setNDate] = useState(TODAY);
  const [nDue, setNDue] = useState('');
  const [nNote, setNNote] = useState('');
  const [IL, setIL] = useState([{ a: '', d: '', n: '' }]);
  const [nLink, setNLink] = useState('');
  const [nApply, setNApply] = useState('');
  const [touched, setTouched] = useState(false);
  const [err, setErr] = useState('');
  const [editing, setEditing] = useState(null);
  const [loadingEdit, setLoadingEdit] = useState(isEdit);
  const [editChecked, setEditChecked] = useState(!isEdit);

  const [savedNo, setSavedNo] = useState('');
  const saved = !!savedNo;
  const preselected = useRef(false);

  const [sel, setSel] = useState({});
  const [useAdv, setUseAdv] = useState(false);
  const [meth, setMeth] = useState('Bank transfer');
  const [bankSel, setBankSel] = useState('');
  const [dt, setDt] = useState(TODAY);
  const [settling, setSettling] = useState(false);

  const glInv = useValidatedGlDate('AP', nDate, setNDate, (info) => showToast(glRejectMsg(info)));
  const glPay = useValidatedGlDate('AP', dt, setDt, (info) => showToast(glRejectMsg(info)));
  const advCode = coa.advanceAccount?.code || '1020120000';
  const accountOptions = useMemo(
    () => coa.invoiceExpense.map((a) => ({ value: a.code, label: `${a.code} - ${a.name}` })),
    [coa],
  );

  // ---- init (create) ----
  useEffect(() => {
    if (isEdit) return;
    v.setVenId('');
    const d = new Date(); d.setDate(d.getDate() + 30);
    setNDue(d.toISOString().slice(0, 10));
    setNNo('INV-' + Date.now().toString().slice(-6));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!isEdit && coa.invoiceExpense.length && !IL[0].a) setIL([{ a: coa.invoiceExpense[0].code, d: '', n: '' }]);
  }, [coa]); // eslint-disable-line react-hooks/exhaustive-deps

  // ---- init (edit) ----
  useEffect(() => {
    if (!isEdit) return;
    (async () => {
      const res = await api.get(`/ap/edit_data/INVOICE/${invoiceId}`);
      if (!res.ok || !res.data?.ok) {
        showToast(res.data?.error || 'This invoice cannot be edited');
        navigate(LIST);
        return;
      }
      const d = res.data;
      const st = location.state || {};
      const supId = st.supplierId ?? d.supplierId ?? d.vendorId ?? d.supplier_id ?? '';
      const supName = st.supplierName || d.supplierName || d.vendorName || '';
      setEditing({
        id: d.id, no: d.no, advNo: d.advNo || null,
        applied: Number(d.advanceApplied || 0),
        supplierId: supId, supplierName: supName,
      });
      if (supId) v.setVenId(String(supId));
      setNNo(d.no); setNDate(d.date); setNDue(d.due || d.date); setNNote(d.note || '');
      setIL(d.lines.map((x) => ({ a: x.a, d: x.d || '', n: String(x.n) })));
      setLoadingEdit(false);
    })();
  }, [invoiceId]); // eslint-disable-line react-hooks/exhaustive-deps

  // edit allowed only until a payment is made
  useEffect(() => {
    if (!isEdit || !cur || editChecked) return;
    const inv = cur.invoices.find((i) => String(i.id) === String(invoiceId));
    // if (inv && Number(inv.paid) > 0.001) {
    //   showToast('This invoice already has a payment, so it can no longer be edited.');
    //   navigate(LIST);
    //   return;
    // }
    if (inv && bal(inv) <= 0.001) {
  showToast('This invoice is fully paid, so it can no longer be edited.');
  navigate(LIST);
  return;
}
    setEditChecked(true);
  }, [cur]); // eslint-disable-line react-hooks/exhaustive-deps

  const editSupplierName = editing?.supplierName || v.vendors.find((x) => String(x.id) === String(venId))?.name || cur?.name || '';

  // ---- totals / advance ----
  const ilTot = useMemo(() => round2(IL.reduce((s, x) => s + (parseFloat(x.n) > 0 ? parseFloat(x.n) : 0), 0)), [IL]);
  const advances = cur?.advances || [];
  const hasAdv = advances.some((a) => a.balance > 0);
  const advSel = useMemo(() => (nLink ? advances.find((x) => String(x.id) === String(nLink)) : null), [nLink, advances]);
  const supplierLoading = !!venId && !cur && !v.venErr;

  useEffect(() => { setNLink(''); setNApply(''); setTouched(false); }, [venId]);
  useEffect(() => {
    if (!advSel) { setNApply(''); setTouched(false); return; }
    if (!touched) { const x = Math.min(advSel.balance, ilTot); setNApply(x > 0 ? String(x) : ''); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [advSel, ilTot]);

  const updateIL = (i, k, x) => setIL((p) => p.map((r, idx) => (idx === i ? { ...r, [k]: x } : r)));
  const addIL = () => setIL((p) => [...p, { a: coa.invoiceExpense[0]?.code || '', d: '', n: '' }]);
  const removeIL = (i) => setIL((p) => p.filter((_, idx) => idx !== i));

  // ---- journal preview ----
  function journalRows() {
    const rows = [];
    const ap = isEdit ? Number(editing?.applied || 0) : (parseFloat(nApply) || 0);
    const linkedNo = isEdit ? editing?.advNo : advSel?.no;
    IL.forEach((x) => {
      const n = parseFloat(x.n);
      if (n > 0 && x.a) rows.push({ label: `${x.a} · ${an(coa.invoiceExpense, x.a)}`, dr: n, cr: 0 });
    });
    let total = ilTot;
    if (ilTot > 0) {
      rows.push({ label: '3020020000 · Accounts Payable - Trade', dr: 0, cr: ilTot, isCredit: true });
      if (linkedNo && ap > 0) {
        total = ilTot + ap;
        rows.push({ label: '3020020000 · Accounts Payable - Trade (advance applied)', dr: ap, cr: 0 });
        rows.push({ label: `${advCode} · Advances to Suppliers (${linkedNo})`, dr: 0, cr: ap, isCredit: true });
      }
    }
    return { rows, total };
  }
  const jr = journalRows();

  // ---- save ----
  async function save() {
    const no = nNo.trim();
    let badIdx = null;
    IL.forEach((x, i) => { if (!(parseFloat(x.n) > 0) && badIdx === null) badIdx = i; });
    if (!isEdit && !cur) return setErr('Select a supplier.');
    if (glInv.blocked) return setErr('Pick an invoice date within an open AP period.');
    if (!no) return setErr('Enter an invoice number.');
    if (!nNote.trim()) return setErr('Enter a description.');
    if (!nDate || !nDue) return setErr('Set both the invoice date and the due date.');
    if (nDue < nDate) return setErr("The due date can't be before the invoice date.");
    if (badIdx !== null) return setErr(`Line ${badIdx + 1} needs an amount greater than zero. Fill it in or remove the line.`);
    const lines = IL.map((x) => ({ account: x.a, desc: x.d, amount: x.n }));

    if (isEdit) {
      if (editing.applied > 0 && ilTot + 0.001 < editing.applied)
        return setErr(`Invoice total can't be less than the advance already applied (${money(editing.applied)}).`);
      setErr('');
      const r = await api.post('/ap/update_invoice', {
        invoice_id: editing.id, invoice_date: nDate, due_date: nDue, note: nNote.trim(), lines,
      });
      if (!r.data.ok) return setErr(r.data.error || 'Update failed');
      showToast(`Invoice ${editing.no} updated.`);
      navigate(LIST);
      return;
    }

    const a = advSel, ap = a ? round2(parseFloat(nApply) || 0) : 0;
    if (a && !(ap > 0)) return setErr(`Enter how much to apply from ${a.no}, or choose no advance link.`);
    if (a && ap > Math.min(a.balance, ilTot))
      return setErr(`You can apply at most ${money(Math.min(a.balance, ilTot))} from ${a.no}.`);
    setErr('');
    const res = await api.post('/ap/save_invoice', {
      supplier_id: cur.id, invoice_no: no, invoice_date: nDate, due_date: nDue, note: nNote.trim(), lines,
      link_advance_id: a ? a.id : '', apply_amount: a ? ap : 0,
    });
    if (!res.data.ok) return setErr(res.data.error || 'Failed to save invoice');
    preselected.current = false;
    setSavedNo(no);
    await v.loadVendor(cur.id);
    showToast(`Invoice ${no} for ${money(ilTot)} saved. You can pay it below, or come back later from the list.`);
  }
  const onSave = guard(save);

  // ---- settle ----
  // create: preselect the invoice just saved; edit: preselect the invoice being edited
  useEffect(() => {
    if (!cur || preselected.current) return;
    const inv = isEdit
      ? cur.invoices.find((i) => String(i.id) === String(invoiceId))
      : saved ? cur.invoices.find((i) => i.no === savedNo) : null;
    if (!inv) return;
    if (bal(inv) > 0.001) setSel({ [inv.id]: bal(inv) });
    preselected.current = true;
  }, [saved, cur, savedNo, isEdit, invoiceId]); // eslint-disable-line react-hooks/exhaustive-deps

  const openInvoices = useMemo(() => (cur ? cur.invoices.filter((i) => bal(i) > 0.001) : []), [cur]); // eslint-disable-line react-hooks/exhaustive-deps
  const totals = useMemo(() => {
    let s = 0; Object.values(sel).forEach((x) => (s += x)); s = round2(s);
    const a = useAdv && cur ? Math.min(cur.advanceBalance, s) : 0;
    return { s, a, c: round2(s - a) };
  }, [sel, useAdv, cur]);

  function toggle(inv, checked) {
    setSel((p) => { const n = { ...p }; if (checked) n[inv.id] = bal(inv); else delete n[inv.id]; return n; });
  }
  function setAmt(inv, raw) {
    let x = parseFloat(raw);
    if (!(x > 0)) x = bal(inv);
    setSel((p) => ({ ...p, [inv.id]: Math.min(x, bal(inv)) }));
  }

  async function doSettle() {
    if (totals.s <= 0 || !cur) return;
    if (glPay.blocked) return showToast('Pick a payment date within an open AP period.');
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
    } catch (e) { showToast(e.message || 'Settle failed'); return; } finally { setSettling(false); }
    if (!res.data.ok) return showToast(res.data.error || 'Settle failed');
    showToast(`Settled ${money(totals.s)}: ${money(totals.a)} from advance and ${money(totals.c)} by ${meth.toLowerCase()}.`);
    navigate(LIST);
  }
  const onSettle = guard(doSettle);

  const pageLoading = loadingEdit || (isEdit && !editChecked);
  const canPay = isEdit ? !!cur : saved;

  return (
    <Page>
      <div className="mx-auto w-full max-w-6xl space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="mb-1 flex items-center gap-2 text-xs font-medium text-indigo-600">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" /> Accounts Payable
            </div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900">
              {isEdit ? `Edit Payable Invoice${editing ? ` · ${editing.no}` : ''}` : 'Create Payable Invoice'}
            </h2>
            <p className="mt-0.5 text-sm text-slate-500">
              {isEdit ? 'Edit the invoice, or pay it from Payment details below. Editing stops once a payment is made.' : 'Record a new supplier invoice, then pay it now or later.'}
            </p>
          </div>
          <Button type="button" variant="outline" onClick={() => navigate(LIST)}>
            <ArrowLeft size={16} className="mr-1.5" /> Back
          </Button>
        </div>

        {pageLoading ? (
          <div className={`${card} p-10 text-center text-sm text-slate-400`}>Loading…</div>
        ) : (
          <>
            <fieldset disabled={saved} className="m-0 min-w-0 space-y-6 border-0 p-0">
              {/* Details */}
              <div className={card}>
                <div className="flex items-center gap-3 border-b border-slate-100 px-6 py-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600"><Receipt size={16} /></div>
                  <div>
                    <h3 className={title}>Invoice details</h3>
                    <p className="mt-1 text-xs text-slate-400">Supplier, references and dates</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-x-6 gap-y-5 p-6 md:grid-cols-4">
                  <div>
                    <label className={lbl}>Supplier <span className="text-red-500">*</span></label>
                    {isEdit ? (
                      <input className={inp} value={editSupplierName || '—'} disabled readOnly />
                    ) : (
                      <select className={inp} value={venId} onChange={(e) => v.setVenId(e.target.value)}>
                        <option value="">{v.vendorsLoaded ? 'Select supplier' : 'Loading suppliers…'}</option>
                        {v.vendors.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
                      </select>
                    )}
                    {supplierLoading && !isEdit && <div className="mt-1 text-xs text-slate-400">Loading supplier…</div>}
                  </div>
                  <div>
                    <label className={lbl}>Invoice number</label>
                    <input className={`${inp} ${MONO}`} value={nNo} disabled={isEdit} onChange={(e) => setNNo(e.target.value)} />
                  </div>
                  <div>
                    <label className={lbl}>Invoice date</label>
                    <input className={inp} type="date" value={glInv.draft} onChange={(e) => glInv.onInputChange(e.target.value)} />
                    <GlDateNote gl={glInv} date={nDate} />
                  </div>
                  <div>
                    <label className={lbl}>Due date</label>
                    <input className={inp} type="date" value={nDue} onChange={(e) => setNDue(e.target.value)} />
                  </div>
                  <div className="md:col-span-4">
                    <label className={lbl}>Description <span className="text-red-500">*</span></label>
                    <input className={inp} value={nNote} onChange={(e) => setNNote(e.target.value)} placeholder="e.g. October packaging supplies" />
                  </div>
                </div>
              </div>

              {/* Lines */}
              <div className={card}>
                <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
                  <h3 className={title}>Invoice lines</h3>
                  <Button type="button" variant="outline" size="sm" onClick={addIL}>Add line</Button>
                </div>
                <div className="p-6">
                  <div className={TBLW}>
                    <table className={TABLE}>
                      <thead>
                        <tr>
                          <th className={`${TH} w-[48%]`}>Account</th>
                          <th className={TH}>Description</th>
                          <th className={`${THN} w-[130px]`}>Amount</th>
                          <th className={`${TH} w-[36px]`} />
                        </tr>
                      </thead>
                      <tbody>
                        {IL.map((x, i) => (
                          <tr key={i}>
                            <td className={TD}>
                              <Select
                                options={accountOptions}
                                value={accountOptions.find((o) => o.value === x.a) || null}
                                onChange={(o) => updateIL(i, 'a', o?.value || '')}
                                placeholder={accountOptions.length ? 'Search account...' : 'Loading accounts…'}
                                isLoading={!accountOptions.length}
                                isDisabled={saved}
                                isClearable isSearchable
                                menuPortalTarget={document.body}
                                styles={accountStyles}
                              />
                            </td>
                            <td className={TD}><input className={inp} value={x.d} onChange={(e) => updateIL(i, 'd', e.target.value)} placeholder="Optional. Defaults to the description above" /></td>
                            <td className={TDN}><input className={`${inp} ${MONO} text-right`} type="number" min="0" step="0.01" value={x.n} onChange={(e) => updateIL(i, 'n', e.target.value)} placeholder="0.00" /></td>
                            <td className={TD}>{IL.length > 1 && <button type="button" className={LNX} onClick={() => removeIL(i)}>&times;</button>}</td>
                          </tr>
                        ))}
                      </tbody>
                      <tfoot>
                        <tr>
                          <td colSpan={2} className={TFN}>Invoice total</td>
                          <td className={`${TFN} ${MONO}`}>{money(ilTot)}</td>
                          <td />
                        </tr>
                      </tfoot>
                    </table>
                  </div>

                  <div className="grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2">
                    <div>
                      <label className={lbl}>Link advance payment</label>
                      <select
                        className={inp} value={nLink}
                        onChange={(e) => { setNLink(e.target.value); setTouched(false); }}
                        disabled={isEdit || supplierLoading || !hasAdv}
                      >
                        <option value="">
                          {isEdit && editing?.advNo ? `Linked: ${editing.advNo} (${money(editing.applied)})`
                            : isEdit ? 'No advance linked (use Apply advance balance below)'
                            : !venId ? 'Select a supplier first'
                            : supplierLoading ? 'Loading advances…'
                            : hasAdv ? 'No advance link' : 'No open advance for this supplier'}
                        </option>
                        {advances.filter((a) => a.balance > 0).map((a) => (
                          <option key={a.id} value={a.id}>{a.no} · {money(a.balance)} available ({a.date})</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className={lbl}>Apply from advance</label>
                      <input className={`${inp} ${MONO}`} type="number" min="0" step="0.01"
                        value={isEdit ? (editing?.applied || '') : nApply} disabled={!advSel || isEdit}
                        onChange={(e) => { setTouched(true); setNApply(e.target.value); }} placeholder="0.00" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Journal preview */}
              <div className={card}>
                <div className="border-b border-slate-100 px-6 py-4"><h3 className={title}>Journal entry preview</h3></div>
                <div className="p-6">
                  <div className={TBLW}>
                    <table className={TABLE}>
                      <thead><tr><th className={TH}>Account</th><th className={THN}>Debit</th><th className={THN}>Credit</th></tr></thead>
                      <tbody>
                        {jr.rows.length ? jr.rows.map((r, i) => (
                          <tr key={i}>
                            <td className={r.isCredit ? TD_CR : TD}>{r.label}</td>
                            <td className={`${TDN} ${MONO}`}>{r.dr ? money(r.dr) : ''}</td>
                            <td className={`${TDN} ${MONO}`}>{r.cr ? money(r.cr) : ''}</td>
                          </tr>
                        )) : <tr><td colSpan={3} className={TD_EMPTY}>Add an amount to a line to see the entry.</td></tr>}
                        {jr.total > 0 && (
                          <tr className="font-bold">
                            <td className={TD}>Total</td>
                            <td className={`${TDN} ${MONO}`}>{money(jr.total)}</td>
                            <td className={`${TDN} ${MONO}`}>{money(jr.total)}</td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                  <div className={ERR} role="alert">{err}</div>
                </div>
              </div>
            </fieldset>

            {/* Save / Cancel — right after the form, BEFORE Payment details */}
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white px-6 py-4">
              <span className="text-sm text-slate-500">
                {saved ? <>Invoice <b className="text-slate-900">{savedNo}</b> saved.</> : <>Invoice total: <b className="text-slate-900">{money(ilTot)}</b></>}
              </span>
              <div className="flex gap-3">
                {saved ? (
                  <Button type="button" variant="outline" onClick={() => navigate(LIST)}>Back to list</Button>
                ) : (
                  <>
                    <Button type="button" variant="outline" onClick={() => navigate(LIST)} disabled={saving}>Cancel</Button>
                    <Button type="button" className="text-white shadow-sm" disabled={saving || glInv.blocked} onClick={onSave}>
                      {saving ? 'Saving…' : isEdit ? 'Update invoice' : 'Save invoice'}
                    </Button>
                  </>
                )}
              </div>
            </div>

            {/* Payment details — Create: active after save. Edit: always active. */}
            <div className={card}>
              <div className="flex items-center gap-3 border-b border-slate-100 px-6 py-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600"><Wallet size={16} /></div>
                <div>
                  <h3 className={title}>Payment details</h3>
                  <p className="mt-1 text-xs text-slate-400">
                    {canPay ? (cur ? `Paying ${cur.name}` : 'Loading…') : 'Save the invoice first, then pay it here'}
                  </p>
                </div>
              </div>

              <fieldset disabled={!canPay} className="m-0 min-w-0 border-0 p-6">
                <div className={TBLW}>
                  <table className={TABLE}>
                    <thead>
                      <tr>
                        <th className={TH} />
                        <th className={TH}>Invoice</th>
                        <th className={TH}>Due</th>
                        <th className={TH}>Status</th>
                        <th className={THN}>Balance</th>
                        <th className={THN}>Pay now</th>
                      </tr>
                    </thead>
                    <tbody>
                      {openInvoices.map((i) => {
                        const st = status(i), on = sel[i.id] !== undefined, b = bal(i);
                        return (
                          <tr key={i.id}>
                            <td className={TD}><input type="checkbox" checked={on} onChange={(e) => toggle(i, e.target.checked)} /></td>
                            <td className={`${TD} ${MONO}`}>{i.no}</td>
                            <td className={TD}>{i.due}</td>
                            <td className={TD}><span className={`${TAG} ${TAG_COLOR[st[1]]}`}>{st[0]}</span></td>
                            <td className={`${TDN} ${MONO}`}>{money(b)}</td>
                            <td className={TDN}>
                              <input className={`${cell} w-[104px] text-right ${MONO}`} type="number" min="0" max={b} step="0.01" disabled={!on}
                                value={on ? sel[i.id] : ''} onChange={(e) => on && setAmt(i, e.target.value)} />
                            </td>
                          </tr>
                        );
                      })}
                      {!openInvoices.length && (
                        <tr><td colSpan={6} className={TD_EMPTY}>
                          {canPay ? (cur ? 'No unpaid invoices.' : 'Loading…') : 'The saved invoice will appear here for payment.'}
                        </td></tr>
                      )}
                    </tbody>
                  </table>
                </div>

                <div className="grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-3">
                  <label htmlFor="useAdv" className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-700 md:col-span-3">
                    <input id="useAdv" type="checkbox" className="h-[17px] w-[17px] accent-indigo-600" checked={useAdv}
                      disabled={!cur || cur.advanceBalance <= 0} onChange={(e) => setUseAdv(e.target.checked)} />
                    <span>{cur && cur.advanceBalance > 0 ? `Apply advance balance (${money(cur.advanceBalance)} available)` : 'No advance balance available. Pay directly below.'}</span>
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
              </fieldset>

              <div className="ml-auto max-w-[380px] px-6 pb-4">
                <div className={LINE}><span>Selected invoices</span><span className={MONO}>{money(totals.s)}</span></div>
                {/* advance used -> "Advance applied" row; no advance -> the paid-from account code, name and amount */}
                {totals.a > 0 && (
                  <div className={LINE}><span>Advance applied</span><span className={`${MONO} text-emerald-600`}>-{money(totals.a)}</span></div>
                )}
                {totals.c > 0 || totals.a <= 0 ? (
                  <div className={LINE}>
                    <span>{bankSel ? `${bankSel} · ${an(coa.bank, bankSel)}` : 'Paid from account (not selected)'}</span>
                    <span className={MONO}>{money(totals.c)}</span>
                  </div>
                ) : null}
                <div className={LINE_BIG}><span>Cash to pay</span><span className={MONO}>{money(totals.c)}</span></div>
              </div>
              <div className="flex justify-end gap-3 border-t border-slate-100 px-6 py-4">
                <Button type="button" className="text-white shadow-sm"
                  disabled={!canPay || totals.s <= 0 || settling || saving || glPay.blocked} onClick={onSettle}>
                  {settling ? 'Settling…' : 'Settle selected invoices'}
                </Button>
              </div>
            </div>
          </>
        )}
      </div>
      <Toast text={toast} />
    </Page>
  );
}