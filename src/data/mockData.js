// ─── ACCOUNTS ──────────────────────────────────────────────────────────────

export const ACCOUNTS = [
  {
    id: 'acc-01',
    name: 'Pineridge Golf Club',
    location: { city: 'Augusta', state: 'GA' },
    contact: { name: 'Robert Harlan', email: 'r.harlan@pineridgegc.com', phone: '(706) 555-0142' },
    contractStartDate: '2024-03-01',
    tier: 'Pro',
    status: 'active',
    mrr: 3997,
    healthScore: 94,
    notes: [
      { id: 'n-01a', author: 'Sarah M.', body: 'Robert confirmed they want to expand video content to 3 holes per month starting Q3.', createdAt: '2026-05-12T14:23:00Z' },
      { id: 'n-01b', author: 'Jake T.', body: 'Pro shop campaign exceeded click targets by 38% in April. Great engagement on the new wedge collection post.', createdAt: '2026-04-28T09:11:00Z' },
      { id: 'n-01c', author: 'Sarah M.', body: 'Contract renewed for another 12 months. Upgraded from Growth at renewal.', createdAt: '2026-03-01T10:00:00Z' },
    ],
    activityLog: [
      { id: 'al-01a', type: 'billing', description: 'Invoice #INV-0541 paid — $3,997', createdAt: '2026-05-05T08:00:00Z' },
      { id: 'al-01b', type: 'deliverable', description: 'April video package approved by client', createdAt: '2026-05-02T16:40:00Z' },
      { id: 'al-01c', type: 'note', description: 'Call with Robert re: Q3 content expansion', createdAt: '2026-04-28T09:11:00Z' },
    ],
    files: [
      { id: 'f-01a', name: 'Service Agreement 2026.pdf', type: 'pdf', size: '2.3 MB', uploadedAt: '2026-03-01' },
      { id: 'f-01b', name: 'Brand Guidelines.pdf', type: 'pdf', size: '8.1 MB', uploadedAt: '2024-03-15' },
      { id: 'f-01c', name: 'Hole 7 Flyover.mp4', type: 'video', size: '248 MB', uploadedAt: '2026-04-20' },
      { id: 'f-01d', name: 'Pro Shop Spring Assets.zip', type: 'zip', size: '92 MB', uploadedAt: '2026-04-01' },
    ],
  },
  {
    id: 'acc-02',
    name: 'Dunes & Pines Golf Resort',
    location: { city: 'Myrtle Beach', state: 'SC' },
    contact: { name: 'Tara Whitfield', email: 't.whitfield@dunespines.com', phone: '(843) 555-0289' },
    contractStartDate: '2024-07-15',
    tier: 'Pro',
    status: 'active',
    mrr: 3997,
    healthScore: 88,
    notes: [
      { id: 'n-02a', author: 'Jake T.', body: 'Summer campaign brief received. Tourism focus — targeting destination golfers from Charlotte and Atlanta.', createdAt: '2026-05-08T11:30:00Z' },
      { id: 'n-02b', author: 'Sarah M.', body: 'Tara prefers Monday morning check-ins over email. Update contact cadence.', createdAt: '2026-04-14T09:00:00Z' },
    ],
    activityLog: [
      { id: 'al-02a', type: 'billing', description: 'Invoice #INV-0542 paid — $3,997', createdAt: '2026-05-03T08:00:00Z' },
      { id: 'al-02b', type: 'deliverable', description: 'May social calendar delivered', createdAt: '2026-05-01T12:00:00Z' },
    ],
    files: [
      { id: 'f-02a', name: 'Service Agreement 2024.pdf', type: 'pdf', size: '2.1 MB', uploadedAt: '2024-07-15' },
      { id: 'f-02b', name: 'Summer Campaign Brief.docx', type: 'doc', size: '1.2 MB', uploadedAt: '2026-05-08' },
      { id: 'f-02c', name: 'Course Photography 2025.zip', type: 'zip', size: '410 MB', uploadedAt: '2025-09-12' },
    ],
  },
  {
    id: 'acc-03',
    name: 'Lakecrest Country Club',
    location: { city: 'Naples', state: 'FL' },
    contact: { name: 'David Fontaine', email: 'd.fontaine@lakecrestcc.com', phone: '(239) 555-0377' },
    contractStartDate: '2023-11-01',
    tier: 'Pro',
    status: 'active',
    mrr: 3997,
    healthScore: 97,
    notes: [
      { id: 'n-03a', author: 'Jake T.', body: 'Longest-tenured Pro client. David is a strong referral source — 2 leads attributed to him this year.', createdAt: '2026-05-01T10:00:00Z' },
    ],
    activityLog: [
      { id: 'al-03a', type: 'billing', description: 'Invoice #INV-0543 paid — $3,997', createdAt: '2026-05-01T08:00:00Z' },
      { id: 'al-03b', type: 'deliverable', description: 'Q2 performance report delivered', createdAt: '2026-04-30T17:00:00Z' },
    ],
    files: [
      { id: 'f-03a', name: 'Master Service Agreement.pdf', type: 'pdf', size: '3.1 MB', uploadedAt: '2023-11-01' },
      { id: 'f-03b', name: 'Q2 Performance Report.pdf', type: 'pdf', size: '4.4 MB', uploadedAt: '2026-04-30' },
    ],
  },
  {
    id: 'acc-04',
    name: 'Ironwood Golf Course',
    location: { city: 'Scottsdale', state: 'AZ' },
    contact: { name: 'Marcus Webb', email: 'm.webb@ironwoodgolf.com', phone: '(480) 555-0418' },
    contractStartDate: '2025-01-15',
    tier: 'Growth',
    status: 'active',
    mrr: 1997,
    healthScore: 82,
    notes: [
      { id: 'n-04a', author: 'Sarah M.', body: 'Marcus asked about upgrading to Pro in Q4 once summer season ends and revenue picks back up.', createdAt: '2026-05-10T14:00:00Z' },
    ],
    activityLog: [
      { id: 'al-04a', type: 'billing', description: 'Invoice #INV-0544 paid — $1,997', createdAt: '2026-05-07T08:00:00Z' },
    ],
    files: [
      { id: 'f-04a', name: 'Service Agreement Jan 2025.pdf', type: 'pdf', size: '2.0 MB', uploadedAt: '2025-01-15' },
      { id: 'f-04b', name: 'Desert Course Photos.zip', type: 'zip', size: '185 MB', uploadedAt: '2025-10-20' },
    ],
  },
  {
    id: 'acc-05',
    name: 'Harborview Golf Links',
    location: { city: 'Newport Beach', state: 'CA' },
    contact: { name: 'Christine Park', email: 'c.park@harborviewlinks.com', phone: '(949) 555-0521' },
    contractStartDate: '2025-03-01',
    tier: 'Growth',
    status: 'active',
    mrr: 1997,
    healthScore: 79,
    notes: [
      { id: 'n-05a', author: 'Jake T.', body: 'Christine is very active on Instagram and wants more Reel-format content. Adjust May content mix.', createdAt: '2026-04-22T10:30:00Z' },
    ],
    activityLog: [
      { id: 'al-05a', type: 'billing', description: 'Invoice #INV-0545 paid — $1,997', createdAt: '2026-05-04T08:00:00Z' },
    ],
    files: [
      { id: 'f-05a', name: 'Service Agreement Mar 2025.pdf', type: 'pdf', size: '2.0 MB', uploadedAt: '2025-03-01' },
    ],
  },
  {
    id: 'acc-06',
    name: 'Whispering Oaks Golf Club',
    location: { city: 'Dallas', state: 'TX' },
    contact: { name: 'Brian Coldwell', email: 'b.coldwell@whisperingoaks.com', phone: '(214) 555-0633' },
    contractStartDate: '2024-09-01',
    tier: 'Growth',
    status: 'active',
    mrr: 1997,
    healthScore: 86,
    notes: [
      { id: 'n-06a', author: 'Sarah M.', body: 'Member appreciation event in June — request for dedicated social campaign around the tournament.', createdAt: '2026-05-06T09:15:00Z' },
    ],
    activityLog: [
      { id: 'al-06a', type: 'billing', description: 'Invoice #INV-0546 paid — $1,997', createdAt: '2026-05-06T08:00:00Z' },
    ],
    files: [
      { id: 'f-06a', name: 'Service Agreement Sep 2024.pdf', type: 'pdf', size: '2.0 MB', uploadedAt: '2024-09-01' },
      { id: 'f-06b', name: 'Club Tournament Brief.docx', type: 'doc', size: '890 KB', uploadedAt: '2026-05-06' },
    ],
  },
  {
    id: 'acc-07',
    name: 'Blue Ridge Golf Course',
    location: { city: 'Asheville', state: 'NC' },
    contact: { name: 'Patricia Sims', email: 'p.sims@blueridgegolf.com', phone: '(828) 555-0744' },
    contractStartDate: '2025-06-01',
    tier: 'Basic',
    status: 'active',
    mrr: 997,
    healthScore: 71,
    notes: [
      { id: 'n-07a', author: 'Jake T.', body: 'Patricia mentioned the fall foliage season is their biggest revenue window. Plan heavy content push Sept–Nov.', createdAt: '2026-05-03T11:00:00Z' },
    ],
    activityLog: [
      { id: 'al-07a', type: 'billing', description: 'Invoice #INV-0547 paid — $997', createdAt: '2026-05-08T08:00:00Z' },
    ],
    files: [
      { id: 'f-07a', name: 'Service Agreement Jun 2025.pdf', type: 'pdf', size: '1.8 MB', uploadedAt: '2025-06-01' },
    ],
  },
  {
    id: 'acc-08',
    name: 'Summit Pines Golf Club',
    location: { city: 'Denver', state: 'CO' },
    contact: { name: 'Greg Hollister', email: 'g.hollister@summitpines.com', phone: '(720) 555-0857' },
    contractStartDate: '2025-08-15',
    tier: 'Basic',
    status: 'active',
    mrr: 997,
    healthScore: 68,
    notes: [
      { id: 'n-08a', author: 'Sarah M.', body: 'Course recently completed a clubhouse renovation — great content opportunity for a before/after campaign.', createdAt: '2026-04-30T14:20:00Z' },
    ],
    activityLog: [
      { id: 'al-08a', type: 'billing', description: 'Invoice #INV-0548 paid — $997', createdAt: '2026-05-09T08:00:00Z' },
    ],
    files: [
      { id: 'f-08a', name: 'Service Agreement Aug 2025.pdf', type: 'pdf', size: '1.8 MB', uploadedAt: '2025-08-15' },
      { id: 'f-08b', name: 'Clubhouse Renovation Photos.zip', type: 'zip', size: '62 MB', uploadedAt: '2026-04-28' },
    ],
  },
  {
    id: 'acc-09',
    name: 'Eastport Golf Links',
    location: { city: 'Portland', state: 'ME' },
    contact: { name: 'Linda Gould', email: 'l.gould@eastportlinks.com', phone: '(207) 555-0961' },
    contractStartDate: '2026-04-01',
    tier: 'Basic',
    status: 'onboarding',
    mrr: 997,
    healthScore: 58,
    notes: [
      { id: 'n-09a', author: 'Jake T.', body: 'Week 6 of onboarding. Brand audit complete. Content calendar being built for June launch.', createdAt: '2026-05-14T10:00:00Z' },
    ],
    activityLog: [
      { id: 'al-09a', type: 'billing', description: 'Invoice #INV-0549 — $997 upcoming May 15', createdAt: '2026-05-01T08:00:00Z' },
      { id: 'al-09b', type: 'note', description: 'Onboarding call #2 completed — brand audit delivered', createdAt: '2026-04-15T14:00:00Z' },
    ],
    files: [
      { id: 'f-09a', name: 'Service Agreement Apr 2026.pdf', type: 'pdf', size: '1.8 MB', uploadedAt: '2026-04-01' },
      { id: 'f-09b', name: 'Brand Audit Report.pdf', type: 'pdf', size: '3.2 MB', uploadedAt: '2026-04-28' },
    ],
  },
  {
    id: 'acc-10',
    name: 'Coastal Dunes Golf Club',
    location: { city: 'Hilton Head', state: 'SC' },
    contact: { name: 'James Thornton', email: 'j.thornton@coastaldunes.com', phone: '(843) 555-1072' },
    contractStartDate: '2026-05-01',
    tier: 'Growth',
    status: 'onboarding',
    mrr: 1997,
    healthScore: 52,
    notes: [
      { id: 'n-10a', author: 'Sarah M.', body: 'Week 3 of onboarding. Kickoff call went very well. James sent brand assets — reviewing now.', createdAt: '2026-05-15T09:30:00Z' },
    ],
    activityLog: [
      { id: 'al-10a', type: 'note', description: 'Kickoff call completed', createdAt: '2026-05-02T10:00:00Z' },
      { id: 'al-10b', type: 'billing', description: 'Invoice #INV-0550 — $1,997 upcoming May 20', createdAt: '2026-05-01T08:00:00Z' },
    ],
    files: [
      { id: 'f-10a', name: 'Service Agreement May 2026.pdf', type: 'pdf', size: '2.0 MB', uploadedAt: '2026-05-01' },
      { id: 'f-10b', name: 'Brand Assets Drop.zip', type: 'zip', size: '128 MB', uploadedAt: '2026-05-10' },
    ],
  },
  {
    id: 'acc-11',
    name: 'Fairway Hollow Golf Course',
    location: { city: 'Charlotte', state: 'NC' },
    contact: { name: 'Michelle Drayton', email: 'm.drayton@fairwayhollow.com', phone: '(704) 555-1183' },
    contractStartDate: '2024-11-01',
    tier: 'Growth',
    status: 'at-risk',
    mrr: 1997,
    healthScore: 34,
    notes: [
      { id: 'n-11a', author: 'Jake T.', body: 'Michelle missed the April check-in call. Left voicemail. Engagement on deliverables has been low for 2 months.', createdAt: '2026-05-07T13:00:00Z' },
      { id: 'n-11b', author: 'Sarah M.', body: 'Flagged as at-risk. Health score dropped from 71 in March. Schedule a retention call ASAP.', createdAt: '2026-05-08T09:00:00Z' },
    ],
    activityLog: [
      { id: 'al-11a', type: 'billing', description: 'Invoice #INV-0551 overdue — $1,997 (due May 1)', createdAt: '2026-05-01T08:00:00Z' },
      { id: 'al-11b', type: 'note', description: 'Marked at-risk — low engagement, missed call', createdAt: '2026-05-08T09:00:00Z' },
    ],
    files: [
      { id: 'f-11a', name: 'Service Agreement Nov 2024.pdf', type: 'pdf', size: '2.0 MB', uploadedAt: '2024-11-01' },
    ],
  },
  {
    id: 'acc-12',
    name: 'Rolling Meadows Golf Course',
    location: { city: 'Columbus', state: 'OH' },
    contact: { name: 'Tom Beaumont', email: 't.beaumont@rollingmeadows.com', phone: '(614) 555-1294' },
    contractStartDate: '2024-06-01',
    tier: 'Pro',
    status: 'at-risk',
    mrr: 3997,
    healthScore: 41,
    notes: [
      { id: 'n-12a', author: 'Sarah M.', body: 'Tom raised concern that video content quality felt inconsistent with April delivery. Escalated internally.', createdAt: '2026-05-11T10:00:00Z' },
      { id: 'n-12b', author: 'Jake T.', body: 'Offered a complimentary video reshoot for the par-3 on hole 12. Tom agreed to hold off on cancellation decision.', createdAt: '2026-05-13T15:30:00Z' },
    ],
    activityLog: [
      { id: 'al-12a', type: 'billing', description: 'Invoice #INV-0552 overdue — $3,997 (due May 1)', createdAt: '2026-05-01T08:00:00Z' },
      { id: 'al-12b', type: 'note', description: 'Escalation: video quality complaint', createdAt: '2026-05-11T10:00:00Z' },
    ],
    files: [
      { id: 'f-12a', name: 'Service Agreement Jun 2024.pdf', type: 'pdf', size: '2.2 MB', uploadedAt: '2024-06-01' },
    ],
  },
  {
    id: 'acc-13',
    name: 'Cedar Ridge Golf Course',
    location: { city: 'Minneapolis', state: 'MN' },
    contact: { name: 'Paul Jensen', email: 'p.jensen@cedarridgegolf.com', phone: '(612) 555-1301' },
    contractStartDate: '2024-02-01',
    tier: 'Basic',
    status: 'churned',
    mrr: 0,
    healthScore: 0,
    notes: [
      { id: 'n-13a', author: 'Sarah M.', body: 'Paul cited budget cuts post-winter season. Churned February 2026 after 24 months. Left on good terms — possible return in fall.', createdAt: '2026-02-28T16:00:00Z' },
    ],
    activityLog: [
      { id: 'al-13a', type: 'billing', description: 'Account closed — final invoice settled', createdAt: '2026-02-28T08:00:00Z' },
    ],
    files: [
      { id: 'f-13a', name: 'Service Agreement Feb 2024.pdf', type: 'pdf', size: '1.8 MB', uploadedAt: '2024-02-01' },
    ],
  },
  {
    id: 'acc-14',
    name: 'Sunbelt Golf Club',
    location: { city: 'Phoenix', state: 'AZ' },
    contact: { name: 'Karen Espinoza', email: 'k.espinoza@sunbeltgc.com', phone: '(602) 555-1415' },
    contractStartDate: '2024-05-01',
    tier: 'Growth',
    status: 'churned',
    mrr: 0,
    healthScore: 0,
    notes: [
      { id: 'n-14a', author: 'Jake T.', body: 'Karen decided to bring marketing in-house. Churned April 2026. Offered exit package and Google review request.', createdAt: '2026-04-30T11:00:00Z' },
    ],
    activityLog: [
      { id: 'al-14a', type: 'billing', description: 'Account closed — contract ended April 30', createdAt: '2026-04-30T08:00:00Z' },
    ],
    files: [
      { id: 'f-14a', name: 'Service Agreement May 2024.pdf', type: 'pdf', size: '2.0 MB', uploadedAt: '2024-05-01' },
    ],
  },
]

