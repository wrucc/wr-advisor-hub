// ─────────────────────────────────────────────────────────────────────────────
// Western Region Advisor Hub — all content lives in this file.
//
// How to edit:
//   • Change any text between quotes. Keep the commas and brackets.
//   • Add a link by putting the address between the quotes after url: ''.
//     An empty url shows "link coming soon" to advisors.
//   • **bold** makes bold text. [words](https://address) makes a link.
//     [words](/i/item-id) links to another item inside the hub.
//   • Item types: 'guide' (text and checklists), 'link' (opens another site),
//     'form' (sends to the region), 'calendar' (a list of dates).
//   • gated: true asks for the access code first. The code only hides pages
//     from casual visitors: this file is public, so never put confidential
//     material here. Chapter-level data belongs in Google files shared only
//     with advisors; the hub just links to them.
// ─────────────────────────────────────────────────────────────────────────────

const LINKS = {
  advisorsManual: '', // Undergraduate Chapter Advisor's Manual (restricted Drive link)
  constitution: '', // Constitution and Bylaws (restricted Drive link)
  chapterManual: '', // Undergraduate Chapter Manual (restricted Drive link)
  ronr: 'https://robertsrules.com/',
  complianceTracker: '', // Google Sheet shared with advisors only
  sopFolder: '', // SOP-001 to SOP-007 drafts (restricted Drive folder)
  undergradHub: '', // Address of the Undergraduate Hub once it is published
  epistoleusHub: 'https://westernsgrho.github.io/',
}

const restricted = {
  type: 'note',
  text: 'Documents linked here open only for advisors who have been given access. If a link asks you to request access, request it with the email you use for sorority business.',
}

