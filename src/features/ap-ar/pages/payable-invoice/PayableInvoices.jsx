// // import { useCallback, useEffect, useMemo, useState } from 'react';
// // import { Link, useNavigate } from 'react-router-dom';
// // import { Pencil, Plus, Receipt, Search, Wallet } from 'lucide-react';
// // import { Button } from '@/components/ui/button';
// // import { useValidatedGlDate } from '@/hooks/use-validated-gl-date';
// // import { api, money, round2 } from '../../api';
// // import AttachmentsButton from '../../components/AttachmentsButton.jsx';
// // import { PageGuideSheet } from '../../vendor-guide/page-guide-sheet';
// // import { vendorPaymentsGuide } from '../../vendor-guide/vendor-payment-guide';
// // import { Page, GlDateNote, glRejectMsg, TODAY, METHODS, NT, TAG, TAG_COLOR, LINE, LINE_BIG, XLINK, MONO } from '../../components/vendor-payments/ui.jsx';
// // import { useVendorData } from '../../components/vendor-payments/useVendorData';
// // import { Toast } from '../../components/vendor-payments/VendorShell.jsx';
// // import { card, title, lbl, inp, cell, TBLW, TABLE, TH, THN, TD, TDN, TD_EMPTY, TFN } from './payableUi';

// // const TITLE = 'Payable invoices';
// // const SUBTITLE = 'Add payable invoices and settle them (cash, bank or from an advance).';

// // export default function PayableInvoices() {
// //   const v = useVendorData();
// //   const { coa, toast, showToast, saving, guard, bal, status } = v;
// //   const navigate = useNavigate();

// //   const [suppliers, setSuppliers] = useState({}); // id -> { id, name, advanceBalance, invoices }
// //   const [loading, setLoading] = useState(true);
// //   const [q, setQ] = useState('');
// //   const [onlyOpen, setOnlyOpen] = useState(false);

// //   const [sel, setSel] = useState({}); // invoiceId -> amount
// //   const [useAdv, setUseAdv] = useState(false);
// //   const [meth, setMeth] = useState('Bank transfer');
// //   const [bankSel, setBankSel] = useState('');
// //   const [dt, setDt] = useState(TODAY);
// //   const [settling, setSettling] = useState(false);
// //   const glPay = useValidatedGlDate('AP', dt, setDt, (info) => showToast(glRejectMsg(info)));

// //   // all suppliers' invoices in one list
// //   const loadAll = useCallback(async () => {
// //     setLoading(true);
// //     try {
// //       const list = (await api.get('/ap/vendors')).data;
// //       const res = await Promise.allSettled((Array.isArray(list) ? list : []).map((x) => api.get(`/ap/vendor/${x.id}`)));
// //       const map = {};
// //       res.forEach((r) => {
// //         if (r.status === 'fulfilled' && r.value.ok && r.value.data) map[r.value.data.id] = r.value.data;
// //       });
// //       setSuppliers(map);
// //     } catch (e) {
// //       showToast(e.message || 'Failed to load invoices');
// //     } finally {
// //       setLoading(false);
// //     }
// //   }, [showToast]);
// //   useEffect(() => { loadAll(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

// //   const allRows = useMemo(
// //     () => Object.values(suppliers).flatMap((s) => s.invoices.map((inv) => ({ inv, sup: s }))),
// //     [suppliers],
// //   );
// //   const rows = useMemo(() => {
// //     const t = q.trim().toLowerCase();
// //     return allRows.filter(({ inv, sup }) => {
// //       if (onlyOpen && bal(inv) <= 0.001) return false;
// //       if (!t) return true;
// //       return [inv.no, inv.note, sup.name].some((x) => String(x || '').toLowerCase().includes(t));
// //     });
// //   }, [allRows, q, onlyOpen]); // eslint-disable-line react-hooks/exhaustive-deps
// //   const totalBal = useMemo(() => round2(rows.reduce((s, r) => s + bal(r.inv), 0)), [rows]); // eslint-disable-line react-hooks/exhaustive-deps

// //   // settlement works for one supplier at a time (advance and payment are per supplier)
// //   const selSupId = useMemo(() => {
// //     const first = Object.keys(sel)[0];
// //     return first ? allRows.find((r) => String(r.inv.id) === first)?.sup.id : null;
// //   }, [sel, allRows]);
// //   const selSup = selSupId ? suppliers[selSupId] : null;

