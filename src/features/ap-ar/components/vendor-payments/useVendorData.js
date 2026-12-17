// import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
// import { api } from '../../api';
// import { TODAY } from './ui.jsx';

// const VENDOR_KEY = 'ap_selected_vendor';

// /**
//  * Logic shared by both Vendor payments pages: vendor list, selected vendor data,
//  * chart of accounts, toast, and the double-submit guard.
//  * Page specific form state stays inside each page.
//  */
// export function useVendorData() {
//   const [vendors, setVendors] = useState([]);
//   const [coa, setCoa] = useState({ expense: [], invoiceExpense: [], bank: [] });
//   const [venId, setVenIdState] = useState(() => {
//     try { return sessionStorage.getItem(VENDOR_KEY) || ''; } catch { return ''; }
//   });
//   const [cur, setCur] = useState(null);
//   const [vendorsLoaded, setVendorsLoaded] = useState(false);
//   const [venErr, setVenErr] = useState('');
//   const [toast, setToast] = useState('');
//   const [newVendorName, setNewVendorName] = useState('');
//   const loadSeq = useRef(0); // only the latest vendor request may update the screen
//   const toastTimer = useRef(null);

//   // remember the vendor so it stays selected when switching between the two pages
//   const setVenId = useCallback((id) => {
//     setVenIdState(id);
//     try { if (id) sessionStorage.setItem(VENDOR_KEY, id); else sessionStorage.removeItem(VENDOR_KEY); } catch { /* ignore */ }
//   }, []);

//   // double-submit guard: one save at a time (a second click/Enter is ignored)
//   const busy = useRef(false);
//   const [saving, setSaving] = useState(false);
//   const guard = (fn) => async (...args) => {
//     if (busy.current) return;
//     busy.current = true;
//     setSaving(true);
//     try { await fn(...args); } finally { busy.current = false; setSaving(false); }
//   };

//   const showToast = useCallback((t) => {
//     setToast(t);
//     clearTimeout(toastTimer.current);
//     toastTimer.current = setTimeout(() => setToast(''), 3200);
//   }, []);

//   async function loadVendorList() {
//     const res = await api.get('/ap/vendors');
//     const list = Array.isArray(res.data) ? res.data : [];
//     setVendors(list);
//     setVendorsLoaded(true);
//     return list;
//   }

//   async function loadVendor(id) {
//     if (!id) return;
//     const seq = ++loadSeq.current;
//     let res;
//     try {
//       res = await api.get(`/ap/vendor/${id}`);
//     } catch (e) {
//       if (seq === loadSeq.current) setVenErr(e.message || 'Failed to load vendor');
//       return;
//     }
//     if (seq !== loadSeq.current) return; // a newer vendor was selected meanwhile
//     if (!res.ok) { setVenErr(res.data?.error || 'Failed to load vendor'); showToast(res.data?.error || 'Failed to load vendor'); return; }
//     setVenErr('');
//     setCur(res.data);
//   }

//   // first load: vendor list + chart of accounts
//   useEffect(() => {
//     (async () => {
//       const list = await loadVendorList();
//       // remembered vendor no longer exists -> clear it
//       setVenIdState((v) => (v && !list.some((x) => String(x.id) === String(v)) ? '' : v));
//       const res = await api.get('/ap/coa');
//       setCoa(res.data);
//     })();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   // Vendor changed: drop the previous vendor's data, then load the new vendor.
//   useEffect(() => {
//     setCur(null); setVenErr('');
//     if (venId) loadVendor(venId); else loadSeq.current++;
//   }, [venId]); // eslint-disable-line react-hooks/exhaustive-deps

//   // A focused number input must not change its value on mouse-wheel scroll (500 -> 500.02 bug).
//   useEffect(() => {
//     const h = () => {
//       const a = document.activeElement;
//       if (a && a.tagName === 'INPUT' && a.type === 'number') a.blur();
//     };
//     document.addEventListener('wheel', h, { passive: true });
//     return () => document.removeEventListener('wheel', h);
//   }, []);

//   async function addVendor() {
//     const name = newVendorName.trim();
//     if (!name) return;
//     const res = await api.post('/ap/vendors', { name });
//     if (!res.data.ok) { showToast(res.data.error || 'Failed to add vendor'); return; }
//     setNewVendorName('');
//     await loadVendorList();
//     setVenId(String(res.data.id));
//   }

//   const bal = (i) => Number(i.balance);
//   const status = (i) => {
//     const b = bal(i);
//     if (b <= 0.001) return ['Paid', 'paid'];
//     if (i.due < TODAY) return ['Overdue', 'over'];
//     if (Number(i.advanceAdjusted) + Number(i.paid) > 0) return ['Partial', 'part'];
//     return ['Open', ''];
//   };
//   const outstanding = useMemo(() => (cur ? cur.invoices.reduce((s, i) => s + bal(i), 0) : 0), [cur]);

//   return {
//     vendors, coa, venId, setVenId, cur, vendorsLoaded, venErr,
//     toast, showToast, saving, guard,
//     loadVendor, newVendorName, setNewVendorName, addVendor,
//     bal, status, outstanding,
//   };
// }


