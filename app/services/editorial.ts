export const serviceEditorial: Record<string, { title: string; handoff: string; photo: {src: string; alt: string} }> = {
  "inbound-call-handling": {
    "title": "An intake note that reaches the right location",
    "handoff": "Record the location, reason for the call, callback method and assigned queue. If the requested office is closed, use its approved after-hours instructions and give the next agent the full intake note.",
    "photo": {
      "src": "/service-editorial/inbound-call-handling.jpg",
      "alt": "Team member working on an intake note that reaches the right location"
    }
  },
  "outbound-appointment-setting": {
    "title": "A booked appointment the recipient expects",
    "handoff": "Confirm the approved contact list, eligibility questions and calendar slots before dialing. Log the accepted appointment, contact preference, qualification answers and any request to stop outreach. The account owner decides on exceptions.",
    "photo": {
      "src": "/service-editorial/outbound-appointment-setting.jpg",
      "alt": "Team member working on a booked appointment the recipient expects"
    }
  },
  "customer-win-back-support": {
    "title": "A reactivation decision with the customer’s context",
    "handoff": "Review the approved outreach list and offer language. Record why the customer left when they volunteer it, the response they gave and any opt-out. Escalate refund requests and retention offers outside the approved policy.",
    "photo": {
      "src": "/service-editorial/customer-win-back-support.jpg",
      "alt": "Team member working on a reactivation decision with the customer’s context"
    }
  },
  "order-management-support": {
    "title": "An order update with verified status",
    "handoff": "Tie the call to the existing order in the approved system and document item, location and dispatch status. When the carrier and store status differ, preserve both references and route the decision before offering a delivery commitment.",
    "photo": {
      "src": "/service-editorial/order-management-support.jpg",
      "alt": "Team member working on an order update with verified status"
    }
  },
  "tier-one-technical-support": {
    "title": "An escalation a technical owner can pick up",
    "handoff": "Record the product version, browser or device and what the customer observed. Note the approved steps already tried and what changed. Escalate any account access concern or failure outside the playbook with those details attached.",
    "photo": {
      "src": "/service-editorial/tier-one-technical-support.jpg",
      "alt": "Team member working on an escalation a technical owner can pick up"
    }
  },
  "collections-reminder-calls": {
    "title": "An authorized reminder with a clean status record",
    "handoff": "Use the organization’s approved script and account disclosure rules. Record verification status, callback instructions and any balance question in the approved system. A disputed balance or hardship request goes to the designated team.",
    "photo": {
      "src": "/service-editorial/collections-reminder-calls.jpg",
      "alt": "Team member working on an authorized reminder with a clean status record"
    }
  },
  "survey-and-feedback-calls": {
    "title": "A feedback record with refusals counted separately",
    "handoff": "Use the approved survey questions and record incomplete responses as such. Group recurring concerns after preserving the original responses. Route a complaint requiring action to the support owner independently of the survey.",
    "photo": {
      "src": "/service-editorial/survey-and-feedback-calls.jpg",
      "alt": "Team member working on a feedback record with refusals counted separately"
    }
  },
  "workforce-reporting-support": {
    "title": "A report with comparable queue periods",
    "handoff": "Record source refresh time, queue coverage and how abandoned and transferred contacts are counted. Highlight differences between staffing schedules and observed demand so the workforce lead can review the underlying intervals before changing coverage.",
    "photo": {
      "src": "/service-editorial/workforce-reporting-support.jpg",
      "alt": "Team member working on a report with comparable queue periods"
    }
  }
};

export const serviceGroups = [
  [
    "incoming-contact",
    "Handle incoming requests",
    [
      "inbound-call-handling",
      "omnichannel-customer-support",
      "customer-support",
      "order-management-support",
      "tier-one-technical-support",
      "dispatch-coordination"
    ]
  ],
  [
    "outreach",
    "Set appointments and follow up",
    [
      "outbound-appointment-setting",
      "customer-win-back-support",
      "collections-reminder-calls",
      "survey-and-feedback-calls"
    ]
  ],
  [
    "contact-operations",
    "Report and improve the queue",
    [
      "workforce-reporting-support",
      "operations-support",
      "reporting-and-qa"
    ]
  ]
] as const;
