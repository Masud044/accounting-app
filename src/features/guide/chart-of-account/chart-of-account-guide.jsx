// Chart of Account guide texts (English + Bangla): list, add, update.
// Used with <ChartGuideSheet /> (see ChartGuideSheet.jsx and CHART-INTEGRATION.md).
//
// Usage:
//   import { ChartGuideSheet } from "@/components/chart-guide/ChartGuideSheet";
//   import { chartListGuide } from "@/components/chart-guide/chart-guide";
//   <ChartGuideSheet guide={chartListGuide} can={guidePermissions} />
//
// Permission keys (pass them in the `can` prop, list page only):
//   CREATE, EDIT   -> { CREATE: canCreate, EDIT: canEdit }
//
// Screenshots go in public/guide/chart-of-account/ (missing files are simply hidden).

const shot = (name) =>
  `${import.meta.env.BASE_URL}guide/chart-of-account/${name}`;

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
  en: "Required: Account Name (up to 50 characters). Everything else is optional.",
  bn: "আবশ্যক: Account Name (সর্বোচ্চ ৫০ অক্ষর)। বাকি সব ঐচ্ছিক।",
};

const levelsNote = {
  en: "The levels work like folders. The account is placed under the deepest level you pick. The Second Level list only shows accounts under the First Level you chose, and the Third Level list only shows accounts under the Second Level.",
  bn: "লেভেলগুলো ফোল্ডারের মতো কাজ করে। আপনি সবচেয়ে গভীর যে লেভেল বাছবেন, অ্যাকাউন্টটি তার নিচে বসবে। Second Level তালিকায় শুধু বাছাই করা First Level-এর নিচের অ্যাকাউন্ট দেখায়, আর Third Level তালিকায় শুধু Second Level-এর নিচের অ্যাকাউন্ট দেখায়।",
};

const lastLevelNote = {
  en: "Set Last Level to Yes only for a final account that will not have other accounts under it. It shows as \"Leaf\" in the list. Parent accounts (Last Level: No) are the ones you can place other accounts under.",
  bn: "Last Level \"Yes\" দিন শুধু সেই চূড়ান্ত অ্যাকাউন্টে, যার নিচে আর কোনো অ্যাকাউন্ট থাকবে না। তালিকায় এটি \"Leaf\" হিসেবে দেখায়। Parent অ্যাকাউন্টের (Last Level: No) নিচে অন্য অ্যাকাউন্ট রাখা যায়।",
};

const discardNote = {
  en: "If you close the window or press Cancel after changing something, you are asked whether to discard your changes.",
  bn: "কিছু বদলানোর পর উইন্ডো বন্ধ করলে বা Cancel চাপলে পরিবর্তন বাতিল করবেন কিনা জিজ্ঞেস করা হয়।",
};

/* ════════════════════════════════════════════════════════════════════════
   1. CHART OF ACCOUNT LIST (ChartList)
   ════════════════════════════════════════════════════════════════════════ */
