import { saFacts } from '../facts/sa.js'
import { REVIEW_YEAR } from '../../lib/site.js'
export const sa = {
  name: 'South Australia',
  slug: 'sa',
  abbreviation: 'SA',
  facts: saFacts,
  summary: '250W limit. No minimum age for e-bikes. E-scooters and PMDs legalised from 13 Jul 2025. PMD rules under review Jun 2026.',

  seo: {
    title: 'Is My E-Bike Legal in South Australia? ' + REVIEW_YEAR + ' Rules & PMDs',
    description: 'Is your e-bike legal in South Australia? 250W limit, no minimum age, e-scooter and PMD rules since July 2025, illegal e-bike penalties and what parents risk.',
    canonicalPath: '/sa',
    ogImage: '/og-preview.png',
  },

  alertBanner: {
    show: true,
    color: 'amber',
    text: 'SA PMD REVIEW UNDERWAY (JUN 2026): E-scooters & personal mobility devices legalised from 13 Jul 2025. Rules under review.',
  },

  stats: [
    { label: 'Max Power', value: '250W' },
    { label: 'Speed Cut', value: '25 km/h' },
    { label: 'Min Age', value: 'None' },
    { label: 'Footpaths', value: 'All ages' },
  ],

  modifiedWarning: {
    text: [
      "In South Australia the motor limit is 250 W continuous for a pedelec, and the motor must cut out at 25 km/h. An e-bike modified past those limits no longer meets the rules.",
      "The SA Government says electric bikes with a higher power output, or that can be used without pedalling, are illegal and cannot be ridden on South Australian roads.",
    ],
    source: {
      label: "Government of South Australia, Riding a power-assisted bicycle",
      url: "https://www.sa.gov.au/topics/driving-and-transport/other-forms-of-transport/cycling/riding-a-power-assisted-bicycle",
    },
  },

  keyDates: [
    {
      date: '13 Jul 2025',
      color: 'amber',
      text: 'Private <strong>e-scooters and personal mobility devices (PMDs)</strong> legalised for use on footpaths, shared paths, bike paths and many roads in South Australia. PMDs are capped at <strong>10 km/h on footpaths</strong> and 25 km/h on bike lanes. Riders must be 16 or over. No licence or registration required.',
    },
    {
      date: '26 Jun 2026',
      color: 'slate',
      text: '<strong>SA Department for Infrastructure and Transport review commenced</strong> to assess how the July 2025 PMD laws are working. Public consultation ran 26 June – 16 August 2026, covering licensing requirements, speed limits, road network access, minimum age requirements, and <strong>police powers to remove or destroy illegal or misused devices</strong>. Further rule changes possible in 2026–27.',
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
    stat: '1 death, 63 injuries (2025)',
    detail: 'SA Police data reported one death and 63 injuries linked to e-scooter crashes in South Australia in 2025, the year new e-mobility laws came into force.',
    url: 'https://daily.raa.com.au/face-the-facts-about-sas-e-scooter-laws/',
  },

  electricDirtBikes: {
    text: "Electric bikes with a higher power output, or that work without pedalling, are illegal on South Australian roads and road-related areas. SA Police warns that some high-powered devices are marketed as e-bikes even though they perform more like motorcycles.",
    source: {
      label: "SA Police, 9 December 2026",
      url: "https://www.police.sa.gov.au/sa-police-news-assets/front-page-news/gifting-an-e-bike-this-christmas-make-sure-its-legal",
    },
  },

  reporting: {
    policeNonEmergency: '131 444',
    policeOnlineForm: {
      label: 'Report a crime to SAPOL',
      url: 'https://www.police.sa.gov.au/services-and-events/make-a-report-to-police/report-a-crime',
    },
    fairTrading: {
      label: 'Consumer and Business Services SA',
      url: 'https://www.sa.gov.au/topics/rights-and-law/consumer-rights/disputes/consumer-complaints',
      phone: '131 882',
    },
  },

  penalties: [
    { label: 'Unregistered Vehicle', cost: '$574–$2,298', desc: 'Illegal e-bikes classified as motor vehicles' },
    { label: 'Uninsured Vehicle', cost: '$574–$2,298', desc: 'Mandatory CTP insurance required' },
    { label: 'Unlicensed Rider', cost: 'Court', desc: 'Criminal record implications' },
    { label: 'No Helmet', cost: '~$205', desc: 'Approved helmet mandatory. Includes victims of crime levy' },
  ],

  footpathRule: {
    adultsAllowed: true,
    notes: 'Adults are allowed to ride e-bikes on footpaths in South Australia.',
  },

  minimumAge: {
    specified: false,
    notes: 'No minimum age specified for e-bike riders in South Australia.',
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
      date: '9 Dec 2026',
      title: "Police Urge Parents to Check an E-Bike Is Legal Before Buying",
      text: "South Australia Police warned that not every device sold as an e-bike is legal on roads and paths. Bikes changed to go past the speed or power limits, and throttle devices that go faster without pedalling, are not compliant. Riders may face enforcement action. Police suggest buying from a reputable retailer that can show the bike meets Australian requirements.",
      url: 'https://www.police.sa.gov.au/sa-police-news-assets/front-page-news/gifting-an-e-bike-this-christmas-make-sure-its-legal',
    },
    {
      date: '26 Jun 2026',
      title: 'SA E-Scooter/PMD Law Review Opens for Public Consultation',
      text: "SA's Department for Infrastructure and Transport opened public consultation (26 June – 16 August 2026) on how the July 2025 PMD laws are working, explicitly covering licensing requirements, speed limits, road network access, minimum age requirements, and police powers to remove or destroy illegal or misused devices.",
      url: 'https://dit.sa.gov.au/news/articles/2026/june/review-of-e-scooter-laws-commences',
    },
    {
      date: '17 Mar 2026',
      title: "'Easy to Modify, Hard to Police': SA Rider's Bike Hit 104 km/h",
      text: "ABC News reported on high-powered e-bikes built from online conversion kits appearing on South Australian roads — including one rider whose bike reached 104 km/h at full throttle, over four times the legal limit. Retailers told the ABC it was impossible to stop buyers modifying a bike after purchase: \"once someone leaves the store … they can do whatever it is they want to it.\"",
      url: 'https://www.abc.net.au/news/2026-03-17/e-bikes-easy-to-modify-but-hard-to-police/106450416',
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
      { label: 'DPTI SA: Cycling', url: 'https://www.dpti.sa.gov.au' },
    ],
    safety: [
      { label: 'Department for Infrastructure and Transport SA', url: 'https://www.dpti.sa.gov.au' },
    ],
  },

  flyer: {
    available: false,
  },
}
