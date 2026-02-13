// ── Activity types & mock data ──────────────────────────────

export type ActivityType = 'note' | 'email_sent' | 'email_received' | 'sms_sent' | 'sms_received' | 'call' | 'status_change' | 'created';

export interface Activity {
  id: string;
  type: ActivityType;
  timestamp: string;           // e.g. "Oct 24, 2025 09:35 AM"
  agent?: string;              // who performed it (omit for inbound)
  content: string;
  // Email-specific
  subject?: string;
  to?: string;
  from?: string;
  threadId?: string;           // groups emails into a thread
  // Status change specific
  fromStatus?: string;
  toStatus?: string;
}

// ── Thread email type (full representation for thread view) ─
export interface ThreadEmail {
  id: string;
  direction: 'sent' | 'received';
  from: string;
  fromEmail: string;
  to: string;
  toEmail: string;
  timestamp: string;
  content: string;
}

export interface EmailThread {
  threadId: string;
  subject: string;
  participants: { name: string; email: string }[];
  emails: ThreadEmail[];
}

// ── Mock email threads ─────────────────────────────────────
// Keyed by threadId. Emails in chronological order (oldest → newest).

export const MOCK_EMAIL_THREADS: Record<string, EmailThread> = {
  'thread-001-a': {
    threadId: 'thread-001-a',
    subject: 'Charter Quote — SFO to Moscone Center (45 pax)',
    participants: [
      { name: 'John Doe', email: 'john@charterflow.com' },
      { name: 'Sarah Miller', email: 'sarah.m@corporate.com' },
    ],
    emails: [
      {
        id: 'te-001-1',
        direction: 'received',
        from: 'Sarah Miller',
        fromEmail: 'sarah.m@corporate.com',
        to: 'John Doe',
        toEmail: 'john@charterflow.com',
        timestamp: 'Oct 24, 2025 09:32 AM',
        content: 'Hi,\n\nI submitted a charter request through your website earlier today. We need transportation for 45 passengers from SFO Airport to Moscone Center on November 12th.\n\nThis is for our annual board retreat. We\'d need pickup at 8 AM and return around 6 PM. Please send us a quote when you get a chance.\n\nThanks,\nSarah Miller\nCorporate Events Manager',
      },
      {
        id: 'te-001-2',
        direction: 'sent',
        from: 'John Doe',
        fromEmail: 'john@charterflow.com',
        to: 'Sarah Miller',
        toEmail: 'sarah.m@corporate.com',
        timestamp: 'Oct 24, 2025 01:45 PM',
        content: 'Hi Sarah,\n\nFollowing up on your charter request. I\'ve attached a preliminary quote for 45 passengers on Nov 12.\n\nWe\'d be using a luxury 56-seat motor coach with WiFi, power outlets, and a restroom. The route from SFO to Moscone is about 25 minutes without traffic, but we build in a 45-minute buffer for the morning pickup.\n\nHere\'s what\'s included:\n• Round-trip charter (8 AM pickup, 6 PM return)\n• Professional uniformed driver\n• On-board WiFi and charging\n• 2-hour complimentary wait time at Moscone\n\nPlease let me know if you have any questions or need adjustments.\n\nBest,\nJohn Doe\nCharterFlow',
      },
      {
        id: 'te-001-3',
        direction: 'received',
        from: 'Sarah Miller',
        fromEmail: 'sarah.m@corporate.com',
        to: 'John Doe',
        toEmail: 'john@charterflow.com',
        timestamp: 'Oct 24, 2025 03:20 PM',
        content: 'John,\n\nThanks for the quick turnaround! The quote looks reasonable. A couple of questions:\n\n1. Can we add a stop at the Marriott on 4th Street to pick up 8 additional passengers? They\'re flying in the night before.\n2. Is there a discount if we book a return charter for the following week as well?\n3. Do you handle corporate billing / PO numbers?\n\nLooking forward to your response.\n\nSarah',
      },
    ],
  },

  'thread-002-a': {
    threadId: 'thread-002-a',
    subject: 'Charter Inquiry — Tech Startup Weekend',
    participants: [
      { name: 'John Doe', email: 'john@charterflow.com' },
      { name: 'David Chen', email: 'd.chen@techstart.io' },
    ],
    emails: [
      {
        id: 'te-002-1',
        direction: 'sent',
        from: 'John Doe',
        fromEmail: 'john@charterflow.com',
        to: 'David Chen',
        toEmail: 'd.chen@techstart.io',
        timestamp: 'Oct 24, 2025 10:30 AM',
        content: 'Hi David,\n\nI received your referral from Maria Santos regarding charter transportation for your team retreat. We\'d love to help!\n\nCould you share some details about the trip?\n• Number of passengers\n• Pickup/drop-off locations\n• Dates and times\n• Any special requirements (WiFi, luggage space, etc.)\n\nOnce I have those details, I\'ll put together a custom quote for you.\n\nBest,\nJohn Doe\nCharterFlow',
      },
      {
        id: 'te-002-2',
        direction: 'received',
        from: 'David Chen',
        fromEmail: 'd.chen@techstart.io',
        to: 'John Doe',
        toEmail: 'john@charterflow.com',
        timestamp: 'Oct 24, 2025 11:00 AM',
        content: 'Thanks for reaching out! Yes, we need transportation for our entire team. WiFi on the bus is a must. Can you do 3 coaches? Budget is around $15k for the whole trip.\n\nDetails:\n• 120 employees\n• Palo Alto → Lake Tahoe\n• Dec 5-7 (3 days)\n• WiFi is critical — our engineers will be working on the ride up\n• Luggage space for ski gear\n\nMaria spoke highly of your service!\n\nDavid',
      },
    ],
  },

  'thread-002-b': {
    threadId: 'thread-002-b',
    subject: 'Revised Quote — Palo Alto to Lake Tahoe (120 pax, 3 days)',
    participants: [
      { name: 'John Doe', email: 'john@charterflow.com' },
      { name: 'David Chen', email: 'd.chen@techstart.io' },
    ],
    emails: [
      {
        id: 'te-002-3',
        direction: 'sent',
        from: 'John Doe',
        fromEmail: 'john@charterflow.com',
        to: 'David Chen',
        toEmail: 'd.chen@techstart.io',
        timestamp: 'Oct 24, 2025 04:15 PM',
        content: 'David,\n\nHere\'s the updated quote reflecting the 3 motor coaches for your team retreat Dec 5-7. Includes hotel parking and driver accommodations.\n\nPackage breakdown:\n• 3× Luxury 56-seat motor coaches\n• Enterprise WiFi on all coaches\n• Extra luggage bays for ski equipment\n• Driver hotel accommodations (2 nights)\n• On-site standby for the full 3 days\n\nTotal: $14,800 (within your budget!)\n\nLet me know if you\'d like to proceed or if you have any questions.\n\nBest,\nJohn',
      },
      {
        id: 'te-002-4',
        direction: 'received',
        from: 'David Chen',
        fromEmail: 'd.chen@techstart.io',
        to: 'John Doe',
        toEmail: 'john@charterflow.com',
        timestamp: 'Oct 24, 2025 05:30 PM',
        content: 'John,\n\nThis looks great — right on budget! A few things:\n\n1. Can we get one coach departing 30 min earlier for the exec team?\n2. Is there a cancellation policy in case of weather?\n3. Can you send the contract to our finance team directly? CC: finance@techstart.io\n\nWe\'re leaning toward confirming by end of week.\n\nDavid',
      },
    ],
  },

  'thread-003-a': {
    threadId: 'thread-003-a',
    subject: 'Wedding Charter Quote — Grand Hotel to Botanical Gardens',
    participants: [
      { name: 'John Doe', email: 'john@charterflow.com' },
      { name: 'Emily Johnson', email: 'wedding@planning.com' },
    ],
    emails: [
      {
        id: 'te-003-1',
        direction: 'received',
        from: 'Emily Johnson',
        fromEmail: 'wedding@planning.com',
        to: 'John Doe',
        toEmail: 'john@charterflow.com',
        timestamp: 'Oct 23, 2025 05:00 PM',
        content: 'Hi John,\n\nI just got off the phone with your team about wedding transportation. As discussed, here are the key details:\n\n• Date: June 15\n• Ceremony: 3:00 PM at Botanical Gardens\n• Reception: 5:30 PM same location\n• Guest count: ~200\n• Pickup: Grand Hotel lobby\n• The bride specifically wants a white or cream colored bus\n• Floral arrangements would be a huge plus\n\nThis is a premium wedding — quality and punctuality are everything. Happy to pay for the best.\n\nThank you!\nEmily Johnson\nJohnson Wedding Planning',
      },
      {
        id: 'te-003-2',
        direction: 'sent',
        from: 'John Doe',
        fromEmail: 'john@charterflow.com',
        to: 'Emily Johnson',
        toEmail: 'wedding@planning.com',
        timestamp: 'Oct 23, 2025 03:00 PM',
        content: 'Emily,\n\nAttached is the quote for 200 guests on June 15. We\'ve included a decorated 56-passenger luxury coach with a floral arrangement option.\n\nProposed setup:\n• 4× Premium coaches (50 seats each, white exterior)\n• Custom floral arrangements on each coach (coordinated with your florist)\n• Red carpet boarding at Grand Hotel\n• Champagne toast option available\n• Dedicated coordinator on-site\n\nTimeline:\n• 1:30 PM — Coaches arrive at Grand Hotel\n• 2:00 PM — Boarding begins\n• 2:30 PM — Depart for Botanical Gardens\n• 2:45 PM — Arrive (15 min buffer)\n• 11:30 PM — Return to Grand Hotel\n\nPlease review and let me know if you\'d like to schedule a walkthrough.\n\nBest,\nJohn',
      },
      {
        id: 'te-003-3',
        direction: 'received',
        from: 'Emily Johnson',
        fromEmail: 'wedding@planning.com',
        to: 'John Doe',
        toEmail: 'john@charterflow.com',
        timestamp: 'Oct 24, 2025 10:15 AM',
        content: 'John,\n\nThis looks beautiful! The bride is thrilled about the floral arrangements. Two things:\n\n1. We need to add a separate shuttle for about 50 guests coming from a different hotel (The Ritz on Park Ave). Can you add that to the quote?\n\n2. Can we do a trial run 2 weeks before the wedding? The bride\'s mother is... particular.\n\nAlso, is your coordinator experienced with wedding events? Would love to connect them with our day-of planner.\n\nThanks!\nEmily',
      },
    ],
  },

  'thread-004-a': {
    threadId: 'thread-004-a',
    subject: 'Booking Confirmation — Campus Stadium to Away Game Field',
    participants: [
      { name: 'John Doe', email: 'john@charterflow.com' },
      { name: 'Michael Ross', email: 'coach.mike@university.edu' },
    ],
    emails: [
      {
        id: 'te-004-1',
        direction: 'sent',
        from: 'John Doe',
        fromEmail: 'john@charterflow.com',
        to: 'Michael Ross',
        toEmail: 'coach.mike@university.edu',
        timestamp: 'Oct 23, 2025 01:40 PM',
        content: 'Coach Mike,\n\nGreat speaking with you! As discussed, here\'s the quote for the Nov 18 away game:\n\n• 55-seat luxury motor coach\n• Extra luggage compartments for equipment bags\n• Departure: 6:00 AM from Campus Stadium\n• Return pickup: 8:30 PM from Away Game Field\n• Onboard coolers for team hydration\n\nI\'ve attached the contract for e-signature. Once signed and the deposit is received, we\'ll lock in Bus #47 and Driver Tom R. for your trip.\n\nGo team! 🏈\n\nJohn',
      },
      {
        id: 'te-004-2',
        direction: 'sent',
        from: 'John Doe',
        fromEmail: 'john@charterflow.com',
        to: 'Michael Ross',
        toEmail: 'coach.mike@university.edu',
        timestamp: 'Oct 23, 2025 02:30 PM',
        content: 'Coach Mike,\n\nYour booking is confirmed for Nov 18! Here are the final details:\n\n✅ Bus #47 (55-seater, luxury)\n✅ Driver: Tom R. (10+ years experience)\n✅ Arrival at Campus Stadium: 5:30 AM\n✅ Departure: 6:00 AM sharp\n✅ Return pickup: 8:30 PM at Away Game Field\n\nTom will meet you at the main entrance. He\'ll have the luggage bays open and ready for equipment bags.\n\nIf you need anything before the trip, don\'t hesitate to reach out. Good luck at the game!\n\nBest,\nJohn Doe\nCharterFlow',
      },
    ],
  },

  'thread-005-a': {
    threadId: 'thread-005-a',
    subject: 'Multi-Day Charter Quote — LA to Las Vegas (28 pax)',
    participants: [
      { name: 'John Doe', email: 'john@charterflow.com' },
      { name: 'Jessica Lee', email: 'jess@travelgroup.com' },
    ],
    emails: [
      {
        id: 'te-005-1',
        direction: 'sent',
        from: 'John Doe',
        fromEmail: 'john@charterflow.com',
        to: 'Jessica Lee',
        toEmail: 'jess@travelgroup.com',
        timestamp: 'Oct 22, 2025 02:00 PM',
        content: 'Jessica,\n\nHere\'s the quote for your 5-day LA to Vegas trip. Includes hotel parking for the coach and driver accommodations for 4 nights.\n\nPackage details:\n• 28-passenger luxury mini coach\n• LA → Las Vegas (approx. 4.5 hr drive)\n• 5-day charter: Jan 10-14\n• Driver hotel accommodations (4 nights)\n• On-call availability throughout the stay\n• One scenic rest stop en route (Baker, CA)\n\nTotal quote: $8,400\n\nLet me know if you have any questions or would like to adjust the itinerary.\n\nBest,\nJohn',
      },
      {
        id: 'te-005-2',
        direction: 'received',
        from: 'Jessica Lee',
        fromEmail: 'jess@travelgroup.com',
        to: 'John Doe',
        toEmail: 'john@charterflow.com',
        timestamp: 'Oct 23, 2025 09:30 AM',
        content: 'Hi John,\n\nThanks for the quote but we\'ve decided to go with a local operator. The pricing was a bit high for our group size. We\'ll keep you in mind for larger groups!\n\nAppreciate your time.\n\nBest,\nJessica Lee\nTravel Group Co.',
      },
    ],
  },

  'thread-007-a': {
    threadId: 'thread-007-a',
    subject: 'Field Trip Charter Quote — Lincoln High to State Capitol',
    participants: [
      { name: 'John Doe', email: 'john@charterflow.com' },
      { name: 'Amanda Torres', email: 'amanda.t@schooldistrict.org' },
    ],
    emails: [
      {
        id: 'te-007-1',
        direction: 'sent',
        from: 'John Doe',
        fromEmail: 'john@charterflow.com',
        to: 'Amanda Torres',
        toEmail: 'amanda.t@schooldistrict.org',
        timestamp: 'Oct 21, 2025 11:00 AM',
        content: 'Amanda,\n\nAttached is the quote for 65 students + chaperones for the March 5 field trip. Includes safety certifications and insurance documentation required by the school district.\n\nTrip details:\n• 2× 40-seat school-spec motor coaches\n• All safety certifications included\n• Background-checked drivers (documentation attached)\n• Departure: 6:30 AM from Lincoln High\n• Arrive State Capitol: ~8:00 AM\n• Return departure: 5:00 PM\n• Arrive Lincoln High: ~7:00 PM\n\nAll drivers are DOT-certified and carry the specific insurance coverage your district requires. I\'ve attached the compliance paperwork for your transportation coordinator to review.\n\nPlease let me know if you need anything else!\n\nBest,\nJohn Doe\nCharterFlow',
      },
      {
        id: 'te-007-2',
        direction: 'received',
        from: 'Amanda Torres',
        fromEmail: 'amanda.t@schooldistrict.org',
        to: 'John Doe',
        toEmail: 'john@charterflow.com',
        timestamp: 'Oct 22, 2025 09:15 AM',
        content: 'John,\n\nThank you for the thorough documentation — our transportation coordinator was impressed! We have a few follow-up items:\n\n1. Can we add a 3rd bus? We might have up to 90 students if the 8th grade joins.\n2. The district requires a 48-hour cancellation policy due to weather. Is that possible?\n3. Can we schedule a safety briefing with the drivers before the trip?\n\nAlso, do you offer any education discounts for repeat bookings? We do about 6 field trips per year.\n\nThanks,\nAmanda Torres\nTransportation Coordinator\nLincoln High School',
      },
    ],
  },
};

