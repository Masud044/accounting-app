// User Management guide texts (English + Bangla): list, create, edit, details.
// Used with <UserGuideSheet /> (see UserGuideSheet.jsx).
//
// Usage:
//   import { UserGuideSheet } from "@/components/user-guide/UserGuideSheet";
//   import { userListGuide } from "@/components/user-guide/user-guide";
//   <UserGuideSheet guide={userListGuide} />
//
// Screenshots go in public/guide/users/ (missing files are simply hidden).

const shot = (name) => `${import.meta.env.BASE_URL}guide/users/${name}`;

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

const caption = {
  en: "Click an image to open it full size.",
  bn: "বড় করে দেখতে ছবিতে ক্লিক করুন।",
};

// Shared note
const rolesNote = {
  en: "A user's permissions come from their roles. To change what a user can do, change their roles (or grant a direct permission on the user's details page).",
  bn: "ইউজারের পারমিশন আসে তার Role থেকে। ইউজার কী করতে পারবে বদলাতে চাইলে Role বদলান (অথবা ইউজার ডিটেইলস পেজে সরাসরি পারমিশন দিন)।",
};

/* ════════════════════════════════════════════════════════════════════════
   1. USER LIST (UserList)
   ════════════════════════════════════════════════════════════════════════ */
export const userListGuide = {
  defaultLanguage: "en",
  languages,
  title: {
    en: "How the Users page works",
    bn: "Users পেজ কীভাবে কাজ করে",
  },
  purpose: {
    en: "This page lists all system users. Use it to find a user, open their details, change a password, or activate / deactivate an account, and to add a new user.",
    bn: "এই পেজে সিস্টেমের সব ইউজার দেখা যায়। এখান থেকে ইউজার খুঁজুন, বিস্তারিত দেখুন, পাসওয়ার্ড বদলান, অ্যাকাউন্ট Activate / Deactivate করুন এবং নতুন ইউজার যোগ করুন।",
  },
  overview: {
    image: {
      src: shot("list-overview.png"),
      alt: { en: "Users page overview", bn: "Users পেজের সামগ্রিক চিত্র" },
      caption,
    },
  },
  ui,
  steps: [
    {
      key: "find",
      title: { en: "Find a user", bn: "ইউজার খুঁজুন" },
      text: {
        en: "Type a username in the search box, or pick a Role to narrow the list. When a filter is on, a Reset button appears to clear everything. The line under the filters shows how many users were found.",
        bn: "সার্চ বক্সে username লিখুন, অথবা Role বেছে তালিকা ছোট করুন। ফিল্টার চালু থাকলে সব মুছতে Reset বাটন দেখায়। ফিল্টারের নিচের লাইনে কতজন ইউজার পাওয়া গেছে তা দেখায়।",
      },
      image: { src: shot("list-filters.png"), alt: { en: "Search and role filter", bn: "সার্চ ও Role ফিল্টার" } },
    },
    {
      key: "sort",
      title: { en: "Sort and choose columns", bn: "সর্ট করুন ও কলাম বেছে নিন" },
      text: {
        en: "Click the User or Created column title to sort; click again to flip between ascending and descending. The Columns button hides or shows columns. On a small screen the table becomes a list of rows and sorting moves to a drop-down above the list.",
        bn: "User বা Created কলামের নামে ক্লিক করলে সর্ট হয়; আবার ক্লিক করলে ascending ও descending বদলায়। Columns বাটন দিয়ে কলাম দেখানো বা লুকানো যায়। ছোট স্ক্রিনে টেবিল সারি আকারে দেখায় এবং সর্টিং তালিকার ওপরের ড্রপডাউনে চলে আসে।",
      },
      image: { src: shot("list-sort.png"), alt: { en: "Sortable column titles", bn: "সর্ট করার মতো কলামের নাম" } },
    },
    {
      key: "add",
      title: { en: "Add a new user", bn: "নতুন ইউজার যোগ করুন" },
      text: {
        en: "Click \"Add User\" at the top right to open the Create User page.",
        bn: "ওপরে ডানদিকের \"Add User\" বাটনে ক্লিক করলে Create User পেজ খুলবে।",
      },
      image: { src: shot("list-add.png"), alt: { en: "Add User button", bn: "Add User বাটন" } },
    },
    {
      key: "view",
      title: { en: "Open user details", bn: "ইউজারের বিস্তারিত দেখুন" },
      text: {
        en: "Click the eye icon in the Actions column. The details page is where you edit the username, assign roles, grant direct permissions and change the profile photo.",
        bn: "Actions কলামের চোখ (eye) আইকনে ক্লিক করুন। ডিটেইলস পেজে username Edit, Role অ্যাসাইন, সরাসরি পারমিশন দেওয়া ও প্রোফাইল ছবি বদলানো যায়।",
      },
      image: { src: shot("list-view.png"), alt: { en: "View Details icon", bn: "View Details আইকন" } },
    },
    {
      key: "password",
      title: { en: "Change a password", bn: "পাসওয়ার্ড বদলান" },
      text: {
        en: "Click the amber key icon, enter the new password in the window that opens, and confirm.",
        bn: "কমলা রঙের চাবি (key) আইকনে ক্লিক করুন, খোলা উইন্ডোতে নতুন পাসওয়ার্ড দিয়ে নিশ্চিত করুন।",
      },
      image: { src: shot("list-password.png"), alt: { en: "Change Password window", bn: "Change Password উইন্ডো" } },
    },
    {
      key: "status",
      title: { en: "Deactivate or activate", bn: "Deactivate বা Activate করুন" },
      text: {
        en: "For an Active user the red icon deactivates the account; for an Inactive user the green icon activates it again. Both ask you to confirm first. The Status column updates right after.",
        bn: "Active ইউজারে লাল আইকন অ্যাকাউন্ট Deactivate করে; Inactive ইউজারে সবুজ আইকন আবার Activate করে। দুটিতেই আগে নিশ্চিত করতে বলে। এরপর Status কলাম সাথে সাথে বদলে যায়।",
      },
      image: { src: shot("list-status.png"), alt: { en: "Activate / Deactivate icons", bn: "Activate / Deactivate আইকন" } },
    },
    {
      key: "phone",
      title: { en: "On a phone", bn: "ফোনে ব্যবহার" },
      text: {
        en: "Each user is a row showing username, status, name, employee no. and created date. Tap a row to expand it: you see the location and the same actions with text labels.",
        bn: "প্রতিটি ইউজার একটি সারি, যেখানে username, status, নাম, employee no. ও তৈরির তারিখ দেখায়। সারিতে ট্যাপ করলে খোলে: লোকেশন ও একই অ্যাকশনগুলো লেখাসহ দেখায়।",
      },
      image: { src: shot("list-phone.png"), alt: { en: "Phone layout", bn: "ফোনের লেআউট" } },
    },
  ],
  notes: [
    {
      en: "Clicking a row only highlights it, so you can keep your place. Click it again to remove the highlight. The action icons never change the highlight.",
      bn: "সারিতে ক্লিক করলে শুধু হাইলাইট হয়, যাতে জায়গা মনে থাকে। আবার ক্লিক করলে হাইলাইট চলে যায়। অ্যাকশন আইকনে ক্লিক করলে হাইলাইট বদলায় না।",
    },
    {
      en: "To edit a username, open the user's details and click Edit User.",
      bn: "Username বদলাতে চাইলে ইউজারের ডিটেইলস খুলে Edit User চাপুন।",
    },
    {
      en: "Hover over a user's name to see the full name, employee no. and location.",
      bn: "ইউজারের নামের ওপর মাউস নিলে পুরো নাম, employee no. ও লোকেশন দেখায়।",
    },
    {
      en: "Use the refresh button at the top to reload the list.",
      bn: "তালিকা নতুন করে লোড করতে ওপরের refresh বাটন ব্যবহার করুন।",
    },
  ],
  columns: [
    {
      label: "User",
      text: {
        en: "Photo (or initials), username, full name and employee no.",
        bn: "ছবি (না থাকলে নামের আদ্যক্ষর), username, পুরো নাম ও employee no.।",
      },
    },
    {
      label: "Status",
      text: {
        en: "Active or Inactive. Only Active users can be deactivated, and only Inactive users can be activated.",
        bn: "Active বা Inactive। শুধু Active ইউজার Deactivate করা যায়, আর শুধু Inactive ইউজার Activate করা যায়।",
      },
    },
    {
      label: "Created",
      text: {
        en: "The date the user account was created.",
        bn: "ইউজার অ্যাকাউন্ট তৈরির তারিখ।",
      },
    },
  ],
};

