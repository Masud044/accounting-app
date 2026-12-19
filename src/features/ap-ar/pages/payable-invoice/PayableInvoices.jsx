

// // // // import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
// // // // import { Link, useNavigate } from 'react-router-dom';
// // // // import { Pencil, Plus, Receipt, Search } from 'lucide-react';
// // // // import { Button } from '@/components/ui/button';
// // // // import { api, money, round2 } from '../../api';
// // // // import AttachmentsButton from '../../components/AttachmentsButton.jsx';
// // // // import { PageGuideSheet } from '../../vendor-guide/page-guide-sheet';
// // // // import { vendorPaymentsGuide } from '../../vendor-guide/vendor-payment-guide';
// // // // import { Page, NT, TAG, TAG_COLOR, XLINK, MONO, TODAY } from '../../components/vendor-payments/ui.jsx';
// // // // import { Toast } from '../../components/vendor-payments/VendorShell.jsx';
// // // // import { card, title, inp, TBLW, TABLE, TH, THN, TD, TDN, TD_EMPTY, TFN } from './payableUi';

// // // // const TITLE = 'Payable invoices';
// // // // const SUBTITLE = 'All supplier invoices. Add a new invoice to record it and pay it.';

// // // // const VENDOR_KEY = 'ap_selected_vendor'; // same key useVendorData uses: the supplier last worked on
// // // // const PAGE_SIZES = [10, 25, 50, 100];
// // // // const DEFAULT_PAGE_SIZE = 50;
// // // // const CONCURRENCY = 6; // supplier requests in flight at the same time

// // // // /**
// // // //  * Kept outside the component, so it survives leaving and re-entering this page.
// // // //  * Coming back to the list shows these rows at once, then refreshes them in the background.
// // // //  */
// // // // const listCache = { order: [], map: {} };

// // // // const bal = (i) => Number(i.balance);
// // // // function status(i) {
// // // //   const b = bal(i);
// // // //   if (b <= 0.001) return ['Paid', 'paid'];
// // // //   if (i.due < TODAY) return ['Overdue', 'over'];
// // // //   if (Number(i.advanceAdjusted) + Number(i.paid) > 0) return ['Partial', 'part'];
// // // //   return ['Open', ''];
// // // // }

// // // // // run `worker` over `ids`, at most `limit` at a time
// // // // async function runPool(ids, limit, worker) {
// // // //   let next = 0;
// // // //   const runners = Array.from({ length: Math.min(limit, ids.length) }, async () => {
// // // //     while (next < ids.length) {
// // // //       const id = ids[next++];
// // // //       await worker(id);
// // // //     }
// // // //   });
// // // //   await Promise.all(runners);
// // // // }

// // // // export default function PayableInvoices() {
// // // //   const navigate = useNavigate();

// // // //   const [toast, setToast] = useState('');
// // // //   const toastTimer = useRef(null);
// // // //   const showToast = useCallback((t) => {
// // // //     setToast(t);
// // // //     clearTimeout(toastTimer.current);
// // // //     toastTimer.current = setTimeout(() => setToast(''), 3200);
// // // //   }, []);

// // // //   // start from the cache: if it has data, the list is visible immediately
// // // //   const [order, setOrder] = useState(listCache.order);
// // // //   const [suppliers, setSuppliers] = useState(listCache.map);
// // // //   const [loading, setLoading] = useState(true);
// // // //   const [progress, setProgress] = useState({ done: 0, total: 0 });
// // // //   const loadSeq = useRef(0);

// // // //   const [q, setQ] = useState('');
// // // //   const [onlyOpen, setOnlyOpen] = useState(false);
// // // //   const [page, setPage] = useState(1);
// // // //   const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);

// // // //   const putSupplier = useCallback((id, data) => {
// // // //     listCache.map = { ...listCache.map, [String(id)]: data };
// // // //     setSuppliers(listCache.map);
// // // //   }, []);

// // // //   // All suppliers' invoices. Rows appear as each supplier arrives (no waiting for the slowest one).
// // // //   const loadAll = useCallback(async () => {
// // // //     const seq = ++loadSeq.current;
// // // //     setLoading(true);
// // // //     try {
// // // //       const res = await api.get('/ap/vendors');
// // // //       if (seq !== loadSeq.current) return;
// // // //       const list = Array.isArray(res.data) ? res.data : [];
// // // //       const ids = list.map((x) => String(x.id));

// // // //       // forget suppliers that no longer exist
// // // //       const kept = {};
// // // //       ids.forEach((id) => { if (listCache.map[id]) kept[id] = listCache.map[id]; });
// // // //       listCache.order = ids;
// // // //       listCache.map = kept;
// // // //       setOrder(ids);
// // // //       setSuppliers(kept);

// // // //       // the supplier worked on last (just created / edited / paid) is refreshed first
// // // //       let last = '';
// // // //       try { last = sessionStorage.getItem(VENDOR_KEY) || ''; } catch { /* ignore */ }
// // // //       const queue = last && ids.includes(last) ? [last, ...ids.filter((id) => id !== last)] : ids;

// // // //       setProgress({ done: 0, total: queue.length });
// // // //       await runPool(queue, CONCURRENCY, async (id) => {
// // // //         try {
// // // //           const r = await api.get(`/ap/vendor/${id}`);
// // // //           if (r.ok && r.data) putSupplier(id, r.data);
// // // //         } catch { /* one supplier failing must not block the whole list */ }
// // // //         if (seq === loadSeq.current) setProgress((p) => ({ ...p, done: p.done + 1 }));
// // // //       });
// // // //     } catch (e) {
// // // //       showToast(e.message || 'Failed to load invoices');
// // // //     } finally {
// // // //       if (seq === loadSeq.current) setLoading(false);
// // // //     }
// // // //   }, [putSupplier, showToast]);
// // // //   useEffect(() => { loadAll(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

// // // //   // after a change only that supplier is reloaded, not all of them
// // // //   async function refreshSupplier(id) {
// // // //     const r = await api.get(`/ap/vendor/${id}`);
// // // //     if (r.ok && r.data) putSupplier(id, r.data);
// // // //   }

// // // //   const allRows = useMemo(
// // // //     () => order.flatMap((id) => (suppliers[id] ? suppliers[id].invoices.map((inv) => ({ inv, sup: suppliers[id] })) : [])),
// // // //     [order, suppliers],
// // // //   );
// // // //   const rows = useMemo(() => {
// // // //     const t = q.trim().toLowerCase();
// // // //     return allRows.filter(({ inv, sup }) => {
// // // //       // Unpaid only: nothing paid yet (no cash, no advance), so Paid and Partial invoices are hidden
// // // //       if (onlyOpen && (bal(inv) <= 0.001 || Number(inv.advanceAdjusted) + Number(inv.paid) > 0.001)) return false;
// // // //       if (!t) return true;
// // // //       return [inv.no, inv.note, sup.name].some((x) => String(x || '').toLowerCase().includes(t));
// // // //     });
// // // //   }, [allRows, q, onlyOpen]);
// // // //   const totalBal = useMemo(() => round2(rows.reduce((s, r) => s + bal(r.inv), 0)), [rows]);

// // // //   // ---- pagination (over the filtered list) ----
// // // //   const totalPages = Math.max(1, Math.ceil(rows.length / pageSize));
// // // //   const safePage = Math.min(page, totalPages);
// // // //   const startIdx = (safePage - 1) * pageSize;
// // // //   const pageRows = rows.slice(startIdx, startIdx + pageSize);
// // // //   const fromNo = rows.length ? startIdx + 1 : 0;
// // // //   const toNo = Math.min(startIdx + pageSize, rows.length);

// // // //   async function cancelInvoice(id, supId) {
// // // //     const res = await api.post('/ap/cancel_invoice', { invoice_id: id });
// // // //     if (!res.data.ok) return showToast(res.data.error || 'Cancel failed');
// // // //     await refreshSupplier(supId);
// // // //     showToast(`Invoice ${res.data.invoiceNo} cancelled.`);
// // // //   }

// // // //   const loadingNote = loading && progress.total > 0 ? ` · updating ${progress.done}/${progress.total} suppliers…` : '';

// // // //   return (
// // // //     <Page>
// // // //       <div className="mx-auto w-full max-w-6xl space-y-6">
// // // //         <div className="flex flex-wrap items-end justify-between gap-3">
// // // //           <div>
// // // //             <div className="mb-1 flex items-center gap-2 text-xs font-medium text-indigo-600">
// // // //               <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" /> Accounts Payable
// // // //             </div>
// // // //             <h2 className="text-xl font-bold tracking-tight text-slate-900">{TITLE}</h2>
// // // //             <p className="mt-0.5 text-sm text-slate-500">{SUBTITLE}</p>
// // // //           </div>
// // // //           <div className="flex items-center gap-2">
// // // //             <PageGuideSheet guide={vendorPaymentsGuide} />
// // // //             <Button type="button" onClick={() => navigate('/dashboard/ap-ar/payable/new')}>
// // // //               <Plus size={16} className="mr-2" /> Add payable invoice
// // // //             </Button>
// // // //           </div>
// // // //         </div>

// // // //         <div className={card}>
// // // //           <div className="flex flex-wrap items-center gap-3 border-b border-slate-100 px-6 py-4">
// // // //             <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600"><Receipt size={16} /></div>
// // // //             <div className="mr-auto">
// // // //               <h3 className={title}>Payable invoices</h3>
// // // //               <p className="mt-1 text-xs text-slate-400">{rows.length} invoices{loadingNote}</p>
// // // //             </div>
// // // //             <div className="relative w-64">
// // // //               <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
// // // //               <input
// // // //                 className={`${inp} pl-9`}
// // // //                 placeholder="Search invoice or supplier…"
// // // //                 value={q}
// // // //                 onChange={(e) => { setQ(e.target.value); setPage(1); }}
// // // //               />
// // // //             </div>
// // // //             <label className="flex items-center gap-2 text-sm text-slate-600">
// // // //               <input
// // // //                 type="checkbox"
// // // //                 className="accent-indigo-600"
// // // //                 checked={onlyOpen}
// // // //                 onChange={(e) => { setOnlyOpen(e.target.checked); setPage(1); }}
// // // //               /> Unpaid only
// // // //             </label>
// // // //           </div>

// // // //           <div className="p-6">
// // // //             <div className={TBLW}>
// // // //               <table className={TABLE}>
// // // //                 <thead>
// // // //                   <tr>
// // // //                     <th className={TH}>Invoice</th>
// // // //                     <th className={TH}>Supplier</th>
// // // //                     <th className={TH}>Due</th>
// // // //                     <th className={TH}>Status</th>
// // // //                     <th className={THN}>Balance</th>
// // // //                     <th className={THN}>Actions</th>
// // // //                   </tr>
// // // //                 </thead>
// // // //                 <tbody>
// // // //                   {pageRows.map(({ inv: i, sup }) => {
// // // //                     const st = status(i);
// // // //                     const canEdit = st[0] !== 'Paid'; // Open, Overdue and Partial can be edited; Paid cannot
// // // //                     const canCancel = Number(i.paid) <= 0.001;
// // // //                     return (
// // // //                       <tr key={`${sup.id}-${i.id}`}>
// // // //                         <td className={TD}>
// // // //                           <span className={MONO}>{i.no}</span>
// // // //                           {i.note && <small className={`${NT} text-apar-mute`}>{i.note}</small>}
// // // //                           {i.links?.length > 0 && <small className={`${NT} text-apar-ok`}>Linked to {i.links.map((l) => `${l.advNo} (${money(l.amt)})`).join(', ')}</small>}
// // // //                         </td>
// // // //                         <td className={`${TD} font-medium`}>{sup.name}</td>
// // // //                         <td className={TD}>{i.due}</td>
// // // //                         <td className={TD}><span className={`${TAG} ${TAG_COLOR[st[1]]}`}>{st[0]}</span></td>
// // // //                         <td className={`${TDN} ${MONO}`}>{money(bal(i))}</td>
// // // //                         <td className={TD}>
// // // //                           <div className="flex items-center justify-end gap-2">
// // // //                             <AttachmentsButton entityType="AP_INVOICE" entityId={i.id} />
// // // //                             {canEdit && (
// // // //                               <Link
// // // //                                 to={`/dashboard/ap-ar/payable/edit/${i.id}`}
// // // //                                 state={{ supplierId: sup.id, supplierName: sup.name }}
// // // //                                 title="Edit invoice" aria-label="Edit invoice"
// // // //                                 className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-600 hover:bg-blue-50 hover:text-blue-600">
// // // //                                 <Pencil size={16} />
// // // //                               </Link>
// // // //                             )}
// // // //                             {canCancel && <button type="button" className={XLINK} onClick={() => cancelInvoice(i.id, sup.id)}>Cancel</button>}
// // // //                           </div>
// // // //                         </td>
// // // //                       </tr>
// // // //                     );
// // // //                   })}
// // // //                   {!rows.length && (
// // // //                     <tr>
// // // //                       <td colSpan={6} className={TD_EMPTY}>
// // // //                         {loading
// // // //                           ? `Loading invoices…${progress.total ? ` (${progress.done}/${progress.total} suppliers)` : ''}`
// // // //                           : 'No invoices found.'}
// // // //                       </td>
// // // //                     </tr>
// // // //                   )}
// // // //                 </tbody>
// // // //                 {rows.length > 0 && (
// // // //                   <tfoot>
// // // //                     <tr>
// // // //                       <td colSpan={4} className={TFN}>Total balance ({rows.length} invoices)</td>
// // // //                       <td className={`${TFN} ${MONO}`}>{money(totalBal)}</td>
// // // //                       <td className={TFN} />
// // // //                     </tr>
// // // //                   </tfoot>
// // // //                 )}
// // // //               </table>
// // // //             </div>
// // // //           </div>

