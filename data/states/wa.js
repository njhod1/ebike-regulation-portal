import { waFacts } from '../facts/wa.js'
import { REVIEW_YEAR } from '../../lib/site.js'
export const wa = {
  name: 'Western Australia',
  slug: 'wa',
  abbreviation: 'WA',
  facts: waFacts,
  summary: '250W limit. Minimum age 16. Parliamentary inquiry completed Dec 2025. WA leading national e-mobility standards push.',

  seo: {
    title: 'Is My E-Bike Legal in Western Australia? ' + REVIEW_YEAR + ' Rules & Age 16',
    description: 'Is your e-bike legal in Western Australia? 250W limit, minimum age 16, eRideable road rules, illegal e-bike penalties and what parents risk.',
    canonicalPath: '/wa',
    ogImage: '/og-preview.png',
  },

  alertBanner: {
    show: true,
    color: 'amber',
    text: 'WA REFORM UNDERWAY: RIDE SAFE INQUIRY (DEC 2025) — GOVERNMENT SUPPORTS 32/33 RECOMMENDATIONS. NATIONAL STANDARDS FRAMEWORK IN DEVELOPMENT.',
  },

  stats: [
    { label: 'Max Power', value: '250W' },
    { label: 'Speed Cut', value: '25 km/h' },
    { label: 'Min Age', value: '16+' },
    { label: 'Footpaths', value: 'Shared paths' },
  ],

  modifiedWarning: {
    text: [
      "In WA the motor limit is 250 W for a pedalec that meets EN 15194, and its motor must cut out at 25 km/h. An e-bike modified past those limits no longer meets the rules.",
      "The Road Safety Commission says an e-bike that does not meet WA rules is illegal to use on public roads or paths.",
    ],
    source: {
      label: "Road Safety Commission WA, eBike rules (PDF)",
      url: "https://www.wa.gov.au/system/files/2025-12/road_safety_commission_ebike_rules.pdf",
    },
  },

  keyDates: [
    {
      date: 'Dec 2025',
      color: 'amber',
      text: 'WA Parliamentary Committee tabled the <strong>Ride Safe report</strong> — an inquiry into eRideable and e-bike safety, triggered by the death of Perth father <strong>Thanh Phan</strong> (killed by a drunk e-scooter rider, May 2025) and expanded in scope after a 59-year-old woman was killed by an electric off-road motorbike (Jul 2025). The Cook Government supported <strong>32 of 33 recommendations</strong>, including anti-tampering measures, speed-limiting technology, school education programmes, and improved infrastructure.',
    },
    {
      date: 'Mar 2026',
      color: 'amber',
      text: 'WA Transport Minister announced Western Australia is <strong>leading a national push</strong> for stronger eRideable device standards in partnership with other states and the National Transport Commission. No device-standard legislation has been enacted yet — further reforms expected as the national framework develops.',
    },
    {
      date: '14 May 2026',
      color: 'amber',
      text: 'New road rule: eRideables (such as e-scooters) can be ridden on roads with a speed limit up to <strong>50 km/h</strong>, but not on faster roads (Road Traffic Code Amendment Regulations (No. 2) 2026, SL 2026/66).',
    },
  ],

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
    stat: '7 deaths in 2025',
    detail: "WA's parliamentary Ride Safe inquiry found 7 e-scooter-related deaths in Western Australia in 2025 alone — more than the previous three years combined — and 12 rider deaths since 2022.",
    url: 'https://www.abc.net.au/news/2025-12-04/e-rideables-inquiry-calls-for-wide-ranging-changes-to-wa-laws/106099232',
  },

  electricDirtBikes: {
    text: "An e-bike that does not meet WA rules is illegal on public roads and paths. Under WA's trail bike rules, a rider without a motorcycle licence can only use a permitted off-road vehicle area, or private property with the owner's permission. Unauthorised riding on public land can bring a fine of up to $2,000, and rangers and police can confiscate the bike.",
    source: {
      label: "WA Government, Off-road vehicles",
      url: "https://www.wa.gov.au/government/publications/road-vehicles-western-australia-information-trail-bike-and-quad-bike-riders",
    },
  },

  reporting: {
    policeNonEmergency: '131 444',
    policeOnlineForm: {
      label: 'Report a crime to WA Police',
      url: 'https://www.police.wa.gov.au/Crime/Report-a-crime',
    },
    fairTrading: {
      label: 'Consumer Protection WA',
      url: 'https://www.consumerprotection.wa.gov.au/how-make-consumer-complaint',
      phone: '1300 30 40 54',
    },
  },

  penalties: [
    { label: 'Unregistered Vehicle', cost: '$550–$2,200', desc: 'Illegal e-bikes classified as motor vehicles' },
    { label: 'Uninsured Vehicle', cost: '$550–$2,200', desc: 'Mandatory CTP insurance required' },
    { label: 'Unlicensed Rider', cost: 'Court', desc: 'Criminal record implications' },
    { label: 'No Helmet', cost: '$50', desc: 'Approved helmet mandatory. Lowest helmet fine of any mainland state' },
  ],

  footpathRule: {
    adultsAllowed: true,
    notes: 'Adults are allowed to ride e-bikes on shared paths in Western Australia.',
  },

  minimumAge: {
    specified: true,
    age: 16,
    inForce: true,
    notes: 'Minimum age of 16 years is in force for e-bike riders in Western Australia.',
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
    {
      id: 'age',
      question: "Is the rider aged 16 or over?",
      info: "Western Australia requires riders to be at least 16 years old to operate an e-bike.",
    },
  ],

  notices: [
    {
      date: 'Jan–Feb 2026',
      title: 'Operation Moorhead — Perth Enforcement Action',
      text: 'WA Police\'s Joondalup District eRideable operation, launched Jan 2026, ultimately seized 76 e-rideables and charged 76 offenders — 61 juveniles (aged 12–16) and 15 adults — across 183 offences, including "no authority to drive" and "use of unlicensed vehicle on a road." All seized devices were destroyed. This targeted operation in Perth became the model explicitly adopted by NSW for its 2026 crackdown, and was rolled out statewide.',
      url: 'https://www.wa.gov.au/government/announcements/joondalup-district-electric-rideable-device-operation',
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
      { label: 'Main Roads WA: Cycling', url: 'https://www.mainroads.wa.gov.au' },
    ],
    safety: [
      { label: 'Main Roads WA', url: 'https://www.mainroads.wa.gov.au' },
    ],
  },

  flyer: {
    available: false,
  },
}
