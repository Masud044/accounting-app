import { useEffect, useState } from 'react';
import { api, money } from '../../api';
import {
  TBLW, TABLE_SM, TH, THN, TD, TDN, TD_CR, TFN, TAG, MONO, ERR, ROW, ROW2, ROW3,
} from './ui.jsx';

/* ---------- read-only transaction details (view / print / excel) ---------- */
function csvCell(v) {
  const s = v === null || v === undefined ? '' : String(v);
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function downloadCsv(d) {
  const rows = [];
  const add = (...cells) => rows.push(cells.map(csvCell).join(','));
  add('Farm Welfare Agro Limited');
  add(d.title);
  add('Vendor', d.supplierName);
  add('Date', d.date);
  add('Status', d.cancelled ? 'Cancelled' : d.status);
  add('GL', d.glPosted ? 'Posted' : 'Not posted');
  if (d.note) add('Note', d.note);
  (d.fields || []).forEach((f) => add(f.label, f.value));
  add();
  if (d.summary.length) {
    add('Summary');
    d.summary.forEach((s) => add(s.label, s.money ? Number(s.value || 0) : s.value));
    add();
  }
  d.sections.forEach((sec) => {
    add(sec.title);
    add(...sec.columns.map((c) => c.label));
    sec.rows.forEach((r) => add(...sec.columns.map((c) => (c.money ? Number(r[c.key] || 0) : r[c.key] ?? ''))));
    if (sec.footer) add(...sec.columns.map((c, i) => (i === sec.columns.length - 1 ? Number(sec.footer.value || 0) : i === sec.columns.length - 2 ? sec.footer.label : '')));
    add();
  });
  add('Journal entries');
  add('Journal no', 'Date', 'Type', 'Description', 'Account', 'Account name', 'Debit', 'Credit');
  d.journal.entries.forEach((e) => {
    e.lines.forEach((l) => add(e.journalNo, e.date, e.kind, e.description, l.account, l.accountName, l.debit || '', l.credit || ''));
  });
  add('', '', '', '', '', 'Total', d.journal.totalDebit, d.journal.totalCredit);

  const blob = new Blob(['\uFEFF' + rows.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${d.title.replace(/[^\w.-]+/g, '_')}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function TransactionDialog({ tx, onClose }) {
  const [st, setSt] = useState({ loading: true, error: '', data: null });

  useEffect(() => {
    let off = false;
    (async () => {
      setSt({ loading: true, error: '', data: null });
      try {
        const q = tx.journalId ? `?journalId=${tx.journalId}` : '';
        const res = await api.get(`/ap/transaction/${tx.sourceType}/${tx.sourceId}${q}`);
        if (off) return;
        if (!res.ok) { setSt({ loading: false, error: res.data?.error || 'Failed to load details', data: null }); return; }
        setSt({ loading: false, error: '', data: res.data });
      } catch (e) {
        if (!off) setSt({ loading: false, error: e.message || 'Failed to load details', data: null });
      }
    })();
    return () => { off = true; };
  }, [tx]);

  useEffect(() => {
    const h = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [onClose]);

  const d = st.data;
  const cell = (c, row) => (c.money ? money(Number(row[c.key] || 0)) : row[c.key] ?? '');

  const secs = (list) => list.map((sec) => (
    <div key={sec.title} className="mb-[16px]">
      <h3 className="mb-[6px] text-[14px] font-bold">{sec.title}</h3>
      <div className={TBLW}>
        <table className={TABLE_SM}>
          <thead><tr>{sec.columns.map((c) => <th key={c.key} className={c.money ? THN : TH}>{c.label}</th>)}</tr></thead>
          <tbody>
            {sec.rows.map((row, i) => (
              <tr key={i}>{sec.columns.map((c) => <td key={c.key} className={c.money ? `${TDN} ${MONO}` : TD}>{cell(c, row)}</td>)}</tr>
            ))}
          </tbody>
          {sec.footer && (
            <tfoot>
              <tr>
                <td colSpan={sec.columns.length - 1} className={TFN}>{sec.footer.label}</td>
                <td className={`${TFN} ${MONO}`}>{money(Number(sec.footer.value || 0))}</td>
              </tr>
            </tfoot>
          )}
        </table>
      </div>
    </div>
  ));

  const journalBlock = d && (
    <div className="mb-[6px]">
      <h3 className="mb-[6px] text-[14px] font-bold">Journal entries</h3>
      {d.journal.entries.length === 0 && <div className="text-apar-mute">No journal found.</div>}
      {d.journal.entries.map((e) => {
        const dr = e.lines.reduce((t, l) => t + (l.debit || 0), 0), cr = e.lines.reduce((t, l) => t + (l.credit || 0), 0);
        return (
          <div key={e.journalId} className="mb-[12px]">
            <div className="flex flex-wrap items-center gap-[8px] text-[13px]">
              <span className={MONO}>{e.journalNo}</span>
              <span className="text-apar-mute">{e.date}</span>
              <span className={`${TAG} ${e.kind === 'Reversal' ? 'text-apar-err' : ''}`}>{e.kind}</span>
              <span>{e.description}</span>
            </div>
            <div className={TBLW}>
              <table className={TABLE_SM}>
                <thead><tr><th className={TH}>Account</th><th className={THN}>Debit</th><th className={THN}>Credit</th></tr></thead>
                <tbody>
                  {e.lines.map((l, i) => (
                    <tr key={i}>
                      <td className={l.credit > 0 ? TD_CR : TD}>{l.account}{l.accountName ? ` · ${l.accountName}` : ''}{l.derived ? ' *' : ''}</td>
                      <td className={`${TDN} ${MONO}`}>{l.debit ? money(l.debit) : ''}</td>
                      <td className={`${TDN} ${MONO}`}>{l.credit ? money(l.credit) : ''}</td>
                    </tr>
                  ))}
                  <tr className="font-bold">
                    <td className={TD}>Total</td>
                    <td className={`${TDN} ${MONO}`}>{money(dr)}</td>
                    <td className={`${TDN} ${MONO}`}>{money(cr)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            {e.derived && <div className="text-[12px] text-apar-mute">* Not saved in the journal lines of this older record. Shown from the journal total so the entry balances.</div>}
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="fixed inset-0 z-120 flex items-center justify-center bg-black/40 p-[16px]" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <style>{`
        .tx-only-print{display:none}
        @media print{
          @page{margin:14mm}
          body *{visibility:hidden}
          #tx-print,#tx-print *{visibility:visible}
          #tx-print{position:absolute;left:0;top:0;width:100%;max-height:none!important;overflow:visible!important;border:0!important;background:#fff!important;color:#000!important;padding:0!important}
          #tx-print .no-print{display:none!important}
          #tx-print .tx-only-print{display:block}
          #tx-print table{page-break-inside:auto}
          #tx-print tr{page-break-inside:avoid}
        }
      `}</style>
      <div id="tx-print" className="max-h-[90vh] w-full max-w-[820px] overflow-auto rounded-xl border border-apar-line bg-apar-panel p-[20px]">
        <div className="tx-only-print mb-[10px] border-b border-apar-line pb-[8px]">
          <div className="text-[16px] font-bold">Farm Welfare Agro Limited</div>
          <div className="text-[12px]">Vendor payments · printed {new Date().toISOString().slice(0, 10)}</div>
        </div>

        <div className="mb-[14px] flex items-start justify-between gap-[10px]">
          <div>
            <h2 className="apar-h2">{d ? d.title : 'Details'}</h2>
            {d && <div className="text-[13px] text-apar-mute">{d.supplierName}{d.date ? ` · ${d.date}` : ''}</div>}
          </div>
          <div className="flex flex-wrap items-center justify-end gap-[8px]">
            {d?.status && <span className={`${TAG} ${d.cancelled ? 'text-apar-err' : ''}`}>{d.cancelled ? 'Cancelled' : d.status}</span>}
            {d && <span className={`${TAG} ${d.glPosted ? 'text-apar-ok' : 'text-apar-warn'}`}>{d.glPosted ? 'GL posted' : 'GL not posted'}</span>}
            <button type="button" className="apar-ghost no-print" disabled={!d} onClick={() => window.print()}>Print</button>
            <button type="button" className="apar-ghost no-print" disabled={!d} onClick={() => downloadCsv(d)}>Excel</button>
            <button type="button" className="apar-ghost no-print" onClick={onClose}>Close</button>
          </div>
        </div>

        {st.loading && <div className="py-[24px] text-center text-apar-mute">Loading...</div>}
        {st.error && <div className={ERR} role="alert">{st.error}</div>}

        {d && d.invoiceForm && <InvoiceFormView f={d.invoiceForm} />}

        {d && !d.invoiceForm && (
          <>
            {d.note && <div className="mb-[12px] rounded-[9px] bg-apar-soft px-[12px] py-[10px] text-[13px]">{d.note}</div>}

            {d.fields && (
              <div className={ROW2}>
                {d.fields.map((f) => (
                  <div key={f.label}>
                    <label className="apar-label">{f.label}</label>
                    <div className="rounded-[9px] border border-apar-line bg-apar-field px-[12px] py-[9px]">{f.value}</div>
                  </div>
                ))}
              </div>
            )}

            {d.fields && secs(d.sections.filter((x) => x.title === 'Advance lines'))}

            {journalBlock}

            {!d.fields && d.summary.length > 0 && (
              <div className="mb-[16px] mt-[16px] grid grid-cols-1 gap-x-[20px] gap-y-[8px] min-[561px]:grid-cols-2">
                {d.summary.map((s) => (
                  <div key={s.label} className="flex justify-between gap-[10px] border-b border-apar-line py-[6px] text-[13.5px]">
                    <span className="text-apar-mute">{s.label}</span>
                    <b className={s.money ? MONO : ''}>{s.money ? money(Number(s.value || 0)) : s.value}</b>
                  </div>
                ))}
              </div>
            )}

            {!d.fields && secs(d.sections)}
          </>
        )}
      </div>
    </div>
  );
}

/* ---------- read-only copy of the invoice entry form (shown in the eye-icon report of an invoice) ---------- */
export function InvoiceFormView({ f }) {
  const RO = 'rounded-[9px] border border-apar-line bg-apar-field px-[12px] py-[9px]';
  return (
    <div>
      <div className={ROW3}>
        <div><label className="apar-label">Invoice number</label><div className={`${RO} ${MONO}`}>{f.no}</div></div>
        <div><label className="apar-label">Invoice date</label><div className={RO}>{f.date || '-'}</div></div>
        <div><label className="apar-label">Due date</label><div className={RO}>{f.due || '-'}</div></div>
      </div>
      <div className={ROW}>
        <div><label className="apar-label">Description</label><div className={RO}>{f.note || '-'}</div></div>
      </div>

      <b className="mb-[8px] block text-[15px]">Invoice lines</b>
      <div className={TBLW}>
        <table className={TABLE_SM}>
          <thead>
            <tr>
              <th className={`${TH} w-[48%]`}>Account</th>
              <th className={TH}>Description</th>
              <th className={`${THN} w-[120px]`}>Amount</th>
            </tr>
          </thead>
          <tbody>
            {f.lines.map((l, i) => (
              <tr key={i}>
                <td className={TD}>{l.account}{l.accountName ? ` · ${l.accountName}` : ''}</td>
                <td className={TD}>{l.desc}</td>
                <td className={`${TDN} ${MONO}`}>{money(l.amount)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={2} className={TFN}>Invoice total</td>
              <td className={`${TFN} ${MONO}`}>{money(f.total)}</td>
            </tr>
          </tfoot>
        </table>
      </div>

      <div className={`${ROW2} mt-[14px]`}>
        <div><label className="apar-label">Link advance payment</label><div className={RO}>{f.advance ? f.advance.no : 'No advance link'}</div></div>
        <div><label className="apar-label">Apply from advance</label><div className={`${RO} ${MONO}`}>{f.advance ? money(f.advance.applied) : '-'}</div></div>
      </div>

      <h2 className="apar-h2">Journal entry preview</h2>
      <div className={TBLW}>
        <table className={TABLE_SM}>
          <thead><tr><th className={TH}>Account</th><th className={THN}>Debit</th><th className={THN}>Credit</th></tr></thead>
          <tbody>
            {f.preview.rows.map((r, i) => (
              <tr key={i}>
                <td className={r.isCredit ? TD_CR : TD}>{r.label}</td>
                <td className={`${TDN} ${MONO}`}>{r.dr ? money(r.dr) : ''}</td>
                <td className={`${TDN} ${MONO}`}>{r.cr ? money(r.cr) : ''}</td>
              </tr>
            ))}
            <tr className="font-bold">
              <td className={TD}>Total</td>
              <td className={`${TDN} ${MONO}`}>{money(f.preview.total)}</td>
              <td className={`${TDN} ${MONO}`}>{money(f.preview.total)}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