// //   const totals = useMemo(() => {
// //     let s = 0; Object.values(sel).forEach((x) => (s += x)); s = round2(s);
// //     const a = useAdv && selSup ? Math.min(selSup.advanceBalance, s) : 0;
// //     return { s, a, c: round2(s - a) };
// //   }, [sel, useAdv, selSup]);
// //   useEffect(() => { if (!selSup) setUseAdv(false); }, [selSup]);

// //   function toggle(inv, checked) {
// //     setSel((p) => { const n = { ...p }; if (checked) n[inv.id] = bal(inv); else delete n[inv.id]; return n; });
// //   }
// //   function setAmt(inv, raw) {
// //     let x = parseFloat(raw);
// //     if (!(x > 0)) x = bal(inv);
// //     setSel((p) => ({ ...p, [inv.id]: Math.min(x, bal(inv)) }));
// //   }

// //   async function doSettle() {
// //     if (totals.s <= 0 || !selSup) return;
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
// //       res = await api.post('/ap/settle', { supplier_id: selSup.id, date: dt || TODAY, method: meth, bank_account_code: bankSel, applications });
// //     } catch (e) { showToast(e.message || 'Settle failed'); return; } finally { setSettling(false); }
// //     if (!res.data.ok) return showToast(res.data.error || 'Settle failed');
// //     const msg = `Settled ${money(totals.s)}: ${money(totals.a)} from advance and ${money(totals.c)} by ${meth.toLowerCase()}.`;
// //     setSel({}); setUseAdv(false);
// //     await loadAll();
// //     showToast(msg);
// //   }
// //   async function cancelInvoice(id) {
// //     const res = await api.post('/ap/cancel_invoice', { invoice_id: id });
// //     if (!res.data.ok) return showToast(res.data.error || 'Cancel failed');
// //     await loadAll();
// //     showToast(`Invoice ${res.data.invoiceNo} cancelled.`);
// //   }
// //   const onSettle = guard(doSettle);

// //   return (
// //     <Page>
// //       <div className="mx-auto w-full max-w-6xl space-y-6">
// //         <div className="flex flex-wrap items-end justify-between gap-3">
// //           <div>
// //             <div className="mb-1 flex items-center gap-2 text-xs font-medium text-indigo-600">
// //               <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" /> Accounts Payable
// //             </div>
// //             <h2 className="text-xl font-bold tracking-tight text-slate-900">{TITLE}</h2>
// //             <p className="mt-0.5 text-sm text-slate-500">{SUBTITLE}</p>
// //           </div>
// //           <div className="flex items-center gap-2">
// //             <PageGuideSheet guide={vendorPaymentsGuide} />
// //             <Button type="button" onClick={() => navigate('/dashboard/ap-ar/payable/new')}>
// //               <Plus size={16} className="mr-2" /> Add payable invoice
// //             </Button>
// //           </div>
// //         </div>

// //         {/* List */}
// //         <div className={card}>
// //           <div className="flex flex-wrap items-center gap-3 border-b border-slate-100 px-6 py-4">
// //             <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600"><Receipt size={16} /></div>
// //             <div className="mr-auto">
// //               <h3 className={title}>Payable invoices</h3>
// //               <p className="mt-1 text-xs text-slate-400">{rows.length} invoices · select invoices of one supplier to pay</p>
// //             </div>
// //             <div className="relative w-64">
// //               <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
// //               <input className={`${inp} pl-9`} placeholder="Search invoice or supplier…" value={q} onChange={(e) => setQ(e.target.value)} />
// //             </div>
// //             <label className="flex items-center gap-2 text-sm text-slate-600">
// //               <input type="checkbox" className="accent-indigo-600" checked={onlyOpen} onChange={(e) => setOnlyOpen(e.target.checked)} /> Unpaid only
// //             </label>
// //           </div>