// // // //           {/* Pagination */}
// // // //           <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-6 py-3 text-sm text-slate-600">
// // // //             <div className="flex items-center gap-2">
// // // //               <span>Rows per page</span>
// // // //               <div className="w-24">
// // // //                 <select
// // // //                   className={inp}
// // // //                   value={pageSize}
// // // //                   onChange={(e) => { setPageSize(Number(e.target.value)); setPage(1); }}
// // // //                 >
// // // //                   {PAGE_SIZES.map((n) => <option key={n} value={n}>{n}</option>)}
// // // //                 </select>
// // // //               </div>
// // // //             </div>
// // // //             <span>{fromNo}–{toNo} of {rows.length}</span>
// // // //             <div className="flex items-center gap-2">
// // // //               <Button type="button" variant="outline" size="sm" disabled={safePage <= 1} onClick={() => setPage(1)}>First</Button>
// // // //               <Button type="button" variant="outline" size="sm" disabled={safePage <= 1} onClick={() => setPage(safePage - 1)}>Previous</Button>
// // // //               <span className="px-1">Page {safePage} / {totalPages}</span>
// // // //               <Button type="button" variant="outline" size="sm" disabled={safePage >= totalPages} onClick={() => setPage(safePage + 1)}>Next</Button>
// // // //               <Button type="button" variant="outline" size="sm" disabled={safePage >= totalPages} onClick={() => setPage(totalPages)}>Last</Button>
// // // //             </div>
// // // //           </div>
// // // //         </div>
// // // //       </div>
// // // //       <Toast text={toast} />
// // // //     </Page>
// // // //   );
// // // // }

// // // import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
// // // import { Link, useNavigate } from 'react-router-dom';
// // // import { Eye, Pencil, Plus, Receipt, Search } from 'lucide-react';
// // // import { Button } from '@/components/ui/button';
// // // import { api, money, round2 } from '../../api';
// // // import AttachmentsButton from '../../components/AttachmentsButton.jsx';
// // // import { PageGuideSheet } from '../../vendor-guide/page-guide-sheet';
// // // import { vendorPaymentsGuide } from '../../vendor-guide/vendor-payment-guide';
// // // import { Page, NT, TAG, TAG_COLOR, XLINK, MONO, TODAY } from '../../components/vendor-payments/ui.jsx';
// // // import { TransactionDialog } from '../../components/vendor-payments/TransactionDialog.jsx';
// // // import { Toast } from '../../components/vendor-payments/VendorShell.jsx';
// // // import { card, title, lbl, inp, TBLW, TABLE, TH, THN, TD, TDN, TD_EMPTY, TFN } from './payableUi';

// // // const TITLE = 'Payable invoices';
// // // const SUBTITLE = 'All supplier invoices. Add a new invoice to record it and pay it.';

// // // const VENDOR_KEY = 'ap_selected_vendor'; // same key useVendorData uses: the supplier last worked on
// // // const PAGE_SIZES = [10, 25, 50, 100];
// // // const DEFAULT_PAGE_SIZE = 50;
// // // const CONCURRENCY = 6; // supplier requests in flight at the same time

// // // /**
// // //  * Kept outside the component, so it survives leaving and re-entering this page.
// // //  * Coming back to the list shows these rows at once, then refreshes them in the background.
// // //  */
// // // const listCache = { order: [], map: {} };

// // // const bal = (i) => Number(i.balance);
// // // // invoice date (YYYY-MM-DD) and invoice total (sum of the invoice lines)
// // // const invDate = (i) => String(i.date || i.invoiceDate || '').slice(0, 10);
// // // const invTotal = (i) => {
// // //   const t = i.total ?? i.amount;
// // //   return t !== undefined && t !== null && t !== '' ? Number(t) : round2(bal(i) + Number(i.paid || 0) + Number(i.advanceAdjusted || 0));
// // // };
// // // function status(i) {
// // //   const b = bal(i);
// // //   if (b <= 0.001) return ['Paid', 'paid'];
// // //   if (i.due < TODAY) return ['Overdue', 'over'];
// // //   if (Number(i.advanceAdjusted) + Number(i.paid) > 0) return ['Partial', 'part'];
// // //   return ['Open', ''];
// // // }

// // // // run `worker` over `ids`, at most `limit` at a time
// // // async function runPool(ids, limit, worker) {
// // //   let next = 0;
// // //   const runners = Array.from({ length: Math.min(limit, ids.length) }, async () => {
// // //     while (next < ids.length) {
// // //       const id = ids[next++];
// // //       await worker(id);
// // //     }
// // //   });
// // //   await Promise.all(runners);
// // // }

// // // export default function PayableInvoices() {
// // //   const navigate = useNavigate();

// // //   const [toast, setToast] = useState('');
// // //   const toastTimer = useRef(null);
// // //   const showToast = useCallback((t) => {
// // //     setToast(t);
// // //     clearTimeout(toastTimer.current);
// // //     toastTimer.current = setTimeout(() => setToast(''), 3200);
// // //   }, []);

// // //   // start from the cache: if it has data, the list is visible immediately
// // //   const [order, setOrder] = useState(listCache.order);
// // //   const [suppliers, setSuppliers] = useState(listCache.map);
// // //   const [loading, setLoading] = useState(true);
// // //   const [progress, setProgress] = useState({ done: 0, total: 0 });
// // //   const loadSeq = useRef(0);

// // //   const [q, setQ] = useState('');
// // //   const [onlyOpen, setOnlyOpen] = useState(false);
// // //   const [dateFrom, setDateFrom] = useState('');
// // //   const [dateTo, setDateTo] = useState('');
// // //   const [page, setPage] = useState(1);
// // //   const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
// // //   const [viewTx, setViewTx] = useState(null); // read-only invoice details dialog

// // //   const putSupplier = useCallback((id, data) => {
// // //     listCache.map = { ...listCache.map, [String(id)]: data };
// // //     setSuppliers(listCache.map);
// // //   }, []);

// // //   // All suppliers' invoices. Rows appear as each supplier arrives (no waiting for the slowest one).
// // //   const loadAll = useCallback(async () => {
// // //     const seq = ++loadSeq.current;
// // //     setLoading(true);
// // //     try {
// // //       const res = await api.get('/ap/vendors');
// // //       if (seq !== loadSeq.current) return;
// // //       const list = Array.isArray(res.data) ? res.data : [];
// // //       const ids = list.map((x) => String(x.id));

// // //       // forget suppliers that no longer exist
// // //       const kept = {};
// // //       ids.forEach((id) => { if (listCache.map[id]) kept[id] = listCache.map[id]; });
// // //       listCache.order = ids;
// // //       listCache.map = kept;
// // //       setOrder(ids);
// // //       setSuppliers(kept);

// // //       // the supplier worked on last (just created / edited / paid) is refreshed first
// // //       let last = '';
// // //       try { last = sessionStorage.getItem(VENDOR_KEY) || ''; } catch { /* ignore */ }
// // //       const queue = last && ids.includes(last) ? [last, ...ids.filter((id) => id !== last)] : ids;

// // //       setProgress({ done: 0, total: queue.length });
// // //       await runPool(queue, CONCURRENCY, async (id) => {
// // //         try {
// // //           const r = await api.get(`/ap/vendor/${id}`);
// // //           if (r.ok && r.data) putSupplier(id, r.data);
// // //         } catch { /* one supplier failing must not block the whole list */ }
// // //         if (seq === loadSeq.current) setProgress((p) => ({ ...p, done: p.done + 1 }));
// // //       });
// // //     } catch (e) {
// // //       showToast(e.message || 'Failed to load invoices');
// // //     } finally {
// // //       if (seq === loadSeq.current) setLoading(false);
// // //     }
// // //   }, [putSupplier, showToast]);
// // //   useEffect(() => { loadAll(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

// // //   // after a change only that supplier is reloaded, not all of them
// // //   async function refreshSupplier(id) {
// // //     const r = await api.get(`/ap/vendor/${id}`);
// // //     if (r.ok && r.data) putSupplier(id, r.data);
// // //   }

// // //   const allRows = useMemo(
// // //     () => order.flatMap((id) => (suppliers[id] ? suppliers[id].invoices.map((inv) => ({ inv, sup: suppliers[id] })) : [])),
// // //     [order, suppliers],
// // //   );
// // //   const rows = useMemo(() => {
// // //     const t = q.trim().toLowerCase();
// // //     return allRows.filter(({ inv, sup }) => {
// // //       // Unpaid only: nothing paid yet (no cash, no advance), so Paid and Partial invoices are hidden
// // //       if (onlyOpen && (bal(inv) <= 0.001 || Number(inv.advanceAdjusted) + Number(inv.paid) > 0.001)) return false;
// // //       // invoice date range (from / to, both included)
// // //       if (dateFrom || dateTo) {
// // //         const d = invDate(inv);
// // //         if (!d) return false;
// // //         if (dateFrom && d < dateFrom) return false;
// // //         if (dateTo && d > dateTo) return false;
// // //       }
// // //       if (!t) return true;
// // //       return [inv.no, inv.note, sup.name].some((x) => String(x || '').toLowerCase().includes(t));
// // //     });
// // //   }, [allRows, q, onlyOpen, dateFrom, dateTo]);
// // //   const totalBal = useMemo(() => round2(rows.reduce((s, r) => s + bal(r.inv), 0)), [rows]);
// // //   const totalAmt = useMemo(() => round2(rows.reduce((s, r) => s + invTotal(r.inv), 0)), [rows]);

// // //   // ---- pagination (over the filtered list) ----
// // //   const totalPages = Math.max(1, Math.ceil(rows.length / pageSize));
// // //   const safePage = Math.min(page, totalPages);
// // //   const startIdx = (safePage - 1) * pageSize;
// // //   const pageRows = rows.slice(startIdx, startIdx + pageSize);
// // //   const fromNo = rows.length ? startIdx + 1 : 0;
// // //   const toNo = Math.min(startIdx + pageSize, rows.length);

// // //   async function cancelInvoice(id, supId) {
// // //     const res = await api.post('/ap/cancel_invoice', { invoice_id: id });
// // //     if (!res.data.ok) return showToast(res.data.error || 'Cancel failed');
// // //     await refreshSupplier(supId);
// // //     showToast(`Invoice ${res.data.invoiceNo} cancelled.`);
// // //   }

// // //   const loadingNote = loading && progress.total > 0 ? ` · updating ${progress.done}/${progress.total} suppliers…` : '';

// // //   return (
// // //     <Page>
// // //       <div className="mx-auto w-full max-w-7xl space-y-6">
// // //         <div className="flex flex-wrap items-end justify-between gap-3">
// // //           <div>
// // //             <div className="mb-1 flex items-center gap-2 text-xs font-medium text-indigo-600">
// // //               <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" /> Accounts Payable
// // //             </div>
// // //             <h2 className="text-xl font-bold tracking-tight text-slate-900">{TITLE}</h2>
// // //             <p className="mt-0.5 text-sm text-slate-500">{SUBTITLE}</p>
// // //           </div>
// // //           <div className="flex items-center gap-2">
// // //             <PageGuideSheet guide={vendorPaymentsGuide} />
// // //             <Button type="button" onClick={() => navigate('/dashboard/ap-ar/payable/new')}>
// // //               <Plus size={16} className="mr-2" /> Add payable invoice
// // //             </Button>
// // //           </div>
// // //         </div>

// // //         <div className={card}>
// // //           <div className="flex flex-wrap items-end gap-3 border-b border-slate-100 px-6 py-4">
// // //             <div className="flex h-8 w-8 items-center justify-center self-center rounded-lg bg-indigo-50 text-indigo-600"><Receipt size={16} /></div>
// // //             <div className="mr-auto self-center">
// // //               <h3 className={title}>Payable invoices</h3>
// // //               <p className="mt-1 text-xs text-slate-400">{rows.length} invoices{loadingNote}</p>
// // //             </div>
// // //             <div>
// // //               <label className={lbl}>Invoice date from</label>
// // //               <input className={`${inp} w-40`} type="date" value={dateFrom} max={dateTo || undefined}
// // //                 onChange={(e) => { setDateFrom(e.target.value); setPage(1); }} />
// // //             </div>
// // //             <div>
// // //               <label className={lbl}>To</label>
// // //               <input className={`${inp} w-40`} type="date" value={dateTo} min={dateFrom || undefined}
// // //                 onChange={(e) => { setDateTo(e.target.value); setPage(1); }} />
// // //             </div>
// // //             {(dateFrom || dateTo) && (
// // //               <Button type="button" variant="outline" size="sm" onClick={() => { setDateFrom(''); setDateTo(''); setPage(1); }}>Clear dates</Button>
// // //             )}
// // //             <div className="relative w-64">
// // //               <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
// // //               <input
// // //                 className={`${inp} pl-9`}
// // //                 placeholder="Search invoice, supplier or description…"
// // //                 value={q}
// // //                 onChange={(e) => { setQ(e.target.value); setPage(1); }}
// // //               />
// // //             </div>
// // //             <label className="flex items-center gap-2 self-center text-sm text-slate-600">
// // //               <input
// // //                 type="checkbox"
// // //                 className="accent-indigo-600"
// // //                 checked={onlyOpen}
// // //                 onChange={(e) => { setOnlyOpen(e.target.checked); setPage(1); }}
// // //               /> Unpaid only
// // //             </label>
// // //           </div>