// ─── LEADS ─────────────────────────────────────────────────────────────────

export const LEADS = [
  {
    id: 'lead-01',
    courseName: 'Magnolia Bend Golf Club',
    contactName: 'Steve Aldridge',
    email: 's.aldridge@magnoliabend.com',
    source: 'referral',
    stage: 'prospect',
    estimatedMRR: 1997,
    followUpDate: '2026-05-22',
    assignedTo: 'Sarah M.',
    notes: 'Referred by David Fontaine (Lakecrest CC). Course GM, receptive to intro call.',
    createdAt: '2026-05-10',
  },
  {
    id: 'lead-02',
    courseName: 'Sandtrap National GC',
    contactName: 'William Oakes',
    email: 'w.oakes@sandtrapnational.com',
    source: 'inbound',
    stage: 'prospect',
    estimatedMRR: 997,
    followUpDate: '2026-05-20',
    assignedTo: 'Jake T.',
    notes: 'Filled out the website contact form. Smaller 9-hole public course, looking for social media help.',
    createdAt: '2026-05-12',
  },
  {
    id: 'lead-03',
    courseName: 'Greenbriar Country Club',
    contactName: 'Anthony Russo',
    email: 'a.russo@greenbriarcc.com',
    source: 'cold-outreach',
    stage: 'contacted',
    estimatedMRR: 3997,
    followUpDate: '2026-05-19',
    assignedTo: 'Sarah M.',
    notes: 'Responded positively to LinkedIn outreach. Private club with 800 members. High potential Pro fit.',
    createdAt: '2026-05-02',
  },
  {
    id: 'lead-04',
    courseName: 'Pinehurst Village Golf',
    contactName: 'Nancy Strickland',
    email: 'n.strickland@pinehurstvillage.com',
    source: 'referral',
    stage: 'contacted',
    estimatedMRR: 1997,
    followUpDate: '2026-05-21',
    assignedTo: 'Jake T.',
    notes: 'Referred by Brian Coldwell (Whispering Oaks). Intro call scheduled for May 21.',
    createdAt: '2026-05-05',
  },
  {
    id: 'lead-05',
    courseName: 'Ridgemont Golf & Country Club',
    contactName: 'Derek Callahan',
    email: 'd.callahan@ridgemontgcc.com',
    source: 'event',
    stage: 'contacted',
    estimatedMRR: 3997,
    followUpDate: '2026-05-23',
    assignedTo: 'Sarah M.',
    notes: 'Met at the PGA Business Summit in Orlando. Very interested. Has a $4k/mo marketing budget.',
    createdAt: '2026-04-28',
  },
  {
    id: 'lead-06',
    courseName: 'Treetop Reserve Golf',
    contactName: 'Alicia Monroe',
    email: 'a.monroe@treetopreserve.com',
    source: 'inbound',
    stage: 'proposal',
    estimatedMRR: 1997,
    followUpDate: '2026-05-25',
    assignedTo: 'Jake T.',
    notes: 'Proposal sent May 14. Growth plan proposed. Alicia is comparing with one other agency.',
    createdAt: '2026-04-20',
  },
  {
    id: 'lead-07',
    courseName: 'Old Hickory Golf Links',
    contactName: 'Charles Vance',
    email: 'c.vance@oldhickorylinks.com',
    source: 'referral',
    stage: 'proposal',
    estimatedMRR: 3997,
    followUpDate: '2026-05-28',
    assignedTo: 'Sarah M.',
    notes: 'Pro plan proposal submitted May 10. Board review required. Decision expected by June 1.',
    createdAt: '2026-04-10',
  },
  {
    id: 'lead-08',
    courseName: 'Millbrook Golf Preserve',
    contactName: 'Rachel Huang',
    email: 'r.huang@millbrookgolf.com',
    source: 'cold-outreach',
    stage: 'won',
    estimatedMRR: 1997,
    followUpDate: null,
    assignedTo: 'Jake T.',
    notes: 'Closed May 1. Growth plan. Onboarding begins June 1. Already in pipeline for account creation.',
    createdAt: '2026-03-18',
  },
  {
    id: 'lead-09',
    courseName: 'Bayshore Golf & Tennis',
    contactName: 'Howard Pelletier',
    email: 'h.pelletier@bayshoregolf.com',
    source: 'inbound',
    stage: 'won',
    estimatedMRR: 997,
    followUpDate: null,
    assignedTo: 'Sarah M.',
    notes: 'Closed April 22. Basic plan. Now in onboarding pipeline.',
    createdAt: '2026-03-25',
  },
  {
    id: 'lead-10',
    courseName: 'Clearview Golf Club',
    contactName: 'Donna Fischer',
    email: 'd.fischer@clearviewgc.com',
    source: 'referral',
    stage: 'lost',
    estimatedMRR: 1997,
    followUpDate: null,
    assignedTo: 'Jake T.',
    notes: 'Decided to use internal staff. Budget reallocated to course improvements. Follow up in Q4.',
    createdAt: '2026-03-10',
  },
]