// //           <div className="p-6">
// //             <div className={TBLW}>
// //               <table className={TABLE}>
// //                 <thead>
// //                   <tr>
// //                     <th className={TH} />
// //                     <th className={TH}>Invoice</th>
// //                     <th className={TH}>Supplier</th>
// //                     <th className={TH}>Due</th>
// //                     <th className={TH}>Status</th>
// //                     <th className={THN}>Balance</th>
// //                     <th className={THN}>Pay now</th>
// //                     <th className={THN}>Actions</th>
// //                   </tr>
// //                 </thead>
// //                 <tbody>
// //                   {rows.map(({ inv: i, sup }) => {
// //                     const b = bal(i), st = status(i), on = sel[i.id] !== undefined;
// //                     const editable = Number(i.paid) <= 0.001; // no payment yet -> editable
// //                     const otherSup = selSupId && selSupId !== sup.id;
// //                     return (
// //                       <tr key={i.id} className={otherSup ? 'opacity-50' : ''}>
// //                         <td className={TD}><input type="checkbox" disabled={b <= 0.001 || otherSup} checked={on} onChange={(e) => toggle(i, e.target.checked)} /></td>
// //                         <td className={TD}>
// //                           <span className={MONO}>{i.no}</span>
// //                           {i.note && <small className={`${NT} text-apar-mute`}>{i.note}</small>}
// //                           {i.links?.length > 0 && <small className={`${NT} text-apar-ok`}>Linked to {i.links.map((l) => `${l.advNo} (${money(l.amt)})`).join(', ')}</small>}
// //                         </td>
// //                         <td className={`${TD} font-medium`}>{sup.name}</td>
// //                         <td className={TD}>{i.due}</td>
// //                         <td className={TD}><span className={`${TAG} ${TAG_COLOR[st[1]]}`}>{st[0]}</span></td>
// //                         <td className={`${TDN} ${MONO}`}>{money(b)}</td>
// //                         <td className={TDN}>
// //                           <input className={`${cell} w-[104px] text-right ${MONO}`} type="number" min="0" max={b} step="0.01" disabled={!on}
// //                             value={on ? sel[i.id] : ''} onChange={(e) => on && setAmt(i, e.target.value)} />
// //                         </td>
// //                         <td className={TD}>
// //                           <div className="flex items-center justify-end gap-2">
// //                             <AttachmentsButton entityType="AP_INVOICE" entityId={i.id} />
// //                             {/* Edit icon only until the first payment */}
// //                             {editable && (
// //                               <Link to={`/dashboard/ap-ar/payable/edit/${i.id}`} title="Edit invoice" aria-label="Edit invoice"
// //                                 className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-600 hover:bg-blue-50 hover:text-blue-600">
// //                                 <Pencil size={16} />
// //                               </Link>
// //                             )}
// //                             {editable && <button type="button" className={XLINK} onClick={() => cancelInvoice(i.id)}>Cancel</button>}
// //                           </div>
// //                         </td>
// //                       </tr>
// //                     );
// //                   })}
// //                   {!rows.length && (
// //                     <tr><td colSpan={8} className={TD_EMPTY}>{loading ? 'Loading…' : 'No invoices found.'}</td></tr>
// //                   )}
// //                 </tbody>
// //                 {rows.length > 0 && (
// //                   <tfoot>
// //                     <tr>
// //                       <td colSpan={5} className={TFN}>Total ({rows.length} invoices)</td>
// //                       <td className={`${TFN} ${MONO}`}>{money(totalBal)}</td>
// //                       <td colSpan={2} className={TFN} />
// //                     </tr>
// //                   </tfoot>
// //                 )}
// //               </table>
// //             </div>
// //           </div>
// //         </div>