// // //           <div className="p-6">
// // //             <div className={TBLW}>
// // //               <table className={TABLE}>
// // //                 <thead>
// // //                   <tr>
// // //                     <th className={TH}>Invoice</th>
// // //                     <th className={TH}>Date</th>
// // //                     <th className={TH}>Supplier</th>
// // //                     <th className={TH}>Description</th>
// // //                     <th className={TH}>Due</th>
// // //                     <th className={TH}>Status</th>
// // //                     <th className={THN}>Amount</th>
// // //                     <th className={THN}>Balance</th>
// // //                     <th className={THN}>Actions</th>
// // //                   </tr>
// // //                 </thead>
// // //                 <tbody>
// // //                   {pageRows.map(({ inv: i, sup }) => {
// // //                     const st = status(i);
// // //                     const isPaid = st[0] === 'Paid';
// // //                     const canEdit = !isPaid; // Open, Overdue and Partial can be edited
// // //                     const canCancel = Number(i.paid) <= 0.001;
// // //                     return (
// // //                       <tr key={`${sup.id}-${i.id}`}>
// // //                         <td className={TD}>
// // //                           <span className={MONO}>{i.no}</span>
// // //                           {i.links?.length > 0 && <small className={`${NT} text-apar-ok`}>Linked to {i.links.map((l) => `${l.advNo} (${money(l.amt)})`).join(', ')}</small>}
// // //                         </td>
// // //                         <td className={`${TD} whitespace-nowrap`}>{invDate(i) || '-'}</td>
// // //                         <td className={`${TD} font-medium`}>{sup.name}</td>
// // //                         <td className={`${TD} max-w-[260px]`}>
// // //                           <div className="truncate text-slate-600" title={i.note || ''}>{i.note || '-'}</div>
// // //                         </td>
// // //                         <td className={`${TD} whitespace-nowrap`}>{i.due}</td>
// // //                         <td className={TD}><span className={`${TAG} ${TAG_COLOR[st[1]]}`}>{st[0]}</span></td>
// // //                         <td className={`${TDN} ${MONO}`}>{money(invTotal(i))}</td>
// // //                         <td className={`${TDN} ${MONO}`}>{money(bal(i))}</td>
// // //                         <td className={TD}>
// // //                           <div className="flex items-center justify-end gap-2">
// // //                             <AttachmentsButton entityType="AP_INVOICE" entityId={i.id} />
// // //                             {isPaid && (
// // //                               <button
// // //                                 type="button"
// // //                                 title="View invoice" aria-label="View invoice"
// // //                                 onClick={() => setViewTx({ sourceType: 'INVOICE', sourceId: i.id })}
// // //                                 className="inline-flex h-8 w-8 items-center justify-center rounded-md text-indigo-500 hover:bg-indigo-50 hover:text-indigo-700">
// // //                                 <Eye size={16} />
// // //                               </button>
// // //                             )}
// // //                             {canEdit && (
// // //                               <Link
// // //                                 to={`/dashboard/ap-ar/payable/edit/${i.id}`}
// // //                                 state={{ supplierId: sup.id, supplierName: sup.name }}
// // //                                 title="Edit invoice" aria-label="Edit invoice"
// // //                                 className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-600 hover:bg-blue-50 hover:text-blue-600">
// // //                                 <Pencil size={16} />
// // //                               </Link>
// // //                             )}
// // //                             {canCancel && <button type="button" className={XLINK} onClick={() => cancelInvoice(i.id, sup.id)}>Cancel</button>}
// // //                           </div>
// // //                         </td>
// // //                       </tr>
// // //                     );
// // //                   })}
// // //                   {!rows.length && (
// // //                     <tr>
// // //                       <td colSpan={9} className={TD_EMPTY}>
// // //                         {loading
// // //                           ? `Loading invoices…${progress.total ? ` (${progress.done}/${progress.total} suppliers)` : ''}`
// // //                           : 'No invoices found.'}
// // //                       </td>
// // //                     </tr>
// // //                   )}
// // //                 </tbody>
// // //                 {rows.length > 0 && (
// // //                   <tfoot>
// // //                     <tr>
// // //                       <td colSpan={6} className={TFN}>Total ({rows.length} invoices)</td>
// // //                       <td className={`${TFN} ${MONO}`}>{money(totalAmt)}</td>
// // //                       <td className={`${TFN} ${MONO}`}>{money(totalBal)}</td>
// // //                       <td className={TFN} />
// // //                     </tr>
// // //                   </tfoot>
// // //                 )}
// // //               </table>
// // //             </div>
// // //           </div>

// // //           {/* Pagination */}
// // //           <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-6 py-3 text-sm text-slate-600">
// // //             <div className="flex items-center gap-2">
// // //               <span>Rows per page</span>
// // //               <div className="w-24">
// // //                 <select
// // //                   className={inp}
// // //                   value={pageSize}
// // //                   onChange={(e) => { setPageSize(Number(e.target.value)); setPage(1); }}
// // //                 >
// // //                   {PAGE_SIZES.map((n) => <option key={n} value={n}>{n}</option>)}
// // //                 </select>
// // //               </div>
// // //             </div>
// // //             <span>{fromNo}–{toNo} of {rows.length}</span>
// // //             <div className="flex items-center gap-2">
// // //               <Button type="button" variant="outline" size="sm" disabled={safePage <= 1} onClick={() => setPage(1)}>First</Button>
// // //               <Button type="button" variant="outline" size="sm" disabled={safePage <= 1} onClick={() => setPage(safePage - 1)}>Previous</Button>
// // //               <span className="px-1">Page {safePage} / {totalPages}</span>
// // //               <Button type="button" variant="outline" size="sm" disabled={safePage >= totalPages} onClick={() => setPage(safePage + 1)}>Next</Button>
// // //               <Button type="button" variant="outline" size="sm" disabled={safePage >= totalPages} onClick={() => setPage(totalPages)}>Last</Button>
// // //             </div>
// // //           </div>
// // //         </div>
// // //       </div>
// // //       {viewTx && <TransactionDialog tx={viewTx} onClose={() => setViewTx(null)} />}
// // //       <Toast text={toast} />
// // //     </Page>
// // //   );
// // // }

// // import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
// // import { Link, useNavigate } from 'react-router-dom';
// // import { ChevronDown, Eye, Pencil, Plus, Receipt, Search } from 'lucide-react';
// // import { create } from 'zustand';
// // import { Button } from '@/components/ui/button';
// // import { api, money, round2 } from '../../api';
// // import AttachmentsButton from '../../components/AttachmentsButton.jsx';
// // import { PageGuideSheet } from '../../vendor-guide/page-guide-sheet';
// // import { vendorPaymentsGuide } from '../../vendor-guide/vendor-payment-guide';
// // import { Page, TAG, TAG_COLOR, XLINK, MONO, TODAY } from '../../components/vendor-payments/ui.jsx';
// // import { TransactionDialog } from '../../components/vendor-payments/TransactionDialog.jsx';
// // import { Toast } from '../../components/vendor-payments/VendorShell.jsx';
// // import { card, title, lbl, inp, TABLE, TH, THN, TD, TDN, TFN } from './payableUi';

// // const TITLE = 'Payable invoices';
// // const SUBTITLE = 'All supplier invoices. Add a new invoice to record it and pay it.';

// // const VENDOR_KEY = 'ap_selected_vendor'; // same key useVendorData uses: the supplier last worked on
// // const PAGE_SIZES = [10, 25, 50, 100];
// // const DEFAULT_PAGE_SIZE = 50;
// // const CONCURRENCY = 6; // supplier requests in flight at the same time
// // const PIN_HEADER_ABOVE = 15; // header is pinned only when the page has more rows than this
// // const SKELETON_ROWS = 8;

// // /**
// //  * Kept outside the component, so it survives leaving and re-entering this page.
// //  * Coming back to the list shows these rows at once, then refreshes them in the background.
// //  */
// // const listCache = { order: [], map: {} };

// // /** Active (highlighted) row. One id at a time; clicking the same row again clears it. */
// // const useActiveRow = create((set) => ({
// //   activeId: null,
// //   toggle: (id) => set((s) => ({ activeId: s.activeId === id ? null : id })),
// // }));

// // const bal = (i) => Number(i.balance);
// // // invoice date (YYYY-MM-DD) and invoice total (sum of the invoice lines)
// // const invDate = (i) => String(i.date || i.invoiceDate || '').slice(0, 10);
// // const invTotal = (i) => {
// //   const t = i.total ?? i.amount;
// //   return t !== undefined && t !== null && t !== '' ? Number(t) : round2(bal(i) + Number(i.paid || 0) + Number(i.advanceAdjusted || 0));
// // };
// // function status(i) {
// //   const b = bal(i);
// //   if (b <= 0.001) return ['Paid', 'paid'];
// //   if (i.due < TODAY) return ['Overdue', 'over'];
// //   if (Number(i.advanceAdjusted) + Number(i.paid) > 0) return ['Partial', 'part'];
// //   return ['Open', ''];
// // }
// // const linkedText = (i) => (i.links?.length > 0 ? `Linked to ${i.links.map((l) => `${l.advNo} (${money(l.amt)})`).join(', ')}` : '');

// // // run `worker` over `ids`, at most `limit` at a time
// // async function runPool(ids, limit, worker) {
// //   let next = 0;
// //   const runners = Array.from({ length: Math.min(limit, ids.length) }, async () => {
// //     while (next < ids.length) {
// //       const id = ids[next++];
// //       await worker(id);
// //     }
// //   });
// //   await Promise.all(runners);
// // }

// // /* ---------- table-design styles (local, shared tokens in payableUi are untouched) ---------- */
// // const TABLE_FIXED = `${TABLE} !border-separate border-spacing-0`; // sticky borders need separate borders
// // const CELL = 'h-12 !py-0 whitespace-nowrap'; // fixed 48px row, one line, never wraps
// // const PIN_L = 'sticky left-0 z-10 border-r border-slate-200'; // identity column
// // const PIN_R = 'sticky right-0 z-10 border-l border-slate-200'; // actions column
// // const BTN_ICON = 'inline-flex h-8 w-8 items-center justify-center rounded-md focus-visible:outline-2 focus-visible:outline-indigo-500';
// // const BTN_PHONE = 'inline-flex h-10 items-center justify-center gap-2 rounded-md border border-slate-200 bg-white px-3 text-sm font-medium focus-visible:outline-2 focus-visible:outline-indigo-500';

// // const Skel = ({ w = 'w-full' }) => <div className={`h-3 ${w} animate-pulse rounded bg-slate-200 motion-reduce:animate-none`} />;

// // export default function PayableInvoices() {
// //   const navigate = useNavigate();

// //   const [toast, setToast] = useState('');
// //   const toastTimer = useRef(null);
// //   const showToast = useCallback((t) => {
// //     setToast(t);
// //     clearTimeout(toastTimer.current);
// //     toastTimer.current = setTimeout(() => setToast(''), 3200);
// //   }, []);

// //   // start from the cache: if it has data, the list is visible immediately
// //   const [order, setOrder] = useState(listCache.order);
// //   const [suppliers, setSuppliers] = useState(listCache.map);
// //   const [loading, setLoading] = useState(true);
// //   const [loadError, setLoadError] = useState('');
// //   const [progress, setProgress] = useState({ done: 0, total: 0 });
// //   const loadSeq = useRef(0);

// //   const [q, setQ] = useState('');
// //   const [onlyOpen, setOnlyOpen] = useState(false);
// //   const [dateFrom, setDateFrom] = useState('');
// //   const [dateTo, setDateTo] = useState('');
// //   const [page, setPage] = useState(1);
// //   const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
// //   const [viewTx, setViewTx] = useState(null); // read-only invoice details dialog
// //   const [openId, setOpenId] = useState(null); // phone layout: the one expanded row

// //   const activeId = useActiveRow((s) => s.activeId);
// //   const toggleActive = useActiveRow((s) => s.toggle);

// //   const putSupplier = useCallback((id, data) => {
// //     listCache.map = { ...listCache.map, [String(id)]: data };
// //     setSuppliers(listCache.map);
// //   }, []);

// //   // All suppliers' invoices. Rows appear as each supplier arrives (no waiting for the slowest one).
// //   const loadAll = useCallback(async () => {
// //     const seq = ++loadSeq.current;
// //     setLoading(true);
// //     setLoadError('');
// //     try {
// //       const res = await api.get('/ap/vendors');
// //       if (seq !== loadSeq.current) return;
// //       const list = Array.isArray(res.data) ? res.data : [];
// //       const ids = list.map((x) => String(x.id));

// //       // forget suppliers that no longer exist
// //       const kept = {};
// //       ids.forEach((id) => { if (listCache.map[id]) kept[id] = listCache.map[id]; });
// //       listCache.order = ids;
// //       listCache.map = kept;
// //       setOrder(ids);
// //       setSuppliers(kept);

// //       // the supplier worked on last (just created / edited / paid) is refreshed first
// //       let last = '';
// //       try { last = sessionStorage.getItem(VENDOR_KEY) || ''; } catch { /* ignore */ }
// //       const queue = last && ids.includes(last) ? [last, ...ids.filter((id) => id !== last)] : ids;

// //       setProgress({ done: 0, total: queue.length });
// //       await runPool(queue, CONCURRENCY, async (id) => {
// //         try {
// //           const r = await api.get(`/ap/vendor/${id}`);
// //           if (r.ok && r.data) putSupplier(id, r.data);
// //         } catch { /* one supplier failing must not block the whole list */ }
// //         if (seq === loadSeq.current) setProgress((p) => ({ ...p, done: p.done + 1 }));
// //       });
// //     } catch (e) {
// //       const msg = e.message || 'Failed to load invoices';
// //       setLoadError(msg);
// //       showToast(msg);
// //     } finally {
// //       if (seq === loadSeq.current) setLoading(false);
// //     }
// //   }, [putSupplier, showToast]);
// //   useEffect(() => { loadAll(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

// //   // after a change only that supplier is reloaded, not all of them
// //   async function refreshSupplier(id) {
// //     const r = await api.get(`/ap/vendor/${id}`);
// //     if (r.ok && r.data) putSupplier(id, r.data);
// //   }

// //   const allRows = useMemo(
// //     () => order.flatMap((id) => (suppliers[id] ? suppliers[id].invoices.map((inv) => ({ inv, sup: suppliers[id] })) : [])),
// //     [order, suppliers],
// //   );
// //   const rows = useMemo(() => {
// //     const t = q.trim().toLowerCase();
// //     return allRows.filter(({ inv, sup }) => {
// //       // Unpaid only: nothing paid yet (no cash, no advance), so Paid and Partial invoices are hidden
// //       if (onlyOpen && (bal(inv) <= 0.001 || Number(inv.advanceAdjusted) + Number(inv.paid) > 0.001)) return false;
// //       // invoice date range (from / to, both included)
// //       if (dateFrom || dateTo) {
// //         const d = invDate(inv);
// //         if (!d) return false;
// //         if (dateFrom && d < dateFrom) return false;
// //         if (dateTo && d > dateTo) return false;
// //       }
// //       if (!t) return true;
// //       return [inv.no, inv.note, sup.name].some((x) => String(x || '').toLowerCase().includes(t));
// //     });
// //   }, [allRows, q, onlyOpen, dateFrom, dateTo]);
// //   const totalBal = useMemo(() => round2(rows.reduce((s, r) => s + bal(r.inv), 0)), [rows]);
// //   const totalAmt = useMemo(() => round2(rows.reduce((s, r) => s + invTotal(r.inv), 0)), [rows]);