/* ════════════════════════════════════════════════════════════════════════
   2. CREATE USER (AddUserPage)
   ════════════════════════════════════════════════════════════════════════ */
export const userCreateGuide = {
  defaultLanguage: "en",
  languages,
  title: {
    en: "How to create a user",
    bn: "ইউজার কীভাবে তৈরি করবেন",
  },
  purpose: {
    en: "Use this page to add a new system user: choose a username and password, give at least one role, and save.",
    bn: "নতুন সিস্টেম ইউজার যোগ করতে এই পেজ ব্যবহার করুন: username ও পাসওয়ার্ড দিন, অন্তত একটি Role দিন, তারপর সেভ করুন।",
  },
  overview: {
    image: {
      src: shot("create-overview.png"),
      alt: { en: "Create User page", bn: "Create User পেজ" },
      caption,
    },
  },
  ui,
  steps: [
    {
      key: "username",
      title: { en: "Enter the username", bn: "Username লিখুন" },
      text: {
        en: "Type the username the person will use to sign in, for example john.doe. It is required.",
        bn: "ব্যক্তি লগইনে যে username ব্যবহার করবেন তা লিখুন, যেমন john.doe। এটি আবশ্যক।",
      },
      image: { src: shot("create-username.png"), alt: { en: "Username field", bn: "Username ফিল্ড" } },
    },
    {
      key: "password",
      title: { en: "Set the password", bn: "পাসওয়ার্ড দিন" },
      text: {
        en: "Enter a password of at least 6 characters, then type it again in Confirm Password. If the two don't match, a message appears under Confirm Password.",
        bn: "কমপক্ষে ৬ অক্ষরের পাসওয়ার্ড দিন, তারপর Confirm Password-এ আবার লিখুন। দুটি না মিললে Confirm Password-এর নিচে মেসেজ দেখায়।",
      },
      image: { src: shot("create-password.png"), alt: { en: "Password fields", bn: "পাসওয়ার্ড ফিল্ড" } },
    },
    {
      key: "roles",
      title: { en: "Choose the roles", bn: "Role বেছে নিন" },
      text: {
        en: "Open the Roles box, search and select one or more roles. At least one role is required. The roles decide what the user can see and do.",
        bn: "Roles বক্স খুলে এক বা একাধিক Role সার্চ করে বেছে নিন। অন্তত একটি Role আবশ্যক। Role ঠিক করে ইউজার কী দেখতে ও করতে পারবে।",
      },
      image: { src: shot("create-roles.png"), alt: { en: "Roles selector", bn: "Roles সিলেক্টর" } },
    },
    {
      key: "submit",
      title: { en: "Create the user", bn: "ইউজার তৈরি করুন" },
      text: {
        en: "Click \"Create User\". The new user is created as Active and you return to the Users list. Cancel leaves the page without saving.",
        bn: "\"Create User\" চাপুন। নতুন ইউজার Active অবস্থায় তৈরি হয় এবং আপনি Users তালিকায় ফিরে যান। Cancel চাপলে সেভ না করেই বেরিয়ে যায়।",
      },
      image: { src: shot("create-submit.png"), alt: { en: "Create User button", bn: "Create User বাটন" } },
    },
  ],
  notes: [
    {
      en: "Required: Username, Password, Confirm Password and at least one Role.",
      bn: "আবশ্যক: Username, Password, Confirm Password এবং অন্তত একটি Role।",
    },
    rolesNote,
    {
      en: "If the server rejects the new user (for example, the username is already taken), the reason is shown in a message.",
      bn: "সার্ভার নতুন ইউজার গ্রহণ না করলে (যেমন username আগেই আছে), কারণটি মেসেজ আকারে দেখায়।",
    },
  ],
  columns: [
    {
      label: "Username",
      text: {
        en: "The name used to sign in. Up to 100 characters.",
        bn: "লগইনে ব্যবহৃত নাম। সর্বোচ্চ ১০০ অক্ষর।",
      },
    },
    {
      label: "Password",
      text: {
        en: "At least 6 characters. The person can be given a new one later with Change Password.",
        bn: "কমপক্ষে ৬ অক্ষর। পরে Change Password দিয়ে নতুন পাসওয়ার্ড দেওয়া যায়।",
      },
    },
    {
      label: "Roles",
      text: {
        en: "One or more roles assigned to the user. You can add or remove roles later from the user's details page.",
        bn: "ইউজারকে দেওয়া এক বা একাধিক Role। পরে ইউজারের ডিটেইলস পেজ থেকে Role যোগ বা বাদ দেওয়া যায়।",
      },
    },
  ],
};

