// English. Same keys as pt-BR.ts (the reference language); see the markup notes there.
import type { Messages } from './pt-BR';

const en: Messages = {
  meta: {
    title: 'NexDojo — Management software for Jiu-Jitsu and martial arts academies',
    description:
      'Students, attendance, belt promotions, monthly fees and a facial recognition turnstile in one place. NexDojo keeps your BJJ and martial arts academy organized. Try it free.',
  },

  language: {
    label: 'Language',
    choose: 'Choose language',
  },

  nav: {
    links: {
      porDentro: 'Inside',
      funcionalidades: 'Features',
      catraca: 'Facial turnstile',
      portal: 'Student portal',
      comoFunciona: 'How it works',
      faq: 'FAQ',
    },
    login: 'Log in',
    trial: 'Try it free',
    homeAria: 'NexDojo — home',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },

  hero: {
    pillShort: 'Management for Jiu-Jitsu and martial arts',
    pillFull: 'Complete management for Jiu-Jitsu and martial arts',
    title: 'Fewer spreadsheets.\nMore [[mat time.]]',
    lead:
      'Students, attendance, belt promotions, monthly fees and a facial recognition turnstile in a single system. NexDojo handles the boring part so you can get back to what you love: **teaching**.',
    cta: 'Create my academy for free',
    secondary: 'See features',
    checks: ['No credit card', 'Ready in minutes', '100% online, on computer and phone'],
    shotAlt: 'NexDojo reports: active students, daily attendance and students by belt',
    cardAccessTitle: 'Access granted',
    cardAccessText: 'Turnstile · facial recognition',
    cardPaidTitle: 'Monthly fee paid',
    cardPaidText: 'Student reactivated automatically',
  },

  modalities: {
    aria: 'Supported martial arts',
    eyebrow: 'Built for academies of',
    items: [
      'Jiu-Jitsu',
      'Judo',
      'Muay Thai',
      'MMA',
      'Karate',
      'Boxing',
      'Taekwondo',
      'Kickboxing',
      'Wrestling',
      'Capoeira',
      'Kung Fu',
      'Kids Jiu-Jitsu',
    ],
  },

  pains: {
    eyebrow: 'The problem',
    title: 'Is your academy still | running on [[guesswork?]]',
    lead:
      'Spreadsheets, notebooks, WhatsApp groups and memory. It works until the academy grows, and then the time that belonged to the mats goes into paperwork.',
    items: [
      {
        before: 'A late monthly fee nobody noticed',
        after: 'Due dates at a glance, automatic reminders and turnstile blocking for students who are behind.',
      },
      {
        before: 'Attendance written in a notebook',
        after: 'Check-in by QR Code or facial recognition. Every class counts, no paper.',
      },
      {
        before: 'Promotions decided on “I think they’re ready”',
        after: 'Belt and stripe history, training hours and who is eligible for promotion.',
      },
    ],
  },

  showcase: {
    eyebrow: 'Inside the system',
    title: 'See NexDojo | [[in action.]]',
    lead:
      'Real screens from the system, with a demo academy and fictitious data. This is what you will use every day. The system interface is in Portuguese.',
    clips: [
      {
        title: 'Roll call in seconds',
        text: 'Type the name, confirm, done: attendance goes into the day’s list and counts toward promotion.',
      },
      {
        title: 'Complete student profile',
        text: 'Instant search and a profile with personal data, contacts, emergency, guardian and access.',
      },
      {
        title: 'Monthly fees under control',
        text: 'Who is overdue, who is due this week, and a WhatsApp reminder in one click.',
      },
    ],
    moreShots: 'More screens',
    shots: ['Academy dashboard', 'Reports and charts', 'Student list', 'Today’s attendance'],
    mobileEyebrow: 'On your phone too',
    mobileTitle: 'Your whole academy [[in your pocket.]]',
    mobileText:
      'Take attendance on the mats, check who is up to date and look up any student right from your phone, no app to install.',
    mobile: ['Dashboard', 'Roll call', 'Students'],
    zoom: 'Enlarge: {title}',
    shotAlt: 'NexDojo — {title}',
    mobileAlt: 'NexDojo on the phone — {title}',
    videoAria: 'NexDojo system demo',
    close: 'Close',
  },

  features: {
    eyebrow: 'Features',
    title: 'Everything your academy | needs. [[All in one place.]]',
    lead:
      'From a student’s first class to black belt: NexDojo follows the whole journey and organizes the management behind it.',
    items: [
      {
        title: 'Student records',
        text: 'Complete profile with photo, contacts, medical data, plan and history. Online enrollment through your academy’s own link.',
      },
      {
        title: 'Paperless attendance',
        text: 'QR Code check-in in seconds. Absences, excuses and each student’s attendance recorded automatically.',
      },
      {
        title: 'Promotions and belts',
        text: 'Configurable belts and stripes, date of the last promotion and training hours to decide with criteria.',
      },
      {
        title: 'Monthly fees',
        text: 'Plans, due dates and a report of who paid and who owes. Automatic deactivation and reactivation.',
      },
      {
        title: 'Classes and calendar',
        text: 'Class schedule, groups by martial art and an events calendar visible to students and staff.',
      },
      {
        title: 'Announcements',
        text: 'Notices for the whole academy right in the system, without getting lost in the WhatsApp group.',
      },
      {
        title: 'Internal chat',
        text: 'Conversations between students, instructors and the front desk inside NexDojo, with everything on record.',
      },
      {
        title: 'Stock and gis',
        text: 'Control of shop products and gi loans: who took one, when, and whether it came back.',
      },
      {
        title: 'Reports',
        text: 'Attendance, monthly fees, deactivated students and academy growth in a few clicks.',
      },
      {
        title: 'Staff and permissions',
        text: 'Administrator, instructor, staff member and student, each seeing only what they need. A log of every change.',
      },
      {
        title: 'Parents and guardians',
        text: 'Guardians get their own access to follow attendance and pay their children’s monthly fees.',
      },
      {
        title: 'Automatic notifications',
        text: 'Due date reminders and notices configurable per academy. The system does the chasing, not you.',
      },
    ],
  },

  turnstile: {
    eyebrow: 'Highlight · Access control',
    title: 'The turnstile that | [[collects for you.]]',
    lead:
      'NexDojo talks to your academy’s facial recognition turnstile. Students who are up to date get in; those past the limit stay outside until they settle up. No awkward moments at the front desk.',
    points: [
      {
        title: 'Entry by face',
        text: 'The student looks at the turnstile and walks in. No card, no password, no line at the front desk.',
      },
      {
        title: 'Overdue? No entry',
        text: 'Monthly fee overdue beyond the limit you set? The turnstile blocks access on its own.',
      },
      {
        title: 'Paid, unlocked',
        text: 'Once the payment is recorded, access comes back instantly. Nobody has to remember to unblock.',
      },
      {
        title: 'Works with what you have',
        text: 'Compatible with facial recognition turnstiles and integrated with Secullum Academia.',
      },
    ],
    mock: {
      device: 'Turnstile · Entrance 01',
      online: 'Online',
      welcome: 'Welcome, João!',
      status: 'Fee up to date · Blue belt',
      stats: ['Entries today', 'Allowed', 'Blocked'],
    },
  },

  portal: {
    eyebrow: 'Student portal',
    title: 'Your students | [[join the team too.]]',
    lead:
      'Every student (and every guardian, for the little ones) has their own access on the phone. Fewer questions at the front desk, more engagement on the mats.',
    items: [
      'Online enrollment through the academy’s link, approved by you',
      'Attendance history and training hours',
      'Belt, stripes and progress always in view',
      'Monthly fee and due date in the palm of their hand',
      'Absence excuses sent by the students themselves',
      'Announcements and chat with the academy',
    ],
    note: 'Works in the phone’s browser: nothing to install.',
    phoneAlt: 'NexDojo student portal: digital ID with QR Code, belt and classes this month',
  },

  highlights: [
    { value: '100%', label: 'online, on computer and phone' },
    { value: '5', label: 'access profiles: admin, instructor, staff, student and guardian' },
    { value: '0', label: 'installation: open it in the browser and go' },
    { value: '24h', label: 'a day online, access from anywhere' },
  ],

  evolution: {
    eyebrow: 'The NexDojo difference',
    title: 'A system that grows | with [[your academy.]]',
    lead:
      'NexDojo is not software frozen in time. It is constantly being improved, and the people who use it on the mats help decide what comes next: your academy can suggest changes so the system fits the way you work.',
    stepLabel: 'STEP {n}',
    steps: [
      {
        title: 'You suggest',
        text: 'Missing something in your academy’s daily routine? Send your suggestion right from the NexDojo dashboard.',
      },
      {
        title: 'We review it with you',
        text: 'We learn how your academy works and design the best way to solve it.',
      },
      {
        title: 'It ships in the system',
        text: 'The improvement goes into NexDojo for every academy, with nothing to install and no downtime in your day.',
      },
    ],
    badge: 'Constant improvement',
    count: '250+',
    countText: 'updates released since launch, in April 2026.',
    autoText: 'Every improvement reaches everyone automatically: just open the system.',
    panel:
      '**Suggestions right from the dashboard.** Inside NexDojo, you send your idea in a few clicks and follow our team’s response.',
    newsTitle: 'Recent updates',
    changelog: [
      { when: 'Dec/2026', text: 'Automatic deactivation of students with late monthly fees, after a grace period chosen by the academy' },
      { when: 'Dec/2026', text: 'Monthly fees managed in NexDojo or in Secullum Academia, student by student' },
      { when: 'Oct/2026', text: 'Integration with facial recognition turnstiles' },
      { when: 'Sep/2026', text: 'Permission for instructors to view the student list' },
    ],
    note: 'Several of these improvements came from conversations with academies that use NexDojo every day.',
  },

  how: {
    eyebrow: 'How it works',
    title: 'From sign-up to the first | class in [[3 steps.]]',
    steps: [
      {
        title: 'Create your academy',
        text: 'Name, logo and an administrator e-mail. In a few minutes your dashboard is live, with nothing to install.',
      },
      {
        title: 'Bring your students',
        text: 'Register them at the front desk or send the academy’s enrollment link: the student fills it in, you approve.',
      },
      {
        title: 'Get back on the mats',
        text: 'Attendance, monthly fees and promotions start organizing themselves. You follow along on the dashboard.',
      },
    ],
    cta: 'Start now, it’s free',
  },

  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Any [[questions?]]',
    items: [
      {
        q: 'Do I need to install anything?',
        a: 'No. NexDojo runs right in the browser, on computer, tablet or phone. You, your staff and your students only need an internet connection.',
      },
      {
        q: 'Is it only for Jiu-Jitsu?',
        a: 'NexDojo was born on the BJJ mats, but it works for any martial art: Judo, Muay Thai, Karate, MMA, Boxing, Taekwondo and more. Belts, stripes and martial arts are configurable.',
      },
      {
        q: 'How do my students sign up?',
        a: 'You can register them at the front desk or share your academy’s enrollment link. The student fills in their own details (including photo and guardian, if under age) and you just approve.',
      },
      {
        q: 'Is the facial turnstile required?',
        a: 'No. The turnstile is an optional module you can turn on in the settings whenever you want. Without it, attendance works by QR Code as usual.',
      },
      {
        q: 'What happens to students who pay late?',
        a: 'You decide. You can set after how many days overdue a student is deactivated and blocked at the turnstile. When the payment is recorded, they become active again automatically. If you prefer, leave it off.',
      },
      {
        q: 'Can I request a new feature?',
        a: 'Yes, please do. Suggestions are sent from the NexDojo dashboard itself. The system is constantly being improved, and academies’ suggestions are reviewed together with whoever asked. Several recent features came about this way. When an improvement ships, it reaches you automatically, with nothing to install.',
      },
      {
        q: 'Is my data safe?',
        a: 'Each person logs in with their own username and password and sees only what their profile allows. Every important change is recorded in the system log, and deleted items go to a trash bin before they disappear.',
      },
      {
        q: 'How much does it cost?',
        a: 'You can create your academy and try it without a credit card. To learn about the plans, get in touch: we put together a proposal based on the size of your academy.',
      },
    ],
  },

  finalCta: {
    eyebrow: 'OSS!',
    title: 'Ready to organize\nyour [[academy?]]',
    lead:
      'Create your account now and see in a few minutes how NexDojo changes the routine of your front desk, instructors and students.',
    cta: 'Try it free now',
    whatsapp: 'Talk to us',
    small: 'No credit card · Ready in minutes · Support via WhatsApp and e-mail',
  },

  footer: {
    tagline: 'Management software for Jiu-Jitsu and martial arts academies. Built by people who live on the mats.',
    product: 'Product',
    access: 'Access',
    contact: 'Contact',
    links: {
      porDentro: 'Inside the system',
      funcionalidades: 'Features',
      catraca: 'Facial turnstile',
      portal: 'Student portal',
      evolucao: 'Suggest improvements',
      comoFunciona: 'How it works',
      signup: 'Create academy',
      login: 'Log in to the system',
      faq: 'FAQ',
      privacy: 'Privacy Policy',
    },
    rights: 'All rights reserved.',
    slogan: 'Fewer spreadsheets · More mat time',
  },

  cookies: {
    aria: 'Cookie notice',
    title: 'Your privacy matters',
    text:
      'This site does not use advertising or tracking cookies. We only store your choices (this notice and the language) in your browser. Learn more in our {link}.',
    link: 'Privacy Policy',
    ok: 'Got it',
  },

  whatsapp: {
    message: 'Hi! I would like to learn more about NexDojo for my academy.',
    label: 'Talk to us on WhatsApp',
    tip: 'Talk to us!',
    emailSubject: 'I would like to learn more about NexDojo',
  },

  privacy: {
    metaTitle: 'Privacy Policy — NexDojo',
    metaDescription: 'How NexDojo handles personal data on the nexdojo.com.br website, under Brazil’s LGPD.',
    back: 'Back to the site',
    eyebrow: 'LGPD · Privacy',
    title: 'Privacy [[Policy]]',
    updated: 'Last updated: {date}',
    translationNote:
      'This is a translation provided for convenience. In case of any discrepancy, the Portuguese version prevails.',
    tocAria: 'Table of contents',
    tocTitle: 'On this page',
    sections: [
      {
        title: '1. Who we are',
        blocks: [
          '**NexDojo** is a management system for Jiu-Jitsu and martial arts academies. This policy explains how we handle personal data on this institutional website (**nexdojo.com.br**), in accordance with Brazil’s General Data Protection Law (Law No. 13,709/2018, “LGPD”).',
          'Contact for privacy matters: {email}.',
        ],
      },
      {
        title: '2. What this policy covers',
        blocks: [
          'This policy covers only browsing on this website. Use of the system at {system} is governed by the Terms of Responsibility accepted at sign-up.',
          'Within the system, each **academy is the controller** of the data of its students, guardians, instructors and staff. NexDojo acts as the **processor**: it stores and processes this data on the academy’s behalf, solely to provide the contracted service.',
        ],
      },
      {
        title: '3. What data we collect on this website',
        blocks: [
          'The website has no sign-up forms: accounts are created in the system itself. While you browse here, the following may be processed:',
          [
            '**Server access logs**: IP address, date and time, page visited and browser identification.',
            '**Data you send us** when you contact us by WhatsApp or e-mail, such as name, phone, e-mail and information about your academy.',
          ],
        ],
      },
      {
        title: '4. Cookies and local storage',
        blocks: [
          'This website **does not use advertising, analytics or tracking cookies**. Your browser’s local storage (localStorage) holds only two pieces of information: the date you closed the cookie notice, so it does not appear again, and the language you chose for the site. They are not sent to us or to third parties, and you can erase them by clearing your browsing data.',
          'The site’s language is chosen from your own browser’s language and time zone settings. This happens on your device: no location information is sent to us.',
          'Some third-party services are used while you browse:',
          [
            '**Google Fonts**: the site’s fonts are loaded from Google’s servers, which receive your IP address in order to deliver the files.',
            '**WhatsApp**: only when you click the contact button. From then on, WhatsApp’s privacy policy applies.',
          ],
          'If we start using non-essential cookies, this notice and this policy will be updated and we will ask for your consent first.',
        ],
      },
      {
        title: '5. Why we use the data and on what legal basis',
        blocks: [
          [
            '**Keeping the site online and secure** (access logs): compliance with a legal obligation, since Brazil’s Internet Civil Framework (Law No. 12,965/2014, art. 15) requires these logs to be kept, and legitimate interest in preventing fraud and attacks.',
            '**Responding to your contact and presenting NexDojo**: preliminary procedures related to a contract, at your request (LGPD, art. 7, V).',
          ],
        ],
      },
      {
        title: '6. Sharing',
        blocks: [
          '**We do not sell or rent personal data.** Data may be processed by suppliers that help us operate the site, such as the server hosting company, always limited to that purpose.',
          'We may also provide it to authorities when there is a court order or legal obligation.',
        ],
      },
      {
        title: '7. How long we keep it',
        blocks: [
          [
            '**Access logs**: at least 6 months, as required by the Internet Civil Framework, and then they are discarded.',
            '**Conversations and sales contacts**: for as long as there is a business relationship or interest in resuming it, or until you ask for deletion.',
          ],
        ],
      },
      {
        title: '8. Security',
        blocks: [
          'The website and the system work only over an encrypted connection (HTTPS). We adopt technical and administrative measures to protect data against unauthorized access, loss or alteration. In the system, each person logs in with their own account, sees only what their profile allows, and important changes are recorded.',
        ],
      },
      {
        title: '9. Your rights',
        blocks: [
          'Under the LGPD (art. 18), you may request at any time:',
          [
            'confirmation that we process your data and access to it;',
            'correction of incomplete, inaccurate or outdated data;',
            'anonymization, blocking or deletion of unnecessary data or data processed in non-compliance;',
            'portability of the data to another provider;',
            'information about whom we share your data with;',
            'withdrawal of consent, when consent is the basis for processing.',
          ],
          'To exercise these rights, write to {email}. If your data is in an academy’s system, the request can also be made directly to the academy, which is the controller. You may also file a complaint with Brazil’s National Data Protection Authority (ANPD).',
        ],
      },
      {
        title: '10. Changes to this policy',
        blocks: [
          'We may update this policy to reflect changes to the website or the law. The date of the last update is always shown at the top of the page.',
        ],
      },
    ],
  },
};

export default en;
