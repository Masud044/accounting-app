// Inventory (GRN) guide texts (English + Bangla): list, create, edit.
// Used with <InventoryGuideSheet /> (see InventoryGuideSheet.jsx and INVENTORY-INTEGRATION.md).
//
// Usage:
//   import { InventoryGuideSheet } from "@/components/inventory-guide/InventoryGuideSheet";
//   import { inventoryListGuide } from "@/components/inventory-guide/inventory-guide";
//   <InventoryGuideSheet guide={inventoryListGuide} can={guidePermissions} />
//
// Permission keys (pass them in the `can` prop, list page only):
//   INVENTORY_CREATE, INVENTORY_EDIT, INVENTORY_DELETE
//
// Screenshots go in public/guide/inventory/ (missing files are simply hidden).

const shot = (name) => `${import.meta.env.BASE_URL}guide/inventory/${name}`;

const languages = [
  { code: "en", label: "English" },
  { code: "bn", label: "বাংলা" },
];

const ui = {
  guideButton: { en: "Guide", bn: "গাইড" },
  columnsHeading: { en: "What the fields mean", bn: "ফিল্ডগুলোর অর্থ" },
  notesHeading: { en: "Good to know", bn: "জেনে রাখুন" },
  openImage: { en: "Open full size", bn: "বড় করে দেখুন" },
};

const lockedText = {
  en: "Your account doesn't have permission for this step. Contact your administrator.",
  bn: "আপনার অ্যাকাউন্টে এই ধাপের অনুমতি নেই। অ্যাডমিনের সাথে যোগাযোগ করুন।",
};

// Shared (Create + Edit)
const periodNote = {
  en: "If the Inv Date falls in a closed ledger period, or in a date with no ledger period, a warning appears under the date and the save button is switched off. Choose a date in an open period.",
  bn: "Inv Date কোনো বন্ধ (closed) লেজার পিরিয়ডে পড়লে, বা যে তারিখের কোনো লেজার পিরিয়ড নেই, তখন তারিখের নিচে সতর্কবার্তা দেখায় এবং সেভ বাটন বন্ধ থাকে। খোলা পিরিয়ডের একটি তারিখ বেছে নিন।",
};

const totalNote = {
  en: "The Total of each row is worked out for you: Receive Qty multiplied by Unit Price. You cannot type in it. The grand Total of all rows is shown at the bottom of the table.",
  bn: "প্রতিটি সারির Total নিজে থেকে হিসাব হয়: Receive Qty গুণ Unit Price। এতে নিজে লেখা যায় না। সব সারির মোট Total টেবিলের নিচে দেখায়।",
};

const equalQtyNote = {
  en: "When GRN Qty and Receive Qty are the same number, both boxes are locked. If you need to change them, remove that row and add it again.",
  bn: "GRN Qty ও Receive Qty একই সংখ্যা হলে দুটি বক্সই লক হয়ে যায়। বদলাতে চাইলে সারিটি মুছে আবার যোগ করুন।",
};

const discardNote = {
  en: "If you go back or press Cancel after changing something, you are asked whether to discard your changes.",
  bn: "কিছু বদলানোর পর ফিরে গেলে বা Cancel চাপলে পরিবর্তন বাতিল করবেন কিনা জিজ্ঞেস করা হয়।",
};

/* ════════════════════════════════════════════════════════════════════════
   1. INVENTORY LIST (InventoryList)
   ════════════════════════════════════════════════════════════════════════ */