// //   // ---- pagination (over the filtered list) ----
// //   const totalPages = Math.max(1, Math.ceil(rows.length / pageSize));
// //   const safePage = Math.min(page, totalPages);
// //   const startIdx = (safePage - 1) * pageSize;
// //   const pageRows = rows.slice(startIdx, startIdx + pageSize);
// //   const fromNo = rows.length ? startIdx + 1 : 0;
// //   const toNo = Math.min(startIdx + pageSize, rows.length);

// //   async function cancelInvoice(id, supId) {
// //     const res = await api.post('/ap/cancel_invoice', { invoice_id: id });
// //     if (!res.data.ok) return showToast(res.data.error || 'Cancel failed');
// //     await refreshSupplier(supId);
// //     showToast(`Invoice ${res.data.invoiceNo} cancelled.`);
// //   }

// //   const loadingNote = loading && progress.total > 0 ? ` · updating ${progress.done}/${progress.total} suppliers…` : '';
// //   const showSkeleton = loading && !rows.length;
// //   const pinHead = pageRows.length > PIN_HEADER_ABOVE; // header pinned only for long pages
// //   const hTop = pinHead ? 'sticky top-0 z-20' : '';
// //   const hLeft = `sticky left-0 border-r border-slate-200 ${pinHead ? 'top-0 z-30' : 'z-20'}`;
// //   const hRight = `sticky right-0 border-l border-slate-200 ${pinHead ? 'top-0 z-30' : 'z-20'}`;

// //   return (
// //     <Page>
// //       <div className="mx-auto w-full max-w-7xl space-y-6">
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

// //         <div className={card}>
// //           <div className="flex flex-wrap items-end gap-3 border-b border-slate-100 px-6 py-4">
// //             <div className="flex h-8 w-8 items-center justify-center self-center rounded-lg bg-indigo-50 text-indigo-600"><Receipt size={16} /></div>
// //             <div className="mr-auto self-center">
// //               <h3 className={title}>Payable invoices</h3>
// //               <p className="mt-1 text-xs text-slate-400">{rows.length} invoices{loadingNote}</p>
// //             </div>
// //             <div className="flex items-center gap-2 self-center">
// //               <label className={`${lbl} !mb-0 whitespace-nowrap`}>Invoice From Date</label>
// //               <input className={`${inp} w-40`} type="date" value={dateFrom} max={dateTo || undefined}
// //                 onChange={(e) => { setDateFrom(e.target.value); setPage(1); }} />
// //             </div>
// //             <div className="flex items-center gap-2 self-center">
// //               <label className={`${lbl} !mb-0 whitespace-nowrap`}>To Date</label>
// //               <input className={`${inp} w-40`} type="date" value={dateTo} min={dateFrom || undefined}
// //                 onChange={(e) => { setDateTo(e.target.value); setPage(1); }} />
// //             </div>
// //             {(dateFrom || dateTo) && (
// //               <Button type="button" variant="outline" size="sm" onClick={() => { setDateFrom(''); setDateTo(''); setPage(1); }}>Clear dates</Button>
// //             )}
// //             <div className="relative w-64">
// //               <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
// //               <input
// //                 className={`${inp} pl-9`}
// //                 placeholder="Search invoice, supplier or description…"
// //                 value={q}
// //                 onChange={(e) => { setQ(e.target.value); setPage(1); }}
// //               />
// //             </div>
// //             <label className="flex items-center gap-2 self-center text-sm text-slate-600">
// //               <input
// //                 type="checkbox"
// //                 className="accent-indigo-600"
// //                 checked={onlyOpen}
// //                 onChange={(e) => { setOnlyOpen(e.target.checked); setPage(1); }}
// //               /> Unpaid only
// //             </label>
// //           </div>

// //           {/* The table's own container: below ~800px wide it switches from table to rows */}
// //           <div className="@container p-6">
// //             {/* ================= Desktop / wide: real table ================= */}
// //             <div className="hidden @min-[800px]:block">
// //               {/* single scroll container (never nested); bounded height only when the header is pinned */}
// //               <div className={`overflow-auto rounded-lg border border-slate-200 ${pinHead ? 'max-h-[calc(100dvh-20rem)]' : ''}`}>
// //                 <table className={`${TABLE_FIXED} min-w-[1300px]`}>
// //                   <thead>
// //                     <tr>
// //                       <th scope="col" className={`${TH} ${hLeft} w-[260px] min-w-[260px]`}>Invoice</th>
// //                       <th scope="col" className={`${TH} ${hTop} w-[110px] min-w-[110px]`}>Date</th>
// //                       <th scope="col" className={`${TH} ${hTop} min-w-[160px]`}>Supplier</th>
// //                       <th scope="col" className={`${TH} ${hTop} min-w-[220px]`}>Description</th>
// //                       <th scope="col" className={`${TH} ${hTop} w-[110px] min-w-[110px]`}>Due</th>
// //                       <th scope="col" className={`${TH} ${hTop} w-[100px] min-w-[100px]`}>Status</th>
// //                       <th scope="col" className={`${THN} ${hTop} w-[130px] min-w-[130px]`}>Amount</th>
// //                       <th scope="col" className={`${THN} ${hTop} w-[130px] min-w-[130px]`}>Balance</th>
// //                       <th scope="col" className={`${THN} ${hRight} w-[170px] min-w-[170px]`}>Actions</th>
// //                     </tr>
// //                   </thead>
// //                   <tbody>
// //                     {showSkeleton && Array.from({ length: SKELETON_ROWS }, (_, n) => (
// //                       <tr key={`sk-${n}`} className="h-12">
// //                         <td className={`${TD} ${CELL} ${PIN_L} bg-white`}><Skel w="w-32" /></td>
// //                         <td className={`${TD} ${CELL}`}><Skel w="w-20" /></td>
// //                         <td className={`${TD} ${CELL}`}><Skel w="w-28" /></td>
// //                         <td className={`${TD} ${CELL}`}><Skel /></td>
// //                         <td className={`${TD} ${CELL}`}><Skel w="w-20" /></td>
// //                         <td className={`${TD} ${CELL}`}><Skel w="w-16" /></td>
// //                         <td className={`${TDN} ${CELL}`}><Skel w="w-20" /></td>
// //                         <td className={`${TDN} ${CELL}`}><Skel w="w-20" /></td>
// //                         <td className={`${TD} ${CELL} ${PIN_R} bg-white`}><Skel w="w-24" /></td>
// //                       </tr>
// //                     ))}
// //                     {!showSkeleton && pageRows.map(({ inv: i, sup }) => {
// //                       const st = status(i);
// //                       const isPaid = st[0] === 'Paid';
// //                       const canEdit = !isPaid; // Open, Overdue and Partial can be edited
// //                       const canCancel = Number(i.paid) <= 0.001;
// //                       const rowKey = `${sup.id}-${i.id}`;
// //                       const active = activeId === rowKey;
// //                       // same solid colour on every cell, so pinned cells match the row
// //                       const bg = active ? 'bg-indigo-100' : 'bg-white group-hover:bg-slate-50';
// //                       const linked = linkedText(i);
// //                       return (
// //                         <tr
// //                           key={rowKey}
// //                           tabIndex={0}
// //                           aria-current={active ? 'true' : undefined}
// //                           onClick={() => toggleActive(rowKey)}
// //                           onKeyDown={(e) => {
// //                             if (e.key === 'Enter' && e.target === e.currentTarget) { e.preventDefault(); toggleActive(rowKey); }
// //                           }}
// //                           className="group h-12 cursor-pointer outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-indigo-500"
// //                         >
// //                           <td className={`${TD} ${CELL} ${PIN_L} ${bg}`}>
// //                             <div className="max-w-[236px] truncate" title={`${i.no}${linked ? ` — ${linked}` : ''}`}>
// //                               <span className={MONO}>{i.no}</span>
// //                               {linked && <span className="ml-2 text-xs text-apar-ok">{linked}</span>}
// //                             </div>
// //                           </td>
// //                           <td className={`${TD} ${CELL} ${bg}`}>{invDate(i) || '—'}</td>
// //                           <td className={`${TD} ${CELL} ${bg} font-medium`}>
// //                             <div className="max-w-[220px] truncate" title={sup.name}>{sup.name}</div>
// //                           </td>
// //                           <td className={`${TD} ${CELL} ${bg} w-full min-w-[220px] max-w-0`}>
// //                             <div className="truncate text-slate-600" title={i.note || ''}>{i.note || '—'}</div>
// //                           </td>
// //                           <td className={`${TD} ${CELL} ${bg}`}>{i.due || '—'}</td>
// //                           <td className={`${TD} ${CELL} ${bg}`}><span className={`${TAG} ${TAG_COLOR[st[1]]}`}>{st[0]}</span></td>
// //                           <td className={`${TDN} ${CELL} ${bg} ${MONO}`}>{money(invTotal(i))}</td>
// //                           <td className={`${TDN} ${CELL} ${bg} ${MONO}`}>{money(bal(i))}</td>
// //                           <td className={`${TD} ${CELL} ${PIN_R} ${bg}`}>
// //                             {/* actions never toggle the row highlight */}
// //                             <div
// //                               className="flex items-center justify-end gap-2"
// //                               onClick={(e) => e.stopPropagation()}
// //                               onKeyDown={(e) => e.stopPropagation()}
// //                             >
// //                               <AttachmentsButton entityType="AP_INVOICE" entityId={i.id} />
// //                               {isPaid && (
// //                                 <button
// //                                   type="button"
// //                                   title="View invoice" aria-label="View invoice"
// //                                   onClick={() => setViewTx({ sourceType: 'INVOICE', sourceId: i.id })}
// //                                   className={`${BTN_ICON} text-indigo-500 hover:bg-indigo-50 hover:text-indigo-700`}>
// //                                   <Eye size={16} />
// //                                 </button>
// //                               )}
// //                               {canEdit && (
// //                                 <Link
// //                                   to={`/dashboard/ap-ar/payable/edit/${i.id}`}
// //                                   state={{ supplierId: sup.id, supplierName: sup.name }}
// //                                   title="Edit invoice" aria-label="Edit invoice"
// //                                   className={`${BTN_ICON} text-slate-600 hover:bg-blue-50 hover:text-blue-600`}>
// //                                   <Pencil size={16} />
// //                                 </Link>
// //                               )}
// //                               {canCancel && <button type="button" className={XLINK} onClick={() => cancelInvoice(i.id, sup.id)}>Cancel</button>}
// //                             </div>
// //                           </td>
// //                         </tr>
// //                       );
// //                     })}
// //                   </tbody>
// //                   {!showSkeleton && rows.length > 0 && (
// //                     <tfoot>
// //                       <tr>
// //                         <td className={`${PIN_L} border-t bg-slate-50 px-3 py-2.5 text-left font-semibold text-slate-900 whitespace-nowrap`}>
// //                           Total ({rows.length} invoices)
// //                         </td>
// //                         <td colSpan={5} className="border-t border-slate-200 bg-slate-50" />
// //                         <td className={`${TFN} ${MONO} whitespace-nowrap border-t border-slate-200`}>{money(totalAmt)}</td>
// //                         <td className={`${TFN} ${MONO} whitespace-nowrap border-t border-slate-200`}>{money(totalBal)}</td>
// //                         <td className={`${PIN_R} border-t bg-slate-50`} />
// //                       </tr>
// //                     </tfoot>
// //                   )}
// //                 </table>
// //               </div>
// //             </div>

// //             {/* ================= Phone / narrow: rows ================= */}
// //             <div className="@min-[800px]:hidden">
// //               <ul className="divide-y divide-slate-100 overflow-hidden rounded-lg border border-slate-200 bg-white">
// //                 {showSkeleton && Array.from({ length: 6 }, (_, n) => (
// //                   <li key={`psk-${n}`} className="flex min-h-[64px] flex-col justify-center gap-2 px-4 py-3">
// //                     <div className="flex items-center justify-between gap-4"><Skel w="w-28" /><Skel w="w-16" /></div>
// //                     <div className="flex items-center gap-3"><Skel w="w-14" /><Skel w="w-32" /></div>
// //                   </li>
// //                 ))}
// //                 {!showSkeleton && pageRows.map(({ inv: i, sup }) => {
// //                   const st = status(i);
// //                   const isPaid = st[0] === 'Paid';
// //                   const canEdit = !isPaid;
// //                   const canCancel = Number(i.paid) <= 0.001;
// //                   const rowKey = `${sup.id}-${i.id}`;
// //                   const open = openId === rowKey;
// //                   const linked = linkedText(i);
// //                   return (
// //                     <li key={rowKey}>
// //                       <button
// //                         type="button"
// //                         aria-expanded={open}
// //                         onClick={() => setOpenId(open ? null : rowKey)}
// //                         className="flex min-h-[64px] w-full flex-col justify-center gap-1 px-4 py-2 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-indigo-500"
// //                       >
// //                         <span className="flex items-center justify-between gap-3">
// //                           <span className={`${MONO} truncate font-medium text-slate-800`}>{i.no}</span>
// //                           <span className={`${MONO} shrink-0 tabular-nums text-slate-900`}>{money(bal(i))}</span>
// //                         </span>
// //                         <span className="flex items-center gap-2">
// //                           <span className={`${TAG} ${TAG_COLOR[st[1]]} shrink-0`}>{st[0]}</span>
// //                           <span className="min-w-0 flex-1 truncate text-xs text-slate-500">{sup.name} · Due {i.due || '—'}</span>
// //                           <ChevronDown
// //                             size={16}
// //                             className={`shrink-0 text-slate-400 transition-transform duration-200 ease-out motion-reduce:transition-none ${open ? 'rotate-180' : ''}`}
// //                           />
// //                         </span>
// //                       </button>

