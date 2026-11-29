// Customer guide texts (English + Bangla): list, add, update.
// Used with <CustomerGuideSheet /> (see CustomerGuideSheet.jsx and CUSTOMER-INTEGRATION.md).
//
// Usage:
//   import { CustomerGuideSheet } from "@/components/customer-guide/CustomerGuideSheet";
//   import { customerListGuide } from "@/components/customer-guide/customer-guide";
//   <CustomerGuideSheet guide={customerListGuide} can={guidePermissions} />
//
// Permission keys (pass them in the `can` prop, list page only):
//   CUSTOMER_CREATE, CUSTOMER_EDIT
//
// Screenshots go in public/guide/customers/ (missing files are simply hidden).

const shot = (name) => `${import.meta.env.BASE_URL}guide/customers/${name}`;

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

// Shared (Add + Update)
const requiredNote = {
  en: "Required: Customer Name and Status. Everything else is optional. If you enter an Email it must be a valid email address.",
  bn: "আবশ্যক: Customer Name ও Status। বাকি সব ঐচ্ছিক। Email দিলে সেটি সঠিক ইমেইল ঠিকানা হতে হবে।",
};

const limitsNote = {
  en: "Length limits: Customer Name 200 characters, Contact Person 100, Phone and Mobile 50 each, Address and Remarks 500 each.",
  bn: "অক্ষর সীমা: Customer Name ২০০, Contact Person ১০০, Phone ও Mobile প্রতিটি ৫০, Address ও Remarks প্রতিটি ৫০০।",
};

const discardNote = {
  en: "If you close the window or press Cancel after typing something, you are asked whether to discard your changes.",
  bn: "কিছু লেখার পর উইন্ডো বন্ধ করলে বা Cancel চাপলে পরিবর্তন বাতিল করবেন কিনা জিজ্ঞেস করা হয়।",
};

/* ════════════════════════════════════════════════════════════════════════
   1. CUSTOMER LIST (CustomerList)
   ════════════════════════════════════════════════════════════════════════ */