// //         {/* Payment */}
// //         <div className={card}>
// //           <div className="flex items-center gap-3 border-b border-slate-100 px-6 py-4">
// //             <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600"><Wallet size={16} /></div>
// //             <div>
// //               <h3 className={title}>Payment details</h3>
// //               <p className="mt-1 text-xs text-slate-400">{selSup ? `Paying ${selSup.name}` : 'Select invoices above to pay'}</p>
// //             </div>
// //           </div>
// //           <div className="grid grid-cols-1 gap-x-6 gap-y-5 p-6 md:grid-cols-3">
// //             <label htmlFor="useAdv" className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-700 md:col-span-3">
// //               <input id="useAdv" type="checkbox" className="h-[17px] w-[17px] accent-indigo-600" checked={useAdv}
// //                 disabled={!selSup || selSup.advanceBalance <= 0} onChange={(e) => setUseAdv(e.target.checked)} />
// //               <span>{selSup && selSup.advanceBalance > 0 ? `Apply advance balance (${money(selSup.advanceBalance)} available)` : 'No advance balance available'}</span>
// //             </label>
// //             <div>
// //               <label className={lbl}>Method</label>
// //               <select className={inp} value={meth} onChange={(e) => setMeth(e.target.value)}>{METHODS.map((m) => <option key={m}>{m}</option>)}</select>
// //             </div>
// //             <div>
// //               <label className={lbl}>Paid from account</label>
// //               <select className={inp} value={bankSel} onChange={(e) => setBankSel(e.target.value)}>
// //                 <option value="">Not needed if fully from advance</option>
// //                 {coa.bank.map((a) => <option key={a.code} value={a.code}>{a.code} · {a.name}</option>)}
// //               </select>
// //             </div>
// //             <div>
// //               <label className={lbl}>Payment date</label>
// //               <input className={inp} type="date" value={glPay.draft} onChange={(e) => glPay.onInputChange(e.target.value)} />
// //               <GlDateNote gl={glPay} date={dt} />
// //             </div>
// //           </div>
// //           <div className="ml-auto max-w-[380px] px-6 pb-6">
// //             <div className={LINE}><span>Selected invoices</span><span className={MONO}>{money(totals.s)}</span></div>
// //             <div className={LINE}><span>Advance applied</span><span className={`${MONO} text-emerald-600`}>-{money(totals.a)}</span></div>
// //             <div className={LINE_BIG}><span>Cash to pay</span><span className={MONO}>{money(totals.c)}</span></div>
// //           </div>
// //         </div>

// //         <div className="sticky bottom-0 z-40 flex items-center justify-between border-t border-slate-200 bg-white/95 px-6 py-3.5 backdrop-blur">
// //           <span className="text-sm text-slate-500">Cash to pay: <b className="text-slate-900">{money(totals.c)}</b></span>
// //           <Button type="button" className="text-white shadow-sm" disabled={totals.s <= 0 || settling || saving || glPay.blocked} onClick={onSettle}>
// //             {settling ? 'Settling…' : 'Settle selected invoices'}
// //           </Button>
// //         </div>
// //       </div>
// //       <Toast text={toast} />
// //     </Page>
// //   );
// // }

// import { useCallback, useEffect, useMemo, useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { Pencil, Plus, Receipt, Search } from 'lucide-react';
// import { Button } from '@/components/ui/button';
// import { api, money, round2 } from '../../api';
// import AttachmentsButton from '../../components/AttachmentsButton.jsx';
// import { PageGuideSheet } from '../../vendor-guide/page-guide-sheet';
// import { vendorPaymentsGuide } from '../../vendor-guide/vendor-payment-guide';
// import { Page, NT, TAG, TAG_COLOR, XLINK, MONO } from '../../components/vendor-payments/ui.jsx';
// import { useVendorData } from '../../components/vendor-payments/useVendorData';
// import { Toast } from '../../components/vendor-payments/VendorShell.jsx';
// import { card, title, inp, TBLW, TABLE, TH, THN, TD, TDN, TD_EMPTY, TFN } from './payableUi';

// const TITLE = 'Payable invoices';
// const SUBTITLE = 'All supplier invoices. Add a new invoice to record it and pay it.';

// export default function PayableInvoices() {
//   const v = useVendorData();
//   const { toast, showToast, bal, status } = v;
//   const navigate = useNavigate();

//   const [suppliers, setSuppliers] = useState({});
//   const [loading, setLoading] = useState(true);
//   const [q, setQ] = useState('');
//   const [onlyOpen, setOnlyOpen] = useState(false);

//   const loadAll = useCallback(async () => {
//     setLoading(true);
//     try {
//       const list = (await api.get('/ap/vendors')).data;
//       const res = await Promise.allSettled((Array.isArray(list) ? list : []).map((x) => api.get(`/ap/vendor/${x.id}`)));
//       const map = {};
//       res.forEach((r) => {
//         if (r.status === 'fulfilled' && r.value.ok && r.value.data) map[r.value.data.id] = r.value.data;
//       });
//       setSuppliers(map);
//     } catch (e) {
//       showToast(e.message || 'Failed to load invoices');
//     } finally {
//       setLoading(false);
//     }
//   }, [showToast]);
//   useEffect(() => { loadAll(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