// //                       {/* expands in place: only fields not already on the row, plus actions */}
// //                       <div
// //                         className={`grid transition-[grid-template-rows,opacity,visibility] duration-200 ease-out motion-reduce:transition-none ${open ? 'visible grid-rows-[1fr] opacity-100' : 'invisible grid-rows-[0fr] opacity-0'}`}
// //                       >
// //                         <div className="overflow-hidden">
// //                           <div className="space-y-3 bg-slate-50 px-4 py-3">
// //                             <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
// //                               <div>
// //                                 <dt className="text-xs text-slate-500">Invoice date</dt>
// //                                 <dd className="text-slate-800">{invDate(i) || '—'}</dd>
// //                               </div>
// //                               <div>
// //                                 <dt className="text-xs text-slate-500">Amount</dt>
// //                                 <dd className={`${MONO} tabular-nums text-slate-800`}>{money(invTotal(i))}</dd>
// //                               </div>
// //                               <div className="col-span-2">
// //                                 <dt className="text-xs text-slate-500">Description</dt>
// //                                 <dd className="line-clamp-2 text-slate-800">{i.note || '—'}</dd>
// //                               </div>
// //                               {linked && <div className="col-span-2 text-xs text-apar-ok">{linked}</div>}
// //                             </dl>
// //                             <div className="flex flex-wrap items-center gap-2">
// //                               <AttachmentsButton entityType="AP_INVOICE" entityId={i.id} />
// //                               {isPaid && (
// //                                 <button type="button" className={`${BTN_PHONE} text-indigo-600`} onClick={() => setViewTx({ sourceType: 'INVOICE', sourceId: i.id })}>
// //                                   <Eye size={16} /> View
// //                                 </button>
// //                               )}
// //                               {canEdit && (
// //                                 <Link
// //                                   to={`/dashboard/ap-ar/payable/edit/${i.id}`}
// //                                   state={{ supplierId: sup.id, supplierName: sup.name }}
// //                                   className={`${BTN_PHONE} text-slate-700`}>
// //                                   <Pencil size={16} /> Edit
// //                                 </Link>
// //                               )}
// //                               {canCancel && (
// //                                 <button type="button" className={`${BTN_PHONE} text-red-600`} onClick={() => cancelInvoice(i.id, sup.id)}>
// //                                   Cancel
// //                                 </button>
// //                               )}
// //                             </div>
// //                           </div>
// //                         </div>
// //                       </div>
// //                     </li>
// //                   );
// //                 })}
// //               </ul>
// //               {!showSkeleton && rows.length > 0 && (
// //                 <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-900">
// //                   <span>Total ({rows.length} invoices)</span>
// //                   <span className={`${MONO} tabular-nums`}>Amount {money(totalAmt)} · Balance {money(totalBal)}</span>
// //                 </div>
// //               )}
// //             </div>

// //             {/* Empty / error state (both layouts) */}
// //             {!loading && !rows.length && (
// //               <div className="flex flex-col items-center gap-3 px-3 py-10 text-center" role={loadError && !allRows.length ? 'alert' : 'status'}>
// //                 <p className="text-sm text-slate-500">{loadError && !allRows.length ? loadError : 'No invoices found.'}</p>
// //                 {loadError && !allRows.length ? (
// //                   <Button type="button" variant="outline" size="sm" onClick={loadAll}>Retry</Button>
// //                 ) : (
// //                   <Button type="button" size="sm" onClick={() => navigate('/dashboard/ap-ar/payable/new')}>
// //                     <Plus size={16} className="mr-2" /> Add payable invoice
// //                   </Button>
// //                 )}
// //               </div>
// //             )}
// //             {showSkeleton && (
// //               <p className="sr-only" role="status">
// //                 Loading invoices…{progress.total ? ` (${progress.done}/${progress.total} suppliers)` : ''}
// //               </p>
// //             )}
// //           </div>

// //           {/* Pagination */}
// //           <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-6 py-3 text-sm text-slate-600">
// //             <div className="flex items-center gap-2">
// //               <span>Rows per page</span>
// //               <div className="w-24">
// //                 <select
// //                   className={inp}
// //                   value={pageSize}
// //                   onChange={(e) => { setPageSize(Number(e.target.value)); setPage(1); }}
// //                 >
// //                   {PAGE_SIZES.map((n) => <option key={n} value={n}>{n}</option>)}
// //                 </select>
// //               </div>
// //             </div>
// //             <span>{fromNo}–{toNo} of {rows.length}</span>
// //             <div className="flex items-center gap-2">
// //               <Button type="button" variant="outline" size="sm" disabled={safePage <= 1} onClick={() => setPage(1)}>First</Button>
// //               <Button type="button" variant="outline" size="sm" disabled={safePage <= 1} onClick={() => setPage(safePage - 1)}>Previous</Button>
// //               <span className="px-1">Page {safePage} / {totalPages}</span>
// //               <Button type="button" variant="outline" size="sm" disabled={safePage >= totalPages} onClick={() => setPage(safePage + 1)}>Next</Button>
// //               <Button type="button" variant="outline" size="sm" disabled={safePage >= totalPages} onClick={() => setPage(totalPages)}>Last</Button>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //       {viewTx && <TransactionDialog tx={viewTx} onClose={() => setViewTx(null)} />}
// //       <Toast text={toast} />
// //     </Page>
// //   );
// // }

// import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { ChevronDown, Eye, Pencil, Plus, Receipt, Search } from 'lucide-react';
// import { create } from 'zustand';
// import { Button } from '@/components/ui/button';
// import { api, money, round2 } from '../../api';
// import AttachmentsButton from '../../components/AttachmentsButton.jsx';
// import { PageGuideSheet } from '../../vendor-guide/page-guide-sheet';
// import { vendorPaymentsGuide } from '../../vendor-guide/vendor-payment-guide';
// import { Page, TAG, TAG_COLOR, XLINK, MONO, TODAY } from '../../components/vendor-payments/ui.jsx';
// import { TransactionDialog } from '../../components/vendor-payments/TransactionDialog.jsx';
// import { Toast } from '../../components/vendor-payments/VendorShell.jsx';
// import { card, title, lbl, inp, TABLE, TH, THN, TD, TDN, TFN } from './payableUi';

// const TITLE = 'Payable invoices';

// const VENDOR_KEY = 'ap_selected_vendor'; // same key useVendorData uses: the supplier last worked on
// const PAGE_SIZES = [10, 25, 50, 100];
// const DEFAULT_PAGE_SIZE = 50;
// const CONCURRENCY = 6; // supplier requests in flight at the same time
// const PIN_HEADER_ABOVE = 15; // header is pinned only when the page has more rows than this
// const SKELETON_ROWS = 8;

// /**
//  * Kept outside the component, so it survives leaving and re-entering this page.
//  * Coming back to the list shows these rows at once, then refreshes them in the background.
//  */
// const listCache = { order: [], map: {} };

// /** Active (highlighted) row. One id at a time; clicking the same row again clears it. */
// const useActiveRow = create((set) => ({
//   activeId: null,
//   toggle: (id) => set((s) => ({ activeId: s.activeId === id ? null : id })),
// }));

// const bal = (i) => Number(i.balance);
// // invoice date (YYYY-MM-DD) and invoice total (sum of the invoice lines)
// const invDate = (i) => String(i.date || i.invoiceDate || '').slice(0, 10);
// const invTotal = (i) => {
//   const t = i.total ?? i.amount;
//   return t !== undefined && t !== null && t !== '' ? Number(t) : round2(bal(i) + Number(i.paid || 0) + Number(i.advanceAdjusted || 0));
// };
// function status(i) {
//   const b = bal(i);
//   if (b <= 0.001) return ['Paid', 'paid'];
//   if (i.due < TODAY) return ['Overdue', 'over'];
//   if (Number(i.advanceAdjusted) + Number(i.paid) > 0) return ['Partial', 'part'];
//   return ['Open', ''];
// }
// const linkedText = (i) => (i.links?.length > 0 ? `Linked to ${i.links.map((l) => `${l.advNo} (${money(l.amt)})`).join(', ')}` : '');

// // run `worker` over `ids`, at most `limit` at a time
// async function runPool(ids, limit, worker) {
//   let next = 0;
//   const runners = Array.from({ length: Math.min(limit, ids.length) }, async () => {
//     while (next < ids.length) {
//       const id = ids[next++];
//       await worker(id);
//     }
//   });
//   await Promise.all(runners);
// }

// /* ---------- table-design styles (local, shared tokens in payableUi are untouched) ---------- */
// const TABLE_FIXED = `${TABLE} !border-separate border-spacing-0`; // sticky borders need separate borders
// const CELL = 'h-12 !py-0 whitespace-nowrap'; // fixed 48px row, one line, never wraps
// const PIN_L = 'sticky left-0 z-10 border-r border-slate-200'; // identity column
// const PIN_R = 'sticky right-0 z-10 border-l border-slate-200'; // actions column
// const BTN_ICON = 'inline-flex h-8 w-8 items-center justify-center rounded-md focus-visible:outline-2 focus-visible:outline-indigo-500';
// const BTN_PHONE = 'inline-flex h-10 items-center justify-center gap-2 rounded-md border border-slate-200 bg-white px-3 text-sm font-medium focus-visible:outline-2 focus-visible:outline-indigo-500';

// const Skel = ({ w = 'w-full' }) => <div className={`h-3 ${w} animate-pulse rounded bg-slate-200 motion-reduce:animate-none`} />;

// export default function PayableInvoices() {
//   const navigate = useNavigate();

//   const [toast, setToast] = useState('');
//   const toastTimer = useRef(null);
//   const showToast = useCallback((t) => {
//     setToast(t);
//     clearTimeout(toastTimer.current);
//     toastTimer.current = setTimeout(() => setToast(''), 3200);
//   }, []);

//   // start from the cache: if it has data, the list is visible immediately
//   const [order, setOrder] = useState(listCache.order);
//   const [suppliers, setSuppliers] = useState(listCache.map);
//   const [loading, setLoading] = useState(true);
//   const [loadError, setLoadError] = useState('');
//   const [progress, setProgress] = useState({ done: 0, total: 0 });
//   const loadSeq = useRef(0);

//   const [q, setQ] = useState('');
//   const [onlyOpen, setOnlyOpen] = useState(false);
//   const [dateFrom, setDateFrom] = useState('');
//   const [dateTo, setDateTo] = useState('');
//   const [page, setPage] = useState(1);
//   const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
//   const [viewTx, setViewTx] = useState(null); // read-only invoice details dialog
//   const [openId, setOpenId] = useState(null); // phone layout: the one expanded row

//   const activeId = useActiveRow((s) => s.activeId);
//   const toggleActive = useActiveRow((s) => s.toggle);

//   const putSupplier = useCallback((id, data) => {
//     listCache.map = { ...listCache.map, [String(id)]: data };
//     setSuppliers(listCache.map);
//   }, []);

//   // All suppliers' invoices. Rows appear as each supplier arrives (no waiting for the slowest one).
//   const loadAll = useCallback(async () => {
//     const seq = ++loadSeq.current;
//     setLoading(true);
//     setLoadError('');
//     try {
//       const res = await api.get('/ap/vendors');
//       if (seq !== loadSeq.current) return;
//       const list = Array.isArray(res.data) ? res.data : [];
//       const ids = list.map((x) => String(x.id));

//       // forget suppliers that no longer exist
//       const kept = {};
//       ids.forEach((id) => { if (listCache.map[id]) kept[id] = listCache.map[id]; });
//       listCache.order = ids;
//       listCache.map = kept;
//       setOrder(ids);
//       setSuppliers(kept);

//       // the supplier worked on last (just created / edited / paid) is refreshed first
//       let last = '';
//       try { last = sessionStorage.getItem(VENDOR_KEY) || ''; } catch { /* ignore */ }
//       const queue = last && ids.includes(last) ? [last, ...ids.filter((id) => id !== last)] : ids;

//       setProgress({ done: 0, total: queue.length });
//       await runPool(queue, CONCURRENCY, async (id) => {
//         try {
//           const r = await api.get(`/ap/vendor/${id}`);
//           if (r.ok && r.data) putSupplier(id, r.data);
//         } catch { /* one supplier failing must not block the whole list */ }
//         if (seq === loadSeq.current) setProgress((p) => ({ ...p, done: p.done + 1 }));
//       });
//     } catch (e) {
//       const msg = e.message || 'Failed to load invoices';
//       setLoadError(msg);
//       showToast(msg);
//     } finally {
//       if (seq === loadSeq.current) setLoading(false);
//     }
//   }, [putSupplier, showToast]);
//   useEffect(() => { loadAll(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

//   // after a change only that supplier is reloaded, not all of them
//   async function refreshSupplier(id) {
//     const r = await api.get(`/ap/vendor/${id}`);
//     if (r.ok && r.data) putSupplier(id, r.data);
//   }

//   const allRows = useMemo(
//     () => order.flatMap((id) => (suppliers[id] ? suppliers[id].invoices.map((inv) => ({ inv, sup: suppliers[id] })) : [])),
//     [order, suppliers],
//   );
//   const rows = useMemo(() => {
//     const t = q.trim().toLowerCase();
//     return allRows.filter(({ inv, sup }) => {
//       // Unpaid only: nothing paid yet (no cash, no advance), so Paid and Partial invoices are hidden
//       if (onlyOpen && (bal(inv) <= 0.001 || Number(inv.advanceAdjusted) + Number(inv.paid) > 0.001)) return false;
//       // invoice date range (from / to, both included)
//       if (dateFrom || dateTo) {
//         const d = invDate(inv);
//         if (!d) return false;
//         if (dateFrom && d < dateFrom) return false;
//         if (dateTo && d > dateTo) return false;
//       }
//       if (!t) return true;
//       return [inv.no, inv.note, sup.name].some((x) => String(x || '').toLowerCase().includes(t));
//     });
//   }, [allRows, q, onlyOpen, dateFrom, dateTo]);
//   const totalBal = useMemo(() => round2(rows.reduce((s, r) => s + bal(r.inv), 0)), [rows]);
//   const totalAmt = useMemo(() => round2(rows.reduce((s, r) => s + invTotal(r.inv), 0)), [rows]);

