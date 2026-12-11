// NID (new voter) guide. Based on the NID Wing (services.nidw.gov.bd, nidw.gov.bd) and
// election office document lists. Checked 11 December 2026. Rules can change: the app links to
// the official site on every step.

export const NID_PORTAL = 'https://services.nidw.gov.bd/nid-pub/'
export const NIDW_SITE = 'https://nidw.gov.bd/'
export const BDRIS = 'https://bdris.gov.bd/'

export const steps = [
  {
    id: 'check',
    title: { en: 'Check you can apply', bn: 'আবেদন করতে পারবেন কিনা দেখুন' },
    short: { en: 'Bangladeshi citizen, 18 or about to turn 18, not already a voter', bn: 'বাংলাদেশি নাগরিক, বয়স ১৮ বা শিগগির ১৮, আগে ভোটার হননি' },
    body: {
      en: [
        'You must be a Bangladeshi citizen.',
        'You should be 18 or older, or about to turn 18 in the next voter-list update.',
        'If you already have an NID, do not apply again. Registering twice is an offence. Use the correction service instead.',
      ],
      bn: [
        'আপনাকে বাংলাদেশের নাগরিক হতে হবে।',
        'বয়স ১৮ বা তার বেশি হতে হবে, অথবা পরের ভোটার তালিকা হালনাগাদে ১৮ পূর্ণ হতে হবে।',
        'আগে থেকে এনআইডি থাকলে আবার আবেদন করবেন না। দুবার নিবন্ধন করা দণ্ডনীয় অপরাধ। ভুল থাকলে সংশোধনের আবেদন করুন।',
      ],
    },
    link: null,
  },
  {
    id: 'register',
    title: { en: 'Register on the official NID website', bn: 'অফিসিয়াল এনআইডি ওয়েবসাইটে নিবন্ধন করুন' },
    short: { en: 'Create an account with your mobile number', bn: 'মোবাইল নম্বর দিয়ে অ্যাকাউন্ট খুলুন' },
    body: {
      en: [
        'Open services.nidw.gov.bd and choose “Register” (new voter).',
        'Enter your online birth registration number and date of birth.',
        'Enter your own mobile number and type the code you get by SMS.',
        'Make a password and keep it safe. Seba never asks for it.',
      ],
      bn: [
        'services.nidw.gov.bd খুলে “রেজিস্টার” (নতুন ভোটার) বেছে নিন।',
        'আপনার অনলাইন জন্ম নিবন্ধন নম্বর ও জন্ম তারিখ দিন।',
        'নিজের মোবাইল নম্বর দিন এবং এসএমএসে আসা কোডটি লিখুন।',
        'একটি পাসওয়ার্ড তৈরি করে নিরাপদে রাখুন। সেবা কখনো পাসওয়ার্ড চায় না।',
      ],
    },
    need: ['birth', 'mobile'],
    link: 'https://services.nidw.gov.bd/nid-pub/register-account',
  },
  {
    id: 'form',
    title: { en: 'Fill in your details', bn: 'আপনার তথ্য পূরণ করুন' },
    short: { en: 'Name, parents, address — exactly as on your papers', bn: 'নাম, বাবা-মা, ঠিকানা — কাগজে যেমন আছে ঠিক তেমন' },
    body: {
      en: [
        'Fill in your name, parents’ names and addresses online.',
        'Spellings and dates must match your birth certificate and SSC certificate exactly.',
        'Choose the voter area where you actually live. This decides which election office you go to.',
      ],
      bn: [
        'অনলাইনে আপনার নাম, বাবা-মায়ের নাম ও ঠিকানা লিখুন।',
        'বানান ও তারিখ জন্ম সনদ ও এসএসসি সনদের সঙ্গে হুবহু মিলতে হবে।',
        'যেখানে আসলে থাকেন সেই ভোটার এলাকা বেছে নিন। এটা থেকেই ঠিক হয় কোন নির্বাচন অফিসে যাবেন।',
      ],
    },
    link: NID_PORTAL,
  },
  {
    id: 'papers',
    title: { en: 'Collect your documents', bn: 'কাগজপত্র জোগাড় করুন' },
    short: { en: 'Use the checklist. The citizenship certificate takes longest.', bn: 'চেকলিস্ট দেখুন। নাগরিকত্ব সনদে সবচেয়ে বেশি সময় লাগে।' },
    body: {
      en: [
        'Open the checklist and tick each paper as you get it.',
        'Start with the citizenship certificate (Nagorikotto Sonod). In Dhaka city it now comes from your ward office or zone office and can take several days.',
        'Make two photocopies of everything.',
      ],
      bn: [
        'চেকলিস্ট খুলে প্রতিটি কাগজ হাতে পেলে টিক দিন।',
        'নাগরিকত্ব সনদ দিয়ে শুরু করুন। ঢাকা শহরে এটি এখন ওয়ার্ড অফিস বা আঞ্চলিক অফিস থেকে দেওয়া হয় এবং কয়েক দিন লাগতে পারে।',
        'সব কাগজের দুই কপি ফটোকপি করুন।',
      ],
    },
    link: null,
    toChecklist: true,
  },
  {
    id: 'submit',
    title: { en: 'Print and submit at the election office', bn: 'প্রিন্ট করে নির্বাচন অফিসে জমা দিন' },
    short: { en: 'Photo, fingerprints and eye scan are taken there', bn: 'সেখানে ছবি, আঙুলের ছাপ ও চোখের স্ক্যান নেওয়া হয়' },
    body: {
      en: [
        'Print the filled form from the website.',
        'Go to your Thana Election Office with the form, all original papers and the photocopies.',
        'They check your papers and take your photo, fingerprints and iris scan.',
        'Keep the receipt slip they give you.',
      ],
      bn: [
        'ওয়েবসাইট থেকে পূরণ করা ফরম প্রিন্ট করুন।',
        'ফরম, সব মূল কাগজ ও ফটোকপি নিয়ে আপনার থানা নির্বাচন অফিসে যান।',
        'তারা কাগজ যাচাই করে আপনার ছবি, আঙুলের ছাপ ও চোখের আইরিস স্ক্যান নেবে।',
        'তারা যে রসিদ দেবে সেটি রেখে দিন।',
      ],
    },
    link: null,
    toOffice: true,
  },
  {
    id: 'collect',
    title: { en: 'Get your NID', bn: 'এনআইডি সংগ্রহ করুন' },
    short: { en: 'Wait for the SMS, then download your NID', bn: 'এসএমএসের অপেক্ষা করুন, তারপর এনআইডি ডাউনলোড করুন' },
    body: {
      en: [
        'When your registration is approved you get an SMS.',
        'Log in to services.nidw.gov.bd to download your NID copy.',
        'The smart card is handed out later at the election office. Call 105 (NID helpline) if it takes too long.',
      ],
      bn: [
        'নিবন্ধন অনুমোদন হলে আপনার মোবাইলে এসএমএস আসবে।',
        'services.nidw.gov.bd-তে লগইন করে আপনার এনআইডি কপি ডাউনলোড করুন।',
        'স্মার্ট কার্ড পরে নির্বাচন অফিস থেকে দেওয়া হয়। বেশি দেরি হলে ১০৫ (এনআইডি হেল্পলাইন)-এ ফোন করুন।',
      ],
    },
    link: NID_PORTAL,
  },
]

