import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import Select from 'react-select';
import { ArrowLeft, Receipt, Wallet } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useValidatedGlDate } from '@/hooks/use-validated-gl-date';
import { api, money, round2 } from '../../api';
import {
  Page, glRejectMsg, an, TODAY, METHODS, MONO, LNX, ERR, LINE, LINE_BIG, TAG, TAG_COLOR,
} from '../../components/vendor-payments/ui.jsx';
import { Toast } from '../../components/vendor-payments/VendorShell.jsx';
import {
  card, title, lbl, inp, cell, TBLW, TABLE, TH, THN, TD, TDN, TD_CR, TD_EMPTY, TFN, accountStyles,
} from './payableUi';

const LIST = '/dashboard/ap-ar/receivable';
const AR_RECEIVABLE_CODE = '1020120000';
const AR_ADVANCE_CODE = '3020030000';

export function ReceivableInvoiceCreate() { return <InvoiceFormPage mode="create" />; }
export function ReceivableInvoiceEdit() { return <InvoiceFormPage mode="edit" />; }

/* AR period message under a date input */
function GlDateNote({ gl, date }) {
  if (gl.validating) return <div className="mt-[4px] text-[12px] text-apar-mute">Checking ledger period…</div>;
  if (gl.rejected) return <div className="mt-[4px] text-[12px] text-apar-err">{gl.rejected.date} is not in an open AR period. Pick a valid date.</div>;
  if (gl.isPeriodClosed) return <div className="mt-[4px] text-[12px] text-apar-err">AR period "{gl.periodStatus?.PERIOD_NAME}" is closed. Choose a date within an open period.</div>;
  if (gl.noPeriodDefined) return <div className="mt-[4px] text-[12px] text-apar-warn">No ledger period is defined for {date}. Set up the period calendar first.</div>;
  return null;
}
const arRejectMsg = (info) => glRejectMsg(info).replace(/\bAP\b/g, 'AR');