export const site = {
  id: 'wr-advisor-hub',
  name: 'Western Region Advisor Hub',
  monogram: 'ΣΓΡ',
  tagline: 'For undergraduate chapter advisors',
  footer: 'Western Region · Sigma Gamma Rho Sorority, Inc. · Office of the Undergraduate Chapter Coordinator',
  welcomeTitle: 'Support for the advisors who support our chapters',
  welcome:
    'The Advisor’s Manual, chapter oversight tools, your Area Advisor and escalation path, and SOP submissions to the region, in one place.',
  announcement: '',
  gateText: 'This part of the hub is for undergraduate chapter advisors.',
  gateHelp: 'Check the code with your Area Advisor or the Office of the UCC.',
  startIntro: 'New to advising, or new this term? Do these in order.',
  startHere: [
    { text: 'Create your account in **My Hub** and fill in the chapter you advise and your area.' },
    { text: 'Read the advisor role at a glance.', itemId: 'advisor-role' },
    { text: 'Open the Undergraduate Chapter Advisor’s Manual and keep it handy.', itemId: 'advisors-manual' },
    { text: 'Find your Area Advisor and save her contact details.', itemId: 'area-advisors' },
    { text: 'Learn the escalation path before you need it.', itemId: 'escalation-path' },
    { text: 'Set up your monthly check-in with the chapter.', itemId: 'monthly-checkin' },
  ],
  profile: {
    chapterLabel: 'Chapter you advise',
    chapters: null, // Add chapter names to show a dropdown
    roles: ['Undergraduate Advisor', 'Advising chapter representative', 'Area Advisor', 'Office of the UCC', 'Other'],
    areas: null,
  },

  sections: [
    // ── 1. Advisor's Manual and documents ─────────────────────────────────
    {
      id: 'manual',
      title: 'Advisor’s Manual and Documents',
      icon: 'book',
      blurb: 'The Advisor’s Manual, governing documents and your role at a glance.',
      items: [
        {
          id: 'advisor-role',
          type: 'guide',
          title: 'The advisor role at a glance',
          summary: 'Who does what between the chapter, its advisor and the region.',
          blocks: [
            {
              type: 'p',
              text: 'An undergraduate chapter is supported by its **Undergraduate Advisor**, its **Advising Chapter**, and the **UCC or Designee**. The [Advisor’s Manual](/i/advisors-manual) defines each role; this page is a summary.',
            },
            {
              type: 'table',
              head: ['Who', 'Main job'],
              rows: [
                ['Undergraduate Advisor', 'Guides the chapter’s officers day to day, attends meetings, and is the first person the chapter turns to.'],
                ['Advising Chapter', 'The graduate chapter that stands behind the undergraduate chapter and its advisor.'],
                ['Area Advisor', 'Supports the advisors in her area and is the next step when an advisor needs help. [Find yours](/i/area-advisors).'],
                ['UCC or Designee', 'Oversees all undergraduate chapters in the region and makes regional decisions.'],
              ],
            },
            { type: 'note', text: 'Where this summary and the Advisor’s Manual differ, the Manual governs.' },
          ],
        },
        {
          id: 'advisors-manual',
          type: 'link',
          title: 'Undergraduate Chapter Advisor’s Manual',
          summary: 'The official guide to advising an undergraduate chapter.',
          url: LINKS.advisorsManual,
          platform: 'Google Drive',
          note: 'The Manual is being revised for the 2027 governing documents revision. This link always points to the version in force.',
        },
        {
          id: 'manual-revision',
          type: 'guide',
          title: '2027 Advisor’s Manual revision',
          summary: 'Where the revision stands and how changes are made.',
          blocks: [
            {
              type: 'p',
              text: 'The Undergraduate Advisors Manual Special Committee, made up of the regional UCCs, is revising the Undergraduate Chapter Advisor’s Manual as part of the 2027 governing documents revision. The revised draft and amendment form went to the Revision Special Committee on December 1, 2026.',
            },
            { type: 'p', text: 'Until the revision is adopted, follow the current Manual. A summary of what changed will be posted here once it is approved.' },
          ],
        },
        {
          id: 'governing-documents',
          type: 'guide',
          title: 'Governing documents',
          summary: 'The documents every advisor should have open.',
          blocks: [
            restricted,
            {
              type: 'links',
              items: [
                { label: 'Undergraduate Chapter Advisor’s Manual', url: LINKS.advisorsManual },
                { label: 'Constitution and Bylaws', url: LINKS.constitution },
                { label: 'Undergraduate Chapter Manual', url: LINKS.chapterManual, note: 'What your chapter’s officers follow.' },
                { label: 'Robert’s Rules of Order Newly Revised, 12th edition', url: LINKS.ronr, note: 'The parliamentary authority for chapter meetings.' },
              ],
            },
          ],
        },
      ],
    },

    // ── 2. Chapter oversight ──────────────────────────────────────────────
    {
      id: 'oversight',
      title: 'Chapter Oversight',
      icon: 'clipboard',
      gated: true,
      blurb: 'Monthly check-ins, chapter health reviews, visit notes and your report to the region.',
      items: [
        {
          id: 'monthly-checkin',
          type: 'guide',
          title: 'Monthly check-in with your chapter',
          summary: 'A 30-minute conversation with the Basileus that catches problems early.',
          blocks: [
            { type: 'p', text: 'Meet with the chapter’s Basileus once a month. Cover these, then send your [monthly advisor report](/i/advisor-report).' },
            {
              type: 'checklist',
              id: 'monthly',
              title: 'This month',
              items: [
                'Meetings held and minutes approved',
                'Upcoming deadlines and who owns each one',
                'Member financial standing and roster changes',
                'Events held or planned, and photo consent on file',
                'Officer workload: is anyone carrying too much?',
                'Anything the chapter needs from the region',
              ],
            },
          ],
        },
        {
          id: 'chapter-health',
          type: 'guide',
          title: 'Chapter health review',
          summary: 'Signs a chapter is thriving, and signs it needs help now.',
          blocks: [
            {
              type: 'table',
              head: ['Area', 'Healthy', 'Needs attention'],
              rows: [
                ['Meetings', 'Held on schedule with a quorum and approved minutes', 'Missed meetings or no minutes'],
                ['Reports', 'Sent to the region on time', 'Late or missing reports'],
                ['Officers', 'Every office filled, duties shared', 'Vacant offices or one officer doing it all'],
                ['Finances', 'Records match, standing is clear', 'Missing records or unclear standing'],
                ['Members', 'Steady engagement and attendance', 'Falling attendance or members going quiet'],
                ['Transition', 'Notes and access handed over', 'New officers starting from scratch'],
              ],
            },
            { type: 'p', text: 'Two or more areas needing attention? Talk to your Area Advisor. See the [escalation path](/i/escalation-path).' },
          ],
        },
        {
          id: 'advisor-report',
          type: 'form',
          kind: 'advisor-report',
          title: 'Monthly advisor report',
          summary: 'Your short monthly update to the Office of the UCC.',
          fields: [
            { name: 'name', label: 'Your name', required: true, autocomplete: 'name' },
            { name: 'email', label: 'Your email', type: 'email', required: true, autocomplete: 'email' },
            { name: 'chapter', label: 'Chapter you advise', required: true },
            { name: 'area', label: 'Area' },
            { name: 'month', label: 'Month', type: 'month', required: true },
            { name: 'status', label: 'Overall, the chapter is', type: 'select', required: true, options: ['On track', 'Needs some support', 'Needs attention now'] },
            { name: 'checkin', label: 'Did you hold a check-in with the Basileus?', type: 'select', options: ['Yes', 'No', 'Scheduled'] },
            { name: 'highlights', label: 'Highlights', type: 'textarea' },
            { name: 'concerns', label: 'Concerns', type: 'textarea' },
            { name: 'needs', label: 'What you need from the region', type: 'textarea' },
          ],
        },
        {
          id: 'visit-notes',
          type: 'form',
          title: 'Chapter visit notes builder',
          summary: 'Turn notes from a meeting or visit into a Google Doc.',
          intro: 'Creates a Google Doc in the region’s advisor folder and gives you edit access.',
          makeDoc: { title: 'Chapter visit notes', nameFrom: 'chapter' },
          fields: [
            { name: 'name', label: 'Your name', required: true, autocomplete: 'name' },
            { name: 'email', label: 'Your email (you will get edit access)', type: 'email', required: true, autocomplete: 'email' },
            { name: 'chapter', label: 'Chapter', required: true },
            { name: 'date', label: 'Date of visit or meeting', type: 'date', required: true },
            { name: 'attendees', label: 'Who attended', type: 'textarea' },
            { name: 'discussed', label: 'What was discussed', type: 'textarea' },
            { name: 'decisions', label: 'Decisions made', type: 'textarea' },
            { name: 'actions', label: 'Follow-ups: who does what by when', type: 'textarea' },
          ],
        },
        {
          id: 'compliance-tracker',
          type: 'link',
          title: 'Chapter compliance tracker',
          summary: 'The region’s tracker of each chapter’s reports and standing.',
          url: LINKS.complianceTracker,
          platform: 'Google Sheets',
          note: 'Shared with advisors only. Update your chapter’s row after each report.',
        },
      ],
    },

    // ── 3. Area Advisors and escalation ───────────────────────────────────
    {
      id: 'escalation',
      title: 'Area Advisors and Escalation',
      icon: 'route',
      blurb: 'Who supports you, and where to take a concern.',
      items: [
        {
          id: 'area-advisors',
          type: 'guide',
          title: 'Area Advisors',
          summary: 'The Area Advisor pilot under the Office of the UCC.',
          blocks: [
            { type: 'p', text: 'The Office of the UCC is piloting Area Advisors, who support the advisors in their areas. Start with your Area Advisor for questions and concerns.' },
            {
              type: 'table',
              head: ['Area', 'Area Advisor', 'Contact'],
              rows: [
                ['Area 1', 'Soror Tawana Jennings', 'Email to be added'],
                ['Areas 2, 5, 6 and 8', 'Soror Samantha Lockhart', 'Email to be added'],
                ['All other areas', 'Office of the UCC', '[Contact the Office of the UCC](/i/contact-ucc)'],
              ],
            },
          ],
        },
        {
          id: 'escalation-path',
          type: 'guide',
          title: 'Escalation path',
          summary: 'Who to go to, in what order, and when to skip a step.',
          blocks: [
            {
              type: 'steps',
              items: [
                '**Chapter officers** raise it with you, their Undergraduate Advisor.',
                '**You** work it through with the chapter and your Advising Chapter.',
                '**Your Area Advisor** helps when it needs more than one conversation or affects more than one chapter.',
                '**The Office of the UCC** decides on regional matters and brings in regional leadership when needed.',
              ],
            },
            {
              type: 'note',
              tone: 'warn',
              text: 'If anyone is in danger, call 911 first, then tell the Office of the UCC the same day using [Report a concern](/i/report-concern).',
            },
            { type: 'p', text: 'Skip straight to the Office of the UCC for anything involving member safety, possible misconduct, or a risk to the chapter’s standing.' },
          ],
        },
        {
          id: 'report-concern',
          type: 'form',
          kind: 'concern',
          gated: true,
          title: 'Report a concern',
          summary: 'Tell the Office of the UCC about a serious or urgent issue.',
          afterSend: 'The Office of the UCC will contact you. If anyone is in danger, call 911.',
          fields: [
            { name: 'name', label: 'Your name', required: true, autocomplete: 'name' },
            { name: 'email', label: 'Your email', type: 'email', required: true, autocomplete: 'email' },
            { name: 'phone', label: 'Best phone number', type: 'tel', autocomplete: 'tel' },
            { name: 'chapter', label: 'Chapter', required: true },
            { name: 'urgency', label: 'How urgent is this?', type: 'select', required: true, options: ['Today', 'This week', 'Not urgent'] },
            { name: 'what', label: 'What happened or what you are concerned about', type: 'textarea', required: true, help: 'Facts only: what, when, and who knows. Leave out names that are not needed.' },
            { name: 'done', label: 'What has been done so far', type: 'textarea' },
          ],
        },
        {
          id: 'contact-ucc',
          type: 'form',
          kind: 'contact-ucc',
          title: 'Contact the Office of the UCC',
          summary: 'Questions and requests that are not urgent.',
          fields: [
            { name: 'name', label: 'Your name', required: true, autocomplete: 'name' },
            { name: 'email', label: 'Your email', type: 'email', required: true, autocomplete: 'email' },
            { name: 'chapter', label: 'Chapter you advise' },
            { name: 'topic', label: 'Topic', type: 'select', required: true, options: ['Advisor’s Manual question', 'Chapter operations', 'Training for advisors', 'SOP submission question', 'Something else'] },
            { name: 'message', label: 'Your message', type: 'textarea', required: true },
          ],
        },
      ],
    },

    // ── 4. SOP submissions ────────────────────────────────────────────────
    {
      id: 'sop',
      title: 'SOP Submissions',
      icon: 'flag',
      gated: true,
      blurb: 'Chapter establishment, reactivation and regional candidate sponsorship requests.',
      intro: 'The Western Region SOPs (SOP-001 to SOP-007) and this submission workflow are **proposed and pending regional leadership review**. Use these forms once the Office of the UCC confirms they are in effect.',
      items: [
        {
          id: 'sop-overview',
          type: 'guide',
          title: 'Western Region SOPs',
          summary: 'What the SOPs cover and where they stand.',
          blocks: [
            {
              type: 'p',
              text: 'The proposed Western Region SOPs, SOP-001 through SOP-007, cover three kinds of requests: **undergraduate chapter establishment**, **chapter reactivation**, and **regional candidate sponsorship**. They also set up one central workflow from submission to approval.',
            },
            { type: 'note', text: 'Status: proposed, pending regional leadership review. Until they are adopted, contact the Office of the UCC before starting a request.' },
            restricted,
            { type: 'links', items: [{ label: 'SOP drafts folder', url: LINKS.sopFolder }] },
          ],
        },
        {
          id: 'sop-workflow',
          type: 'guide',
          title: 'From submission to approval',
          summary: 'How a request moves once it is sent.',
          blocks: [
            {
              type: 'steps',
              items: [
                'The advisor submits the request here, with supporting documents attached.',
                'The Office of the UCC confirms it is complete, or asks for what is missing.',
                'The request is reviewed under the SOP that applies.',
                'Regional leadership reviews it where the SOP requires.',
                'The decision and any next steps are sent to the advisor in writing.',
              ],
            },
            { type: 'p', text: 'Every request is logged, so you can ask the Office of the UCC where yours stands at any time.' },
          ],
        },
        {
          id: 'sop-establishment',
          type: 'form',
          kind: 'sop-establishment',
          title: 'Chapter establishment request',
          summary: 'Start a request to establish a new undergraduate chapter.',
          fields: [
            { name: 'name', label: 'Your name', required: true, autocomplete: 'name' },
            { name: 'email', label: 'Your email', type: 'email', required: true, autocomplete: 'email' },
            { name: 'chapter', label: 'Sponsoring graduate chapter', required: true },
            { name: 'campus', label: 'Campus or campuses', required: true },
            { name: 'location', label: 'City and state', required: true },
            { name: 'campusContact', label: 'Campus fraternity and sorority life contact, if known', type: 'textarea' },
            { name: 'reason', label: 'Why this campus, and why now', type: 'textarea', required: true },
            { name: 'support', label: 'Advisor and graduate chapter support in place', type: 'textarea', required: true },
            { name: 'files', label: 'Supporting documents', type: 'file', maxFiles: 5, maxMb: 5 },
          ],
        },
        {
          id: 'sop-reactivation',
          type: 'form',
          kind: 'sop-reactivation',
          title: 'Chapter reactivation request',
          summary: 'Start a request to reactivate an inactive chapter.',
          fields: [
            { name: 'name', label: 'Your name', required: true, autocomplete: 'name' },
            { name: 'email', label: 'Your email', type: 'email', required: true, autocomplete: 'email' },
            { name: 'chapter', label: 'Chapter to reactivate', required: true },
            { name: 'campus', label: 'Campus', required: true },
            { name: 'advising', label: 'Advising graduate chapter', required: true },
            { name: 'history', label: 'When and why the chapter became inactive, if known', type: 'textarea' },
            { name: 'plan', label: 'Reactivation plan and support in place', type: 'textarea', required: true },
            { name: 'files', label: 'Supporting documents', type: 'file', maxFiles: 5, maxMb: 5 },
          ],
        },
        {
          id: 'sop-sponsorship',
          type: 'form',
          kind: 'sop-sponsorship',
          title: 'Regional candidate sponsorship request',
          summary: 'Start a sponsorship request under the SOP.',
          intro: 'Send only what the SOP asks for. Do not include personal information about candidates in this form; attach required documents as files.',
          fields: [
            { name: 'name', label: 'Your name', required: true, autocomplete: 'name' },
            { name: 'email', label: 'Your email', type: 'email', required: true, autocomplete: 'email' },
            { name: 'chapter', label: 'Sponsoring chapter', required: true },
            { name: 'campus', label: 'Campus', required: true },
            { name: 'reason', label: 'Reason for the request', type: 'textarea', required: true },
            { name: 'files', label: 'Documents required by the SOP', type: 'file', maxFiles: 5, maxMb: 5 },
          ],
        },
      ],
    },
  ],

  faq: [
    { q: 'What is this hub?', a: 'A home base for Western Region undergraduate chapter advisors: the Advisor’s Manual, oversight tools, your Area Advisor and escalation path, and SOP submissions.' },
    { q: 'Who is it for?', a: 'Undergraduate Advisors, Advising Chapter representatives and Area Advisors in the Western Region. Chapter officers have [their own hub](' + LINKS.undergradHub + ').' },
    { q: 'What is the access code for?', a: 'Oversight tools, concern reports and SOP submissions are for advisors only. Get the code from your Area Advisor or the Office of the UCC.' },
    { q: 'Where is chapter-level information kept?', a: 'In Google files shared only with advisors, such as the compliance tracker. This hub links to them and never stores chapter data itself.' },
    { q: 'What if a form does not send?', a: 'Your answers stay saved as a draft. Try again, and if it still fails, email the Office of the UCC with the form name.' },
    { q: 'Can I print a guide?', a: 'Yes. Every guide has a Print button, and [Hub at a Glance](/glance) prints the whole hub on one page.' },
  ],
}