export const customerListGuide = {
  defaultLanguage: "en",
  languages,
  title: {
    en: "How the Customers page works",
    bn: "Customers পেজ কীভাবে কাজ করে",
  },
  purpose: {
    en: "This page lists all your customers with their contact details and status. Use it to find a customer, add a new one, or edit an existing one.",
    bn: "এই পেজে আপনার সব Customer এবং তাদের যোগাযোগের তথ্য ও Status দেখা যায়। এখান থেকে Customer খুঁজুন, নতুন যোগ করুন বা আগেরটি Edit করুন।",
  },
  overview: {
    image: {
      src: shot("list-overview.png"),
      alt: { en: "Customers page overview", bn: "Customers পেজের সামগ্রিক চিত্র" },
      caption: {
        en: "The Customers page. Click an image to open it full size.",
        bn: "Customers পেজ। বড় করে দেখতে ছবিতে ক্লিক করুন।",
      },
    },
  },
  lockedText,
  ui,
  steps: [
    {
      key: "find",
      title: { en: "Find a customer", bn: "Customer খুঁজুন" },
      text: {
        en: "Type in the Search box to search by name, contact person, phone, mobile or email. The list narrows as you type. The number under the page title shows how many customers there are in total.",
        bn: "Search বক্সে লিখলে নাম, Contact Person, Phone, Mobile বা Email দিয়ে খোঁজা যায়। লেখার সাথে সাথে তালিকা ছোট হয়। পেজের শিরোনামের নিচের সংখ্যাটি মোট Customer সংখ্যা দেখায়।",
      },
      image: { src: shot("list-search.png"), alt: { en: "Search box", bn: "সার্চ বক্স" } },
    },
    {
      key: "sort",
      title: { en: "Sort and choose columns", bn: "সর্ট করুন ও কলাম বেছে নিন" },
      text: {
        en: "Click the Customer Name title to sort A–Z, click again for Z–A (an arrow shows on the sorted column). Use the Columns button to hide or show columns. The Customer Name and Actions columns always stay visible. The refresh button reloads the list.",
        bn: "Customer Name শিরোনামে ক্লিক করলে A–Z সর্ট হয়, আবার ক্লিক করলে Z–A (সর্ট করা কলামে তীর দেখায়)। Columns বাটন দিয়ে কলাম দেখানো বা লুকানো যায়। Customer Name ও Actions কলাম সবসময় দেখা যায়। রিফ্রেশ বাটনে তালিকা আবার লোড হয়।",
      },
      image: { src: shot("list-sort.png"), alt: { en: "Sort and Columns", bn: "সর্ট ও Columns" } },
    },
    {
      key: "status",
      title: { en: "Read the status", bn: "Status বুঝুন" },
      text: {
        en: "The green \"Active\" badge means the customer is in use. The grey \"Inactive\" badge means the customer is switched off. Long text is cut with \"...\"; hold the mouse over it to see the full text.",
        bn: "সবুজ \"Active\" ব্যাজ মানে Customer ব্যবহারে আছে। ধূসর \"Inactive\" ব্যাজ মানে Customer বন্ধ করা আছে। বড় লেখা \"...\" দিয়ে কাটা থাকে; মাউস ওপরে রাখলে পুরো লেখা দেখা যায়।",
      },
      image: { src: shot("list-status.png"), alt: { en: "Status badges", bn: "Status ব্যাজ" } },
    },
    {
      key: "create",
      title: { en: "Add a new customer", bn: "নতুন Customer যোগ করুন" },
      text: {
        en: "Click \"Add Customer\" at the top right. A side window opens. See the Add guide for the fields.",
        bn: "ওপরে ডানদিকের \"Add Customer\" বাটনে ক্লিক করুন। পাশে একটি উইন্ডো খুলবে। ফিল্ডগুলোর জন্য Add গাইড দেখুন।",
      },
      image: { src: shot("list-create.png"), alt: { en: "Add Customer button", bn: "Add Customer বাটন" } },
      permission: "CUSTOMER_CREATE",
    },
    {
      key: "edit",
      title: { en: "Edit a customer", bn: "Customer Edit করুন" },
      text: {
        en: "Click the pencil icon in the Actions column to open the Edit window with the saved values filled in. On a small screen, tap the row to expand it, then press Edit.",
        bn: "Actions কলামের পেনসিল আইকনে ক্লিক করলে সেভ করা তথ্যসহ Edit উইন্ডো খুলবে। ছোট স্ক্রিনে আগে সারিতে ট্যাপ করে খুলুন, তারপর Edit চাপুন।",
      },
      image: { src: shot("list-edit.png"), alt: { en: "Edit icon in the row", bn: "সারিতে Edit আইকন" } },
      permission: "CUSTOMER_EDIT",
    },
    // {
    //   key: "mobile",
    //   title: { en: "Using a small screen", bn: "ছোট স্ক্রিনে ব্যবহার" },
    //   text: {
    //     en: "On a phone the table becomes rows showing the customer name, status, contact person and mobile. Tap a row to see Phone, Email and the Edit button. Sorting moves to the Sort box above the list (Name A–Z, Name Z–A, Active first, Inactive first).",
    //     bn: "ফোনে টেবিল সারি আকারে দেখায়, যেখানে Customer নাম, Status, Contact Person ও Mobile থাকে। সারিতে ট্যাপ করলে Phone, Email ও Edit বাটন দেখায়। সর্টিং তালিকার ওপরের Sort বক্সে চলে যায় (Name A–Z, Name Z–A, Active first, Inactive first)।",
    //   },
    //   image: { src: shot("list-mobile.png"), alt: { en: "Small screen view", bn: "ছোট স্ক্রিনের চিত্র" } },
    // },
  ],
  notes: [
    {
      en: "Customers cannot be deleted from this page. If you no longer work with a customer, edit it and set Status to Inactive.",
      bn: "এই পেজ থেকে Customer Delete করা যায় না। কোনো Customer-এর সাথে আর কাজ না করলে Edit করে Status \"Inactive\" করে দিন।",
    },
    {
      en: "On a computer, clicking a row only highlights it, so you can keep your place. Click it again to remove the highlight.",
      bn: "কম্পিউটারে সারিতে ক্লিক করলে শুধু হাইলাইট হয়, যাতে জায়গা মনে থাকে। আবার ক্লিক করলে হাইলাইট চলে যায়।",
    },
    {
      en: "If nothing matches your search, press \"Clear search\" to see all customers again.",
      bn: "সার্চে কিছু না মিললে \"Clear search\" চাপলে আবার সব Customer দেখা যাবে।",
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
      en: "If you can't see the Add Customer button or the Edit icon, your account doesn't have that permission. Contact your administrator.",
      bn: "Add Customer বাটন বা Edit আইকন না দেখালে বুঝবেন আপনার অ্যাকাউন্টে সেই অনুমতি নেই। অ্যাডমিনের সাথে যোগাযোগ করুন।",
    },
  ],
  columns: [
    {
      label: "Customer Name",
      text: { en: "The name of the customer.", bn: "Customer-এর নাম।" },
    },
    {
      label: "Contact Person",
      text: {
        en: "The person to talk to at the customer.",
        bn: "Customer-এর যে ব্যক্তির সাথে যোগাযোগ করতে হয়।",
      },
    },
    {
      label: "Phone / Mobile",
      text: {
        en: "The customer's landline and mobile numbers.",
        bn: "Customer-এর ল্যান্ডলাইন ও মোবাইল নম্বর।",
      },
    },
    {
      label: "Email",
      text: { en: "The customer's email address.", bn: "Customer-এর ইমেইল ঠিকানা।" },
    },
    {
      label: "Status",
      text: {
        en: "Active means in use, Inactive means switched off.",
        bn: "Active মানে ব্যবহারে আছে, Inactive মানে বন্ধ।",
      },
    },
    {
      label: "Actions",
      text: {
        en: "The Edit button for the row. A dash or an empty cell in other columns means no value was entered.",
        bn: "সারির Edit বাটন। অন্য কলামে ড্যাশ (—) থাকলে বুঝবেন কোনো তথ্য দেওয়া হয়নি।",
      },
    },
  ],
};