//   // ---- pagination (over the filtered list) ----
//   const totalPages = Math.max(1, Math.ceil(rows.length / pageSize));
//   const safePage = Math.min(page, totalPages);
//   const startIdx = (safePage - 1) * pageSize;
//   const pageRows = rows.slice(startIdx, startIdx + pageSize);
//   const fromNo = rows.length ? startIdx + 1 : 0;
//   const toNo = Math.min(startIdx + pageSize, rows.length);

//   async function cancelInvoice(id, supId) {
//     const res = await api.post('/ap/cancel_invoice', { invoice_id: id });
//     if (!res.data.ok) return showToast(res.data.error || 'Cancel failed');
//     await refreshSupplier(supId);
//     showToast(`Invoice ${res.data.invoiceNo} cancelled.`);
//   }

//   const loadingNote = loading && progress.total > 0 ? ` · updating ${progress.done}/${progress.total} suppliers…` : '';
//   const showSkeleton = loading && !rows.length;
//   const pinHead = pageRows.length > PIN_HEADER_ABOVE; // header pinned only for long pages
//   const hTop = pinHead ? 'sticky top-0 z-20' : '';
//   const hLeft = `sticky left-0 border-r border-slate-200 ${pinHead ? 'top-0 z-30' : 'z-20'}`;
//   const hRight = `sticky right-0 border-l border-slate-200 ${pinHead ? 'top-0 z-30' : 'z-20'}`;

//   return (
//     <Page>
//       <div className="mx-auto w-full max-w-7xl space-y-6">
//         <div className={card}>
//           {/* Header: title on the left, Guide + Add on the right */}
//           <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-6 py-4">
//             <div className="flex items-center gap-3">
//               <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600"><Receipt size={18} /></div>
//               <div>
//                 <h3 className={title}>{TITLE}</h3>
//                 <p className="mt-0.5 text-xs text-slate-500">{rows.length} total — all supplier invoices{loadingNote}</p>
//               </div>
//             </div>
//             <div className="flex items-center gap-2">
//               <PageGuideSheet guide={vendorPaymentsGuide} />
//               <Button type="button" onClick={() => navigate('/dashboard/ap-ar/payable/new')}>
//                 <Plus size={16} className="mr-2" /> Add payable invoice
//               </Button>
//             </div>
//           </div>

//           {/* Toolbar: search, invoice date range, unpaid only */}
//           <div className="flex flex-wrap items-center gap-3 px-6 py-4">
//             <div className="relative min-w-[220px] max-w-sm flex-1">
//               <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
//               <input
//                 className={`${inp} pl-9`}
//                 placeholder="Search invoice, supplier or description…"
//                 value={q}
//                 onChange={(e) => { setQ(e.target.value); setPage(1); }}
//               />
//             </div>
//             <div className="flex items-center gap-2">
//               <label className={`${lbl} !mb-0 whitespace-nowrap`}>Invoice From Date</label>
//               <input className={`${inp} w-40`} type="date" value={dateFrom} max={dateTo || undefined}
//                 onChange={(e) => { setDateFrom(e.target.value); setPage(1); }} />
//             </div>
//             <div className="flex items-center gap-2">
//               <label className={`${lbl} !mb-0 whitespace-nowrap`}>To Date</label>
//               <input className={`${inp} w-40`} type="date" value={dateTo} min={dateFrom || undefined}
//                 onChange={(e) => { setDateTo(e.target.value); setPage(1); }} />
//             </div>
//             {(dateFrom || dateTo) && (
//               <Button type="button" variant="outline" size="sm" onClick={() => { setDateFrom(''); setDateTo(''); setPage(1); }}>Clear dates</Button>
//             )}
//             <label className="ml-auto flex items-center gap-2 text-sm text-slate-600">
//               <input
//                 type="checkbox"
//                 className="accent-indigo-600"
//                 checked={onlyOpen}
//                 onChange={(e) => { setOnlyOpen(e.target.checked); setPage(1); }}
//               /> Unpaid only
//             </label>
//           </div>

//           {/* The table's own container: below ~800px wide it switches from table to rows */}
//           <div className="@container p-6">
//             {/* ================= Desktop / wide: real table ================= */}
//             <div className="hidden @min-[800px]:block">
//               {/* single scroll container (never nested); bounded height only when the header is pinned */}
//               <div className={`overflow-auto rounded-lg border border-slate-200 ${pinHead ? 'max-h-[calc(100dvh-12rem)]' : ''}`}>
//                 <table className={`${TABLE_FIXED} min-w-[1300px]`}>
//                   <thead>
//                     <tr>
//                       <th scope="col" className={`${TH} ${hLeft} w-[260px] min-w-[260px]`}>Invoice</th>
//                       <th scope="col" className={`${TH} ${hTop} w-[110px] min-w-[110px]`}>INV Date</th>
//                       <th scope="col" className={`${TH} ${hTop} min-w-[160px]`}>Supplier</th>
//                       <th scope="col" className={`${TH} ${hTop} min-w-[220px]`}>Description</th>
//                       <th scope="col" className={`${TH} ${hTop} w-[110px] min-w-[110px]`}>Due Date</th>
//                       <th scope="col" className={`${TH} ${hTop} w-[100px] min-w-[100px]`}>Status</th>
//                       <th scope="col" className={`${THN} ${hTop} w-[130px] min-w-[130px]`}>Amount</th>
//                       <th scope="col" className={`${THN} ${hTop} w-[130px] min-w-[130px]`}>Balance</th>
//                       <th scope="col" className={`${THN} ${hRight} w-[170px] min-w-[170px]`}>Actions</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {showSkeleton && Array.from({ length: SKELETON_ROWS }, (_, n) => (
//                       <tr key={`sk-${n}`} className="h-12">
//                         <td className={`${TD} ${CELL} ${PIN_L} bg-white`}><Skel w="w-32" /></td>
//                         <td className={`${TD} ${CELL}`}><Skel w="w-20" /></td>
//                         <td className={`${TD} ${CELL}`}><Skel w="w-28" /></td>
//                         <td className={`${TD} ${CELL}`}><Skel /></td>
//                         <td className={`${TD} ${CELL}`}><Skel w="w-20" /></td>
//                         <td className={`${TD} ${CELL}`}><Skel w="w-16" /></td>
//                         <td className={`${TDN} ${CELL}`}><Skel w="w-20" /></td>
//                         <td className={`${TDN} ${CELL}`}><Skel w="w-20" /></td>
//                         <td className={`${TD} ${CELL} ${PIN_R} bg-white`}><Skel w="w-24" /></td>
//                       </tr>
//                     ))}
//                     {!showSkeleton && pageRows.map(({ inv: i, sup }) => {
//                       const st = status(i);
//                       const isPaid = st[0] === 'Paid';
//                       const canEdit = !isPaid; // Open, Overdue and Partial can be edited
//                       const canCancel = Number(i.paid) <= 0.001;
//                       const rowKey = `${sup.id}-${i.id}`;
//                       const active = activeId === rowKey;
//                       // same solid colour on every cell, so pinned cells match the row
//                       const bg = active ? 'bg-indigo-100' : 'bg-white group-hover:bg-slate-50';
//                       const linked = linkedText(i);
//                       return (
//                         <tr
//                           key={rowKey}
//                           tabIndex={0}
//                           aria-current={active ? 'true' : undefined}
//                           onClick={() => toggleActive(rowKey)}
//                           onKeyDown={(e) => {
//                             if (e.key === 'Enter' && e.target === e.currentTarget) { e.preventDefault(); toggleActive(rowKey); }
//                           }}
//                           className="group h-12 cursor-pointer outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-indigo-500"
//                         >
//                           <td className={`${TD} ${CELL} ${PIN_L} ${bg}`}>
//                             <div className="max-w-[236px] truncate" title={`${i.no}${linked ? ` — ${linked}` : ''}`}>
//                               <span className={MONO}>{i.no}</span>
//                               {linked && <span className="ml-2 text-xs text-apar-ok">{linked}</span>}
//                             </div>
//                           </td>
//                           <td className={`${TD} ${CELL} ${bg}`}>{invDate(i) || '—'}</td>
//                           <td className={`${TD} ${CELL} ${bg} font-medium`}>
//                             <div className="max-w-[220px] truncate" title={sup.name}>{sup.name}</div>
//                           </td>
//                           <td className={`${TD} ${CELL} ${bg} w-full min-w-[220px] max-w-0`}>
//                             <div className="truncate text-slate-600" title={i.note || ''}>{i.note || '—'}</div>
//                           </td>
//                           <td className={`${TD} ${CELL} ${bg}`}>{i.due || '—'}</td>
//                           <td className={`${TD} ${CELL} ${bg}`}><span className={`${TAG} ${TAG_COLOR[st[1]]}`}>{st[0]}</span></td>
//                           <td className={`${TDN} ${CELL} ${bg} ${MONO}`}>{money(invTotal(i))}</td>
//                           <td className={`${TDN} ${CELL} ${bg} ${MONO}`}>{money(bal(i))}</td>
//                           <td className={`${TD} ${CELL} ${PIN_R} ${bg}`}>
//                             {/* actions never toggle the row highlight */}
//                             <div
//                               className="flex items-center justify-end gap-2"
//                               onClick={(e) => e.stopPropagation()}
//                               onKeyDown={(e) => e.stopPropagation()}
//                             >
//                               <AttachmentsButton entityType="AP_INVOICE" entityId={i.id} />
//                               {isPaid && (
//                                 <button
//                                   type="button"
//                                   title="View invoice" aria-label="View invoice"
//                                   onClick={() => setViewTx({ sourceType: 'INVOICE', sourceId: i.id })}
//                                   className={`${BTN_ICON} text-indigo-500 hover:bg-indigo-50 hover:text-indigo-700`}>
//                                   <Eye size={16} />
//                                 </button>
//                               )}
//                               {canEdit && (
//                                 <Link
//                                   to={`/dashboard/ap-ar/payable/edit/${i.id}`}
//                                   state={{ supplierId: sup.id, supplierName: sup.name }}
//                                   title="Edit invoice" aria-label="Edit invoice"
//                                   className={`${BTN_ICON} text-slate-600 hover:bg-blue-50 hover:text-blue-600`}>
//                                   <Pencil size={16} />
//                                 </Link>
//                               )}
//                               {canCancel && <button type="button" className={XLINK} onClick={() => cancelInvoice(i.id, sup.id)}>Cancel</button>}
//                             </div>
//                           </td>
//                         </tr>
//                       );
//                     })}
//                   </tbody>
//                   {!showSkeleton && rows.length > 0 && (
//                     <tfoot>
//                       <tr>
//                         <td className={`${PIN_L} border-t bg-slate-50 px-3 py-2.5 text-left font-semibold text-slate-900 whitespace-nowrap`}>
//                           Total ({rows.length} invoices)
//                         </td>
//                         <td colSpan={5} className="border-t border-slate-200 bg-slate-50" />
//                         <td className={`${TFN} ${MONO} whitespace-nowrap border-t border-slate-200`}>{money(totalAmt)}</td>
//                         <td className={`${TFN} ${MONO} whitespace-nowrap border-t border-slate-200`}>{money(totalBal)}</td>
//                         <td className={`${PIN_R} border-t bg-slate-50`} />
//                       </tr>
//                     </tfoot>
//                   )}
//                 </table>
//               </div>
//             </div>

//             {/* ================= Phone / narrow: rows ================= */}
//             <div className="@min-[800px]:hidden">
//               <ul className="divide-y divide-slate-100 overflow-hidden rounded-lg border border-slate-200 bg-white">
//                 {showSkeleton && Array.from({ length: 6 }, (_, n) => (
//                   <li key={`psk-${n}`} className="flex min-h-[64px] flex-col justify-center gap-2 px-4 py-3">
//                     <div className="flex items-center justify-between gap-4"><Skel w="w-28" /><Skel w="w-16" /></div>
//                     <div className="flex items-center gap-3"><Skel w="w-14" /><Skel w="w-32" /></div>
//                   </li>
//                 ))}
//                 {!showSkeleton && pageRows.map(({ inv: i, sup }) => {
//                   const st = status(i);
//                   const isPaid = st[0] === 'Paid';
//                   const canEdit = !isPaid;
//                   const canCancel = Number(i.paid) <= 0.001;
//                   const rowKey = `${sup.id}-${i.id}`;
//                   const open = openId === rowKey;
//                   const linked = linkedText(i);
//                   return (
//                     <li key={rowKey}>
//                       <button
//                         type="button"
//                         aria-expanded={open}
//                         onClick={() => setOpenId(open ? null : rowKey)}
//                         className="flex min-h-[64px] w-full flex-col justify-center gap-1 px-4 py-2 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-indigo-500"
//                       >
//                         <span className="flex items-center justify-between gap-3">
//                           <span className={`${MONO} truncate font-medium text-slate-800`}>{i.no}</span>
//                           <span className={`${MONO} shrink-0 tabular-nums text-slate-900`}>{money(bal(i))}</span>
//                         </span>
//                         <span className="flex items-center gap-2">
//                           <span className={`${TAG} ${TAG_COLOR[st[1]]} shrink-0`}>{st[0]}</span>
//                           <span className="min-w-0 flex-1 truncate text-xs text-slate-500">{sup.name} · Due {i.due || '—'}</span>
//                           <ChevronDown
//                             size={16}
//                             className={`shrink-0 text-slate-400 transition-transform duration-200 ease-out motion-reduce:transition-none ${open ? 'rotate-180' : ''}`}
//                           />
//                         </span>
//                       </button>