// ── Mock activities per lead ────────────────────────────────
// Keyed by lead id. Ordered newest → oldest.

export const MOCK_ACTIVITIES: Record<string, Activity[]> = {
  'LEAD-001': [
    {
      id: 'a001-5',
      type: 'note',
      timestamp: 'Oct 24, 2025 02:10 PM',
      agent: 'John Doe',
      content: 'Left voicemail. Sarah was in a meeting. Her assistant confirmed the trip is for a board retreat. Will try again at 4 PM.',
    },
    {
      id: 'a001-4',
      type: 'email_sent',
      timestamp: 'Oct 24, 2025 01:45 PM',
      agent: 'John Doe',
      subject: 'Charter Quote — SFO to Moscone Center (45 pax)',
      to: 'sarah.m@corporate.com',
      content: 'Hi Sarah, following up on your charter request. I\'ve attached a preliminary quote for 45 passengers on Nov 12. Please let me know if you have any questions.',
      threadId: 'thread-001-a',
    },
    {
      id: 'a001-3',
      type: 'call',
      timestamp: 'Oct 24, 2025 11:20 AM',
      agent: 'John Doe',
      content: 'Attempted first contact call — no answer. Left voicemail introducing CharterFlow and referencing the web form submission.',
    },
    {
      id: 'a001-2',
      type: 'note',
      timestamp: 'Oct 24, 2025 09:45 AM',
      agent: 'System',
      content: 'Lead auto-assigned to John Doe based on territory rules (West Coast, Corporate segment).',
    },
    {
      id: 'a001-1',
      type: 'created',
      timestamp: 'Oct 24, 2025 09:30 AM',
      content: 'Lead created via web form submission. Source: corporate.com/charter-request',
    },
  ],

  'LEAD-002': [
    {
      id: 'a002-7',
      type: 'sms_sent',
      timestamp: 'Oct 24, 2025 04:30 PM',
      agent: 'John Doe',
      content: 'Hi David, just sent over the revised quote for the Tahoe trip. Let me know if the pricing works for your team. — John, CharterFlow',
    },
    {
      id: 'a002-6',
      type: 'email_sent',
      timestamp: 'Oct 24, 2025 04:15 PM',
      agent: 'John Doe',
      subject: 'Revised Quote — Palo Alto to Lake Tahoe (120 pax, 3 days)',
      to: 'd.chen@techstart.io',
      content: 'David, here\'s the updated quote reflecting the 3 motor coaches for your team retreat Dec 5-7. Includes hotel parking and driver accommodations.',
      threadId: 'thread-002-b',
    },
    {
      id: 'a002-5',
      type: 'status_change',
      timestamp: 'Oct 24, 2025 04:10 PM',
      agent: 'John Doe',
      content: 'Status updated',
      fromStatus: 'Open',
      toStatus: 'Negotiate/Review',
    },
    {
      id: 'a002-4',
      type: 'note',
      timestamp: 'Oct 24, 2025 02:00 PM',
      agent: 'John Doe',
      content: 'Called David. Great conversation — 120 employees, annual retreat. They used a competitor last year but were unhappy with driver quality. Needs 3 coaches with WiFi. Budget ~$15k. Sending quote today.',
    },
    {
      id: 'a002-3',
      type: 'email_received',
      timestamp: 'Oct 24, 2025 11:00 AM',
      from: 'd.chen@techstart.io',
      subject: 'Re: Charter Inquiry — Tech Startup Weekend',
      content: 'Thanks for reaching out! Yes, we need transportation for our entire team. WiFi on the bus is a must. Can you do 3 coaches? Budget is around $15k for the whole trip.',
      threadId: 'thread-002-a',
    },
    {
      id: 'a002-2',
      type: 'note',
      timestamp: 'Oct 24, 2025 10:20 AM',
      agent: 'System',
      content: 'Lead referred by Maria Santos (Account #A-4421). Referral bonus applied.',
    },
    {
      id: 'a002-1',
      type: 'created',
      timestamp: 'Oct 24, 2025 10:15 AM',
      content: 'Lead created via referral from existing client Maria Santos.',
    },
  ],

  'LEAD-003': [
    {
      id: 'a003-8',
      type: 'sms_received',
      timestamp: 'Oct 24, 2025 03:20 PM',
      from: '+1 (555) 456-7890',
      content: 'Hi! Can we also add a separate shuttle from the hotel to the reception venue? That would be about 50 extra guests.',
    },
    {
      id: 'a003-7',
      type: 'status_change',
      timestamp: 'Oct 23, 2025 06:00 PM',
      agent: 'John Doe',
      content: 'Status updated',
      fromStatus: 'Quoted - In Response',
      toStatus: 'Awaiting Details',
    },
    {
      id: 'a003-6',
      type: 'note',
      timestamp: 'Oct 23, 2025 05:55 PM',
      agent: 'John Doe',
      content: 'Emily wants to add a separate shuttle for 50 guests. Need to revise quote with a second vehicle. Moving to Follow Up until we get the final headcount.',
    },
    {
      id: 'a003-5',
      type: 'email_sent',
      timestamp: 'Oct 23, 2025 03:00 PM',
      agent: 'John Doe',
      subject: 'Wedding Charter Quote — Grand Hotel to Botanical Gardens',
      to: 'wedding@planning.com',
      content: 'Emily, attached is the quote for 200 guests on June 15. We\'ve included a decorated 56-passenger luxury coach with a floral arrangement option.',
      threadId: 'thread-003-a',
    },
    {
      id: 'a003-4',
      type: 'status_change',
      timestamp: 'Oct 23, 2025 02:55 PM',
      agent: 'John Doe',
      content: 'Status updated',
      fromStatus: 'Open',
      toStatus: 'Quoted - In Response',
    },
    {
      id: 'a003-3',
      type: 'call',
      timestamp: 'Oct 23, 2025 05:15 PM',
      agent: 'John Doe',
      content: 'Spoke with Emily for 20 mins. Wedding on June 15 at Botanical Gardens. 200 guests, needs luxury coaches with flower decorations. Very specific about timing — ceremony at 3 PM, reception at 5:30 PM. Willing to pay premium for quality.',
    },
    {
      id: 'a003-2',
      type: 'note',
      timestamp: 'Oct 23, 2025 04:50 PM',
      agent: 'System',
      content: 'Lead auto-assigned to John Doe. High priority: Wedding, 200+ pax, premium segment.',
    },
    {
      id: 'a003-1',
      type: 'created',
      timestamp: 'Oct 23, 2025 04:45 PM',
      content: 'Lead created via phone inquiry. Caller: Emily Johnson, wedding planner.',
    },
  ],

  'LEAD-004': [
    {
      id: 'a004-6',
      type: 'status_change',
      timestamp: 'Oct 23, 2025 03:00 PM',
      agent: 'John Doe',
      content: 'Status updated',
      fromStatus: 'Quoted - In Response',
      toStatus: 'Contracted/Invoiced',
    },
    {
      id: 'a004-5',
      type: 'note',
      timestamp: 'Oct 23, 2025 02:55 PM',
      agent: 'John Doe',
      content: 'Booking confirmed! Coach Mike signed the contract and sent the deposit. Assigned Coach Bus #47 (55-seater). Driver: Tom R. Departure confirmed 6 AM from Campus Stadium.',
    },
    {
      id: 'a004-4',
      type: 'email_sent',
      timestamp: 'Oct 23, 2025 02:30 PM',
      agent: 'John Doe',
      subject: 'Booking Confirmation — Campus Stadium to Away Game Field',
      to: 'coach.mike@university.edu',
      content: 'Coach Mike, your booking is confirmed for Nov 18. Bus #47 will arrive at Campus Stadium at 5:30 AM for a 6:00 AM departure. Return pickup at 8:30 PM.',
      threadId: 'thread-004-a',
    },
    {
      id: 'a004-3',
      type: 'sms_received',
      timestamp: 'Oct 23, 2025 01:45 PM',
      from: '+1 (555) 222-3333',
      content: 'Looks good! Sending the signed contract now. Go team!',
    },
    {
      id: 'a004-2',
      type: 'call',
      timestamp: 'Oct 23, 2025 01:30 PM',
      agent: 'John Doe',
      content: 'Quick call with Coach Mike. Confirmed 55 athletes + coaching staff. Needs luggage storage for equipment bags. Contract sent for e-signature.',
    },
    {
      id: 'a004-1',
      type: 'created',
      timestamp: 'Oct 23, 2025 01:20 PM',
      content: 'Lead created via live chat. Requester: Coach Mike Ross, University Athletics Dept.',
    },
  ],

  'LEAD-005': [
    {
      id: 'a005-5',
      type: 'status_change',
      timestamp: 'Oct 23, 2025 10:00 AM',
      agent: 'John Doe',
      content: 'Status updated',
      fromStatus: 'Quoted - In Response',
      toStatus: 'Lost',
    },
    {
      id: 'a005-4',
      type: 'note',
      timestamp: 'Oct 23, 2025 09:55 AM',
      agent: 'John Doe',
      content: 'Lost to competitor — Jessica said they found a local Vegas operator at 30% lower price. Small group (28 pax) doesn\'t justify our premium. Marking as lost. Follow up in 3 months for future trips.',
    },
    {
      id: 'a005-3',
      type: 'email_received',
      timestamp: 'Oct 23, 2025 09:30 AM',
      from: 'jess@travelgroup.com',
      subject: 'Re: Multi-Day Charter Quote — LA to Las Vegas',
      content: 'Hi John, thanks for the quote but we\'ve decided to go with a local operator. The pricing was a bit high for our group size. We\'ll keep you in mind for larger groups!',
      threadId: 'thread-005-a',
    },
    {
      id: 'a005-2',
      type: 'email_sent',
      timestamp: 'Oct 22, 2025 02:00 PM',
      agent: 'John Doe',
      subject: 'Multi-Day Charter Quote — LA to Las Vegas (28 pax)',
      to: 'jess@travelgroup.com',
      content: 'Jessica, here\'s the quote for your 5-day LA to Vegas trip. Includes hotel parking for the coach and driver accommodations for 4 nights.',
      threadId: 'thread-005-a',
    },
    {
      id: 'a005-1',
      type: 'created',
      timestamp: 'Oct 22, 2025 11:00 AM',
      content: 'Lead created via web form. Source: travelgroup.com partnership referral page.',
    },
  ],

  'LEAD-006': [
    {
      id: 'a006-2',
      type: 'note',
      timestamp: 'Oct 21, 2025 02:20 PM',
      agent: 'System',
      content: 'Lead auto-assigned to John Doe based on territory rules (Midwest region).',
    },
    {
      id: 'a006-1',
      type: 'created',
      timestamp: 'Oct 21, 2025 02:10 PM',
      content: 'Lead created via referral. Referred by James Wilson (Account #A-2287).',
    },
  ],

  'LEAD-007': [
    {
      id: 'a007-5',
      type: 'email_sent',
      timestamp: 'Oct 21, 2025 11:00 AM',
      agent: 'John Doe',
      subject: 'Field Trip Charter Quote — Lincoln High to State Capitol',
      to: 'amanda.t@schooldistrict.org',
      content: 'Amanda, attached is the quote for 65 students + chaperones for the March 5 field trip. Includes safety certifications and insurance documentation required by the school district.',
      threadId: 'thread-007-a',
    },
    {
      id: 'a007-4',
      type: 'status_change',
      timestamp: 'Oct 21, 2025 10:55 AM',
      agent: 'John Doe',
      content: 'Status updated',
      fromStatus: 'Open',
      toStatus: 'Quoted - Not Contacted',
    },
    {
      id: 'a007-3',
      type: 'call',
      timestamp: 'Oct 20, 2025 10:00 AM',
      agent: 'John Doe',
      content: 'Spoke with Amanda Torres, transportation coordinator at Lincoln High. Spring field trip to State Capitol, 65 students + 5 chaperones. District requires specific insurance docs and driver background checks. Sending quote with all compliance paperwork.',
    },
    {
      id: 'a007-2',
      type: 'note',
      timestamp: 'Oct 20, 2025 08:50 AM',
      agent: 'System',
      content: 'Lead auto-assigned to John Doe. K-12 segment, standard priority.',
    },
    {
      id: 'a007-1',
      type: 'created',
      timestamp: 'Oct 20, 2025 08:45 AM',
      content: 'Lead created via phone inquiry. Caller: Amanda Torres, Lincoln High School.',
    },
  ],

  'LEAD-008': [
    {
      id: 'a008-4',
      type: 'sms_sent',
      timestamp: 'Oct 20, 2025 04:00 PM',
      agent: 'John Doe',
      content: 'Hi Chris, this is John from CharterFlow. I sent you an email with some options for the Feb 14 shuttle. Let me know if you want to chat! 🚌',
    },
    {
      id: 'a008-3',
      type: 'status_change',
      timestamp: 'Oct 20, 2025 03:50 PM',
      agent: 'John Doe',
      content: 'Status updated',
      fromStatus: 'Open',
      toStatus: 'Negotiate/Review',
    },
    {
      id: 'a008-2',
      type: 'note',
      timestamp: 'Oct 19, 2025 03:45 PM',
      agent: 'John Doe',
      content: 'Came in via live chat. Chris needs a one-way shuttle from Seattle Convention Center to Microsoft Campus for a startup event. 35 attendees. Quick turnaround needed — event is Feb 14. Sent initial options via email, following up by text.',
    },
    {
      id: 'a008-1',
      type: 'created',
      timestamp: 'Oct 19, 2025 03:30 PM',
      content: 'Lead created via live chat widget. Requester: Chris Nakamura.',
    },
  ],
};