//   const allRows = useMemo(
//     () => Object.values(suppliers).flatMap((s) => s.invoices.map((inv) => ({ inv, sup: s }))),
//     [suppliers],
//   );
//   const rows = useMemo(() => {
//     const t = q.trim().toLowerCase();
//     return allRows.filter(({ inv, sup }) => {
//       if (onlyOpen && bal(inv) <= 0.001) return false;
//       if (!t) return true;
//       return [inv.no, inv.note, sup.name].some((x) => String(x || '').toLowerCase().includes(t));
//     });
//   }, [allRows, q, onlyOpen]); // eslint-disable-line react-hooks/exhaustive-deps
//   const totalBal = useMemo(() => round2(rows.reduce((s, r) => s + bal(r.inv), 0)), [rows]); // eslint-disable-line react-hooks/exhaustive-deps

//   async function cancelInvoice(id) {
//     const res = await api.post('/ap/cancel_invoice', { invoice_id: id });
//     if (!res.data.ok) return showToast(res.data.error || 'Cancel failed');
//     await loadAll();
//     showToast(`Invoice ${res.data.invoiceNo} cancelled.`);
//   }

//   return (
//     <Page>
//       <div className="mx-auto w-full max-w-6xl space-y-6">
//         <div className="flex flex-wrap items-end justify-between gap-3">
//           <div>
//             <div className="mb-1 flex items-center gap-2 text-xs font-medium text-indigo-600">
//               <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" /> Accounts Payable
//             </div>
//             <h2 className="text-xl font-bold tracking-tight text-slate-900">{TITLE}</h2>
//             <p className="mt-0.5 text-sm text-slate-500">{SUBTITLE}</p>
//           </div>
//           <div className="flex items-center gap-2">
//             <PageGuideSheet guide={vendorPaymentsGuide} />
//             <Button type="button" onClick={() => navigate('/dashboard/ap-ar/payable/new')}>
//               <Plus size={16} className="mr-2" /> Add payable invoice
//             </Button>
//           </div>
//         </div>

//         <div className={card}>
//           <div className="flex flex-wrap items-center gap-3 border-b border-slate-100 px-6 py-4">
//             <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600"><Receipt size={16} /></div>
//             <div className="mr-auto">
//               <h3 className={title}>Payable invoices</h3>
//               <p className="mt-1 text-xs text-slate-400">{rows.length} invoices</p>
//             </div>
//             <div className="relative w-64">
//               <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
//               <input className={`${inp} pl-9`} placeholder="Search invoice or supplier…" value={q} onChange={(e) => setQ(e.target.value)} />
//             </div>
//             <label className="flex items-center gap-2 text-sm text-slate-600">
//               <input type="checkbox" className="accent-indigo-600" checked={onlyOpen} onChange={(e) => setOnlyOpen(e.target.checked)} /> Unpaid only
//             </label>
//           </div>