// ─── DELIVERABLES ──────────────────────────────────────────────────────────

const activeAccountIds = ['acc-01','acc-02','acc-03','acc-04','acc-05','acc-06','acc-07','acc-08','acc-09','acc-10']

export const DELIVERABLES = [
  // ── Pineridge Golf Club (acc-01) ─────────────────────────────────────────
  { id: 'd-001', accountId: 'acc-01', type: 'social_post', title: 'May Social Calendar — 12 Posts', status: 'delivered', dueDate: '2026-05-01', deliveredDate: '2026-05-01', month: '2026-05', assignedTo: 'Jake T.' },
  { id: 'd-002', accountId: 'acc-01', type: 'video', title: 'Hole 4 Flyover — Drone', status: 'in_progress', dueDate: '2026-05-20', deliveredDate: null, month: '2026-05', assignedTo: 'Sarah M.' },
  { id: 'd-003', accountId: 'acc-01', type: 'ad_creative', title: 'Pro Shop Summer Ad Set', status: 'planned', dueDate: '2026-05-28', deliveredDate: null, month: '2026-05', assignedTo: 'Jake T.' },
  { id: 'd-004', accountId: 'acc-01', type: 'email_campaign', title: 'Member Newsletter — May', status: 'approved', dueDate: '2026-05-10', deliveredDate: '2026-05-09', month: '2026-05', assignedTo: 'Jake T.' },
  { id: 'd-005', accountId: 'acc-01', type: 'social_post', title: 'Apr Social Calendar — 12 Posts', status: 'approved', dueDate: '2026-04-01', deliveredDate: '2026-04-01', month: '2026-04', assignedTo: 'Jake T.' },
  { id: 'd-006', accountId: 'acc-01', type: 'video', title: 'Hole 7 Flyover — Drone', status: 'approved', dueDate: '2026-04-15', deliveredDate: '2026-04-14', month: '2026-04', assignedTo: 'Sarah M.' },
  { id: 'd-007', accountId: 'acc-01', type: 'report', title: 'Q1 Performance Report', status: 'approved', dueDate: '2026-04-05', deliveredDate: '2026-04-04', month: '2026-04', assignedTo: 'Jake T.' },
  // ── Dunes & Pines (acc-02) ───────────────────────────────────────────────
  { id: 'd-010', accountId: 'acc-02', type: 'social_post', title: 'May Social Calendar — 10 Posts', status: 'delivered', dueDate: '2026-05-01', deliveredDate: '2026-05-01', month: '2026-05', assignedTo: 'Sarah M.' },
  { id: 'd-011', accountId: 'acc-02', type: 'video', title: 'Resort Promo — 60 Second', status: 'planned', dueDate: '2026-05-22', deliveredDate: null, month: '2026-05', assignedTo: 'Sarah M.' },
  { id: 'd-012', accountId: 'acc-02', type: 'ad_creative', title: 'Summer Stay & Play Ad Set', status: 'in_progress', dueDate: '2026-05-18', deliveredDate: null, month: '2026-05', assignedTo: 'Jake T.' },
  { id: 'd-013', accountId: 'acc-02', type: 'social_post', title: 'Apr Social Calendar — 10 Posts', status: 'approved', dueDate: '2026-04-01', deliveredDate: '2026-04-01', month: '2026-04', assignedTo: 'Sarah M.' },
  { id: 'd-014', accountId: 'acc-02', type: 'email_campaign', title: 'Summer Packages Email', status: 'approved', dueDate: '2026-04-20', deliveredDate: '2026-04-19', month: '2026-04', assignedTo: 'Jake T.' },
  // ── Lakecrest CC (acc-03) ────────────────────────────────────────────────
  { id: 'd-020', accountId: 'acc-03', type: 'social_post', title: 'May Social Calendar — 12 Posts', status: 'approved', dueDate: '2026-05-01', deliveredDate: '2026-05-01', month: '2026-05', assignedTo: 'Jake T.' },
  { id: 'd-021', accountId: 'acc-03', type: 'video', title: 'Club Intro Film — 2 Min', status: 'delivered', dueDate: '2026-05-15', deliveredDate: '2026-05-14', month: '2026-05', assignedTo: 'Sarah M.' },
  { id: 'd-022', accountId: 'acc-03', type: 'report', title: 'Q2 Performance Report', status: 'delivered', dueDate: '2026-05-05', deliveredDate: '2026-05-04', month: '2026-05', assignedTo: 'Jake T.' },
  { id: 'd-023', accountId: 'acc-03', type: 'ad_creative', title: 'Membership Drive Creative', status: 'planned', dueDate: '2026-05-25', deliveredDate: null, month: '2026-05', assignedTo: 'Jake T.' },
  { id: 'd-024', accountId: 'acc-03', type: 'social_post', title: 'Apr Social Calendar — 12 Posts', status: 'approved', dueDate: '2026-04-01', deliveredDate: '2026-04-01', month: '2026-04', assignedTo: 'Jake T.' },
  { id: 'd-025', accountId: 'acc-03', type: 'video', title: 'Hole 18 Signature — Drone', status: 'approved', dueDate: '2026-04-20', deliveredDate: '2026-04-19', month: '2026-04', assignedTo: 'Sarah M.' },
  // ── Ironwood (acc-04) ────────────────────────────────────────────────────
  { id: 'd-030', accountId: 'acc-04', type: 'social_post', title: 'May Social Calendar — 8 Posts', status: 'delivered', dueDate: '2026-05-01', deliveredDate: '2026-05-01', month: '2026-05', assignedTo: 'Jake T.' },
  { id: 'd-031', accountId: 'acc-04', type: 'email_campaign', title: 'Summer Rate Promo Email', status: 'in_progress', dueDate: '2026-05-20', deliveredDate: null, month: '2026-05', assignedTo: 'Sarah M.' },
  { id: 'd-032', accountId: 'acc-04', type: 'social_post', title: 'Apr Social Calendar — 8 Posts', status: 'approved', dueDate: '2026-04-01', deliveredDate: '2026-04-01', month: '2026-04', assignedTo: 'Jake T.' },
  // ── Harborview (acc-05) ──────────────────────────────────────────────────
  { id: 'd-040', accountId: 'acc-05', type: 'social_post', title: 'May Social Calendar — 8 Posts', status: 'in_progress', dueDate: '2026-05-03', deliveredDate: null, month: '2026-05', assignedTo: 'Jake T.' },
  { id: 'd-041', accountId: 'acc-05', type: 'video', title: 'Instagram Reels — 3 Pack', status: 'planned', dueDate: '2026-05-24', deliveredDate: null, month: '2026-05', assignedTo: 'Sarah M.' },
  { id: 'd-042', accountId: 'acc-05', type: 'social_post', title: 'Apr Social Calendar — 8 Posts', status: 'approved', dueDate: '2026-04-01', deliveredDate: '2026-04-01', month: '2026-04', assignedTo: 'Jake T.' },
  { id: 'd-043', accountId: 'acc-05', type: 'ad_creative', title: 'Spring Tee Time Ad Set', status: 'approved', dueDate: '2026-04-10', deliveredDate: '2026-04-09', month: '2026-04', assignedTo: 'Jake T.' },
  // ── Whispering Oaks (acc-06) ─────────────────────────────────────────────
  { id: 'd-050', accountId: 'acc-06', type: 'social_post', title: 'May Social Calendar — 8 Posts', status: 'delivered', dueDate: '2026-05-01', deliveredDate: '2026-05-01', month: '2026-05', assignedTo: 'Sarah M.' },
  { id: 'd-051', accountId: 'acc-06', type: 'email_campaign', title: 'Tournament Announcement Email', status: 'planned', dueDate: '2026-05-26', deliveredDate: null, month: '2026-05', assignedTo: 'Jake T.' },
  { id: 'd-052', accountId: 'acc-06', type: 'social_post', title: 'Apr Social Calendar — 8 Posts', status: 'approved', dueDate: '2026-04-01', deliveredDate: '2026-04-01', month: '2026-04', assignedTo: 'Sarah M.' },
  // ── Blue Ridge (acc-07) ──────────────────────────────────────────────────
  { id: 'd-060', accountId: 'acc-07', type: 'social_post', title: 'May Social Calendar — 6 Posts', status: 'delivered', dueDate: '2026-05-01', deliveredDate: '2026-05-01', month: '2026-05', assignedTo: 'Jake T.' },
  { id: 'd-061', accountId: 'acc-07', type: 'ad_creative', title: 'Spring Greens Fee Promo', status: 'planned', dueDate: '2026-05-22', deliveredDate: null, month: '2026-05', assignedTo: 'Sarah M.' },
  { id: 'd-062', accountId: 'acc-07', type: 'social_post', title: 'Apr Social Calendar — 6 Posts', status: 'approved', dueDate: '2026-04-01', deliveredDate: '2026-04-01', month: '2026-04', assignedTo: 'Jake T.' },
  // ── Summit Pines (acc-08) ────────────────────────────────────────────────
  { id: 'd-070', accountId: 'acc-08', type: 'social_post', title: 'May Social Calendar — 6 Posts', status: 'in_progress', dueDate: '2026-05-05', deliveredDate: null, month: '2026-05', assignedTo: 'Sarah M.' },
  { id: 'd-071', accountId: 'acc-08', type: 'video', title: 'Clubhouse Renovation Reel', status: 'planned', dueDate: '2026-05-30', deliveredDate: null, month: '2026-05', assignedTo: 'Sarah M.' },
  { id: 'd-072', accountId: 'acc-08', type: 'social_post', title: 'Apr Social Calendar — 6 Posts', status: 'approved', dueDate: '2026-04-01', deliveredDate: '2026-04-01', month: '2026-04', assignedTo: 'Sarah M.' },
  // ── Eastport Links (acc-09 – onboarding) ─────────────────────────────────
  { id: 'd-080', accountId: 'acc-09', type: 'report', title: 'Brand Audit Report', status: 'delivered', dueDate: '2026-04-28', deliveredDate: '2026-04-28', month: '2026-04', assignedTo: 'Jake T.' },
  { id: 'd-081', accountId: 'acc-09', type: 'social_post', title: 'Onboarding: June Content Plan Draft', status: 'planned', dueDate: '2026-05-28', deliveredDate: null, month: '2026-05', assignedTo: 'Jake T.' },
  // ── Coastal Dunes (acc-10 – onboarding) ──────────────────────────────────
  { id: 'd-090', accountId: 'acc-10', type: 'report', title: 'Kickoff Strategy Deck', status: 'in_progress', dueDate: '2026-05-22', deliveredDate: null, month: '2026-05', assignedTo: 'Sarah M.' },
  // ── Fairway Hollow (acc-11 – at-risk) ────────────────────────────────────
  { id: 'd-100', accountId: 'acc-11', type: 'social_post', title: 'May Social Calendar — 8 Posts', status: 'planned', dueDate: '2026-05-05', deliveredDate: null, month: '2026-05', assignedTo: 'Sarah M.' },
  { id: 'd-101', accountId: 'acc-11', type: 'social_post', title: 'Apr Social Calendar — 8 Posts', status: 'delivered', dueDate: '2026-04-01', deliveredDate: '2026-04-01', month: '2026-04', assignedTo: 'Sarah M.' },
  // ── Rolling Meadows (acc-12 – at-risk) ───────────────────────────────────
  { id: 'd-110', accountId: 'acc-12', type: 'social_post', title: 'May Social Calendar — 10 Posts', status: 'in_progress', dueDate: '2026-05-03', deliveredDate: null, month: '2026-05', assignedTo: 'Jake T.' },
  { id: 'd-111', accountId: 'acc-12', type: 'video', title: 'Par-3 Hole 12 — Reshoot', status: 'planned', dueDate: '2026-05-27', deliveredDate: null, month: '2026-05', assignedTo: 'Sarah M.' },
  { id: 'd-112', accountId: 'acc-12', type: 'social_post', title: 'Apr Social Calendar — 10 Posts', status: 'approved', dueDate: '2026-04-01', deliveredDate: '2026-04-01', month: '2026-04', assignedTo: 'Jake T.' },
  { id: 'd-113', accountId: 'acc-12', type: 'video', title: 'Hole 6 Aerial — Apr', status: 'delivered', dueDate: '2026-04-18', deliveredDate: '2026-04-20', month: '2026-04', assignedTo: 'Sarah M.' },
  // ── March historical for trend data ──────────────────────────────────────
  { id: 'd-200', accountId: 'acc-01', type: 'social_post', title: 'Mar Social Calendar', status: 'approved', dueDate: '2026-03-01', deliveredDate: '2026-03-01', month: '2026-03', assignedTo: 'Jake T.' },
  { id: 'd-201', accountId: 'acc-02', type: 'social_post', title: 'Mar Social Calendar', status: 'approved', dueDate: '2026-03-01', deliveredDate: '2026-03-01', month: '2026-03', assignedTo: 'Sarah M.' },
  { id: 'd-202', accountId: 'acc-03', type: 'social_post', title: 'Mar Social Calendar', status: 'approved', dueDate: '2026-03-01', deliveredDate: '2026-03-01', month: '2026-03', assignedTo: 'Jake T.' },
  { id: 'd-203', accountId: 'acc-04', type: 'social_post', title: 'Mar Social Calendar', status: 'approved', dueDate: '2026-03-01', deliveredDate: '2026-03-01', month: '2026-03', assignedTo: 'Jake T.' },
  { id: 'd-204', accountId: 'acc-05', type: 'social_post', title: 'Mar Social Calendar', status: 'approved', dueDate: '2026-03-01', deliveredDate: '2026-03-01', month: '2026-03', assignedTo: 'Jake T.' },
  { id: 'd-205', accountId: 'acc-06', type: 'social_post', title: 'Mar Social Calendar', status: 'approved', dueDate: '2026-03-01', deliveredDate: '2026-03-01', month: '2026-03', assignedTo: 'Sarah M.' },
  { id: 'd-206', accountId: 'acc-11', type: 'social_post', title: 'Mar Social Calendar', status: 'approved', dueDate: '2026-03-01', deliveredDate: '2026-03-01', month: '2026-03', assignedTo: 'Sarah M.' },
  { id: 'd-207', accountId: 'acc-12', type: 'social_post', title: 'Mar Social Calendar', status: 'approved', dueDate: '2026-03-01', deliveredDate: '2026-03-01', month: '2026-03', assignedTo: 'Jake T.' },
]

