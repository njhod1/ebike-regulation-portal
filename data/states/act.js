import { actFacts } from '../facts/act.js'
import { REVIEW_YEAR } from '../../lib/site.js'
export const act = {
  name: 'Australian Capital Territory',
  slug: 'act',
  abbreviation: 'ACT',
  facts: actFacts,
  summary: '250W limit. No minimum age. Extensive shared path network in Canberra.',

  seo: {
    title: 'Is My E-Bike Legal in the ACT? ' + REVIEW_YEAR + ' Rules & Shared Paths',
    description: 'Is your e-bike legal in the ACT? 250W limit, no minimum age, Canberra shared path rules, illegal e-bike penalties and what parents risk.',
    canonicalPath: '/act',
    ogImage: '/og-preview.png',
  },

  alertBanner: {
    show: false,
  },

  stats: [
    { label: 'Max Power', value: '250W' },
    { label: 'Speed Cut', value: '25 km/h' },
    { label: 'Min Age', value: 'None' },
    { label: 'Footpaths', value: 'All ages' },
  ],

  modifiedWarning: {
    text: [
      "In the ACT the motor limit is 250 W for a pedelec, and the motor must cut out at 25 km/h. An e-bike modified past those limits no longer counts as a bicycle and may be classed as a motor vehicle, which needs registration and a licence.",
      "The ACT Police Minister said in June 2026 that, where appropriate, modified e-bikes will be seized and charges laid if inappropriate or illegal use is found.",
    ],
    source: {
      label: "ACT Policing, 12 June 2026",
      url: "https://police.act.gov.au/news/2026-media-releases/june/act-policing-to-target-trailbike-and-e-rideable-compliance",
    },
  },

  keyDates: [],

  compliance: {
    gracePeriod: {
      exists: false,
    },
    enStandard: {
      mandatoryFromDate: null,
      text: 'Two kinds of e-bike are legal: a pedelec (EPAC) with up to 250 W continuous power that meets EN 15194, or a power-assisted bicycle with up to 200 W. Since 24 Dec 2025, e-bikes imported as bicycles must meet EN 15194.',
    },
  },

  seizure: {
    show: false,
  },

  realRisk: {
    stat: '623 presentations vs. 51 official',
    detail: 'Canberra Hospital recorded 623 e-scooter-related presentations over 15 months — more than 12x the roughly 51 injuries captured in official Canberra Health Services figures for a comparable period, a gap researchers attribute to how EDs code the cause of injury.',
    url: 'https://www.canberratimes.com.au/story/8272983/canberras-real-e-scooter-injury-toll-revealed/',
  },

  electricDirtBikes: {
    text: "Riding any motorcycle, electric or petrol, in suburban off-road areas such as parks, reserves and ovals is not permitted anywhere in the ACT. Police can seize the bike and lay charges.",
    source: {
      label: "ACT Policing, 12 June 2026",
      url: "https://police.act.gov.au/news/2026-media-releases/june/act-policing-to-target-trailbike-and-e-rideable-compliance",
    },
  },

  reporting: {
    policeNonEmergency: '131 444',
    policeOnlineForm: {
      label: 'ACT Policing online report',
      url: 'https://forms.afp.gov.au/act/report',
    },
    fairTrading: {
      label: 'Access Canberra — consumer rights help',
      url: 'https://www.accesscanberra.act.gov.au/consumer-rights/get-help-with-a-consumer-issue',
      phone: '13 22 81',
    },
  },

  penalties: [
    { label: 'Unregistered Vehicle', cost: '$680+', desc: 'Illegal e-bikes classified as motor vehicles' },
    { label: 'Uninsured Vehicle', cost: '$680+', desc: 'Mandatory CTP insurance required' },
    { label: 'Unlicensed Rider', cost: 'Court', desc: 'Criminal record implications' },
    { label: 'No Helmet', cost: '$121', desc: 'Approved helmet mandatory for all riders' },
  ],

  footpathRule: {
    adultsAllowed: true,
    notes: 'Adults are allowed to ride e-bikes on footpaths and the extensive shared path network throughout Canberra.',
  },

  minimumAge: {
    specified: false,
    notes: 'No minimum age specified for e-bike riders in the ACT.',
  },

  parentalLiability: {
    show: true,
    items: [
      {
        number: '01',
        title: 'NO INSURANCE',
        desc: 'Home insurance may not cover injuries caused by an illegal or modified e-bike.',
      },
      {
        number: '02',
        title: 'ASSET SEIZURE',
        desc: "If a court orders you to pay and you can't, your home and savings can be at risk.",
      },
    ],
  },

  quiz: [
    {
      id: 'sticker',
      question: "Is the bike rated at 250W or less on the manufacturer's label?",
      info: "Check the frame or near the motor. A 250W e-bike must meet EN 15194 (look for the label). A power-assisted bicycle of up to 200W is also legal.",
    },
    {
      id: 'speed',
      question: "Does motor assistance cut out automatically at 25 km/h?",
      info: "If the motor keeps pushing past 25 km/h without pedalling, the bike is non-compliant regardless of its rated wattage.",
    },
  ],

  notices: [
    {
      date: '12 Jun 2026',
      title: 'ACT Policing Targets Trailbike and E-Rideable Compliance',
      text: "ACT Policing launched an operation targeting anti-social and illegal use of e-bikes, e-scooters, off-road trailbikes and e-motorcycles, prompted by a rise in damage to Canberra sportsgrounds and ovals. Riding motorised bikes — electric or petrol — in suburban parks, reserves and ovals is banned ACT-wide; police can seize devices and lay charges, and are monitoring social media as part of the operation. One early seizure: an unregistered, unroadworthy motorbike ridden by a 16-year-old near Holt sports fields.",
      url: 'https://police.act.gov.au/news/2026-media-releases/june/act-policing-to-target-trailbike-and-e-rideable-compliance',
    },
    {
      date: '17 Apr 2026',
      title: 'Lime Shared E-Scooter and E-Bike Service Launches in the ACT',
      text: 'Following a competitive process in which Lime was selected in March 2026 for a three-year permit — with incumbent operator Neuron transitioning out of the ACT market — Lime\'s shared e-scooter and e-bike service started the week of 16 April 2026 and is now available at all major town centres, including Belconnen, City, Fyshwick, Gungahlin, Majura, Molonglo Valley, Tuggeranong, Weston Creek and Woden. Minister for City and Government Services Tara Cheyne said riders must be at least 16 years of age. Lime uses geofencing to enforce speed limits, no-ride zones and parking areas, automatically reducing speed to 10 km/h at priority crossings and 15 km/h in busy areas.',
      url: 'https://www.cmtedd.act.gov.au/open_government/inform/act_government_media_releases/cheyne/2026/new-shared-e-scooter-and-e-bike-service-launches-in-the-act',
    },
    {
      date: 'Jun 2026',
      title: 'MEDICAL COMMUNITY RAISES NATIONAL E-BIKE SAFETY CONCERNS',
      text: 'AMA Queensland formally criticised weakened state e-mobility laws as a "shocking disregard for safety," warning that insufficient age restrictions put children at risk nationally. Emergency department physicians across Australia report treating preventable injuries — head trauma, broken bones, missing teeth, and fatalities. The AMA has called on all state and federal governments to enact evidence-based safety legislation rather than yielding to industry and lobby pressure.',
      url: 'https://amaq.com.au/Web/Web/News/Media-releases/2026-Media-Releases/Shocking-disregard-for-safety-AMA-Queensland-disappointed-in-watered-down-e-mobility-laws.aspx',
    },
    {
      date: '11 Feb 2026',
      title: 'ONLINE SELLERS CAUGHT USING FAKE COMPLIANCE STICKERS',
      text: "ABC News revealed online and overseas e-bike sellers were applying fake compliance stickers to high-powered, non-compliant bikes to help buyers evade police detection. The federal government reintroduced the EN 15194 national standard in late 2025 so certified bikes are verifiably safe and legal — but a genuine-looking sticker alone doesn't guarantee a bike is actually compliant. The government has flagged possible changes to national consumer law, including mandatory safety standards and bans on unsafe products.",
      url: 'https://www.abc.net.au/news/2026-02-11/e-bike-sellers-fake-compliance-stickers-crackdown/106285924',
    },
    {
      date: 'Dec 2025 – Dec 2026',
      title: 'FEDERAL: EN 15194 IMPORT STANDARD, ACCC FUNDING & NATIONAL STANDARD CONSULTATION',
      text: 'From 24 December 2025, the Commonwealth requires EN 15194:2017 (or later) for all e-bikes imported as bicycles — agreed at the Infrastructure and Transport Ministers\' Meeting. Following the 30 July 2026 Consumer Affairs Ministers\' Meeting, the Government directed the ACCC to build a mandatory national e-bike safety standard under the Australian Consumer Law — the same sale rules in every state and territory, drawing "a firm line against high-powered, high-speed devices." That meeting also noted a separate $6.6 million Federal investment to strengthen Australia\'s broader product safety framework (reporting requirements, recalls, penalties and online-marketplace obligations) — not funding specific to the e-bike standard. On 6 November 2026, Assistant Minister Andrew Leigh announced the ACCC had opened a dedicated public consultation (closed 30 November 2026) on the proposed e-bike standard — covering EN 15194 compliance, power/speed limits, battery and charger safety, conversion kits, second-hand and hire e-bikes, and anti-tampering measures — backed by a separate $4.3 million in the most recent Budget specifically to develop it. On 8 December 2026, federal, state and territory electrical safety ministers backed a mandatory national standard covering e-bikes, batteries, chargers, conversion kits and tampering devices, with limits on motor power and assisted speed. No start date has been set. The ACCC\'s recommendations to government are expected in early 2027; the ACCC estimates e-bike injuries and fatalities cost the economy at least $28 million a year. NRMA reported at least 15 Australians died in e-mobility incidents in 2025.',
      url: 'https://ministers.treasury.gov.au/ministers/andrew-leigh-2025/media-releases/electrical-safety-ministers-advance-national-approach-e',
    },
  ],

  links: {
    statutory: [
      { label: 'Transport Canberra: Cycling', url: 'https://www.transport.act.gov.au' },
    ],
    safety: [
      { label: 'Transport Canberra and City Services', url: 'https://www.transport.act.gov.au' },
    ],
  },

  flyer: {
    available: false,
  },
}