/* ════════════════════════════════════════════════════════════════════════
   3. EDIT USER (EditUserPage)
   ════════════════════════════════════════════════════════════════════════ */
export const userEditGuide = {
  defaultLanguage: "en",
  languages,
  title: {
    en: "How to edit a user",
    bn: "ইউজার কীভাবে Edit করবেন",
  },
  purpose: {
    en: "Use this page to change a user's username. Roles, permissions and password are managed elsewhere (see the notes below).",
    bn: "ইউজারের username বদলাতে এই পেজ ব্যবহার করুন। Role, পারমিশন ও পাসওয়ার্ড অন্য জায়গা থেকে ম্যানেজ করা হয় (নিচের নোট দেখুন)।",
  },
  overview: {
    image: {
      src: shot("edit-overview.png"),
      alt: { en: "Edit User page", bn: "Edit User পেজ" },
      caption,
    },
  },
  ui,
  steps: [
    {
      key: "open",
      title: { en: "Open the edit page", bn: "Edit পেজ খুলুন" },
      text: {
        en: "Go to the user's details page and click \"Edit User\" at the top right of the profile card.",
        bn: "ইউজারের ডিটেইলস পেজে গিয়ে প্রোফাইল কার্ডের ওপরে ডানদিকের \"Edit User\" বাটনে ক্লিক করুন।",
      },
      image: { src: shot("edit-open.png"), alt: { en: "Edit User button", bn: "Edit User বাটন" } },
    },
    {
      key: "username",
      title: { en: "Change the username", bn: "Username বদলান" },
      text: {
        en: "The field opens with the current username. Type the new one. It cannot be empty.",
        bn: "ফিল্ড খুললে বর্তমান username আগে থেকে লেখা থাকে। নতুনটি লিখুন। ফাঁকা রাখা যাবে না।",
      },
      image: { src: shot("edit-username.png"), alt: { en: "Username field", bn: "Username ফিল্ড" } },
    },
    {
      key: "save",
      title: { en: "Save", bn: "সেভ করুন" },
      text: {
        en: "Click \"Save Changes\". On success you return to the user's details page. Cancel leaves without saving.",
        bn: "\"Save Changes\" চাপুন। সফল হলে ইউজারের ডিটেইলস পেজে ফিরে যাবেন। Cancel চাপলে সেভ না করেই বেরিয়ে যায়।",
      },
      image: { src: shot("edit-save.png"), alt: { en: "Save Changes button", bn: "Save Changes বাটন" } },
    },
  ],
  notes: [
    {
      en: "Only the username can be changed here. Use Change Password for the password, and the details page for roles and permissions.",
      bn: "এখানে শুধু username বদলানো যায়। পাসওয়ার্ডের জন্য Change Password, আর Role ও পারমিশনের জন্য ডিটেইলস পেজ ব্যবহার করুন।",
    },
    {
      en: "After changing a username, tell the person, because they must use the new one to sign in.",
      bn: "Username বদলালে ব্যক্তিকে জানিয়ে দিন, কারণ লগইনে এখন নতুনটি ব্যবহার করতে হবে।",
    },
  ],
  columns: [
    {
      label: "Username",
      text: {
        en: "The name used to sign in. Required, up to 100 characters.",
        bn: "লগইনে ব্যবহৃত নাম। আবশ্যক, সর্বোচ্চ ১০০ অক্ষর।",
      },
    },
  ],
};