//                       {/* expands in place: only fields not already on the row, plus actions */}
//                       <div
//                         className={`grid transition-[grid-template-rows,opacity,visibility] duration-200 ease-out motion-reduce:transition-none ${open ? 'visible grid-rows-[1fr] opacity-100' : 'invisible grid-rows-[0fr] opacity-0'}`}
//                       >
//                         <div className="overflow-hidden">
//                           <div className="space-y-3 bg-slate-50 px-4 py-3">
//                             <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
//                               <div>
//                                 <dt className="text-xs text-slate-500">Invoice date</dt>
//                                 <dd className="text-slate-800">{invDate(i) || '—'}</dd>
//                               </div>
//                               <div>
//                                 <dt className="text-xs text-slate-500">Amount</dt>
//                                 <dd className={`${MONO} tabular-nums text-slate-800`}>{money(invTotal(i))}</dd>
//                               </div>
//                               <div className="col-span-2">
//                                 <dt className="text-xs text-slate-500">Description</dt>
//                                 <dd className="line-clamp-2 text-slate-800">{i.note || '—'}</dd>
//                               </div>
//                               {linked && <div className="col-span-2 text-xs text-apar-ok">{linked}</div>}
//                             </dl>
//                             <div className="flex flex-wrap items-center gap-2">
//                               <AttachmentsButton entityType="AP_INVOICE" entityId={i.id} />
//                               {isPaid && (
//                                 <button type="button" className={`${BTN_PHONE} text-indigo-600`} onClick={() => setViewTx({ sourceType: 'INVOICE', sourceId: i.id })}>
//                                   <Eye size={16} /> View
//                                 </button>
//                               )}
//                               {canEdit && (
//                                 <Link
//                                   to={`/dashboard/ap-ar/payable/edit/${i.id}`}
//                                   state={{ supplierId: sup.id, supplierName: sup.name }}
//                                   className={`${BTN_PHONE} text-slate-700`}>
//                                   <Pencil size={16} /> Edit
//                                 </Link>
//                               )}
//                               {canCancel && (
//                                 <button type="button" className={`${BTN_PHONE} text-red-600`} onClick={() => cancelInvoice(i.id, sup.id)}>
//                                   Cancel
//                                 </button>
//                               )}
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     </li>
//                   );
//                 })}
//               </ul>
//               {!showSkeleton && rows.length > 0 && (
//                 <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-900">
//                   <span>Total ({rows.length} invoices)</span>
//                   <span className={`${MONO} tabular-nums`}>Amount {money(totalAmt)} · Balance {money(totalBal)}</span>
//                 </div>
//               )}
//             </div>

//             {/* Empty / error state (both layouts) */}
//             {!loading && !rows.length && (
//               <div className="flex flex-col items-center gap-3 px-3 py-10 text-center" role={loadError && !allRows.length ? 'alert' : 'status'}>
//                 <p className="text-sm text-slate-500">{loadError && !allRows.length ? loadError : 'No invoices found.'}</p>
//                 {loadError && !allRows.length ? (
//                   <Button type="button" variant="outline" size="sm" onClick={loadAll}>Retry</Button>
//                 ) : (
//                   <Button type="button" size="sm" onClick={() => navigate('/dashboard/ap-ar/payable/new')}>
//                     <Plus size={16} className="mr-2" /> Add payable invoice
//                   </Button>
//                 )}
//               </div>
//             )}
//             {showSkeleton && (
//               <p className="sr-only" role="status">
//                 Loading invoices…{progress.total ? ` (${progress.done}/${progress.total} suppliers)` : ''}
//               </p>
//             )}
//           </div>

//           {/* Pagination */}
//           <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-6 py-3 text-sm text-slate-600">
//             <div className="flex items-center gap-2">
//               <span>Rows per page</span>
//               <div className="w-24">
//                 <select
//                   className={inp}
//                   value={pageSize}
//                   onChange={(e) => { setPageSize(Number(e.target.value)); setPage(1); }}
//                 >
//                   {PAGE_SIZES.map((n) => <option key={n} value={n}>{n}</option>)}
//                 </select>
//               </div>
//             </div>
//             <span>{fromNo}–{toNo} of {rows.length}</span>
//             <div className="flex items-center gap-2">
//               <Button type="button" variant="outline" size="sm" disabled={safePage <= 1} onClick={() => setPage(1)}>First</Button>
//               <Button type="button" variant="outline" size="sm" disabled={safePage <= 1} onClick={() => setPage(safePage - 1)}>Previous</Button>
//               <span className="px-1">Page {safePage} / {totalPages}</span>
//               <Button type="button" variant="outline" size="sm" disabled={safePage >= totalPages} onClick={() => setPage(safePage + 1)}>Next</Button>
//               <Button type="button" variant="outline" size="sm" disabled={safePage >= totalPages} onClick={() => setPage(totalPages)}>Last</Button>
//             </div>
//           </div>
//         </div>
//       </div>
//       {viewTx && <TransactionDialog tx={viewTx} onClose={() => setViewTx(null)} />}
//       <Toast text={toast} />
//     </Page>
//   );
// }

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronDown, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, Eye, Pencil, Plus, Receipt, Search } from 'lucide-react';
import { create } from 'zustand';
import { Button } from '@/components/ui/button';
import { api, money, round2 } from '../../api';
import AttachmentsButton from '../../components/AttachmentsButton.jsx';
import { PageGuideSheet } from '../../vendor-guide/page-guide-sheet';
import { vendorPaymentsGuide } from '../../vendor-guide/vendor-payment-guide';
import { Page, TAG, TAG_COLOR, XLINK, MONO, TODAY } from '../../components/vendor-payments/ui.jsx';
import { TransactionDialog } from '../../components/vendor-payments/TransactionDialog.jsx';
import { Toast } from '../../components/vendor-payments/VendorShell.jsx';
import { card, title, lbl, inp, TABLE, TH, THN, TD, TDN, TFN } from './payableUi';

const TITLE = 'Payable invoices';

const VENDOR_KEY = 'ap_selected_vendor'; // same key useVendorData uses: the supplier last worked on
const PAGE_SIZES = [10, 25, 50, 100];
const DEFAULT_PAGE_SIZE = 50;
const CONCURRENCY = 6; // supplier requests in flight at the same time
const PIN_HEADER_ABOVE = 15; // header is pinned only when the page has more rows than this
const SKELETON_ROWS = 8;

/**
 * Kept outside the component, so it survives leaving and re-entering this page.
 * Coming back to the list shows these rows at once, then refreshes them in the background.
 */
const listCache = { order: [], map: {} };

/** Active (highlighted) row. One id at a time; clicking the same row again clears it. */
const useActiveRow = create((set) => ({
  activeId: null,
  toggle: (id) => set((s) => ({ activeId: s.activeId === id ? null : id })),
}));

const bal = (i) => Number(i.balance);
// invoice date (YYYY-MM-DD) and invoice total (sum of the invoice lines)
const invDate = (i) => String(i.date || i.invoiceDate || '').slice(0, 10);
const invTotal = (i) => {
  const t = i.total ?? i.amount;
  return t !== undefined && t !== null && t !== '' ? Number(t) : round2(bal(i) + Number(i.paid || 0) + Number(i.advanceAdjusted || 0));
};
function status(i) {
  const b = bal(i);
  if (b <= 0.001) return ['Paid', 'paid'];
  if (i.due < TODAY) return ['Overdue', 'over'];
  if (Number(i.advanceAdjusted) + Number(i.paid) > 0) return ['Partial', 'part'];
  return ['Open', ''];
}
const linkedText = (i) => (i.links?.length > 0 ? `Linked to ${i.links.map((l) => `${l.advNo} (${money(l.amt)})`).join(', ')}` : '');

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

/* ---------- table-design styles (local, shared tokens in payableUi are untouched) ---------- */
const TABLE_FIXED = `${TABLE} !border-separate border-spacing-0`; // sticky borders need separate borders
const CELL = 'h-12 !py-0 whitespace-nowrap'; // fixed 48px row, one line, never wraps
const PIN_L = 'sticky left-0 z-10 border-r border-slate-200'; // identity column
const PIN_R = 'sticky right-0 z-10 border-l border-slate-200'; // actions column
const BTN_ICON = 'inline-flex h-8 w-8 items-center justify-center rounded-md focus-visible:outline-2 focus-visible:outline-indigo-500';
const BTN_PHONE = 'inline-flex h-10 items-center justify-center gap-2 rounded-md border border-slate-200 bg-white px-3 text-sm font-medium focus-visible:outline-2 focus-visible:outline-indigo-500';

