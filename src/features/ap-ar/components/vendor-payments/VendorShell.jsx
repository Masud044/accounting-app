import { PageGuideSheet } from '../../vendor-guide/page-guide-sheet';
import { vendorPaymentsGuide } from '../../vendor-guide/vendor-payment-guide';
import {
  Page, TOP, H1, PANEL, ERR, ROW2,
} from './ui.jsx';

/** Title + vendor dropdown + guide button (used on both pages, loaded or not). */
export function VendorHeader({ title, subtitle, v, withPlaceholder }) {
  const { vendors, venId, setVenId } = v;
  return (
    <div className={TOP}>
      <div>
        <h1 className={H1}>{title}</h1>
        <div className="text-apar-mute">{subtitle}</div>
      </div>
      <div className="flex items-end gap-[10px]">
        {vendors.length > 0 && (
          <div className="min-w-[240px]">
            <label className="apar-label">Vendor</label>
            <select className="apar-select" value={venId} onChange={(e) => setVenId(e.target.value)}>
              {withPlaceholder && <option value="">Select vendor</option>}
              {vendors.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
            </select>
          </div>
        )}
        <PageGuideSheet guide={vendorPaymentsGuide} />
      </div>
    </div>
  );
}

/** What the page shows while no vendor is loaded (loading / pick a vendor / add first vendor). */
export function NoVendorView({ title, subtitle, v }) {
  const { vendors, venId, venErr, vendorsLoaded, newVendorName, setNewVendorName, addVendor } = v;
  return (
    <Page>
      <VendorHeader title={title} subtitle={subtitle} v={v} withPlaceholder />
      {venErr && venId ? (
        <div className={PANEL}><div className={ERR} role="alert">{venErr}</div></div>
      ) : !vendorsLoaded || venId ? (
        <div className={PANEL}><div className="py-[24px] text-center text-apar-mute">Loading...</div></div>
      ) : vendors.length > 0 ? (
        <div className={PANEL}>
          <h2 className="apar-h2">Select a vendor</h2>
          <div className="text-apar-mute">Choose a vendor from the list above to continue.</div>
        </div>
      ) : (
        <div className={PANEL}>
          <h2 className="apar-h2">No vendors yet</h2>
          <div className={`${ROW2} items-end`}>
            <div>
              <label className="apar-label">Vendor name</label>
              <input className="apar-input" value={newVendorName} onChange={(e) => setNewVendorName(e.target.value)} placeholder="e.g. Acme Supplies Ltd." />
            </div>
            <div><button className="apar-btn w-full" onClick={addVendor}>Add vendor</button></div>
          </div>
        </div>
      )}
    </Page>
  );
}

export function Toast({ text }) {
  if (!text) return null;
  return (
    <div className="fixed bottom-[20px] left-1/2 z-[130] max-w-[92%] -translate-x-1/2 rounded-[9px] bg-apar-ink px-[18px] py-[11px] text-apar-bg" role="status">
      {text}
    </div>
  );
}