// Documents for a new voter. `hard` marks the paper most people struggle with.
export const documents = [
  {
    id: 'form', title: { en: 'Printed NID application form', bn: 'প্রিন্ট করা এনআইডি আবেদন ফরম' },
    from: { en: 'From step 3: print at home or a computer shop', bn: 'ধাপ ৩ থেকে: বাসায় বা কম্পিউটারের দোকানে প্রিন্ট করুন' },
  },
  {
    id: 'birth', title: { en: 'Online birth registration certificate', bn: 'অনলাইন জন্ম নিবন্ধন সনদ' },
    from: { en: 'From bdris.gov.bd or your city corporation zone office', bn: 'bdris.gov.bd বা সিটি কর্পোরেশনের আঞ্চলিক অফিস থেকে' },
    link: BDRIS,
  },
  {
    id: 'citizen', hard: true, title: { en: 'Citizenship certificate (Nagorikotto Sonod)', bn: 'নাগরিকত্ব সনদ' },
    from: { en: 'From your ward office or zone office', bn: 'আপনার ওয়ার্ড অফিস বা আঞ্চলিক অফিস থেকে' },
    toWhere: true,
  },
  {
    id: 'parents', title: { en: 'Parents’ NID photocopies', bn: 'বাবা-মায়ের এনআইডির ফটোকপি' },
    from: { en: 'Ask your family. If a parent has died, bring the death certificate.', bn: 'পরিবারের কাছ থেকে নিন। বাবা বা মা মারা গেলে মৃত্যু সনদ আনুন।' },
  },
  {
    id: 'address', title: { en: 'Utility bill or holding-tax receipt', bn: 'বিদ্যুৎ বিল বা হোল্ডিং ট্যাক্স রসিদ' },
    from: { en: 'Electricity, gas or water bill, or house rent receipt for the address you live at', bn: 'আপনি যে ঠিকানায় থাকেন সেখানকার বিদ্যুৎ, গ্যাস বা পানির বিল, বা বাড়িভাড়ার রসিদ' },
  },
  {
    id: 'ssc', title: { en: 'SSC / HSC certificate (if you have one)', bn: 'এসএসসি / এইচএসসি সনদ (থাকলে)' },
    from: { en: 'Your school or the education board', bn: 'আপনার স্কুল বা শিক্ষা বোর্ড থেকে' },
  },
  {
    id: 'mobile', title: { en: 'Your own mobile number', bn: 'নিজের মোবাইল নম্বর' },
    from: { en: 'Needed for the SMS code in step 2', bn: 'ধাপ ২-এর এসএমএস কোডের জন্য লাগবে' },
  },
  {
    id: 'blood', optional: true, title: { en: 'Blood group report (optional)', bn: 'রক্তের গ্রুপ রিপোর্ট (ঐচ্ছিক)' },
    from: { en: 'Any diagnostic centre, if you want it printed on the card', bn: 'যেকোনো ডায়াগনস্টিক সেন্টার, কার্ডে লেখাতে চাইলে' },
  },
]

