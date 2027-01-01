import { ntFacts } from '../facts/nt.js'
import { REVIEW_YEAR } from '../../lib/site.js'
export const nt = {
  name: 'Northern Territory',
  slug: 'nt',
  abbreviation: 'NT',
  facts: ntFacts,
  summary: '250W limit. No minimum age. Adults allowed on footpaths.',

  seo: {
    title: 'Is My E-Bike Legal in the NT? ' + REVIEW_YEAR + ' Rules & Limits',
    description: 'Is your e-bike legal in the Northern Territory? 250W limit, no minimum age, footpath rules, illegal e-bike penalties and what parents risk.',
    canonicalPath: '/nt',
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
      "An e-bike modified past the legal limits, 250 W continuous for a pedelec and a motor that cuts out at 25 km/h, is treated in the NT as a non-complying motor vehicle.",
      "It cannot be ridden on roads, paths or other public places unless the Registrar of Motor Vehicles has granted an exemption. Riders can be fined for an unregistered or uninsured vehicle.",
    ],
    source: {
      label: "Northern Territory Government, Electric scooters and bikes",
      url: "https://nt.gov.au/driving/safety/electric-scooters-and-bikes",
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
    stat: '111 ED presentations in 8 months',
    detail: 'A Top End Health Service/Charles Darwin University study recorded 111 e-scooter-related emergency department presentations across Darwin and Palmerston in just 8 months (Jan–Sep 2021), with 24 patients requiring surgery and a cost to the health system exceeding $350,000.',
    url: 'https://www.cdu.edu.au/news/research-reveals-electric-scooter-injury-impacts-darwin',
  },

  electricDirtBikes: {
    text: "A bike over the e-bike limits is a non-complying motor vehicle in the NT. It cannot be ridden on roads, paths or other public places without an exemption from the Registrar of Motor Vehicles. Riders can be fined for an unregistered or uninsured vehicle, and for riding unlicensed.",
    source: {
      label: "Northern Territory Government, Electric scooters and bikes",
      url: "https://nt.gov.au/driving/safety/electric-scooters-and-bikes",
    },
  },

  reporting: {
    policeNonEmergency: '131 444',
    policeOnlineForm: {
      label: 'NT Police online non-emergency report',
      url: 'https://pfes.nt.gov.au/form/report-online',
    },
    fairTrading: {
      label: 'NT Consumer Affairs',
      url: 'https://consumeraffairs.nt.gov.au/for-consumers/complaints-and-disputes',
      phone: '1800 019 319',
    },
  },

  penalties: [
    { label: 'Unregistered Vehicle', cost: '$500+', desc: 'Illegal e-bikes classified as motor vehicles' },
    { label: 'Uninsured Vehicle', cost: '$500+', desc: 'Mandatory CTP insurance required' },
    { label: 'Unlicensed Rider', cost: 'Court', desc: 'Criminal record implications' },
    { label: 'No Helmet', cost: '$25', desc: 'Approved helmet mandatory. Lowest helmet fine in Australia' },
  ],

  footpathRule: {
    adultsAllowed: true,
    notes: 'Adults are allowed to ride e-bikes on footpaths in the Northern Territory.',
  },

  minimumAge: {
    specified: false,
    notes: 'No minimum age specified for e-bike riders in the Northern Territory.',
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
      { label: 'NTG Transport: Vehicles & Registration', url: 'https://nt.gov.au/driving/vehicles-and-registration' },
    ],
    safety: [
      { label: 'Northern Territory Government Transport', url: 'https://nt.gov.au/driving/vehicles-and-registration' },
    ],
  },

  flyer: {
    available: false,
  },
}