export const inventoryListGuide = {
  defaultLanguage: "en",
  languages,
  title: {
    en: "How the Inventory page works",
    bn: "Inventory পেজ কীভাবে কাজ করে",
  },
  purpose: {
    en: "This page lists your goods received notes (GRN). Each row is one GRN with its items. Use it to find a GRN, create a new one, open one to edit, or delete one.",
    bn: "এই পেজে আপনার মাল গ্রহণের রেকর্ড (GRN) দেখা যায়। প্রতিটি সারি একটি GRN এবং তার আইটেমগুলো। এখান থেকে GRN খুঁজুন, নতুন তৈরি করুন, Edit করতে খুলুন বা Delete করুন।",
  },
  overview: {
    image: {
      src: shot("list-overview.png"),
      alt: { en: "Inventory page overview", bn: "Inventory পেজের সামগ্রিক চিত্র" },
      caption: {
        en: "The Inventory page. Click an image to open it full size.",
        bn: "Inventory পেজ। বড় করে দেখতে ছবিতে ক্লিক করুন।",
      },
    },
  },
  lockedText,
  ui,
  steps: [
    {
      key: "find",
      title: { en: "Find a GRN", bn: "GRN খুঁজুন" },
      text: {
        en: "Type in the Search box to search by GRN number, PO number or store. Use the store box next to it to show only one store's GRNs (choose \"All Stores\" to see everything). The line under the page title shows how many records are shown out of the total.",
        bn: "Search বক্সে লিখে GRN নম্বর, PO নম্বর বা স্টোর দিয়ে খুঁজুন। পাশের স্টোর বক্স দিয়ে শুধু একটি স্টোরের GRN দেখা যায় (সব দেখতে \"All Stores\" বাছুন)। পেজের শিরোনামের নিচের লাইনে মোট রেকর্ডের মধ্যে কয়টি দেখাচ্ছে তা লেখা থাকে।",
      },
      image: { src: shot("list-filters.png"), alt: { en: "Search and store filter", bn: "সার্চ ও স্টোর ফিল্টার" } },
    },
    {
      key: "read",
      title: { en: "Read a row", bn: "সারি বুঝুন" },
      text: {
        en: "Each row shows the GRN No, PO No, Store Name, Inv Date, number of Items, Total Qty and the date it was Created. A green \"Payment\" tag next to the GRN No means a payment voucher has already been created for it.",
        bn: "প্রতিটি সারিতে GRN No, PO No, Store Name, Inv Date, Items-এর সংখ্যা, Total Qty এবং তৈরির তারিখ (Created) দেখায়। GRN No-এর পাশে সবুজ \"Payment\" ট্যাগ থাকলে বুঝবেন এর জন্য Payment Voucher আগেই তৈরি হয়েছে।",
      },
      image: { src: shot("list-row.png"), alt: { en: "A GRN row", bn: "একটি GRN সারি" } },
    },
    {
      key: "sort",
      title: { en: "Sort and choose columns", bn: "সর্ট করুন ও কলাম বেছে নিন" },
      text: {
        en: "Click the GRN No title to sort, and click again to reverse the order (an arrow shows on the sorted column). Use the Columns button to hide or show PO No, Store Name, Inv Date, Items, Total Qty and Created. The GRN No and Actions columns always stay visible. The refresh button reloads the list.",
        bn: "GRN No শিরোনামে ক্লিক করলে সর্ট হয়, আবার ক্লিক করলে উল্টো ক্রমে যায় (সর্ট করা কলামে তীর দেখায়)। Columns বাটন দিয়ে PO No, Store Name, Inv Date, Items, Total Qty ও Created দেখানো বা লুকানো যায়। GRN No ও Actions কলাম সবসময় দেখা যায়। রিফ্রেশ বাটনে তালিকা আবার লোড হয়।",
      },
      image: { src: shot("list-sort.png"), alt: { en: "Sort and Columns", bn: "সর্ট ও Columns" } },
    },
    {
      key: "select",
      title: { en: "Select rows", bn: "সারি সিলেক্ট করুন" },
      text: {
        en: "Tick the checkbox at the start of a row to select it, or the checkbox in the header to select every row on the current page. A bar shows how many rows are selected, with a \"Clear selection\" button.",
        bn: "সারির শুরুর চেকবক্সে টিক দিলে সেই সারি সিলেক্ট হয়, আর হেডারের চেকবক্সে টিক দিলে বর্তমান পেজের সব সারি সিলেক্ট হয়। একটি বারে কয়টি সারি সিলেক্ট হয়েছে এবং \"Clear selection\" বাটন দেখায়।",
      },
      image: { src: shot("list-select.png"), alt: { en: "Selected rows", bn: "সিলেক্ট করা সারি" } },
    },
    {
      key: "create",
      title: { en: "Create a new GRN", bn: "নতুন GRN তৈরি করুন" },
      text: {
        en: "Click \"Add Inventory\" at the top right. This opens the Create page. See the Create guide for the fields.",
        bn: "ওপরে ডানদিকের \"Add Inventory\" বাটনে ক্লিক করুন। এতে Create পেজ খুলবে। ফিল্ডগুলোর জন্য Create গাইড দেখুন।",
      },
      image: { src: shot("list-create.png"), alt: { en: "Add Inventory button", bn: "Add Inventory বাটন" } },
      permission: "INVENTORY_CREATE",
    },
    {
      key: "edit",
      title: { en: "Edit a GRN", bn: "GRN Edit করুন" },
      text: {
        en: "Click the pencil icon in the Actions column. This opens the Edit page for that GRN. On a small screen, tap the row to expand it, then press Edit.",
        bn: "Actions কলামের পেনসিল আইকনে ক্লিক করুন। এতে সেই GRN-এর Edit পেজ খুলবে। ছোট স্ক্রিনে আগে সারিতে ট্যাপ করে খুলুন, তারপর Edit চাপুন।",
      },
      image: { src: shot("list-edit.png"), alt: { en: "Edit icon in the row", bn: "সারিতে Edit আইকন" } },
      permission: "INVENTORY_EDIT",
    },
    {
      key: "delete",
      title: { en: "Delete a GRN", bn: "GRN Delete করুন" },
      text: {
        en: "Click the red trash icon in the Actions column. A confirmation window shows the GRN number and how many items will be deleted with it; press Delete to confirm. The whole GRN, with all its items, is removed. On a small screen, tap the row first, then press Delete.",
        bn: "Actions কলামের লাল ট্র্যাশ আইকনে ক্লিক করুন। নিশ্চিতকরণ উইন্ডোতে GRN নম্বর এবং এর সাথে কয়টি আইটেম মুছে যাবে তা দেখায়; নিশ্চিত করতে Delete চাপুন। পুরো GRN, এর সব আইটেমসহ, মুছে যায়। ছোট স্ক্রিনে আগে সারিতে ট্যাপ করুন, তারপর Delete চাপুন।",
      },
      image: { src: shot("list-delete.png"), alt: { en: "Delete confirmation", bn: "Delete নিশ্চিতকরণ" } },
      permission: "INVENTORY_DELETE",
    },
    {
      key: "mobile",
      title: { en: "Using a small screen", bn: "ছোট স্ক্রিনে ব্যবহার" },
      text: {
        en: "On a phone the table becomes rows showing the GRN No, Payment tag, Total Qty, store and date. Tap a row to see PO No, Items, Created and the Edit / Delete buttons. Sorting moves to the Sort box above the list (GRN No, PO No, Store Name, Inv Date or Total Qty), with a button beside it to flip the direction.",
        bn: "ফোনে টেবিল সারি আকারে দেখায়, যেখানে GRN No, Payment ট্যাগ, Total Qty, স্টোর ও তারিখ থাকে। সারিতে ট্যাপ করলে PO No, Items, Created এবং Edit / Delete বাটন দেখায়। সর্টিং তালিকার ওপরের Sort বক্সে চলে যায় (GRN No, PO No, Store Name, Inv Date বা Total Qty), পাশে দিক উল্টানোর বাটন থাকে।",
      },
      image: { src: shot("list-mobile.png"), alt: { en: "Small screen view", bn: "ছোট স্ক্রিনের চিত্র" } },
    },
  ],
  notes: [
    {
      en: "Delete removes the whole GRN with all its items and cannot be undone. Check the GRN number in the confirmation window before you confirm.",
      bn: "Delete করলে পুরো GRN এবং এর সব আইটেম মুছে যায়, ফিরিয়ে আনা যায় না। নিশ্চিত করার আগে নিশ্চিতকরণ উইন্ডোতে GRN নম্বর দেখে নিন।",
    },
    {
      en: "On a computer, clicking a row highlights it so you can keep your place. Click it again to remove the highlight. This is separate from the checkbox selection.",
      bn: "কম্পিউটারে সারিতে ক্লিক করলে সেটি হাইলাইট হয়, যাতে জায়গা মনে থাকে। আবার ক্লিক করলে হাইলাইট চলে যায়। এটি চেকবক্স সিলেকশন থেকে আলাদা।",
    },
    {
      en: "If nothing matches your search or store filter, press \"Clear filters\" to reset both.",
      bn: "সার্চ বা স্টোর ফিল্টারে কিছু না মিললে \"Clear filters\" চাপলে দুটোই রিসেট হয়।",
    },
    {
      en: "If the list fails to load, an error message appears with a Retry button. Press it to try again.",
      bn: "তালিকা লোড না হলে একটি error বার্তা ও Retry বাটন দেখায়। আবার চেষ্টা করতে Retry চাপুন।",
    },
    {
      en: "Records are split into pages. Use the page controls at the bottom to move between pages.",
      bn: "রেকর্ডগুলো পেজে ভাগ করা থাকে। পেজ বদলাতে নিচের পেজ কন্ট্রোল ব্যবহার করুন।",
    },
    {
      en: "If you can't see the Add Inventory button or the Edit / Delete icons, your account doesn't have that permission. Contact your administrator.",
      bn: "Add Inventory বাটন বা Edit / Delete আইকন না দেখালে বুঝবেন আপনার অ্যাকাউন্টে সেই অনুমতি নেই। অ্যাডমিনের সাথে যোগাযোগ করুন।",
    },
  ],
  columns: [
    {
      label: "GRN No",
      text: {
        en: "The goods received note number, made automatically by the system.",
        bn: "মাল গ্রহণের রেকর্ডের নম্বর, সিস্টেম নিজে থেকে তৈরি করে।",
      },
    },
    {
      label: "PO No",
      text: { en: "The purchase order number linked to this GRN.", bn: "এই GRN-এর সাথে যুক্ত purchase order নম্বর।" },
    },
    {
      label: "Store Name",
      text: { en: "The store the goods were received into.", bn: "যে স্টোরে মাল গ্রহণ করা হয়েছে।" },
    },
    {
      label: "Inv Date",
      text: { en: "The date of the inventory entry.", bn: "ইনভেন্টরি এন্ট্রির তারিখ।" },
    },
    {
      label: "Items",
      text: { en: "How many different items are in this GRN.", bn: "এই GRN-এ কয়টি আলাদা আইটেম আছে।" },
    },
    {
      label: "Total Qty",
      text: { en: "The total quantity of all items in this GRN.", bn: "এই GRN-এর সব আইটেমের মোট পরিমাণ।" },
    },
    {
      label: "Created",
      text: {
        en: "The date and time the GRN was entered into the system. A dash means no value.",
        bn: "যে তারিখ ও সময়ে GRN সিস্টেমে এন্ট্রি হয়েছে। ড্যাশ (—) মানে কোনো মান নেই।",
      },
    },
  ],
};