//           <div className="p-6">
//             <div className={TBLW}>
//               <table className={TABLE}>
//                 <thead>
//                   <tr>
//                     <th className={TH}>Invoice</th>
//                     <th className={TH}>Supplier</th>
//                     <th className={TH}>Due</th>
//                     <th className={TH}>Status</th>
//                     <th className={THN}>Balance</th>
//                     <th className={THN}>Actions</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {rows.map(({ inv: i, sup }) => {
//                     const st = status(i);
//                     const editable = Number(i.paid) <= 0.001; // edit only until the first payment
//                     return (
//                       <tr key={i.id}>
//                         <td className={TD}>
//                           <span className={MONO}>{i.no}</span>
//                           {i.note && <small className={`${NT} text-apar-mute`}>{i.note}</small>}
//                           {i.links?.length > 0 && <small className={`${NT} text-apar-ok`}>Linked to {i.links.map((l) => `${l.advNo} (${money(l.amt)})`).join(', ')}</small>}
//                         </td>
//                         <td className={`${TD} font-medium`}>{sup.name}</td>
//                         <td className={TD}>{i.due}</td>
//                         <td className={TD}><span className={`${TAG} ${TAG_COLOR[st[1]]}`}>{st[0]}</span></td>
//                         <td className={`${TDN} ${MONO}`}>{money(bal(i))}</td>
//                         <td className={TD}>
//                           <div className="flex items-center justify-end gap-2">
//                             <AttachmentsButton entityType="AP_INVOICE" entityId={i.id} />
//                             {editable && (
//                              <Link
//   to={`/dashboard/ap-ar/payable/edit/${i.id}`}
//   state={{ supplierId: sup.id, supplierName: sup.name }}
//   title="Edit invoice" aria-label="Edit invoice"
//   className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-600 hover:bg-blue-50 hover:text-blue-600">
//   <Pencil size={16} />
// </Link>
//                             )}
//                             {editable && <button type="button" className={XLINK} onClick={() => cancelInvoice(i.id)}>Cancel</button>}
//                           </div>
//                         </td>
//                       </tr>
//                     );
//                   })}
//                   {!rows.length && (
//                     <tr><td colSpan={6} className={TD_EMPTY}>{loading ? 'Loading…' : 'No invoices found.'}</td></tr>
//                   )}
//                 </tbody>
//                 {rows.length > 0 && (
//                   <tfoot>
//                     <tr>
//                       <td colSpan={4} className={TFN}>Total ({rows.length} invoices)</td>
//                       <td className={`${TFN} ${MONO}`}>{money(totalBal)}</td>
//                       <td className={TFN} />
//                     </tr>
//                   </tfoot>
//                 )}
//               </table>
//             </div>
//           </div>
//         </div>
//       </div>
//       <Toast text={toast} />
//     </Page>
//   );
// }

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Pencil, Plus, Receipt, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { api, money, round2 } from '../../api';
import AttachmentsButton from '../../components/AttachmentsButton.jsx';
import { PageGuideSheet } from '../../vendor-guide/page-guide-sheet';
import { vendorPaymentsGuide } from '../../vendor-guide/vendor-payment-guide';
import { Page, NT, TAG, TAG_COLOR, XLINK, MONO, TODAY } from '../../components/vendor-payments/ui.jsx';
import { Toast } from '../../components/vendor-payments/VendorShell.jsx';
import { card, title, inp, TBLW, TABLE, TH, THN, TD, TDN, TD_EMPTY, TFN } from './payableUi';

const TITLE = 'Payable invoices';
const SUBTITLE = 'All supplier invoices. Add a new invoice to record it and pay it.';

const VENDOR_KEY = 'ap_selected_vendor'; // same key useVendorData uses: the supplier last worked on
const PAGE_SIZES = [10, 25, 50, 100];
const DEFAULT_PAGE_SIZE = 50;
const CONCURRENCY = 6; // supplier requests in flight at the same time

/**
 * Kept outside the component, so it survives leaving and re-entering this page.
 * Coming back to the list shows these rows at once, then refreshes them in the background.
 */
const listCache = { order: [], map: {} };

const bal = (i) => Number(i.balance);
function status(i) {
  const b = bal(i);
  if (b <= 0.001) return ['Paid', 'paid'];
  if (i.due < TODAY) return ['Overdue', 'over'];
  if (Number(i.advanceAdjusted) + Number(i.paid) > 0) return ['Partial', 'part'];
  return ['Open', ''];
}

// run `worker` over `ids`, at most `limit` at a time
async function runPool(ids, limit, worker) {
  let next = 0;
  const runners = Array.from({ length: Math.min(limit, ids.length) }, async () => {
    while (next < ids.length) {
      const id = ids[next++];
      await worker(id);
    }
  });
  await Promise.all(runners);
}

