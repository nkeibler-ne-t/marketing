export const MESSAGES = [
  {
    id: 'bucharest',
    channel: 'email',
    time: '8:02 AM',
    fromName: 'Microsoft 365',
    fromDetail: 'no-reply@microsoft-365-alert.example',
    subject: 'Unusual sign-in from Bucharest',
    preview: 'Verify your account in the next 30 minutes to avoid a lockout.',
    paragraphs: [
      'We detected a sign-in to your Microsoft 365 account from Bucharest, Romania at 3:42 AM.',
      'If this was not you, your mailbox may be used to email customers. Review activity within 30 minutes or the account will be locked for your protection.',
    ],
    linkLabel: 'Review activity',
    linkUrl: 'https://microsoft-365-alert.example/verify?session=8c21',
    attachment: null,
    verdict: 'phish',
    flags: [
      'The button goes to microsoft-365-alert.example. Microsoft sign-in pages live on microsoft.com and microsoftonline.com.',
      'A 30-minute lockout is stage lighting. A mailbox does not expire because an email said so.',
      'The calm path: open Microsoft 365 the way you already do, and look at recent sign-ins there.',
    ],
    takeaway: 'A scare-city and a lookalike link are the whole product. Bucharest is just the costume.',
  },
  {
    id: 'wire',
    channel: 'email',
    time: '8:16 AM',
    fromName: 'Jordan Hale, Piedmont Casework',
    fromDetail: 'jordan.hale@piedmont-casewrok.example',
    subject: 'Updated bank details for invoice 4418',
    preview: 'Please pay from the new ACH instructions before 2:00 PM today.',
    paragraphs: [
      'Hi — our bank changed ACH instructions this morning. The old account will reject payment after 2:00 PM, so please use the new details for invoice 4418.',
      'Confirm once the payment is sent and we will release the order. Thanks, Jordan Hale, Accounts Receivable. Phone in this email: 704-555-0136.',
    ],
    linkLabel: 'View payment instructions',
    linkUrl: 'https://piedmont-casewrok.example/ach-update/4418',
    attachment: 'Invoice-4418-UPDATED.pdf',
    verdict: 'phish',
    flags: [
      'jordan.hale@piedmont-casewrok.example is one typo off a vendor you would trust, and it is not the domain on your old invoices.',
      'Banks do change. They do not do it as a race to 2:00 PM in the same note as a brand-new account number.',
      'Call the number already in your vendor file. The phone number in the message belongs to whoever wrote it.',
    ],
    takeaway: 'A bank change gets a phone call to a number you already had. It never gets a same-day exception.',
  },
  {
    id: 'maintenance',
    channel: 'email',
    time: '8:21 AM',
    fromName: 'Maya Chen',
    fromDetail: 'maya.chen@harborstreet.example',
    subject: 'File server tonight, 10:00–10:30 PM',
    preview: 'Shared drives will blink offline while patches finish. Nothing to click.',
    paragraphs: [
      'Team — short window tonight. I am rebooting the file server between 10:00 and 10:30 PM so this month’s patches can finish.',
      'Shared drives will drop for a few minutes. Save anything large before 9:45. Nothing to click, and no password to re-enter.',
      'If a window pops up asking you to “confirm the maintenance,” ignore it and tell me. Reply here or find me on Teams. — Maya, Harbor Street IT',
    ],
    linkLabel: null,
    linkUrl: null,
    attachment: null,
    verdict: 'legit',
    flags: [
      'maya.chen@harborstreet.example is your own company, not a famous logo pasted on a stranger’s domain.',
      'No link, no attachment, no password, and no payment.',
      'It names a short window and tells you what not to click. That is a real IT note having a normal day.',
    ],
    takeaway: 'Real maintenance sounds like a person with a clock, not a button with a deadline.',
  },
  {
    id: 'docusign',
    channel: 'email',
    time: '8:37 AM',
    fromName: 'DocuSign',
    fromDetail: 'envelopes@docusign-hr-notify.example',
    subject: 'HR benefits envelope expires today at 5:00 PM',
    preview: 'Unsigned enrollments will be canceled and coverage will lapse.',
    paragraphs: [
      'Harbor Street HR sent you a DocuSign envelope: 2026 Benefits Election.',
      'Sign before 5:00 PM today. Unsigned enrollments will be canceled and your coverage will lapse.',
    ],
    linkLabel: 'Review document',
    linkUrl: 'https://docusign-hr-notify.example/signing/benefits',
    attachment: null,
    verdict: 'phish',
    flags: [
      'DocuSign’s own mail comes from docusign.com. This one came from docusign-hr-notify.example, which only borrowed the name.',
      'Benefits do not vanish because a link sat through lunch. A coverage threat is a pressure costume.',
      'Your HR person has a name and already knows where you sit. This message has neither.',
    ],
    takeaway: 'Logos travel well. Domains do not. Ask HR in the channel you already use.',
  },
  {
    id: 'delivery',
    channel: 'text',
    time: '8:44 AM',
    fromName: 'UPS',
    fromDetail: '704-555-0198',
    subject: 'Package held — $1.98 address fee',
    preview: 'Pay in the next 60 minutes or the shipment will be returned.',
    paragraphs: [
      'UPS: Your package is held at the Charlotte hub. A $1.98 address-correction fee is unpaid. Pay in the next 60 minutes or the shipment will be returned to the sender.',
    ],
    linkLabel: 'https://ups-held-package.example/fee/44190',
    linkUrl: 'https://ups-held-package.example/fee/44190',
    attachment: null,
    verdict: 'phish',
    flags: [
      'The link is ups-held-package.example. UPS links go to ups.com.',
      'A $1.98 “release fee” by text is bait. The next screen is where a card number gets expensive.',
      'If a box is really on the way, the tracking number is already in your email or in the UPS app you installed on purpose.',
    ],
    takeaway: 'A delivery text that wants a card is a toll booth. Real tracking is already in your pocket.',
  },
]

