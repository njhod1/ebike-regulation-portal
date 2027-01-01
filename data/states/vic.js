import { vicFacts } from '../facts/vic.js'
import { REVIEW_YEAR } from '../../lib/site.js'
export const vic = {
  name: 'Victoria',
  slug: 'vic',
  abbreviation: 'VIC',
  facts: vicFacts,
  summary: '250W limit, adults not allowed on footpaths. Children under 13 only.',

  seo: {
    title: 'Is My E-Bike Legal in Victoria? ' + REVIEW_YEAR + ' Rules & Footpath Laws',
    description: 'Is your e-bike legal in Victoria? 250W limit, 25 km/h cut-off, EN 15194, footpath rules for adults and children, illegal e-bike penalties and what parents risk.',
    canonicalPath: '/vic',
    ogImage: '/og-preview.png',
  },

  alertBanner: {
    show: true,
    color: 'amber',
    text: 'VIC ENFORCEMENT ACTIVE: OPERATION CONSIDER (Melbourne CBD blitz) · OPERATION TRACK (drones follow riders home, Mornington Peninsula) — non-compliant e-bikes seized and riders prosecuted',
  },

  stats: [
    { label: 'Max Power', value: '250W' },
    { label: 'Speed Cut', value: '25 km/h' },
    { label: 'Footpaths', value: 'Under 13 only' },
    { label: 'Standard', value: 'EN 15194' },
  ],

  modifiedWarning: {
    text: [
      "Victoria Police says an e-bike is illegal to ride on public roads and areas as a bicycle if it has a switch that overrides the power limit, a motor over 250 W, or a motor that keeps going past 25 km/h.",
      "It is treated as an unregistered motor vehicle that cannot be registered. It can only be ridden on private property, and riding it in public can mean fines for an unregistered vehicle and for driving without a licence.",
    ],
    source: {
      label: "Victoria Police, Electric bike safety",
      url: "https://www.police.vic.gov.au/e-bike-safety",
    },
  },

  keyDates: [
    {
      date: 'Dec 2025',
      color: 'amber',
      text: '<strong>DIY-converted e-bikes banned from Metro trains and station ticketing areas</strong>, over fire risk from mismatched batteries and aftermarket conversions. Factory-built e-bikes and e-scooters are still permitted but must be switched off and can\'t be ridden or charged on board. Only foldable e-bikes/e-scooters are allowed on trams and PTV buses.',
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
    stat: '2,778 ED presentations',
    detail: "Monash University's Accident Research Centre, using Victorian Emergency Minimum Dataset figures, recorded 2,778 e-micromobility emergency department presentations in Victoria between 2017/18 and 2022/23 (534 e-bike-specific) — the e-bike presentation rate rose more than 15-fold over that period.",
    url: 'https://lens.monash.edu/e-micromobility-is-booming-but-so-are-injuries/',
  },

  electricDirtBikes: {
    text: "Victoria Police says bikes over the e-bike power and speed limits are non-compliant motor vehicles that cannot be registered. They can only be ridden on private property. Riding one on a road or footpath can mean a fine for an unregistered vehicle.",
    source: {
      label: "Victoria Police, Electric bike safety",
      url: "https://www.police.vic.gov.au/e-bike-safety",
    },
  },

  reporting: {
    policeNonEmergency: '131 444',
    policeOnlineForm: {
      label: 'Report online to Victoria Police',
      url: 'https://www.police.vic.gov.au/report',
    },
    fairTrading: {
      label: 'Consumer Affairs Victoria — product safety complaint',
      url: 'https://www.consumer.vic.gov.au/contact-us/resolve-your-problem/product-safety-complaint',
      phone: '1300 55 81 81',
    },
  },

  penalties: [
    { label: 'Unregistered Vehicle', cost: '$826–$2,478', desc: 'Illegal e-bikes classified as motor vehicles' },
    { label: 'Uninsured Vehicle', cost: '$826–$4,957', desc: 'Mandatory CTP insurance required' },
    { label: 'Unlicensed Rider', cost: 'Court', desc: 'Criminal record implications' },
    { label: 'Footpath (adult)', cost: 'Fine applies', desc: 'Adults not permitted on footpaths' },
    { label: 'No Helmet', cost: '~$254', desc: 'Approved helmet mandatory. Amount indexed annually to VIC penalty units' },
  ],

  footpathRule: {
    adultsAllowed: false,
    notes: 'Adults are NOT allowed to ride e-bikes on footpaths in Victoria. Only children under 13 (and an accompanying adult supervising them) may use footpaths.',
  },

  minimumAge: {
    specified: false,
    notes: 'No minimum age specified for e-bike riders in Victoria.',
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
      id: 'footpath',
      question: "Are you an adult planning to ride on a footpath?",
      info: "Adults are NOT permitted to ride e-bikes on footpaths in Victoria. Only children under 13 with an accompanying adult may use footpaths.",
    },
  ],

  notices: [
    {
      date: '22 Dec 2026',
      title: "Surf Coast Police Stop 150+ Riders and Visit Parents",
      text: "Victoria Police said more than 150 e-bike riders have been stopped around Torquay and Geelong in an operation that runs through summer. Officers spoke to 23 parents, issued 13 penalty notices and impounded four e-bikes, two of them heavily modified. Police are using drones to find riders. Their message to parents: if you don't know whether an e-bike is legal, don't buy it.",
      url: 'https://www.nationaltribune.com.au/police-put-breaks-on-e-bike-hoons-and-alert-parents-across-surf-coast/',
    },
    {
      date: '2 Oct 2026',
      title: 'Royal Melbourne Hospital/RACV Study: 1 in 4 Injured Riders Under Legal Age',
      text: 'A multicentre study led by Royal Melbourne Hospital and funded by RACV tracked 644 e-scooter and e-bike injuries across ambulance services and five Victorian emergency departments (Nov 2025–May 2026). Of 482 e-scooter riders treated, 133 (about 1 in 4) were under the legal riding age. Among hospitalised patients, 92% needed medical imaging, 58% underwent surgery, and 35 riders (5%) had life-threatening injuries — including one death. Researchers are calling for better injury monitoring and more study of how speed contributes to serious crashes.',
      url: 'https://bicyclenetwork.com.au/newsroom/2026/10/04/hospital-concern-mounts-over-e-scooters/',
    },
    {
      date: 'Jul 2026',
      title: 'OPERATION TRACK — Vic Police Drones Follow Illegal Riders Home',
      text: 'Victoria Police\'s High Visibility Community Engagement Team (HiCET) deployed drones on the Mornington Peninsula to pursue illegal e-bike riders to their homes and make arrests. First two months: 4 unregistered motorcycles impounded, 9 arrests. The approach closes the loophole of riders abandoning bikes and fleeing on foot. Victoria\'s fine for riding an unregistered motor vehicle is $1,018.',
      url: 'https://bicyclenetwork.com.au/newsroom/2026/07/27/police-drones-swoop-on-non-legal-e-bikes/',
    },
    {
      date: 'Aug 2025 / Jun 2026',
      title: 'OPERATION CONSIDER — Melbourne CBD Blitz: 52% Non-Compliant',
      text: 'Vic Police ran targeted Melbourne CBD blitzes: 135 e-bikes intercepted, 52% found non-compliant, 257 infringements issued. The operation was relaunched and expanded in June 2026. From 1 February 2025, Victorian retailers may only sell e-bikes meeting AS/NZS 15194:2018 and IEC 62133 standards — non-compliant stock can be seized.',
      url: 'https://bicyclenetwork.com.au/newsroom/2025/08/07/police-target-reckless-e-bike-riding/',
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
      { label: 'VicRoads: Road Rules for Cyclists', url: 'https://www.vicroads.vic.gov.au/safety-and-road-rules/road-rules/a-to-z-of-road-rules/bicycles' },
    ],
    safety: [
      { label: 'VicRoads: Electric Bikes', url: 'https://www.vicroads.vic.gov.au/safety-and-road-rules/road-rules/a-to-z-of-road-rules/bicycles' },
    ],
  },

  flyer: {
    available: false,
  },
}