/* ════════════════════════════════════════════════════════════════════════
   2. CREATE INVENTORY (CreateInventoryPage)
   ════════════════════════════════════════════════════════════════════════ */
export const inventoryCreateGuide = {
  defaultLanguage: "en",
  languages,
  title: {
    en: "How to create an Inventory GRN",
    bn: "Inventory GRN কীভাবে তৈরি করবেন",
  },
  purpose: {
    en: "Use this page to record goods received in one GRN: choose the store, date and supplier, add the items with their quantities and prices, and create the GRN.",
    bn: "এক GRN-এ গ্রহণ করা মাল রেকর্ড করতে এই পেজ ব্যবহার করুন: স্টোর, তারিখ ও সাপ্লায়ার বেছে নিন, পরিমাণ ও দামসহ আইটেম যোগ করুন এবং GRN তৈরি করুন।",
  },
  overview: {
    image: {
      src: shot("create-overview.png"),
      alt: { en: "Create Inventory page", bn: "Create Inventory পেজ" },
      caption: { en: "Click an image to open it full size.", bn: "বড় করে দেখতে ছবিতে ক্লিক করুন।" },
    },
  },
  lockedText,
  ui,
  steps: [
    {
      key: "store",
      title: { en: "Choose the Store", bn: "Store বেছে নিন" },
      text: {
        en: "Pick the store the goods are received into. This field is required.",
        bn: "যে স্টোরে মাল গ্রহণ করা হচ্ছে তা বেছে নিন। এই ফিল্ড আবশ্যক।",
      },
      image: { src: shot("create-store.png"), alt: { en: "Store selection", bn: "Store সিলেকশন" } },
    },
    {
      key: "date",
      title: { en: "Check the Inv Date", bn: "Inv Date দেখুন" },
      text: {
        en: "The date starts as today. Change it if the goods were received on another day. A warning appears if the date is in a closed period.",
        bn: "তারিখ শুরুতে আজকের দিন থাকে। অন্য দিনে মাল গ্রহণ হলে বদলে নিন। তারিখ বন্ধ পিরিয়ডে পড়লে সতর্কবার্তা দেখায়।",
      },
      image: { src: shot("create-date.png"), alt: { en: "Inv date", bn: "Inv date" } },
    },
    {
      key: "numbers",
      title: { en: "GRN No, PO No and Invoice No", bn: "GRN No, PO No ও Invoice No" },
      text: {
        en: "These three are made automatically and cannot be typed in. If you came from Purchase Recognition, the PO No, date and supplier are already filled in for you.",
        bn: "এই তিনটি নিজে থেকে তৈরি হয় এবং নিজে লেখা যায় না। Purchase Recognition থেকে এলে PO No, তারিখ ও সাপ্লায়ার আগে থেকেই পূরণ থাকে।",
      },
      image: { src: shot("create-numbers.png"), alt: { en: "Auto numbers", bn: "অটো নম্বর" } },
    },
    {
      key: "supplier",
      title: { en: "Choose the Supplier", bn: "Supplier বেছে নিন" },
      text: {
        en: "Pick the supplier the goods came from. This field is optional.",
        bn: "যে সাপ্লায়ারের কাছ থেকে মাল এসেছে তাকে বেছে নিন। এই ফিল্ড ঐচ্ছিক।",
      },
    },
    {
      key: "items",
      title: { en: "Add the items", bn: "আইটেম যোগ করুন" },
      text: {
        en: "In each row, click the Item box and type to search, then pick the item. Enter the GRN Qty and the Receive Qty, choose the UOM (unit) and type the Unit Price. Press \"Add Item\" to add another row. Use the trash icon to remove a row (the last remaining row cannot be removed).",
        bn: "প্রতিটি সারিতে Item বক্সে ক্লিক করে লিখে খুঁজুন, তারপর আইটেম বাছুন। GRN Qty ও Receive Qty লিখুন, UOM (একক) বাছুন এবং Unit Price লিখুন। আরেকটি সারি যোগ করতে \"Add Item\" চাপুন। সারি মুছতে ট্র্যাশ আইকন ব্যবহার করুন (শেষ সারিটি মোছা যায় না)।",
      },
      image: { src: shot("create-items.png"), alt: { en: "Items table", bn: "আইটেম টেবিল" } },
    },
    {
      key: "submit",
      title: { en: "Create the GRN", bn: "GRN তৈরি করুন" },
      text: {
        en: "Press \"Create\" at the bottom right (it shows how many items). On success you see a success message with the GRN number and you go back to the Inventory list.",
        bn: "নিচে ডানদিকের \"Create\" বাটন চাপুন (এতে কয়টি আইটেম তা লেখা থাকে)। সফল হলে GRN নম্বরসহ সফল বার্তা দেখায় এবং আপনি Inventory তালিকায় ফিরে যান।",
      },
      image: { src: shot("create-submit.png"), alt: { en: "Create button", bn: "Create বাটন" } },
    },
  ],
  notes: [
    {
      en: "Required: Store, at least one item, an item chosen in every row, and a GRN Qty greater than 0 in every row. Everything else is optional.",
      bn: "আবশ্যক: Store, কমপক্ষে একটি আইটেম, প্রতিটি সারিতে আইটেম বাছাই, এবং প্রতিটি সারিতে ০-এর বেশি GRN Qty। বাকি সব ঐচ্ছিক।",
    },
    totalNote,
    equalQtyNote,
    periodNote,
    {
      en: "If you came here from Purchase Recognition, the items are already filled in and their item names cannot be changed. After the GRN is created, that purchase form is locked so a second GRN cannot be created from it.",
      bn: "Purchase Recognition থেকে এলে আইটেমগুলো আগে থেকেই পূরণ থাকে এবং আইটেমের নাম বদলানো যায় না। GRN তৈরি হওয়ার পর সেই purchase form লক হয়ে যায়, যাতে এর থেকে দ্বিতীয় GRN তৈরি না হয়।",
    },
    discardNote,
  ],
  columns: [
    {
      label: "GRN Qty",
      text: {
        en: "The quantity written on the GRN / delivery. It must be more than 0.",
        bn: "GRN / ডেলিভারিতে লেখা পরিমাণ। এটি ০-এর বেশি হতে হবে।",
      },
    },
    {
      label: "Receive Qty",
      text: {
        en: "The quantity you actually received. The row Total is based on this number.",
        bn: "আপনি আসলে যে পরিমাণ গ্রহণ করেছেন। সারির Total এই সংখ্যার ওপর ভিত্তি করে হিসাব হয়।",
      },
    },
    {
      label: "UOM",
      text: { en: "The unit of measure, for example kg or piece.", bn: "পরিমাপের একক, যেমন কেজি বা পিস।" },
    },
    {
      label: "Unit Price",
      text: { en: "The price of one unit of the item.", bn: "আইটেমের এক একক-এর দাম।" },
    },
    {
      label: "Total",
      text: {
        en: "Receive Qty multiplied by Unit Price. Worked out automatically.",
        bn: "Receive Qty গুণ Unit Price। নিজে থেকে হিসাব হয়।",
      },
    },
  ],
};