export default function PayableInvoices() {
  const navigate = useNavigate();

  const [toast, setToast] = useState('');
  const toastTimer = useRef(null);
  const showToast = useCallback((t) => {
    setToast(t);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(''), 3200);
  }, []);

  // start from the cache: if it has data, the list is visible immediately
  const [order, setOrder] = useState(listCache.order);
  const [suppliers, setSuppliers] = useState(listCache.map);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState({ done: 0, total: 0 });
  const loadSeq = useRef(0);

  const [q, setQ] = useState('');
  const [onlyOpen, setOnlyOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);

  const putSupplier = useCallback((id, data) => {
    listCache.map = { ...listCache.map, [String(id)]: data };
    setSuppliers(listCache.map);
  }, []);

  // All suppliers' invoices. Rows appear as each supplier arrives (no waiting for the slowest one).
  const loadAll = useCallback(async () => {
    const seq = ++loadSeq.current;
    setLoading(true);
    try {
      const res = await api.get('/ap/vendors');
      if (seq !== loadSeq.current) return;
      const list = Array.isArray(res.data) ? res.data : [];
      const ids = list.map((x) => String(x.id));

      // forget suppliers that no longer exist
      const kept = {};
      ids.forEach((id) => { if (listCache.map[id]) kept[id] = listCache.map[id]; });
      listCache.order = ids;
      listCache.map = kept;
      setOrder(ids);
      setSuppliers(kept);

      // the supplier worked on last (just created / edited / paid) is refreshed first
      let last = '';
      try { last = sessionStorage.getItem(VENDOR_KEY) || ''; } catch { /* ignore */ }
      const queue = last && ids.includes(last) ? [last, ...ids.filter((id) => id !== last)] : ids;

      setProgress({ done: 0, total: queue.length });
      await runPool(queue, CONCURRENCY, async (id) => {
        try {
          const r = await api.get(`/ap/vendor/${id}`);
          if (r.ok && r.data) putSupplier(id, r.data);
        } catch { /* one supplier failing must not block the whole list */ }
        if (seq === loadSeq.current) setProgress((p) => ({ ...p, done: p.done + 1 }));
      });
    } catch (e) {
      showToast(e.message || 'Failed to load invoices');
    } finally {
      if (seq === loadSeq.current) setLoading(false);
    }
  }, [putSupplier, showToast]);
  useEffect(() => { loadAll(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // after a change only that supplier is reloaded, not all of them
  async function refreshSupplier(id) {
    const r = await api.get(`/ap/vendor/${id}`);
    if (r.ok && r.data) putSupplier(id, r.data);
  }

  const allRows = useMemo(
    () => order.flatMap((id) => (suppliers[id] ? suppliers[id].invoices.map((inv) => ({ inv, sup: suppliers[id] })) : [])),
    [order, suppliers],
  );
  const rows = useMemo(() => {
    const t = q.trim().toLowerCase();
    return allRows.filter(({ inv, sup }) => {
      // Unpaid only: nothing paid yet (no cash, no advance), so Paid and Partial invoices are hidden
      if (onlyOpen && (bal(inv) <= 0.001 || Number(inv.advanceAdjusted) + Number(inv.paid) > 0.001)) return false;
      if (!t) return true;
      return [inv.no, inv.note, sup.name].some((x) => String(x || '').toLowerCase().includes(t));
    });
  }, [allRows, q, onlyOpen]);
  const totalBal = useMemo(() => round2(rows.reduce((s, r) => s + bal(r.inv), 0)), [rows]);

  // ---- pagination (over the filtered list) ----
  const totalPages = Math.max(1, Math.ceil(rows.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const startIdx = (safePage - 1) * pageSize;
  const pageRows = rows.slice(startIdx, startIdx + pageSize);
  const fromNo = rows.length ? startIdx + 1 : 0;
  const toNo = Math.min(startIdx + pageSize, rows.length);

  async function cancelInvoice(id, supId) {
    const res = await api.post('/ap/cancel_invoice', { invoice_id: id });
    if (!res.data.ok) return showToast(res.data.error || 'Cancel failed');
    await refreshSupplier(supId);
    showToast(`Invoice ${res.data.invoiceNo} cancelled.`);
  }

  const loadingNote = loading && progress.total > 0 ? ` · updating ${progress.done}/${progress.total} suppliers…` : '';

  return (
    <Page>
      <div className="mx-auto w-full max-w-6xl space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="mb-1 flex items-center gap-2 text-xs font-medium text-indigo-600">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" /> Accounts Payable
            </div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900">{TITLE}</h2>
            <p className="mt-0.5 text-sm text-slate-500">{SUBTITLE}</p>
          </div>
          <div className="flex items-center gap-2">
            <PageGuideSheet guide={vendorPaymentsGuide} />
            <Button type="button" onClick={() => navigate('/dashboard/ap-ar/payable/new')}>
              <Plus size={16} className="mr-2" /> Add payable invoice
            </Button>
          </div>
        </div>

        <div className={card}>
          <div className="flex flex-wrap items-center gap-3 border-b border-slate-100 px-6 py-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600"><Receipt size={16} /></div>
            <div className="mr-auto">
              <h3 className={title}>Payable invoices</h3>
              <p className="mt-1 text-xs text-slate-400">{rows.length} invoices{loadingNote}</p>
            </div>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                className={`${inp} pl-9`}
                placeholder="Search invoice or supplier…"
                value={q}
                onChange={(e) => { setQ(e.target.value); setPage(1); }}
              />
            </div>
            <label className="flex items-center gap-2 text-sm text-slate-600">
              <input
                type="checkbox"
                className="accent-indigo-600"
                checked={onlyOpen}
                onChange={(e) => { setOnlyOpen(e.target.checked); setPage(1); }}
              /> Unpaid only
            </label>
          </div>

          <div className="p-6">
            <div className={TBLW}>
              <table className={TABLE}>
                <thead>
                  <tr>
                    <th className={TH}>Invoice</th>
                    <th className={TH}>Supplier</th>
                    <th className={TH}>Due</th>
                    <th className={TH}>Status</th>
                    <th className={THN}>Balance</th>
                    <th className={THN}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {pageRows.map(({ inv: i, sup }) => {
                    const st = status(i);
                    const canEdit = st[0] !== 'Paid'; // Open, Overdue and Partial can be edited; Paid cannot
                    const canCancel = Number(i.paid) <= 0.001;
                    return (
                      <tr key={`${sup.id}-${i.id}`}>
                        <td className={TD}>
                          <span className={MONO}>{i.no}</span>
                          {i.note && <small className={`${NT} text-apar-mute`}>{i.note}</small>}
                          {i.links?.length > 0 && <small className={`${NT} text-apar-ok`}>Linked to {i.links.map((l) => `${l.advNo} (${money(l.amt)})`).join(', ')}</small>}
                        </td>
                        <td className={`${TD} font-medium`}>{sup.name}</td>
                        <td className={TD}>{i.due}</td>
                        <td className={TD}><span className={`${TAG} ${TAG_COLOR[st[1]]}`}>{st[0]}</span></td>
                        <td className={`${TDN} ${MONO}`}>{money(bal(i))}</td>
                        <td className={TD}>
                          <div className="flex items-center justify-end gap-2">
                            <AttachmentsButton entityType="AP_INVOICE" entityId={i.id} />
                            {canEdit && (
                              <Link
                                to={`/dashboard/ap-ar/payable/edit/${i.id}`}
                                state={{ supplierId: sup.id, supplierName: sup.name }}
                                title="Edit invoice" aria-label="Edit invoice"
                                className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-600 hover:bg-blue-50 hover:text-blue-600">
                                <Pencil size={16} />
                              </Link>
                            )}
                            {canCancel && <button type="button" className={XLINK} onClick={() => cancelInvoice(i.id, sup.id)}>Cancel</button>}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                  {!rows.length && (
                    <tr>
                      <td colSpan={6} className={TD_EMPTY}>
                        {loading
                          ? `Loading invoices…${progress.total ? ` (${progress.done}/${progress.total} suppliers)` : ''}`
                          : 'No invoices found.'}
                      </td>
                    </tr>
                  )}
                </tbody>
                {rows.length > 0 && (
                  <tfoot>
                    <tr>
                      <td colSpan={4} className={TFN}>Total balance ({rows.length} invoices)</td>
                      <td className={`${TFN} ${MONO}`}>{money(totalBal)}</td>
                      <td className={TFN} />
                    </tr>
                  </tfoot>
                )}
              </table>
            </div>
          </div>

          {/* Pagination */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-6 py-3 text-sm text-slate-600">
            <div className="flex items-center gap-2">
              <span>Rows per page</span>
              <div className="w-24">
                <select
                  className={inp}
                  value={pageSize}
                  onChange={(e) => { setPageSize(Number(e.target.value)); setPage(1); }}
                >
                  {PAGE_SIZES.map((n) => <option key={n} value={n}>{n}</option>)}
                </select>
              </div>
            </div>
            <span>{fromNo}–{toNo} of {rows.length}</span>
            <div className="flex items-center gap-2">
              <Button type="button" variant="outline" size="sm" disabled={safePage <= 1} onClick={() => setPage(1)}>First</Button>
              <Button type="button" variant="outline" size="sm" disabled={safePage <= 1} onClick={() => setPage(safePage - 1)}>Previous</Button>
              <span className="px-1">Page {safePage} / {totalPages}</span>
              <Button type="button" variant="outline" size="sm" disabled={safePage >= totalPages} onClick={() => setPage(safePage + 1)}>Next</Button>
              <Button type="button" variant="outline" size="sm" disabled={safePage >= totalPages} onClick={() => setPage(totalPages)}>Last</Button>
            </div>
          </div>
        </div>
      </div>
      <Toast text={toast} />
    </Page>
  );
}