export const BACKUPS = [
  {
    id: 'snooze',
    title: 'Recurring 6:00 PM “Back up files” reminder (with Snooze button)',
    blurb: 'The popup is faithful. The click is optional.',
    recoveryHours: 24,
    recoveryLabel: '3 business days',
    dataLossHours: 40,
    dataLossLabel: 'About a work week',
    resultTitle: 'Snooze won. The files did not.',
    steps: [
      {
        time: '6:00 PM',
        title: 'The reminder showed up',
        body: 'Someone tapped Snooze and went home. A reminder is not a copy of the files.',
      },
      {
        time: '9:00 AM',
        title: 'The shared drive is a ransom note',
        body: 'Invoices, drawings, and the folder named Final are a locked screen. The reminder is still snoozed.',
      },
      {
        time: '9:20 AM',
        title: 'The folder named Backup locked too',
        body: 'Last week’s drag-and-drop copy lived on the same drive. Ransomware does not skip a folder because of its name.',
      },
      {
        time: 'Day 3',
        title: 'The office is rebuilding from inboxes',
        body: 'People recreate work from sent mail and laptops. Customers hear “can you resend that?”',
      },
    ],
  },
  {
    id: 'usb',
    title: 'Unplugged USB drive / basic cloud sync',
    blurb: 'One copy is in a drawer. The other copies trouble.',
    recoveryHours: 14,
    recoveryLabel: 'Into the next morning',
    dataLossHours: 12,
    dataLossLabel: 'Since the last plug-in',
    resultTitle: 'The drawer was safer than the sync.',
    steps: [
      {
        time: 'Friday',
        title: 'The USB went in a drawer',
        body: 'Unplugging it keeps malware off that stick. It also means the stick stopped learning anything new.',
      },
      {
        time: '9:00 AM',
        title: 'Ransom note on the live files',
        body: 'The server locks. Everyone looks for the drive, and for the cloud folder that was supposed to be the easy copy.',
      },
      {
        time: '9:04 AM',
        title: 'Cloud sync copies the damage',
        body: 'Basic sync uploads whatever is in the folder, including the encrypted files. That cloud copy is no longer clean.',
      },
      {
        time: 'Next morning',
        title: 'The USB still opens',
        body: 'The drawer has a clean copy, missing everything since it was unplugged. You are open, and behind.',
      },
    ],
  },
  {
    id: 'immutable',
    title: 'Automated, immutable, tested backups',
    blurb: 'It runs at 6:00 PM without asking, and a restore has been proven.',
    recoveryHours: 3,
    recoveryLabel: 'Before lunch',
    dataLossHours: 2,
    dataLossLabel: 'This morning only',
    resultTitle: 'Ugly morning. Open by lunch.',
    steps: [
      {
        time: '6:00 PM',
        title: 'Last night’s backup already finished',
        body: 'Nobody had to tap a button. A test restore had already proved the copy opens.',
      },
      {
        time: '9:00 AM',
        title: 'The live drive locks',
        body: 'The ransom note still shows up. Last night’s copy sits where it cannot be rewritten. Immutable means the attacker does not get an edit button.',
      },
      {
        time: '9:40 AM',
        title: 'The restore starts',
        body: 'You roll back to 6:00 PM. People retype what they did this morning. The rest of the week is still there.',
      },
      {
        time: 'Lunch',
        title: 'The office is working',
        body: 'Phones are answered. The week is grumpy, not closed.',
      },
    ],
  },
]