/* ════════════════════════════════════════════════════════════════════════
   3. EDIT INVENTORY (EditInventoryPage)
   ════════════════════════════════════════════════════════════════════════ */
export const inventoryEditGuide = {
  defaultLanguage: "en",
  languages,
  title: {
    en: "How to edit an Inventory GRN",
    bn: "Inventory GRN কীভাবে Edit করবেন",
  },
  purpose: {
    en: "Use this page to correct a saved GRN, add or remove items, move items to stock, or start a payment voucher for it.",
    bn: "সেভ করা GRN ঠিক করতে, আইটেম যোগ বা বাদ দিতে, আইটেম স্টকে পাঠাতে (Transfer), অথবা এর জন্য Payment Voucher শুরু করতে এই পেজ ব্যবহার করুন।",
  },
  overview: {
    image: {
      src: shot("edit-overview.png"),
      alt: { en: "Edit Inventory page", bn: "Edit Inventory পেজ" },
      caption: { en: "Click an image to open it full size.", bn: "বড় করে দেখতে ছবিতে ক্লিক করুন।" },
    },
  },
  lockedText,
  ui,
  steps: [
    {
      key: "load",
      title: { en: "Check the loaded data", bn: "লোড হওয়া তথ্য দেখুন" },
      text: {
        en: "The page opens with the saved values already filled in. The title shows which GRN you are editing (\"Update Inventory — GRN ...\"). If a payment voucher was already created for it, a green \"Locked\" tag appears and the page is view only.",
        bn: "পেজ খুললে সেভ করা তথ্য আগে থেকেই পূরণ থাকে। শিরোনামে কোন GRN Edit করছেন তা দেখায় (\"Update Inventory — GRN ...\")। এর জন্য Payment Voucher আগেই তৈরি হয়ে থাকলে সবুজ \"Locked\" ট্যাগ দেখায় এবং পেজটি শুধু দেখার জন্য থাকে।",
      },
      image: { src: shot("edit-load.png"), alt: { en: "Loaded GRN", bn: "লোড হওয়া GRN" } },
    },
    {
      key: "header",
      title: { en: "Change the header details", bn: "হেডারের তথ্য বদলান" },
      text: {
        en: "You can change the Store, the Inv Date and the Supplier. GRN No, PO No and Invoice No are fixed and cannot be changed.",
        bn: "Store, Inv Date ও Supplier বদলানো যায়। GRN No, PO No ও Invoice No নির্দিষ্ট এবং বদলানো যায় না।",
      },
      image: { src: shot("edit-header.png"), alt: { en: "Header fields", bn: "হেডারের ফিল্ড" } },
    },
    {
      key: "items",
      title: { en: "Change, add or remove items", bn: "আইটেম বদলান, যোগ করুন বা বাদ দিন" },
      text: {
        en: "Change the quantities, UOM or Unit Price of a saved item. The name of a saved item cannot be changed. Press \"Add Item\" to add a new item (for a new row you pick the item yourself). Use the trash icon to remove a row; it is removed for good when you press Save Changes.",
        bn: "সেভ করা আইটেমের পরিমাণ, UOM বা Unit Price বদলানো যায়। সেভ করা আইটেমের নাম বদলানো যায় না। নতুন আইটেম যোগ করতে \"Add Item\" চাপুন (নতুন সারিতে আইটেম নিজে বাছতে হয়)। সারি মুছতে ট্র্যাশ আইকন ব্যবহার করুন; Save Changes চাপলে তা স্থায়ীভাবে মুছে যায়।",
      },
      image: { src: shot("edit-items.png"), alt: { en: "Items table", bn: "আইটেম টেবিল" } },
    },
    {
      key: "transfer",
      title: { en: "Transfer an item to stock", bn: "আইটেম স্টকে Transfer করুন" },
      text: {
        en: "The Status column shows \"Pending\" or \"✓ Transferred\". Press \"Transfer\" on a pending, saved item and confirm. The item is moved to stock straight away, the whole form is saved at the same time, and the row's status changes to Transferred.",
        bn: "Status কলামে \"Pending\" বা \"✓ Transferred\" দেখায়। সেভ করা কোনো pending আইটেমে \"Transfer\" চাপুন এবং নিশ্চিত করুন। আইটেমটি সাথে সাথে স্টকে চলে যায়, একই সাথে পুরো ফর্মও সেভ হয়, এবং সারির Status Transferred হয়ে যায়।",
      },
      image: { src: shot("edit-transfer.png"), alt: { en: "Transfer button", bn: "Transfer বাটন" } },
    },
    {
      key: "save",
      title: { en: "Save the changes", bn: "পরিবর্তন সেভ করুন" },
      text: {
        en: "Press \"Save Changes\" at the bottom right. On success you see a success message and go back to the Inventory list. Cancel takes you back without saving.",
        bn: "নিচে ডানদিকের \"Save Changes\" চাপুন। সফল হলে সফল বার্তা দেখায় এবং Inventory তালিকায় ফিরে যান। Cancel চাপলে সেভ না করেই ফিরে যান।",
      },
      image: { src: shot("edit-save.png"), alt: { en: "Save Changes button", bn: "Save Changes বাটন" } },
    },
    {
      key: "payment",
      title: { en: "Start a Payment Voucher", bn: "Payment Voucher শুরু করুন" },
      text: {
        en: "Press \"Payment Voucher\" to open the Payment Create page with the supplier, dates, invoice no, PO no and GRN no already filled in. Once a payment voucher exists for this GRN, the button changes to a greyed \"Payment Voucher Created\" and the GRN becomes locked.",
        bn: "\"Payment Voucher\" চাপলে Payment Create পেজ খুলবে, যেখানে সাপ্লায়ার, তারিখ, invoice no, PO no ও GRN no আগে থেকেই পূরণ থাকে। এই GRN-এর জন্য Payment Voucher তৈরি হয়ে গেলে বাটনটি ধূসর \"Payment Voucher Created\" হয়ে যায় এবং GRN লক হয়ে যায়।",
      },
      image: { src: shot("edit-payment.png"), alt: { en: "Payment Voucher button", bn: "Payment Voucher বাটন" } },
    },
  ],
  notes: [
    {
      en: "Press \"Payment Voucher\" only after saving. It opens another page, and changes you have not saved are not carried over.",
      bn: "\"Payment Voucher\" চাপুন সেভ করার পরে। এটি অন্য পেজ খোলে, আর সেভ না করা পরিবর্তন সেখানে যায় না।",
    },
    {
      en: "A transferred item is locked: its fields cannot be changed and it cannot be removed.",
      bn: "Transferred আইটেম লক হয়ে যায়: এর ফিল্ড বদলানো যায় না এবং মোছাও যায় না।",
    },
    {
      en: "On a locked GRN (payment voucher created) you can only look. Editing, adding and removing items are switched off and there is no Save button; use Close to go back.",
      bn: "লক করা GRN-এ (Payment Voucher তৈরি হয়ে গেলে) শুধু দেখা যায়। আইটেম বদলানো, যোগ ও বাদ দেওয়া বন্ধ থাকে এবং Save বাটন থাকে না; ফিরতে Close চাপুন।",
    },
    {
      en: "Required: Store, a chosen item in every row, and a GRN Qty greater than 0 in every row.",
      bn: "আবশ্যক: Store, প্রতিটি সারিতে আইটেম বাছাই, এবং প্রতিটি সারিতে ০-এর বেশি GRN Qty।",
    },
    totalNote,
    equalQtyNote,
    periodNote,
    discardNote,
  ],
  columns: [
    {
      label: "Status",
      text: {
        en: "Pending means the item has not been moved to stock yet. Transferred means it is in stock.",
        bn: "Pending মানে আইটেম এখনো স্টকে যায়নি। Transferred মানে স্টকে চলে গেছে।",
      },
    },
    {
      label: "GRN Qty / Receive Qty",
      text: {
        en: "GRN Qty is the quantity on the delivery. Receive Qty is what you actually received.",
        bn: "GRN Qty হলো ডেলিভারিতে লেখা পরিমাণ। Receive Qty হলো আপনি আসলে যা গ্রহণ করেছেন।",
      },
    },
    {
      label: "Total",
      text: {
        en: "Receive Qty multiplied by Unit Price. Worked out automatically.",
        bn: "Receive Qty গুণ Unit Price। নিজে থেকে হিসাব হয়।",
      },
    },
  ],
};