// ─── BILLING RECORDS ───────────────────────────────────────────────────────

export const BILLING_RECORDS = [
  // May 2026 current month
  { id: 'bill-01', accountId: 'acc-01', amount: 3997, status: 'paid',     dueDate: '2026-05-01', paidDate: '2026-05-05', invoiceNumber: 'INV-0541' },
  { id: 'bill-02', accountId: 'acc-02', amount: 3997, status: 'paid',     dueDate: '2026-05-01', paidDate: '2026-05-03', invoiceNumber: 'INV-0542' },
  { id: 'bill-03', accountId: 'acc-03', amount: 3997, status: 'paid',     dueDate: '2026-05-01', paidDate: '2026-05-01', invoiceNumber: 'INV-0543' },
  { id: 'bill-04', accountId: 'acc-04', amount: 1997, status: 'paid',     dueDate: '2026-05-01', paidDate: '2026-05-07', invoiceNumber: 'INV-0544' },
  { id: 'bill-05', accountId: 'acc-05', amount: 1997, status: 'paid',     dueDate: '2026-05-01', paidDate: '2026-05-04', invoiceNumber: 'INV-0545' },
  { id: 'bill-06', accountId: 'acc-06', amount: 1997, status: 'paid',     dueDate: '2026-05-01', paidDate: '2026-05-06', invoiceNumber: 'INV-0546' },
  { id: 'bill-07', accountId: 'acc-07', amount: 997,  status: 'paid',     dueDate: '2026-05-01', paidDate: '2026-05-08', invoiceNumber: 'INV-0547' },
  { id: 'bill-08', accountId: 'acc-08', amount: 997,  status: 'paid',     dueDate: '2026-05-01', paidDate: '2026-05-09', invoiceNumber: 'INV-0548' },
  { id: 'bill-09', accountId: 'acc-09', amount: 997,  status: 'upcoming', dueDate: '2026-05-15', paidDate: null,         invoiceNumber: 'INV-0549' },
  { id: 'bill-10', accountId: 'acc-10', amount: 1997, status: 'upcoming', dueDate: '2026-05-20', paidDate: null,         invoiceNumber: 'INV-0550' },
  { id: 'bill-11', accountId: 'acc-11', amount: 1997, status: 'overdue',  dueDate: '2026-05-01', paidDate: null,         invoiceNumber: 'INV-0551' },
  { id: 'bill-12', accountId: 'acc-12', amount: 3997, status: 'overdue',  dueDate: '2026-05-01', paidDate: null,         invoiceNumber: 'INV-0552' },
  // April 2026
  { id: 'bill-13', accountId: 'acc-01', amount: 3997, status: 'paid', dueDate: '2026-04-01', paidDate: '2026-04-02', invoiceNumber: 'INV-0529' },
  { id: 'bill-14', accountId: 'acc-02', amount: 3997, status: 'paid', dueDate: '2026-04-01', paidDate: '2026-04-01', invoiceNumber: 'INV-0530' },
  { id: 'bill-15', accountId: 'acc-03', amount: 3997, status: 'paid', dueDate: '2026-04-01', paidDate: '2026-04-01', invoiceNumber: 'INV-0531' },
  { id: 'bill-16', accountId: 'acc-04', amount: 1997, status: 'paid', dueDate: '2026-04-01', paidDate: '2026-04-04', invoiceNumber: 'INV-0532' },
  { id: 'bill-17', accountId: 'acc-05', amount: 1997, status: 'paid', dueDate: '2026-04-01', paidDate: '2026-04-03', invoiceNumber: 'INV-0533' },
  { id: 'bill-18', accountId: 'acc-06', amount: 1997, status: 'paid', dueDate: '2026-04-01', paidDate: '2026-04-05', invoiceNumber: 'INV-0534' },
  { id: 'bill-19', accountId: 'acc-07', amount: 997,  status: 'paid', dueDate: '2026-04-01', paidDate: '2026-04-06', invoiceNumber: 'INV-0535' },
  { id: 'bill-20', accountId: 'acc-08', amount: 997,  status: 'paid', dueDate: '2026-04-01', paidDate: '2026-04-07', invoiceNumber: 'INV-0536' },
  { id: 'bill-21', accountId: 'acc-11', amount: 1997, status: 'paid', dueDate: '2026-04-01', paidDate: '2026-04-08', invoiceNumber: 'INV-0537' },
  { id: 'bill-22', accountId: 'acc-12', amount: 3997, status: 'paid', dueDate: '2026-04-01', paidDate: '2026-04-03', invoiceNumber: 'INV-0538' },
  { id: 'bill-23', accountId: 'acc-14', amount: 1997, status: 'paid', dueDate: '2026-04-01', paidDate: '2026-04-02', invoiceNumber: 'INV-0539' },
]