/* ════════════════════════════════════════════════════════════════════════
   2. ADD CUSTOMER (AddCustomerSheet)
   ════════════════════════════════════════════════════════════════════════ */
export const customerAddGuide = {
  defaultLanguage: "en",
  languages,
  title: {
    en: "How to add a Customer",
    bn: "Customer কীভাবে যোগ করবেন",
  },
  purpose: {
    en: "Use this window to create a new customer record: enter the name and contact details, choose the status, and create it.",
    bn: "নতুন Customer রেকর্ড তৈরি করতে এই উইন্ডো ব্যবহার করুন: নাম ও যোগাযোগের তথ্য লিখুন, Status বেছে নিন এবং তৈরি করুন।",
  },
  overview: {
    image: {
      src: shot("add-overview.png"),
      alt: { en: "Add Customer window", bn: "Add Customer উইন্ডো" },
      caption: { en: "Click an image to open it full size.", bn: "বড় করে দেখতে ছবিতে ক্লিক করুন।" },
    },
  },
  lockedText,
  ui,
  steps: [
    {
      key: "name",
      title: { en: "Enter the Customer Name", bn: "Customer Name লিখুন" },
      text: {
        en: "Type the customer's name. This field is required.",
        bn: "Customer-এর নাম লিখুন। এই ফিল্ড আবশ্যক।",
      },
      image: { src: shot("add-name.png"), alt: { en: "Customer name", bn: "Customer name" } },
    },
    {
      key: "contact",
      title: { en: "Add contact details", bn: "যোগাযোগের তথ্য দিন" },
      text: {
        en: "Fill in Contact Person, Phone, Mobile and Email if you have them. All are optional. If you type an Email, it must be a valid address such as name@example.com.",
        bn: "Contact Person, Phone, Mobile ও Email জানা থাকলে লিখুন। সবগুলো ঐচ্ছিক। Email দিলে name@example.com-এর মতো সঠিক ঠিকানা হতে হবে।",
      },
      image: { src: shot("add-contact.png"), alt: { en: "Contact fields", bn: "যোগাযোগের ফিল্ড" } },
    },
    {
      key: "address",
      title: { en: "Add Address and Remarks (optional)", bn: "Address ও Remarks দিন (ঐচ্ছিক)" },
      text: {
        en: "Write the customer's address and any note you want to keep, each up to 500 characters.",
        bn: "Customer-এর ঠিকানা এবং রাখতে চাওয়া যেকোনো নোট লিখুন, প্রতিটি সর্বোচ্চ ৫০০ অক্ষর।",
      },
    },
    {
      key: "status",
      title: { en: "Choose the Status", bn: "Status বেছে নিন" },
      text: {
        en: "New customers start as Active. Choose Inactive if the customer should not be used yet. This field is required.",
        bn: "নতুন Customer শুরুতে Active থাকে। Customer এখনই ব্যবহার না করতে চাইলে Inactive বেছে নিন। এই ফিল্ড আবশ্যক।",
      },
      image: { src: shot("add-status.png"), alt: { en: "Status selection", bn: "Status সিলেকশন" } },
    },
    {
      key: "submit",
      title: { en: "Create the customer", bn: "Customer তৈরি করুন" },
      text: {
        en: "Press \"Create Customer\". On success you see a success message, the window closes and the customer appears in the list.",
        bn: "\"Create Customer\" চাপুন। সফল হলে সফল বার্তা দেখায়, উইন্ডো বন্ধ হয়ে যায় এবং Customer তালিকায় দেখা যায়।",
      },
      image: { src: shot("add-submit.png"), alt: { en: "Create Customer button", bn: "Create Customer বাটন" } },
    },
  ],
  notes: [requiredNote, limitsNote, discardNote],
  columns: [
    {
      label: "Customer Name",
      text: { en: "The name used for this customer everywhere in the system.", bn: "সিস্টেমের সব জায়গায় এই Customer যে নামে দেখাবে।" },
    },
    {
      label: "Phone / Mobile",
      text: {
        en: "Phone is usually a landline; Mobile is the contact's mobile number.",
        bn: "Phone সাধারণত ল্যান্ডলাইন; Mobile হলো যোগাযোগকারীর মোবাইল নম্বর।",
      },
    },
    {
      label: "Status",
      text: {
        en: "Active means in use, Inactive means switched off.",
        bn: "Active মানে ব্যবহারে আছে, Inactive মানে বন্ধ।",
      },
    },
  ],
};