/* ════════════════════════════════════════════════════════════════════════
   4. USER DETAILS (UserDetailsPage)
   ════════════════════════════════════════════════════════════════════════ */
export const userDetailsGuide = {
  defaultLanguage: "en",
  languages,
  title: {
    en: "How the user details page works",
    bn: "ইউজার ডিটেইলস পেজ কীভাবে কাজ করে",
  },
  purpose: {
    en: "This page shows one user's profile, roles and permissions. Use it to edit the username, change the password, activate / deactivate the account, assign roles, grant direct permissions and change the photo.",
    bn: "এই পেজে একজন ইউজারের প্রোফাইল, Role ও পারমিশন দেখা যায়। এখান থেকে username Edit, পাসওয়ার্ড বদল, অ্যাকাউন্ট Activate / Deactivate, Role অ্যাসাইন, সরাসরি পারমিশন দেওয়া ও ছবি বদলানো যায়।",
  },
  overview: {
    image: {
      src: shot("details-overview.png"),
      alt: { en: "User details page", bn: "ইউজার ডিটেইলস পেজ" },
      caption,
    },
  },
  ui,
  steps: [
    {
      key: "profile",
      title: { en: "Read the profile card", bn: "প্রোফাইল কার্ড দেখুন" },
      text: {
        en: "The top card shows the photo, username, Active / Inactive status, User ID, created and last updated dates, and how many roles are assigned. The small dot on the photo is green for Active and red for Inactive.",
        bn: "ওপরের কার্ডে ছবি, username, Active / Inactive স্ট্যাটাস, User ID, তৈরি ও সর্বশেষ আপডেটের তারিখ এবং কয়টি Role দেওয়া আছে তা দেখায়। ছবির ছোট বিন্দু Active হলে সবুজ, Inactive হলে লাল।",
      },
      image: { src: shot("details-profile.png"), alt: { en: "Profile card", bn: "প্রোফাইল কার্ড" } },
    },
    {
      key: "photo",
      title: { en: "Change the photo", bn: "ছবি বদলান" },
      text: {
        en: "Hover over the photo and click Change (on a touch screen, tap the photo). Choose a JPG, PNG or WebP image. If the user has no photo, their initials are shown.",
        bn: "ছবির ওপর মাউস নিয়ে Change-এ ক্লিক করুন (টাচ স্ক্রিনে ছবিতে ট্যাপ করুন)। JPG, PNG বা WebP ছবি বেছে নিন। ছবি না থাকলে নামের আদ্যক্ষর দেখায়।",
      },
      image: { src: shot("details-photo.png"), alt: { en: "Change photo", bn: "ছবি বদলানো" } },
    },
    {
      key: "actions",
      title: { en: "Use the top buttons", bn: "ওপরের বাটনগুলো ব্যবহার করুন" },
      text: {
        en: "Edit User opens the edit page. Change Password opens the password window. Deactivate (for Active users) or Activate (for Inactive users) switches the account status after you confirm.",
        bn: "Edit User বাটনে Edit পেজ খোলে। Change Password বাটনে পাসওয়ার্ড উইন্ডো খোলে। Deactivate (Active ইউজারে) বা Activate (Inactive ইউজারে) নিশ্চিত করার পর অ্যাকাউন্টের স্ট্যাটাস বদলায়।",
      },
      image: { src: shot("details-actions.png"), alt: { en: "Top action buttons", bn: "ওপরের অ্যাকশন বাটন" } },
    },
    {
      key: "assign-role",
      title: { en: "Assign a role", bn: "Role অ্যাসাইন করুন" },
      text: {
        en: "In the Roles tab, pick a role from the list and click Assign. Only roles the user doesn't have yet are listed. When every role is already assigned, a message says so.",
        bn: "Roles ট্যাবে তালিকা থেকে একটি Role বেছে Assign চাপুন। ইউজারের যে Role নেই শুধু সেগুলোই তালিকায় আসে। সব Role দেওয়া হয়ে গেলে সেটি জানিয়ে মেসেজ দেখায়।",
      },
      image: { src: shot("details-assign-role.png"), alt: { en: "Assign role", bn: "Role অ্যাসাইন" } },
    },
    {
      key: "revoke-role",
      title: { en: "View or revoke a role", bn: "Role দেখুন বা Revoke করুন" },
      text: {
        en: "Each assigned role has a shield icon (opens the role page) and a red trash icon (Revoke). Revoke asks you to confirm, then the role and the permissions it gave are removed from this user.",
        bn: "প্রতিটি Role-এর পাশে শিল্ড আইকন (Role পেজ খোলে) ও লাল ট্র্যাশ আইকন (Revoke) আছে। Revoke নিশ্চিত করার পর এই ইউজার থেকে Role ও তার দেওয়া পারমিশন সরে যায়।",
      },
      image: { src: shot("details-revoke-role.png"), alt: { en: "Role row actions", bn: "Role সারির অ্যাকশন" } },
    },
    {
      key: "permissions",
      title: { en: "Check the permissions", bn: "পারমিশন দেখুন" },
      text: {
        en: "Open the Permissions tab. The four boxes show Total Permissions, From Roles, Direct Grants and Modules Covered. Below, Permissions from Roles lists what each role gives, grouped by module. This part is read-only.",
        bn: "Permissions ট্যাবে যান। চারটি বক্সে Total Permissions, From Roles, Direct Grants ও Modules Covered দেখায়। নিচে Permissions from Roles-এ প্রতিটি Role কী কী দেয় তা মডিউল অনুযায়ী সাজানো থাকে। এই অংশ শুধু দেখার জন্য।",
      },
      image: { src: shot("details-permissions.png"), alt: { en: "Permissions tab", bn: "Permissions ট্যাব" } },
    },
    {
      key: "grant",
      title: { en: "Grant a direct permission", bn: "সরাসরি পারমিশন দিন" },
      text: {
        en: "For a one-off exception without making a new role: in Direct Permissions, search for a permission (by name, module or code), select it and click Grant. Permissions the user already has, from a role or directly, are not listed.",
        bn: "নতুন Role না বানিয়ে এককালীন ব্যতিক্রমের জন্য: Direct Permissions-এ পারমিশন (নাম, মডিউল বা কোড দিয়ে) সার্চ করে বেছে Grant চাপুন। ইউজারের যে পারমিশন আগেই আছে (Role থেকে বা সরাসরি) তা তালিকায় আসে না।",
      },
      image: { src: shot("details-grant.png"), alt: { en: "Grant permission", bn: "পারমিশন Grant" } },
    },
    {
      key: "revoke-permission",
      title: { en: "Revoke a direct permission", bn: "সরাসরি পারমিশন Revoke করুন" },
      text: {
        en: "Click the red trash icon next to a direct permission and confirm. This removes only the direct grant. If a role also gives the same permission, the user keeps it through that role.",
        bn: "সরাসরি দেওয়া পারমিশনের পাশের লাল ট্র্যাশ আইকনে ক্লিক করে নিশ্চিত করুন। এতে শুধু সরাসরি দেওয়াটি সরে। কোনো Role-ও একই পারমিশন দিলে ইউজার সেই Role-এর মাধ্যমে সেটি রাখবে।",
      },
      image: { src: shot("details-revoke-permission.png"), alt: { en: "Revoke direct permission", bn: "সরাসরি পারমিশন Revoke" } },
    },
  ],
  notes: [
    rolesNote,
    {
      en: "Revoking a role cannot be undone from this page, but you can assign it again.",
      bn: "এই পেজ থেকে Role Revoke ফিরিয়ে নেওয়া যায় না, তবে আবার অ্যাসাইন করা যায়।",
    },
    {
      en: "Prefer roles for permissions many people need. Use direct permissions only for exceptions.",
      bn: "অনেকের দরকার এমন পারমিশনের জন্য Role ব্যবহার করুন। সরাসরি পারমিশন শুধু ব্যতিক্রমের জন্য রাখুন।",
    },
  ],
  columns: [
    {
      label: "Total Permissions",
      text: {
        en: "Everything the user can do: permissions from roles plus direct grants, each counted once.",
        bn: "ইউজার যা যা করতে পারে: Role-এর পারমিশন ও সরাসরি দেওয়া পারমিশন, প্রতিটি একবার করে গোনা।",
      },
    },
    {
      label: "From Roles",
      text: {
        en: "Permissions inherited through the assigned roles.",
        bn: "অ্যাসাইন করা Role থেকে পাওয়া পারমিশন।",
      },
    },
    {
      label: "Direct Grants",
      text: {
        en: "Permissions given straight to this user, independent of any role.",
        bn: "কোনো Role ছাড়া সরাসরি এই ইউজারকে দেওয়া পারমিশন।",
      },
    },
    {
      label: "Modules Covered",
      text: {
        en: "How many different modules the user has at least one permission in.",
        bn: "কয়টি আলাদা মডিউলে ইউজারের অন্তত একটি পারমিশন আছে।",
      },
    },
  ],
};