export function backupById(id) {
  return BACKUPS.find((item) => item.id === id) ?? null
}

export function dollars(people, hourly, hours) {
  return Math.round(people * hourly * hours)
}

export function impact(backup, people, hourly) {
  return {
    downtime: dollars(people, hourly, backup.recoveryHours),
    rework: dollars(people, hourly, backup.dataLossHours),
  }
}

export function foilFor(backup) {
  return backupById(backup.id === 'immutable' ? 'snooze' : 'immutable')
}

export function scoreMessages(answers) {
  const rows = MESSAGES.map((message) => ({
    id: message.id,
    subject: message.subject,
    verdict: message.verdict,
    takeaway: message.takeaway,
    answer: answers[message.id] ?? null,
    correct: answers[message.id] === message.verdict,
  }))
  return {
    correct: rows.filter((row) => row.correct).length,
    total: rows.length,
    rows,
  }
}

export function shareBlurb(correct) {
  const lines = {
    5: 'The hurry never got a click.',
    4: 'One of them was better dressed than the others.',
    3: 'The polished ones are how invoices get paid to the wrong bank.',
    2: 'Worth a slower look before anyone moves money.',
    1: 'Busy mornings are the whole strategy. The tells are in the sender and the real URL.',
    0: 'Useful either way. The tells are in the sender and the real URL, not the logo.',
  }
  return lines[correct] ?? lines[0]
}

export function shareText({ correct, total, href }) {
  const lines = [
    `I scored ${correct}/${total} on neteffect's 60-Second Inbox Challenge.`,
    shareBlurb(correct),
  ]
  if (href) lines.push(`Try the checkup: ${href}`)
  lines.push('neteffect technologies · Charlotte IT support', 'https://ne-t.com')
  return lines.join('\n')
}

export function comparisonCopy(backup, people, hourly) {
  const foil = foilFor(backup)
  const cost = impact(foil, people, hourly)
  if (backup.id === 'immutable') {
    return `Same team and the same 9:00 AM hit, if the only backup was a 6:00 PM reminder with Snooze: about ${money(cost.downtime)} of downtime over ${foil.recoveryLabel.toLowerCase()}, plus ${foil.dataLossLabel.toLowerCase()} of work to recreate (${money(cost.rework)}). A tested copy is why this morning stays a long coffee.`
  }
  return `Same team, same hit, with automated, immutable, tested backups: about ${money(cost.downtime)} of downtime (${foil.recoveryLabel.toLowerCase()}) and ${foil.dataLossLabel.toLowerCase()} to retype (${money(cost.rework)}). Last night’s copy still exists, and the attacker cannot edit it.`
}

export function money(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function feedbackHeadline(message, answer) {
  const correct = answer === message.verdict
  if (correct && message.verdict === 'phish') return 'Phish. You let it sit.'
  if (correct && message.verdict === 'legit') return 'Legit. You kept a real note.'
  if (message.verdict === 'phish') return 'That one was a phish.'
  return 'That one was real.'
}

export function feedbackNote(message, answer) {
  const correct = answer === message.verdict
  if (!correct && message.verdict === 'phish') return 'Easy to wave through on a busy morning. Here is the tell.'
  if (!correct && message.verdict === 'legit') return 'Fair instinct. Here is why this one still checks out.'
  if (message.verdict === 'phish') return 'The logo was doing a lot of talking. You read the address anyway.'
  return 'No theatrics and no ask. That is the tell.'
}