export const chartListGuide = {
  defaultLanguage: "en",
  languages,
  title: {
    en: "How the Chart of Account page works",
    bn: "Chart of Account পেজ কীভাবে কাজ করে",
  },
  purpose: {
    en: "This page shows all your accounts arranged in levels (L1, L2, L3, L4). Use it to find an account, see where it sits in the tree, add a new account, or edit an existing one.",
    bn: "এই পেজে আপনার সব অ্যাকাউন্ট লেভেল (L1, L2, L3, L4) অনুযায়ী সাজানো দেখা যায়। এখান থেকে অ্যাকাউন্ট খুঁজুন, ট্রি-তে কোথায় আছে দেখুন, নতুন অ্যাকাউন্ট যোগ করুন বা আগেরটি Edit করুন।",
  },
  overview: {
    image: {
      src: shot("list-overview.png"),
      alt: { en: "Chart of Account page overview", bn: "Chart of Account পেজের সামগ্রিক চিত্র" },
      caption: {
        en: "The Chart of Account page. Click an image to open it full size.",
        bn: "Chart of Account পেজ। বড় করে দেখতে ছবিতে ক্লিক করুন।",
      },
    },
  },
  lockedText,
  ui,
  steps: [
    {
      key: "find",
      title: { en: "Find an account", bn: "অ্যাকাউন্ট খুঁজুন" },
      text: {
        en: "Type in the Search box to search by account name or Account ID. The list narrows as you type. The number under the page title shows how many accounts there are in total.",
        bn: "Search বক্সে লিখলে Account Name বা Account ID দিয়ে খোঁজা যায়। লেখার সাথে সাথে তালিকা ছোট হয়। পেজের শিরোনামের নিচের সংখ্যাটি মোট অ্যাকাউন্ট সংখ্যা দেখায়।",
      },
      image: { src: shot("list-search.png"), alt: { en: "Search box", bn: "সার্চ বক্স" } },
    },
    {
      key: "read",
      title: { en: "Read the tree", bn: "ট্রি বুঝুন" },
      text: {
        en: "Account Name is indented by level, so child accounts sit slightly to the right of their parent. Root shows the top account it belongs to. The colored Level badge shows L1 to L4. The Type badge shows \"Leaf\" (a final account) or \"Parent\" (has accounts under it). Full Path shows the whole route, for example Assets > Cash > Bank.",
        bn: "Account Name লেভেল অনুযায়ী ভেতরে সরানো থাকে, তাই child অ্যাকাউন্ট তার parent-এর একটু ডানে দেখায়। Root-এ বোঝা যায় অ্যাকাউন্টটি কোন শীর্ষ অ্যাকাউন্টের অধীনে। রঙিন Level ব্যাজে L1 থেকে L4 দেখায়। Type ব্যাজে \"Leaf\" (চূড়ান্ত অ্যাকাউন্ট) বা \"Parent\" (যার নিচে অ্যাকাউন্ট আছে) দেখায়। Full Path-এ পুরো পথ দেখায়, যেমন Assets > Cash > Bank।",
      },
      image: { src: shot("list-tree.png"), alt: { en: "Levels and badges", bn: "লেভেল ও ব্যাজ" } },
    },
    {
      key: "sort",
      title: { en: "Sort and choose columns", bn: "সর্ট করুন ও কলাম বেছে নিন" },
      text: {
        en: "Click the Account ID or Account Name title to sort, and click again to reverse the order (an arrow shows on the sorted column). Use the Columns button to hide or show Root, Level, Type and Full Path. The checkbox, Account ID, Account Name and Actions columns always stay visible. The refresh button reloads the list.",
        bn: "Account ID বা Account Name শিরোনামে ক্লিক করলে সর্ট হয়, আবার ক্লিক করলে উল্টো ক্রমে যায় (সর্ট করা কলামে তীর দেখায়)। Columns বাটন দিয়ে Root, Level, Type ও Full Path দেখানো বা লুকানো যায়। চেকবক্স, Account ID, Account Name ও Actions কলাম সবসময় দেখা যায়। রিফ্রেশ বাটনে তালিকা আবার লোড হয়।",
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
      title: { en: "Add a new account", bn: "নতুন অ্যাকাউন্ট যোগ করুন" },
      text: {
        en: "Click \"Add Account\" at the top right. A side window opens. See the Add guide for the fields.",
        bn: "ওপরে ডানদিকের \"Add Account\" বাটনে ক্লিক করুন। পাশে একটি উইন্ডো খুলবে। ফিল্ডগুলোর জন্য Add গাইড দেখুন।",
      },
      image: { src: shot("list-create.png"), alt: { en: "Add Account button", bn: "Add Account বাটন" } },
      permission: "CREATE",
    },
    {
      key: "edit",
      title: { en: "Edit an account", bn: "অ্যাকাউন্ট Edit করুন" },
      text: {
        en: "Click the pencil icon in the Actions column to open the Edit window with the saved values filled in. On a small screen, tap the row to expand it, then press Edit.",
        bn: "Actions কলামের পেনসিল আইকনে ক্লিক করলে সেভ করা তথ্যসহ Edit উইন্ডো খুলবে। ছোট স্ক্রিনে আগে সারিতে ট্যাপ করে খুলুন, তারপর Edit চাপুন।",
      },
      image: { src: shot("list-edit.png"), alt: { en: "Edit icon in the row", bn: "সারিতে Edit আইকন" } },
      permission: "EDIT",
    },
    // {
    //   key: "mobile",
    //   title: { en: "Using a small screen", bn: "ছোট স্ক্রিনে ব্যবহার" },
    //   text: {
    //     en: "On a phone the table becomes rows showing the account name, Leaf/Parent badge, Account ID, root and level. Tap a row to see the Full Path and the Edit button. Sorting moves to the Sort box above the list (Default, Account ID or Account Name), with a button beside it to flip the direction.",
    //     bn: "ফোনে টেবিল সারি আকারে দেখায়, যেখানে অ্যাকাউন্টের নাম, Leaf/Parent ব্যাজ, Account ID, Root ও Level থাকে। সারিতে ট্যাপ করলে Full Path ও Edit বাটন দেখায়। সর্টিং তালিকার ওপরের Sort বক্সে চলে যায় (Default, Account ID বা Account Name), পাশে দিক উল্টানোর বাটন থাকে।",
    //   },
    //   image: { src: shot("list-mobile.png"), alt: { en: "Small screen view", bn: "ছোট স্ক্রিনের চিত্র" } },
    // },
  ],
  notes: [
    {
      en: "Accounts cannot be deleted from this page. If an account should no longer be used, edit it and set Enabled to No.",
      bn: "এই পেজ থেকে অ্যাকাউন্ট Delete করা যায় না। কোনো অ্যাকাউন্ট আর ব্যবহার না করতে চাইলে Edit করে Enabled \"No\" করে দিন।",
    },
    {
      en: "On a computer, clicking a row highlights it so you can keep your place. Click it again to remove the highlight. This is separate from the checkbox selection.",
      bn: "কম্পিউটারে সারিতে ক্লিক করলে সেটি হাইলাইট হয়, যাতে জায়গা মনে থাকে। আবার ক্লিক করলে হাইলাইট চলে যায়। এটি চেকবক্স সিলেকশন থেকে আলাদা।",
    },
    {
      en: "If nothing matches your search, press \"Clear search\" to see all accounts again.",
      bn: "সার্চে কিছু না মিললে \"Clear search\" চাপলে আবার সব অ্যাকাউন্ট দেখা যাবে।",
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
      en: "If you see \"Access denied\", your account can't view the chart of accounts. If you can't see the Add Account button or the Edit icon, you don't have that permission. Contact your administrator.",
      bn: "\"Access denied\" দেখালে আপনার অ্যাকাউন্টে Chart of Account দেখার অনুমতি নেই। Add Account বাটন বা Edit আইকন না দেখালে সেই অনুমতি নেই। অ্যাডমিনের সাথে যোগাযোগ করুন।",
    },
  ],
  columns: [
    {
      label: "Account ID",
      text: {
        en: "A number the system gives the account automatically.",
        bn: "সিস্টেম নিজে থেকে অ্যাকাউন্টকে যে নম্বর দেয়।",
      },
    },
    {
      label: "Account Name",
      text: {
        en: "The name of the account, indented to show its level.",
        bn: "অ্যাকাউন্টের নাম, লেভেল বোঝাতে ভেতরে সরিয়ে দেখানো হয়।",
      },
    },
    {
      label: "Root",
      text: {
        en: "The top-level account this account belongs to.",
        bn: "অ্যাকাউন্টটি যে শীর্ষ অ্যাকাউন্টের অধীনে আছে।",
      },
    },
    {
      label: "Level",
      text: {
        en: "How deep the account is: L1 is the top, L2 is under L1, and so on.",
        bn: "অ্যাকাউন্টটি কত গভীরে: L1 সবার ওপরে, L2 হলো L1-এর নিচে, এভাবে চলে।",
      },
    },
    {
      label: "Type",
      text: {
        en: "Leaf means a final account with nothing under it. Parent means it can have accounts under it.",
        bn: "Leaf মানে চূড়ান্ত অ্যাকাউন্ট, যার নিচে কিছু নেই। Parent মানে এর নিচে অ্যাকাউন্ট থাকতে পারে।",
      },
    },
    {
      label: "Full Path",
      text: {
        en: "The whole route from the top account down to this one. Long text is cut with \"...\"; hold the mouse over it to see all of it. A dash means no value.",
        bn: "শীর্ষ অ্যাকাউন্ট থেকে এই অ্যাকাউন্ট পর্যন্ত পুরো পথ। বড় লেখা \"...\" দিয়ে কাটা থাকে; মাউস ওপরে রাখলে সবটা দেখা যায়। ড্যাশ (—) মানে কোনো মান নেই।",
      },
    },
  ],
};

/* ════════════════════════════════════════════════════════════════════════
   2. ADD ACCOUNT (AddChartSheet)
   ════════════════════════════════════════════════════════════════════════ */
export const chartAddGuide = {
  defaultLanguage: "en",
  languages,
  title: {
    en: "How to add an account",
    bn: "অ্যাকাউন্ট কীভাবে যোগ করবেন",
  },
  purpose: {
    en: "Use this window to create a new account: enter its name, choose where it sits in the tree, and save it. The Account ID is generated automatically.",
    bn: "নতুন অ্যাকাউন্ট তৈরি করতে এই উইন্ডো ব্যবহার করুন: নাম লিখুন, ট্রি-তে কোথায় বসবে বেছে নিন এবং সেভ করুন। Account ID নিজে থেকেই তৈরি হয়।",
  },
  overview: {
    image: {
      src: shot("add-overview.png"),
      alt: { en: "Add Account window", bn: "Add Account উইন্ডো" },
      caption: { en: "Click an image to open it full size.", bn: "বড় করে দেখতে ছবিতে ক্লিক করুন।" },
    },
  },
  lockedText,
  ui,
  steps: [
    {
      key: "name",
      title: { en: "Enter the Account Name", bn: "Account Name লিখুন" },
      text: {
        en: "Type the account name, up to 50 characters. This field is required.",
        bn: "অ্যাকাউন্টের নাম লিখুন, সর্বোচ্চ ৫০ অক্ষর। এই ফিল্ড আবশ্যক।",
      },
      image: { src: shot("add-name.png"), alt: { en: "Account name", bn: "Account name" } },
    },
    {
      key: "levels",
      title: { en: "Choose where it goes", bn: "কোথায় বসবে বেছে নিন" },
      text: {
        en: "Pick the First Level (a top account). Then the Second Level list becomes available and shows only accounts under it. Then pick a Third Level the same way. The new account is placed under the deepest level you pick. If you pick nothing, it is created at the top.",
        bn: "আগে First Level (শীর্ষ অ্যাকাউন্ট) বেছে নিন। তখন Second Level তালিকা চালু হয় এবং শুধু তার নিচের অ্যাকাউন্ট দেখায়। একইভাবে Third Level বাছুন। আপনি সবচেয়ে গভীর যে লেভেল বাছবেন, নতুন অ্যাকাউন্ট তার নিচে বসবে। কিছু না বাছলে সবার ওপরে তৈরি হয়।",
      },
      image: { src: shot("add-levels.png"), alt: { en: "Level selection", bn: "লেভেল সিলেকশন" } },
    },
    {
      key: "enabled",
      title: { en: "Set Enabled", bn: "Enabled ঠিক করুন" },
      text: {
        en: "Choose Yes to make the account usable, or No to keep it switched off. New accounts start as Yes.",
        bn: "অ্যাকাউন্ট ব্যবহারযোগ্য রাখতে Yes, বন্ধ রাখতে No বাছুন। নতুন অ্যাকাউন্ট শুরুতে Yes থাকে।",
      },
    },
    {
      key: "last",
      title: { en: "Set Last Level", bn: "Last Level ঠিক করুন" },
      text: {
        en: "Choose Yes if this is a final account with nothing under it (a Leaf). Choose No if you may add other accounts under it later (a Parent). It starts as No.",
        bn: "এটি চূড়ান্ত অ্যাকাউন্ট হলে (যার নিচে কিছু থাকবে না, অর্থাৎ Leaf) Yes বাছুন। পরে এর নিচে অন্য অ্যাকাউন্ট যোগ করতে পারেন এমন হলে (Parent) No বাছুন। শুরুতে No থাকে।",
      },
    },
    {
      key: "submit",
      title: { en: "Save the account", bn: "অ্যাকাউন্ট সেভ করুন" },
      text: {
        en: "Press \"Save Account\". On success you see a success message, the window closes and the account appears in the list.",
        bn: "\"Save Account\" চাপুন। সফল হলে সফল বার্তা দেখায়, উইন্ডো বন্ধ হয়ে যায় এবং অ্যাকাউন্ট তালিকায় দেখা যায়।",
      },
      image: { src: shot("add-submit.png"), alt: { en: "Save Account button", bn: "Save Account বাটন" } },
    },
  ],
  notes: [requiredNote, levelsNote, lastLevelNote, discardNote],
  columns: [
    {
      label: "First / Second / Third Level",
      text: {
        en: "Where the account sits in the tree. Each list depends on the one before it. If you change the First Level, the Second and Third Level are cleared.",
        bn: "ট্রি-তে অ্যাকাউন্টটি কোথায় বসবে। প্রতিটি তালিকা আগেরটির ওপর নির্ভর করে। First Level বদলালে Second ও Third Level মুছে যায়।",
      },
    },
    {
      label: "Enabled",
      text: {
        en: "Yes means the account is in use, No means it is switched off.",
        bn: "Yes মানে অ্যাকাউন্ট ব্যবহারে আছে, No মানে বন্ধ।",
      },
    },
    {
      label: "Last Level",
      text: {
        en: "Yes makes it a Leaf (final account). No makes it a Parent.",
        bn: "Yes দিলে এটি Leaf (চূড়ান্ত অ্যাকাউন্ট) হয়। No দিলে Parent হয়।",
      },
    },
  ],
};

/* ════════════════════════════════════════════════════════════════════════
   3. UPDATE ACCOUNT (UpdateChartSheet)
   ════════════════════════════════════════════════════════════════════════ */
export const chartUpdateGuide = {
  defaultLanguage: "en",
  languages,
  title: {
    en: "How to edit an account",
    bn: "অ্যাকাউন্ট কীভাবে Edit করবেন",
  },
  purpose: {
    en: "Use this window to correct a saved account: change its name, move it to another place in the tree, or change Enabled and Last Level, then update it.",
    bn: "সেভ করা অ্যাকাউন্ট ঠিক করতে এই উইন্ডো ব্যবহার করুন: নাম বদলান, ট্রি-তে অন্য জায়গায় সরান, অথবা Enabled ও Last Level বদলে Update করুন।",
  },
  overview: {
    image: {
      src: shot("update-overview.png"),
      alt: { en: "Update Account window", bn: "Update Account উইন্ডো" },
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
        en: "The window opens with the saved values already filled in, including the First, Second and Third Level of its current place. The title shows which account you are editing (\"Editing: ...\").",
        bn: "উইন্ডো খুললে সেভ করা তথ্য আগে থেকেই পূরণ থাকে, বর্তমান জায়গার First, Second ও Third Level সহ। শিরোনামে কোন অ্যাকাউন্ট Edit করছেন তা দেখায় (\"Editing: ...\")।",
      },
      image: { src: shot("update-load.png"), alt: { en: "Loaded account", bn: "লোড হওয়া অ্যাকাউন্ট" } },
    },
    {
      key: "change",
      title: { en: "Change what is wrong", bn: "যা ভুল তা বদলান" },
      text: {
        en: "Change the Account Name, Enabled or Last Level. To move the account, pick different levels: the account will sit under the deepest level you choose. The Account Name cannot be left empty.",
        bn: "Account Name, Enabled বা Last Level বদলান। অ্যাকাউন্ট সরাতে অন্য লেভেল বাছুন: আপনি সবচেয়ে গভীর যে লেভেল বাছবেন অ্যাকাউন্ট তার নিচে বসবে। Account Name ফাঁকা রাখা যায় না।",
      },
      image: { src: shot("update-change.png"), alt: { en: "Editing fields", bn: "ফিল্ড Edit" } },
    },
    {
      key: "submit",
      title: { en: "Update the account", bn: "অ্যাকাউন্ট Update করুন" },
      text: {
        en: "Press \"Update Account\". On success you see a success message, the window closes and the list shows the new values.",
        bn: "\"Update Account\" চাপুন। সফল হলে সফল বার্তা দেখায়, উইন্ডো বন্ধ হয়ে যায় এবং তালিকায় নতুন মান দেখায়।",
      },
      image: { src: shot("update-submit.png"), alt: { en: "Update Account button", bn: "Update Account বাটন" } },
    },
  ],
  notes: [
    requiredNote,
    levelsNote,
    lastLevelNote,
    discardNote,
    {
      en: "If you move an account to another place, its Level, Root and Full Path in the list change to match the new place.",
      bn: "অ্যাকাউন্ট অন্য জায়গায় সরালে তালিকায় এর Level, Root ও Full Path নতুন জায়গা অনুযায়ী বদলে যায়।",
    },
    {
      en: "To stop using an account without losing its history, set Enabled to No instead of moving or renaming it.",
      bn: "অ্যাকাউন্টের ইতিহাস না হারিয়ে ব্যবহার বন্ধ করতে, সরানো বা নাম বদলানোর বদলে Enabled \"No\" করুন।",
    },
  ],
  columns: [
    {
      label: "First / Second / Third Level",
      text: {
        en: "The current place of the account in the tree is selected for you. Changing a level clears the levels below it.",
        bn: "ট্রি-তে অ্যাকাউন্টের বর্তমান জায়গা আগে থেকেই বাছাই থাকে। কোনো লেভেল বদলালে তার নিচের লেভেলগুলো মুছে যায়।",
      },
    },
    {
      label: "Enabled",
      text: {
        en: "Yes means the account is in use, No means it is switched off.",
        bn: "Yes মানে অ্যাকাউন্ট ব্যবহারে আছে, No মানে বন্ধ।",
      },
    },
    {
      label: "Last Level",
      text: {
        en: "Yes makes it a Leaf (final account). No makes it a Parent.",
        bn: "Yes দিলে এটি Leaf (চূড়ান্ত অ্যাকাউন্ট) হয়। No দিলে Parent হয়।",
      },
    },
  ],
};