/* ════════════════════════════════════════════════════════════════════════
   3. UPDATE CUSTOMER (UpdateCustomerSheet)
   ════════════════════════════════════════════════════════════════════════ */
export const customerUpdateGuide = {
  defaultLanguage: "en",
  languages,
  title: {
    en: "How to edit a Customer",
    bn: "Customer কীভাবে Edit করবেন",
  },
  purpose: {
    en: "Use this window to correct a saved customer: change the name, contact details, address, remarks or status, then update it.",
    bn: "সেভ করা Customer ঠিক করতে এই উইন্ডো ব্যবহার করুন: নাম, যোগাযোগের তথ্য, ঠিকানা, Remarks বা Status বদলে Update করুন।",
  },
  overview: {
    image: {
      src: shot("update-overview.png"),
      alt: { en: "Update Customer window", bn: "Update Customer উইন্ডো" },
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
        en: "The window opens with the saved values already filled in. The title shows which customer you are editing (\"Editing customer #...\").",
        bn: "উইন্ডো খুললে সেভ করা তথ্য আগে থেকেই পূরণ থাকে। শিরোনামে কোন Customer Edit করছেন তা দেখায় (\"Editing customer #...\")।",
      },
      image: { src: shot("update-load.png"), alt: { en: "Loaded customer", bn: "লোড হওয়া Customer" } },
    },
    {
      key: "change",
      title: { en: "Change what is wrong", bn: "যা ভুল তা বদলান" },
      text: {
        en: "Change any field. Customer Name and Status cannot be left empty, and an Email, if entered, must be valid. To stop using a customer, set Status to Inactive.",
        bn: "যেকোনো ফিল্ড বদলান। Customer Name ও Status ফাঁকা রাখা যায় না, আর Email দিলে সেটি সঠিক হতে হবে। কোনো Customer ব্যবহার বন্ধ করতে Status \"Inactive\" করুন।",
      },
      image: { src: shot("update-change.png"), alt: { en: "Editing fields", bn: "ফিল্ড Edit" } },
    },
    {
      key: "submit",
      title: { en: "Update the customer", bn: "Customer Update করুন" },
      text: {
        en: "Press \"Update Customer\". On success you see a success message, the window closes and the list shows the new values.",
        bn: "\"Update Customer\" চাপুন। সফল হলে সফল বার্তা দেখায়, উইন্ডো বন্ধ হয়ে যায় এবং তালিকায় নতুন মান দেখায়।",
      },
      image: { src: shot("update-submit.png"), alt: { en: "Update Customer button", bn: "Update Customer বাটন" } },
    },
  ],
  notes: [
    requiredNote,
    limitsNote,
    discardNote,
    {
      en: "If you clear an optional field (for example Phone), it is saved as empty.",
      bn: "কোনো ঐচ্ছিক ফিল্ড (যেমন Phone) মুছে দিলে সেটি ফাঁকা হিসেবে সেভ হয়।",
    },
  ],
  columns: [
    {
      label: "Customer Name",
      text: { en: "The name used for this customer everywhere in the system.", bn: "সিস্টেমের সব জায়গায় এই Customer যে নামে দেখাবে।" },
    },
    {
      label: "Status",
      text: {
        en: "Active means in use, Inactive means switched off. The saved status is selected for you.",
        bn: "Active মানে ব্যবহারে আছে, Inactive মানে বন্ধ। সেভ করা Status আগে থেকেই বাছাই থাকে।",
      },
    },
  ],
};