export const citizenshipGuide = {
  bring: {
    en: ['Online birth certificate copy', 'Parents’ NID copies', 'Holding-tax or utility bill copy', 'One passport-size photo', 'Your SSC certificate copy (if any)'],
    bn: ['অনলাইন জন্ম সনদের কপি', 'বাবা-মায়ের এনআইডির কপি', 'হোল্ডিং ট্যাক্স বা বিদ্যুৎ বিলের কপি', 'এক কপি পাসপোর্ট সাইজের ছবি', 'এসএসসি সনদের কপি (থাকলে)'],
  },
  how: {
    en: [
      'Find your ward number (use “Find your area”).',
      'Go to your ward office with the papers. The ward secretary takes your application.',
      'The certificate is checked by the zone office, so it can take 3–5 working days.',
      'Collect the signed certificate and tick it off in your checklist.',
    ],
    bn: [
      'আপনার ওয়ার্ড নম্বর খুঁজুন (“আপনার এলাকা খুঁজুন” ব্যবহার করুন)।',
      'কাগজপত্র নিয়ে ওয়ার্ড অফিসে যান। ওয়ার্ড সচিব আবেদন নেবেন।',
      'আঞ্চলিক অফিস সনদ যাচাই করে, তাই ৩–৫ কর্মদিবস লাগতে পারে।',
      'স্বাক্ষর করা সনদ নিয়ে চেকলিস্টে টিক দিন।',
    ],
  },
}