const Skel = ({ w = 'w-full' }) => <div className={`h-3 ${w} animate-pulse rounded bg-slate-200 motion-reduce:animate-none`} />;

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
  const [loadError, setLoadError] = useState('');
  const [progress, setProgress] = useState({ done: 0, total: 0 });
  const loadSeq = useRef(0);

  const [q, setQ] = useState('');
  const [onlyOpen, setOnlyOpen] = useState(false);
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const [viewTx, setViewTx] = useState(null); // read-only invoice details dialog
  const [openId, setOpenId] = useState(null); // phone layout: the one expanded row

  const activeId = useActiveRow((s) => s.activeId);
  const toggleActive = useActiveRow((s) => s.toggle);

  const putSupplier = useCallback((id, data) => {
    listCache.map = { ...listCache.map, [String(id)]: data };
    setSuppliers(listCache.map);
  }, []);

  // All suppliers' invoices. Rows appear as each supplier arrives (no waiting for the slowest one).
  const loadAll = useCallback(async () => {
    const seq = ++loadSeq.current;
    setLoading(true);
    setLoadError('');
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
      const msg = e.message || 'Failed to load invoices';
      setLoadError(msg);
      showToast(msg);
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

  // descending order: newest invoice date first, then highest invoice id first
  const allRows = useMemo(
    () => order
      .flatMap((id) => (suppliers[id] ? suppliers[id].invoices.map((inv) => ({ inv, sup: suppliers[id] })) : []))
      .sort((a, b) => {
        const da = invDate(a.inv), db = invDate(b.inv);
        if (da !== db) return da < db ? 1 : -1;
        return Number(b.inv.id) - Number(a.inv.id);
      }),
    [order, suppliers],
  );
  const rows = useMemo(() => {
    const t = q.trim().toLowerCase();
    return allRows.filter(({ inv, sup }) => {
      // Unpaid only: nothing paid yet (no cash, no advance), so Paid and Partial invoices are hidden
      if (onlyOpen && (bal(inv) <= 0.001 || Number(inv.advanceAdjusted) + Number(inv.paid) > 0.001)) return false;
      // invoice date range (from / to, both included)
      if (dateFrom || dateTo) {
        const d = invDate(inv);
        if (!d) return false;
        if (dateFrom && d < dateFrom) return false;
        if (dateTo && d > dateTo) return false;
      }
      if (!t) return true;
      return [inv.no, inv.note, sup.name].some((x) => String(x || '').toLowerCase().includes(t));
    });
  }, [allRows, q, onlyOpen, dateFrom, dateTo]);
  const totalBal = useMemo(() => round2(rows.reduce((s, r) => s + bal(r.inv), 0)), [rows]);
  const totalAmt = useMemo(() => round2(rows.reduce((s, r) => s + invTotal(r.inv), 0)), [rows]);

  // ---- pagination (over the filtered list) ----
  const totalPages = Math.max(1, Math.ceil(rows.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const startIdx = (safePage - 1) * pageSize;
  const pageRows = rows.slice(startIdx, startIdx + pageSize);
  // page buttons: 1 2 3 4 … 7  /  1 … 4 5 6 … 9  /  1 … 6 7 8 9
  const pageItems = (() => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
    if (safePage <= 3) return [1, 2, 3, 4, '…', totalPages];
    if (safePage >= totalPages - 2) return [1, '…', totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    return [1, '…', safePage - 1, safePage, safePage + 1, '…', totalPages];
  })();

  async function cancelInvoice(id, supId) {
    const res = await api.post('/ap/cancel_invoice', { invoice_id: id });
    if (!res.data.ok) return showToast(res.data.error || 'Cancel failed');
    await refreshSupplier(supId);
    showToast(`Invoice ${res.data.invoiceNo} cancelled.`);
  }

  const loadingNote = loading && progress.total > 0 ? ` · updating ${progress.done}/${progress.total} suppliers…` : '';
  const showSkeleton = loading && !rows.length;
  const pinHead = pageRows.length > PIN_HEADER_ABOVE; // header pinned only for long pages
  const hTop = pinHead ? 'sticky top-0 z-20' : '';
  const hLeft = `sticky left-0 border-r border-slate-200 ${pinHead ? 'top-0 z-30' : 'z-20'}`;
  const hRight = `sticky right-0 border-l border-slate-200 ${pinHead ? 'top-0 z-30' : 'z-20'}`;

  return (
    <Page>
      <div className="mx-auto w-full max-w-7xl space-y-6">
        <div className={card}>
          {/* Header: title on the left, Guide + Add on the right */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-6 py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600"><Receipt size={18} /></div>
              <div>
                <h3 className={title}>{TITLE}</h3>
                <p className="mt-0.5 text-xs text-slate-500">{rows.length} total — all supplier invoices{loadingNote}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <PageGuideSheet guide={vendorPaymentsGuide} />
              <Button type="button" onClick={() => navigate('/dashboard/ap-ar/payable/new')}>
                <Plus size={16} className="mr-2" /> Add payable invoice
              </Button>
            </div>
          </div>

          {/* Toolbar: search, invoice date range, unpaid only */}
          <div className="flex flex-wrap items-center gap-3 px-6 py-4">
            <div className="relative min-w-[220px] max-w-sm flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                className={`${inp} pl-9`}
                placeholder="Search invoice, supplier or description…"
                value={q}
                onChange={(e) => { setQ(e.target.value); setPage(1); }}
              />
            </div>
            <div className="flex items-center gap-2">
              <label className={`${lbl} !mb-0 whitespace-nowrap`}>Invoice From Date</label>
              <input className={`${inp} w-40`} type="date" value={dateFrom} max={dateTo || undefined}
                onChange={(e) => { setDateFrom(e.target.value); setPage(1); }} />
            </div>
            <div className="flex items-center gap-2">
              <label className={`${lbl} !mb-0 whitespace-nowrap`}>To Date</label>
              <input className={`${inp} w-40`} type="date" value={dateTo} min={dateFrom || undefined}
                onChange={(e) => { setDateTo(e.target.value); setPage(1); }} />
            </div>
            {(dateFrom || dateTo) && (
              <Button type="button" variant="outline" size="sm" onClick={() => { setDateFrom(''); setDateTo(''); setPage(1); }}>Clear dates</Button>
            )}
            <label className="ml-auto flex items-center gap-2 text-sm text-slate-600">
              <input
                type="checkbox"
                className="accent-indigo-600"
                checked={onlyOpen}
                onChange={(e) => { setOnlyOpen(e.target.checked); setPage(1); }}
              /> Unpaid only
            </label>
          </div>

          {/* The table's own container: below ~800px wide it switches from table to rows */}
          <div className="@container p-6">
            {/* ================= Desktop / wide: real table ================= */}
            <div className="hidden @min-[800px]:block">
              {/* single scroll container (never nested); bounded height only when the header is pinned */}
              <div className={`overflow-auto rounded-lg border border-slate-200 ${pinHead ? 'max-h-[calc(100dvh-12rem)]' : ''}`}>
                <table className={`${TABLE_FIXED} min-w-[1300px]`}>
                  <thead>
                    <tr>
                      <th scope="col" className={`${TH} ${hLeft} w-[260px] min-w-[260px]`}>Invoice</th>
                      <th scope="col" className={`${TH} ${hTop} w-[110px] min-w-[110px]`}>Date</th>
                      <th scope="col" className={`${TH} ${hTop} min-w-[160px]`}>Supplier</th>
                      <th scope="col" className={`${TH} ${hTop} min-w-[220px]`}>Description</th>
                      <th scope="col" className={`${TH} ${hTop} w-[110px] min-w-[110px]`}>Due</th>
                      <th scope="col" className={`${TH} ${hTop} w-[100px] min-w-[100px]`}>Status</th>
                      <th scope="col" className={`${THN} ${hTop} w-[130px] min-w-[130px]`}>Amount</th>
                      <th scope="col" className={`${THN} ${hTop} w-[130px] min-w-[130px]`}>Balance</th>
                      <th scope="col" className={`${THN} ${hRight} w-[170px] min-w-[170px]`}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {showSkeleton && Array.from({ length: SKELETON_ROWS }, (_, n) => (
                      <tr key={`sk-${n}`} className="h-12">
                        <td className={`${TD} ${CELL} ${PIN_L} bg-white`}><Skel w="w-32" /></td>
                        <td className={`${TD} ${CELL}`}><Skel w="w-20" /></td>
                        <td className={`${TD} ${CELL}`}><Skel w="w-28" /></td>
                        <td className={`${TD} ${CELL}`}><Skel /></td>
                        <td className={`${TD} ${CELL}`}><Skel w="w-20" /></td>
                        <td className={`${TD} ${CELL}`}><Skel w="w-16" /></td>
                        <td className={`${TDN} ${CELL}`}><Skel w="w-20" /></td>
                        <td className={`${TDN} ${CELL}`}><Skel w="w-20" /></td>
                        <td className={`${TD} ${CELL} ${PIN_R} bg-white`}><Skel w="w-24" /></td>
                      </tr>
                    ))}
                    {!showSkeleton && pageRows.map(({ inv: i, sup }) => {
                      const st = status(i);
                      const isPaid = st[0] === 'Paid';
                      const canEdit = !isPaid; // Open, Overdue and Partial can be edited
                      const canCancel = Number(i.paid) <= 0.001;
                      const rowKey = `${sup.id}-${i.id}`;
                      const active = activeId === rowKey;
                      // same solid colour on every cell, so pinned cells match the row
                      const bg = active ? 'bg-indigo-100' : 'bg-white group-hover:bg-slate-50';
                      const linked = linkedText(i);
                      return (
                        <tr
                          key={rowKey}
                          tabIndex={0}
                          aria-current={active ? 'true' : undefined}
                          onClick={() => toggleActive(rowKey)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' && e.target === e.currentTarget) { e.preventDefault(); toggleActive(rowKey); }
                          }}
                          className="group h-12 cursor-pointer outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-indigo-500"
                        >
                          <td className={`${TD} ${CELL} ${PIN_L} ${bg}`}>
                            <div className="max-w-[236px] truncate" title={`${i.no}${linked ? ` — ${linked}` : ''}`}>
                              <span className={MONO}>{i.no}</span>
                              {linked && <span className="ml-2 text-xs text-apar-ok">{linked}</span>}
                            </div>
                          </td>
                          <td className={`${TD} ${CELL} ${bg}`}>{invDate(i) || '—'}</td>
                          <td className={`${TD} ${CELL} ${bg} font-medium`}>
                            <div className="max-w-[220px] truncate" title={sup.name}>{sup.name}</div>
                          </td>
                          <td className={`${TD} ${CELL} ${bg} w-full min-w-[220px] max-w-0`}>
                            <div className="truncate text-slate-600" title={i.note || ''}>{i.note || '—'}</div>
                          </td>
                          <td className={`${TD} ${CELL} ${bg}`}>{i.due || '—'}</td>
                          <td className={`${TD} ${CELL} ${bg}`}><span className={`${TAG} ${TAG_COLOR[st[1]]}`}>{st[0]}</span></td>
                          <td className={`${TDN} ${CELL} ${bg} ${MONO}`}>{money(invTotal(i))}</td>
                          <td className={`${TDN} ${CELL} ${bg} ${MONO}`}>{money(bal(i))}</td>
                          <td className={`${TD} ${CELL} ${PIN_R} ${bg}`}>
                            {/* actions never toggle the row highlight */}
                            <div
                              className="flex items-center justify-end gap-2"
                              onClick={(e) => e.stopPropagation()}
                              onKeyDown={(e) => e.stopPropagation()}
                            >
                              <AttachmentsButton entityType="AP_INVOICE" entityId={i.id} />
                              {isPaid && (
                                <button
                                  type="button"
                                  title="View invoice" aria-label="View invoice"
                                  onClick={() => setViewTx({ sourceType: 'INVOICE', sourceId: i.id })}
                                  className={`${BTN_ICON} text-indigo-500 hover:bg-indigo-50 hover:text-indigo-700`}>
                                  <Eye size={16} />
                                </button>
                              )}
                              {canEdit && (
                                <Link
                                  to={`/dashboard/ap-ar/payable/edit/${i.id}`}
                                  state={{ supplierId: sup.id, supplierName: sup.name }}
                                  title="Edit invoice" aria-label="Edit invoice"
                                  className={`${BTN_ICON} text-slate-600 hover:bg-blue-50 hover:text-blue-600`}>
                                  <Pencil size={16} />
                                </Link>
                              )}
                              {canCancel && <button type="button" className={XLINK} onClick={() => cancelInvoice(i.id, sup.id)}>Cancel</button>}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                  {!showSkeleton && rows.length > 0 && (
                    <tfoot>
                      <tr>
                        <td className={`${PIN_L} border-t bg-slate-50 px-3 py-2.5 text-left font-semibold text-slate-900 whitespace-nowrap`}>
                          Total ({rows.length} invoices)
                        </td>
                        <td colSpan={5} className="border-t border-slate-200 bg-slate-50" />
                        <td className={`${TFN} ${MONO} whitespace-nowrap border-t border-slate-200`}>{money(totalAmt)}</td>
                        <td className={`${TFN} ${MONO} whitespace-nowrap border-t border-slate-200`}>{money(totalBal)}</td>
                        <td className={`${PIN_R} border-t bg-slate-50`} />
                      </tr>
                    </tfoot>
                  )}
                </table>
              </div>
            </div>

            {/* ================= Phone / narrow: rows ================= */}
            <div className="@min-[800px]:hidden">
              <ul className="divide-y divide-slate-100 overflow-hidden rounded-lg border border-slate-200 bg-white">
                {showSkeleton && Array.from({ length: 6 }, (_, n) => (
                  <li key={`psk-${n}`} className="flex min-h-[64px] flex-col justify-center gap-2 px-4 py-3">
                    <div className="flex items-center justify-between gap-4"><Skel w="w-28" /><Skel w="w-16" /></div>
                    <div className="flex items-center gap-3"><Skel w="w-14" /><Skel w="w-32" /></div>
                  </li>
                ))}
                {!showSkeleton && pageRows.map(({ inv: i, sup }) => {
                  const st = status(i);
                  const isPaid = st[0] === 'Paid';
                  const canEdit = !isPaid;
                  const canCancel = Number(i.paid) <= 0.001;
                  const rowKey = `${sup.id}-${i.id}`;
                  const open = openId === rowKey;
                  const linked = linkedText(i);
                  return (
                    <li key={rowKey}>
                      <button
                        type="button"
                        aria-expanded={open}
                        onClick={() => setOpenId(open ? null : rowKey)}
                        className="flex min-h-[64px] w-full flex-col justify-center gap-1 px-4 py-2 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-indigo-500"
                      >
                        <span className="flex items-center justify-between gap-3">
                          <span className={`${MONO} truncate font-medium text-slate-800`}>{i.no}</span>
                          <span className={`${MONO} shrink-0 tabular-nums text-slate-900`}>{money(bal(i))}</span>
                        </span>
                        <span className="flex items-center gap-2">
                          <span className={`${TAG} ${TAG_COLOR[st[1]]} shrink-0`}>{st[0]}</span>
                          <span className="min-w-0 flex-1 truncate text-xs text-slate-500">{sup.name} · Due {i.due || '—'}</span>
                          <ChevronDown
                            size={16}
                            className={`shrink-0 text-slate-400 transition-transform duration-200 ease-out motion-reduce:transition-none ${open ? 'rotate-180' : ''}`}
                          />
                        </span>
                      </button>

                      {/* expands in place: only fields not already on the row, plus actions */}
                      <div
                        className={`grid transition-[grid-template-rows,opacity,visibility] duration-200 ease-out motion-reduce:transition-none ${open ? 'visible grid-rows-[1fr] opacity-100' : 'invisible grid-rows-[0fr] opacity-0'}`}
                      >
                        <div className="overflow-hidden">
                          <div className="space-y-3 bg-slate-50 px-4 py-3">
                            <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                              <div>
                                <dt className="text-xs text-slate-500">Invoice date</dt>
                                <dd className="text-slate-800">{invDate(i) || '—'}</dd>
                              </div>
                              <div>
                                <dt className="text-xs text-slate-500">Amount</dt>
                                <dd className={`${MONO} tabular-nums text-slate-800`}>{money(invTotal(i))}</dd>
                              </div>
                              <div className="col-span-2">
                                <dt className="text-xs text-slate-500">Description</dt>
                                <dd className="line-clamp-2 text-slate-800">{i.note || '—'}</dd>
                              </div>
                              {linked && <div className="col-span-2 text-xs text-apar-ok">{linked}</div>}
                            </dl>
                            <div className="flex flex-wrap items-center gap-2">
                              <AttachmentsButton entityType="AP_INVOICE" entityId={i.id} />
                              {isPaid && (
                                <button type="button" className={`${BTN_PHONE} text-indigo-600`} onClick={() => setViewTx({ sourceType: 'INVOICE', sourceId: i.id })}>
                                  <Eye size={16} /> View
                                </button>
                              )}
                              {canEdit && (
                                <Link
                                  to={`/dashboard/ap-ar/payable/edit/${i.id}`}
                                  state={{ supplierId: sup.id, supplierName: sup.name }}
                                  className={`${BTN_PHONE} text-slate-700`}>
                                  <Pencil size={16} /> Edit
                                </Link>
                              )}
                              {canCancel && (
                                <button type="button" className={`${BTN_PHONE} text-red-600`} onClick={() => cancelInvoice(i.id, sup.id)}>
                                  Cancel
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
              {!showSkeleton && rows.length > 0 && (
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-900">
                  <span>Total ({rows.length} invoices)</span>
                  <span className={`${MONO} tabular-nums`}>Amount {money(totalAmt)} · Balance {money(totalBal)}</span>
                </div>
              )}
            </div>

            {/* Empty / error state (both layouts) */}
            {!loading && !rows.length && (
              <div className="flex flex-col items-center gap-3 px-3 py-10 text-center" role={loadError && !allRows.length ? 'alert' : 'status'}>
                <p className="text-sm text-slate-500">{loadError && !allRows.length ? loadError : 'No invoices found.'}</p>
                {loadError && !allRows.length ? (
                  <Button type="button" variant="outline" size="sm" onClick={loadAll}>Retry</Button>
                ) : (
                  <Button type="button" size="sm" onClick={() => navigate('/dashboard/ap-ar/payable/new')}>
                    <Plus size={16} className="mr-2" /> Add payable invoice
                  </Button>
                )}
              </div>
            )}
            {showSkeleton && (
              <p className="sr-only" role="status">
                Loading invoices…{progress.total ? ` (${progress.done}/${progress.total} suppliers)` : ''}
              </p>
            )}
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
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-2 font-medium text-slate-700">Page {safePage} of {totalPages}</span>
              <Button type="button" variant="outline" size="sm" className="h-8 w-8 p-0" aria-label="First page" disabled={safePage <= 1} onClick={() => setPage(1)}>
                <ChevronsLeft size={16} />
              </Button>
              <Button type="button" variant="outline" size="sm" className="h-8 w-8 p-0" aria-label="Previous page" disabled={safePage <= 1} onClick={() => setPage(safePage - 1)}>
                <ChevronLeft size={16} />
              </Button>
              {pageItems.map((it, n) => (it === '…'
                ? <span key={`gap-${n}`} className="px-2 text-slate-400" aria-hidden="true">…</span>
                : (
                  <Button
                    key={it}
                    type="button"
                    size="sm"
                    variant={it === safePage ? 'default' : 'outline'}
                    className="h-8 min-w-8 px-2"
                    aria-label={`Page ${it}`}
                    aria-current={it === safePage ? 'page' : undefined}
                    onClick={() => setPage(it)}
                  >{it}</Button>
                )))}
              <Button type="button" variant="outline" size="sm" className="h-8 w-8 p-0" aria-label="Next page" disabled={safePage >= totalPages} onClick={() => setPage(safePage + 1)}>
                <ChevronRight size={16} />
              </Button>
              <Button type="button" variant="outline" size="sm" className="h-8 w-8 p-0" aria-label="Last page" disabled={safePage >= totalPages} onClick={() => setPage(totalPages)}>
                <ChevronsRight size={16} />
              </Button>
            </div>
          </div>
        </div>
      </div>
      {viewTx && <TransactionDialog tx={viewTx} onClose={() => setViewTx(null)} />}
      <Toast text={toast} />
    </Page>
  );
}