// ─── MRR TREND DATA (12 months) ─────────────────────────────────────────────

export const MRR_TREND = [
  { month: 'Jun \'25', mrr: 19954, accounts: 8 },
  { month: 'Jul \'25', mrr: 21951, accounts: 9 },
  { month: 'Aug \'25', mrr: 21951, accounts: 9 },
  { month: 'Sep \'25', mrr: 23948, accounts: 10 },
  { month: 'Oct \'25', mrr: 23948, accounts: 10 },
  { month: 'Nov \'25', mrr: 25945, accounts: 11 },
  { month: 'Dec \'25', mrr: 25945, accounts: 11 },
  { month: 'Jan \'26', mrr: 27942, accounts: 12 },
  { month: 'Feb \'26', mrr: 26945, accounts: 11 },
  { month: 'Mar \'26', mrr: 26945, accounts: 11 },
  { month: 'Apr \'26', mrr: 28942, accounts: 12 },
  { month: 'May \'26', mrr: 28954, accounts: 12 },
]

// ─── ENGAGEMENT DATA (per account, 6 months) ────────────────────────────────

export const ENGAGEMENT_DATA = {
  'acc-01': [
    { month: 'Dec', reach: 4200, engagement: 380, clicks: 142 },
    { month: 'Jan', reach: 4800, engagement: 421, clicks: 168 },
    { month: 'Feb', reach: 5100, engagement: 490, clicks: 201 },
    { month: 'Mar', reach: 5600, engagement: 534, clicks: 220 },
    { month: 'Apr', reach: 6200, engagement: 612, clicks: 288 },
    { month: 'May', reach: 6800, engagement: 671, clicks: 310 },
  ],
  'acc-02': [
    { month: 'Dec', reach: 3800, engagement: 310, clicks: 98 },
    { month: 'Jan', reach: 4100, engagement: 340, clicks: 120 },
    { month: 'Feb', reach: 4400, engagement: 380, clicks: 141 },
    { month: 'Mar', reach: 4900, engagement: 420, clicks: 165 },
    { month: 'Apr', reach: 5200, engagement: 462, clicks: 189 },
    { month: 'May', reach: 5600, engagement: 501, clicks: 210 },
  ],
  'acc-03': [
    { month: 'Dec', reach: 5100, engagement: 510, clicks: 199 },
    { month: 'Jan', reach: 5400, engagement: 540, clicks: 211 },
    { month: 'Feb', reach: 5700, engagement: 580, clicks: 228 },
    { month: 'Mar', reach: 6100, engagement: 620, clicks: 248 },
    { month: 'Apr', reach: 6500, engagement: 665, clicks: 271 },
    { month: 'May', reach: 6900, engagement: 701, clicks: 295 },
  ],
}

// ─── HELPERS ────────────────────────────────────────────────────────────────

export const TIER_MRR = { Basic: 997, Growth: 1997, Pro: 3997 }

export const getAccountById = (id) => ACCOUNTS.find(a => a.id === id)

export const getDeliverablesForAccount = (accountId) =>
  DELIVERABLES.filter(d => d.accountId === accountId)

export const getBillingForAccount = (accountId) =>
  BILLING_RECORDS.filter(b => b.accountId === accountId)

export const getActiveMRR = () =>
  ACCOUNTS
    .filter(a => a.status !== 'churned')
    .reduce((sum, a) => sum + a.mrr, 0)

export const getPipelineValue = () =>
  LEADS
    .filter(l => !['won','lost'].includes(l.stage))
    .reduce((sum, l) => sum + l.estimatedMRR, 0)