function InvoiceFormPage({ mode }) {
  const isEdit = mode === 'edit';
  const { invoiceId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  // ---- toast + double-submit guard ----
  const [toast, setToast] = useState('');
  const toastTimer = useRef(null);
  const showToast = (t) => {
    setToast(t);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(''), 3200);
  };
  const busy = useRef(false);
  const [saving, setSaving] = useState(false);
  const guard = (fn) => async (...args) => {
    if (busy.current) return;
    busy.current = true;
    setSaving(true);
    try { await fn(...args); } finally { busy.current = false; setSaving(false); }
  };

  // ---- customer data ----
  const [coa, setCoa] = useState({ revenue: [], invoiceRevenue: [], bank: [] });
  const [customers, setCustomers] = useState([]);
  const [customersLoaded, setCustomersLoaded] = useState(false);
  const [custId, setCustId] = useState('');
  const [cur, setCur] = useState(null);
  const [custErr, setCustErr] = useState('');
  const loadSeq = useRef(0);

  const bal = (i) => Number(i.balance);
  const status = (i) => {
    const b = bal(i);
    if (b <= 0.001) return ['Received', 'paid'];
    if (i.due < TODAY) return ['Overdue', 'over'];
    if (Number(i.advanceAdjusted) + Number(i.received) > 0) return ['Partial', 'part'];
    return ['Open', ''];
  };

  async function loadCustomer(id) {
    if (!id) return;
    const seq = ++loadSeq.current;
    let res;
    try { res = await api.get(`/ar/customer/${id}`); }
    catch (e) { if (seq === loadSeq.current) setCustErr(e.message || 'Failed to load customer'); return; }
    if (seq !== loadSeq.current) return;
    if (!res.ok) { setCustErr(res.data?.error || 'Failed to load customer'); return; }
    setCustErr('');
    setCur(res.data);
  }
  useEffect(() => {
    (async () => {
      const [c, a] = await Promise.all([api.get('/ar/customers'), api.get('/ar/coa')]);
      setCustomers(c.data || []);
      setCustomersLoaded(true);
      setCoa(a.data);
    })();
  }, []);
  useEffect(() => {
    setCur(null); setCustErr('');
    if (custId) loadCustomer(custId); else loadSeq.current++;
  }, [custId]); // eslint-disable-line react-hooks/exhaustive-deps

  // ---- form state ----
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

  const glInv = useValidatedGlDate('AR', nDate, setNDate, (info) => showToast(arRejectMsg(info)));
  const glRcpt = useValidatedGlDate('AR', dt, setDt, (info) => showToast(arRejectMsg(info)));
  const accountOptions = useMemo(
    () => coa.invoiceRevenue.map((a) => ({ value: a.code, label: `${a.code} - ${a.name}` })),
    [coa],
  );

  // ---- init (create) ----
  useEffect(() => {
    if (isEdit) return;
    const d = new Date(); d.setDate(d.getDate() + 30);
    setNDue(d.toISOString().slice(0, 10));
    setNNo('INV-' + Date.now().toString().slice(-6));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!isEdit && coa.invoiceRevenue.length && !IL[0].a) setIL([{ a: coa.invoiceRevenue[0].code, d: '', n: '' }]);
  }, [coa]); // eslint-disable-line react-hooks/exhaustive-deps

  // ---- init (edit) ----
  useEffect(() => {
    if (!isEdit) return;
    (async () => {
      const res = await api.get(`/ar/edit_data/INVOICE/${invoiceId}`);
      if (!res.ok || !res.data?.ok) {
        showToast(res.data?.error || 'This invoice cannot be edited');
        navigate(LIST);
        return;
      }
      const d = res.data;
      const st = location.state || {};
      const cId = st.customerId ?? d.customerId ?? '';
      setEditing({
        id: d.id, no: d.no, advNo: d.advNo || null,
        applied: Number(d.advanceApplied || 0),
        customerId: cId, customerName: st.customerName || '',
      });
      if (cId) setCustId(String(cId));
      setNNo(d.no); setNDate(d.date); setNDue(d.due || d.date); setNNote(d.note || '');
      setIL(d.lines.map((x) => ({ a: x.a, d: x.d || '', n: String(x.n) })));
      setLoadingEdit(false);
    })();
  }, [invoiceId]); // eslint-disable-line react-hooks/exhaustive-deps

  // a fully received invoice can no longer be edited (partial is fine)
  useEffect(() => {
    if (!isEdit || !cur || editChecked) return;
    const inv = cur.invoices.find((i) => String(i.id) === String(invoiceId));
    if (inv && bal(inv) <= 0.001) {
      showToast('This invoice is fully received, so it can no longer be edited.');
      navigate(LIST);
      return;
    }
    setEditChecked(true);
  }, [cur]); // eslint-disable-line react-hooks/exhaustive-deps

  const editCustomerName = editing?.customerName || customers.find((x) => String(x.id) === String(custId))?.name || cur?.name || '';

  // ---- totals / advance ----
  const ilTot = useMemo(() => round2(IL.reduce((s, x) => s + (parseFloat(x.n) > 0 ? parseFloat(x.n) : 0), 0)), [IL]);
  const advances = cur?.advances || [];
  const hasAdv = advances.some((a) => a.balance > 0);
  const advSel = useMemo(() => (nLink ? advances.find((x) => String(x.id) === String(nLink)) : null), [nLink, advances]);
  const customerLoading = !!custId && !cur && !custErr;

  useEffect(() => { setNLink(''); setNApply(''); setTouched(false); }, [custId]);
  useEffect(() => {
    if (!advSel) { setNApply(''); setTouched(false); return; }
    if (!touched) { const x = Math.min(advSel.balance, ilTot); setNApply(x > 0 ? String(x) : ''); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [advSel, ilTot]);

  const updateIL = (i, k, x) => setIL((p) => p.map((r, idx) => (idx === i ? { ...r, [k]: x } : r)));
  const addIL = () => setIL((p) => [...p, { a: coa.invoiceRevenue[0]?.code || '', d: '', n: '' }]);
  const removeIL = (i) => setIL((p) => p.filter((_, idx) => idx !== i));

  // ---- journal preview ----
  function journalRows() {
    const rows = [];
    const ap = isEdit ? Number(editing?.applied || 0) : (parseFloat(nApply) || 0);
    const linkedNo = isEdit ? editing?.advNo : advSel?.no;
    let total = ilTot;
    if (ilTot > 0) rows.push({ label: `${AR_RECEIVABLE_CODE} · Accounts Receivable - Trade`, dr: ilTot, cr: 0 });
    IL.forEach((x) => {
      const n = parseFloat(x.n);
      if (n > 0 && x.a) rows.push({ label: `${x.a} · ${an(coa.invoiceRevenue, x.a)}`, dr: 0, cr: n, isCredit: true });
    });
    if (ilTot > 0 && linkedNo && ap > 0) {
      total = ilTot + ap;
      rows.push({ label: `${AR_ADVANCE_CODE} · Advance from Customers (${linkedNo})`, dr: ap, cr: 0 });
      rows.push({ label: `${AR_RECEIVABLE_CODE} · Accounts Receivable - Trade (advance applied)`, dr: 0, cr: ap, isCredit: true });
    }
    return { rows, total };
  }
  const jr = journalRows();

  // ---- save ----
  async function save() {
    const no = nNo.trim();
    let badIdx = null;
    IL.forEach((x, i) => { if (!(parseFloat(x.n) > 0) && badIdx === null) badIdx = i; });
    if (!isEdit && !cur) return setErr('Select a customer.');
    if (glInv.blocked) return setErr('Pick an invoice date within an open AR period.');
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
      const r = await api.post('/ar/update_invoice', {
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
    const res = await api.post('/ar/save_invoice', {
      customer_id: cur.id, invoice_no: no, invoice_date: nDate, due_date: nDue, note: nNote.trim(), lines,
      link_advance_id: a ? a.id : '', apply_amount: a ? ap : 0,
    });
    if (!res.data.ok) return setErr(res.data.error || 'Failed to save invoice');
    preselected.current = false;
    setSavedNo(no);
    await loadCustomer(cur.id);
    showToast(`Invoice ${no} for ${money(ilTot)} saved. You can receive it below, or come back later from the list.`);
  }
  const onSave = guard(save);

  // ---- receive ----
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
    if (glRcpt.blocked) return showToast('Pick a receipt date within an open AR period.');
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
      res = await api.post('/ar/settle', { customer_id: cur.id, date: dt || TODAY, method: meth, bank_account_code: bankSel, applications });
    } catch (e) { showToast(e.message || 'Receive failed'); return; } finally { setSettling(false); }
    if (!res.data.ok) return showToast(res.data.error || 'Receive failed');
    showToast(`Received ${money(totals.s)}: ${money(totals.a)} from advance and ${money(totals.c)} by ${meth.toLowerCase()}.`);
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
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" /> Accounts Receivable
            </div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900">
              {isEdit ? `Edit Receivable Invoice${editing ? ` · ${editing.no}` : ''}` : 'Create Receivable Invoice'}
            </h2>
            <p className="mt-0.5 text-sm text-slate-500">
              {isEdit ? 'Edit the invoice, or receive it from Receipt details below. Editing stops once it is fully received.' : 'Record a new customer invoice, then receive it now or later.'}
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
                    <p className="mt-1 text-xs text-slate-400">Customer, references and dates</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-x-6 gap-y-5 p-6 md:grid-cols-4">
                  <div>
                    <label className={lbl}>Customer <span className="text-red-500">*</span></label>
                    {isEdit ? (
                      <input className={inp} value={editCustomerName || '—'} disabled readOnly />
                    ) : (
                      <select className={inp} value={custId} onChange={(e) => setCustId(e.target.value)}>
                        <option value="">{customersLoaded ? 'Select customer' : 'Loading customers…'}</option>
                        {customers.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
                      </select>
                    )}
                    {customerLoading && !isEdit && <div className="mt-1 text-xs text-slate-400">Loading customer…</div>}
                    {custErr && <div className="mt-1 text-xs text-red-500">{custErr}</div>}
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
                    <input className={inp} value={nNote} onChange={(e) => setNNote(e.target.value)} placeholder="e.g. October consulting services" />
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
                      <label className={lbl}>Link advance receipt</label>
                      <select
                        className={inp} value={nLink}
                        onChange={(e) => { setNLink(e.target.value); setTouched(false); }}
                        disabled={isEdit || customerLoading || !hasAdv}
                      >
                        <option value="">
                          {isEdit && editing?.advNo ? `Linked: ${editing.advNo} (${money(editing.applied)})`
                            : isEdit ? 'No advance linked (use Apply advance balance below)'
                            : !custId ? 'Select a customer first'
                            : customerLoading ? 'Loading advances…'
                            : hasAdv ? 'No advance link' : 'No open advance for this customer'}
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

            {/* Save / Cancel — right after the form, BEFORE Receipt details */}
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

            {/* Receipt details — Create: active after save. Edit: always active. */}
            <div className={card}>
              <div className="flex items-center gap-3 border-b border-slate-100 px-6 py-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600"><Wallet size={16} /></div>
                <div>
                  <h3 className={title}>Receipt details</h3>
                  <p className="mt-1 text-xs text-slate-400">
                    {canPay ? (cur ? `Receiving from ${cur.name}` : 'Loading…') : 'Save the invoice first, then receive it here'}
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
                        <th className={THN}>Receive now</th>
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
                          {canPay ? (cur ? 'No unreceived invoices.' : 'Loading…') : 'The saved invoice will appear here for receipt.'}
                        </td></tr>
                      )}
                    </tbody>
                  </table>
                </div>

                <div className="grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-3">
                  <label htmlFor="useAdv" className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-700 md:col-span-3">
                    <input id="useAdv" type="checkbox" className="h-[17px] w-[17px] accent-indigo-600" checked={useAdv}
                      disabled={!cur || cur.advanceBalance <= 0} onChange={(e) => setUseAdv(e.target.checked)} />
                    <span>{cur && cur.advanceBalance > 0 ? `Apply advance balance (${money(cur.advanceBalance)} available)` : 'No advance balance available. Receive directly below.'}</span>
                  </label>
                  <div>
                    <label className={lbl}>Method</label>
                    <select className={inp} value={meth} onChange={(e) => setMeth(e.target.value)}>{METHODS.map((m) => <option key={m}>{m}</option>)}</select>
                  </div>
                  <div>
                    <label className={lbl}>Deposit to account</label>
                    <select className={inp} value={bankSel} onChange={(e) => setBankSel(e.target.value)}>
                      <option value="">Not needed if fully from advance</option>
                      {coa.bank.map((a) => <option key={a.code} value={a.code}>{a.code} · {a.name}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className={lbl}>Receipt date</label>
                    <input className={inp} type="date" value={glRcpt.draft} onChange={(e) => glRcpt.onInputChange(e.target.value)} />
                    <GlDateNote gl={glRcpt} date={dt} />
                  </div>
                </div>
              </fieldset>

              <div className="ml-auto max-w-[380px] px-6 pb-4">
                <div className={LINE}><span>Selected invoices</span><span className={MONO}>{money(totals.s)}</span></div>
                {totals.a > 0 && (
                  <div className={LINE}><span>Advance applied</span><span className={`${MONO} text-emerald-600`}>-{money(totals.a)}</span></div>
                )}
                {totals.c > 0 || totals.a <= 0 ? (
                  <div className={LINE}>
                    <span>{bankSel ? `${bankSel} · ${an(coa.bank, bankSel)}` : 'Deposit to account (not selected)'}</span>
                    <span className={MONO}>{money(totals.c)}</span>
                  </div>
                ) : null}
                <div className={LINE_BIG}><span>Cash to receive</span><span className={MONO}>{money(totals.c)}</span></div>
              </div>
              <div className="flex justify-end gap-3 border-t border-slate-100 px-6 py-4">
                <Button type="button" className="text-white shadow-sm"
                  disabled={!canPay || totals.s <= 0 || settling || saving || glRcpt.blocked} onClick={onSettle}>
                  {settling ? 'Receiving…' : 'Receive selected invoices'}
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