import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { api } from '../../api';
import { TODAY } from './ui.jsx';

const VENDOR_KEY = 'ap_selected_vendor';

/**
 * Logic shared by both Vendor payments pages: vendor list, selected vendor data,
 * chart of accounts, toast, and the double-submit guard.
 * Page specific form state stays inside each page.
 */
export function useVendorData() {
  const [vendors, setVendors] = useState([]);
  const [coa, setCoa] = useState({ expense: [], invoiceExpense: [], bank: [] });
  const [venId, setVenIdState] = useState(() => {
    try { return sessionStorage.getItem(VENDOR_KEY) || ''; } catch { return ''; }
  });
  const [cur, setCur] = useState(null);
  const [vendorsLoaded, setVendorsLoaded] = useState(false);
  const [venErr, setVenErr] = useState('');
  const [toast, setToast] = useState('');
  const [newVendorName, setNewVendorName] = useState('');
  const loadSeq = useRef(0); // only the latest vendor request may update the screen
  const toastTimer = useRef(null);

  // remember the vendor so it stays selected when switching between the two pages
  const setVenId = useCallback((id) => {
    setVenIdState(id);
    try { if (id) sessionStorage.setItem(VENDOR_KEY, id); else sessionStorage.removeItem(VENDOR_KEY); } catch { /* ignore */ }
  }, []);

  // double-submit guard: one save at a time (a second click/Enter is ignored)
  const busy = useRef(false);
  const [saving, setSaving] = useState(false);
  const guard = (fn) => async (...args) => {
    if (busy.current) return;
    busy.current = true;
    setSaving(true);
    try { await fn(...args); } finally { busy.current = false; setSaving(false); }
  };

  const showToast = useCallback((t) => {
    setToast(t);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(''), 3200);
  }, []);

  async function loadVendorList() {
    const res = await api.get('/ap/vendors');
    const list = Array.isArray(res.data) ? res.data : [];
    setVendors(list);
    setVendorsLoaded(true);
    return list;
  }

  async function loadVendor(id) {
    if (!id) return;
    const seq = ++loadSeq.current;
    let res;
    try {
      res = await api.get(`/ap/vendor/${id}`);
    } catch (e) {
      if (seq === loadSeq.current) setVenErr(e.message || 'Failed to load vendor');
      return;
    }
    if (seq !== loadSeq.current) return; // a newer vendor was selected meanwhile
    if (!res.ok) { setVenErr(res.data?.error || 'Failed to load vendor'); showToast(res.data?.error || 'Failed to load vendor'); return; }
    setVenErr('');
    setCur(res.data);
  }

  // vendor list
  useEffect(() => {
    (async () => {
      try {
        const list = await loadVendorList();
        // remembered vendor no longer exists -> clear it
        setVenIdState((v) => (v && !list.some((x) => String(x.id) === String(v)) ? '' : v));
      } catch (e) {
        showToast(e.message || 'Failed to load suppliers');
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // chart of accounts: separate, so it never waits for the vendor list
  useEffect(() => {
    (async () => {
      try {
        const res = await api.get('/ap/coa');
        if (res.data) setCoa(res.data);
      } catch (e) {
        showToast(e.message || 'Failed to load accounts');
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Vendor changed: drop the previous vendor's data, then load the new vendor.
  useEffect(() => {
    setCur(null); setVenErr('');
    if (venId) loadVendor(venId); else loadSeq.current++;
  }, [venId]); // eslint-disable-line react-hooks/exhaustive-deps

  // A focused number input must not change its value on mouse-wheel scroll (500 -> 500.02 bug).
  useEffect(() => {
    const h = () => {
      const a = document.activeElement;
      if (a && a.tagName === 'INPUT' && a.type === 'number') a.blur();
    };
    document.addEventListener('wheel', h, { passive: true });
    return () => document.removeEventListener('wheel', h);
  }, []);

  async function addVendor() {
    const name = newVendorName.trim();
    if (!name) return;
    const res = await api.post('/ap/vendors', { name });
    if (!res.data.ok) { showToast(res.data.error || 'Failed to add vendor'); return; }
    setNewVendorName('');
    await loadVendorList();
    setVenId(String(res.data.id));
  }

  const bal = (i) => Number(i.balance);
  const status = (i) => {
    const b = bal(i);
    if (b <= 0.001) return ['Paid', 'paid'];
    if (i.due < TODAY) return ['Overdue', 'over'];
    if (Number(i.advanceAdjusted) + Number(i.paid) > 0) return ['Partial', 'part'];
    return ['Open', ''];
  };
  const outstanding = useMemo(() => (cur ? cur.invoices.reduce((s, i) => s + bal(i), 0) : 0), [cur]);

  return {
    vendors, coa, venId, setVenId, cur, vendorsLoaded, venErr,
    toast, showToast, saving, guard,
    loadVendor, newVendorName, setNewVendorName, addVendor,
    bal, status, outstanding,
  };
}