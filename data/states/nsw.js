import { nswFacts } from '../facts/nsw.js'
export const nsw = {
  name: 'New South Wales',
  slug: 'nsw',
  abbreviation: 'NSW',
  facts: nswFacts,
  summary: '250W + EN 15194 is the NSW standard. Illegal e-bikes can be seized and crushed (from 21 Aug 2026).',

  seo: {
    title: 'Is My E-Bike Legal in NSW? 250W + EN 15194, Seizure & Penalties',
    description: 'Is your e-bike legal in NSW? 250W and EN 15194 is the standard. What makes an e-bike illegal, seizure powers, fines and what parents risk.',
    canonicalPath: '/nsw',
    ogImage: '/og-preview.png',
  },

  alertBanner: {
    show: true,
    color: 'red',
    text: '250W + EN 15194 IS THE NSW STANDARD · MODIFIED E-BIKES ARE NOT LEGAL · ILLEGAL E-BIKES CAN BE SEIZED AND CRUSHED',
  },

  stats: [
    { label: 'Standard', value: '250W + EN 15194' },
    { label: 'Speed Cut', value: '25 km/h' },
    { label: 'Min Age', value: 'None' },
    { label: 'Penalty', value: 'Seizure' },
  ],

  modifiedWarning: {
    text: [
      'An e-bike that has been unlocked, derestricted or fitted with a kit that takes it past the legal limits is illegal on NSW roads and public paths. That means a motor over 500 W, or motor help that continues above 25 km/h.',
      'A motor that can make more than 500 W is still illegal even if software holds it at 500 W or less.',
      'Riding one can bring penalties for an unregistered, uninsured motor vehicle, and police can seize the bike and have it crushed.',
    ],
    buying: {
      checks: [
        'Look for the EN 15194 mark, and ask the retailer to confirm the bike meets that standard.',
        'Look up the bike and its battery on the NSW Fair Trading public register of certified and approved models. Stickers can be faked.',
        'Avoid a bike sold as "unlockable". Once it is unlocked past the limits, it is illegal.',
        'Buying second-hand? Have a professional check it. Avoid second-hand batteries and DIY conversion kits.',
      ],
    },
    source: {
      label: 'NSW Government, E-bike FAQs',
      url: 'https://www.nsw.gov.au/driving-boating-and-transport/bikes-e-bikes-e-scooters/bicycles-electric-bikes/e-bike-faqs',
    },
  },

  keyDates: [
    {
      date: '1 Nov 2025',
      color: 'amber',
      text: '<strong>DIY-converted e-bikes banned from trains and Metro.</strong> Regular pedal bikes fitted with aftermarket batteries and motors — a known fire risk from poor-quality wiring and second-hand batteries — can no longer be carried in fare-paid areas of Sydney Trains, NSW TrainLink and Metro. Factory-built e-bikes and shared e-bikes are unaffected. Penalty: $400–$1,100.',
    },
    {
      date: '1 Feb 2026',
      color: 'amber',
      text: 'All new e-bikes sold in NSW must carry a Fair Trading <strong>Certificate of Approval</strong> and mandatory safety marking.',
    },
    {
      date: '24 Mar 2026',
      color: 'amber',
      text: '<strong>Road Transport Amendment (Non-registrable Motor Vehicles) Bill 2026</strong> introduced to NSW Parliament, giving police and Transport Authorised Officers power to seize and crush illegal e-bikes. Passed and assented 1 June 2026.',
    },
    {
      date: '27 Mar 2026',
      color: 'amber',
      text: 'Road Rules amended (rule 15–1, current version from 27 Mar 2026): the NSW-only <strong>500 W</strong> class is tolerated until the <strong>end of 28 Feb 2029</strong>, a transition for people who already own one. <strong>EN 15194</strong> (250 W) bikes stay legal after that.',
    },
    {
      date: '14 Aug 2026',
      color: 'amber',
      text: '<strong>Australian-first shared e-bike scheme laws.</strong> Shared/dockless e-bike operators must now get approval from Transport for NSW and authorisation from councils before deploying, meeting state-wide minimum standards for insurance, helmets, device standards, device ID, and trip/incident/complaint data. Penalties up to $55,000 plus $5,500/day for ongoing non-compliance, including failing to remove e-bikes from inappropriate locations.',
    },
    {
      date: '21 Aug 2026',
      color: 'red',
      text: '<strong>Seize-and-crush powers commence.</strong> NSW Police and Transport Authorised Officers can now seize any non-registrable e-bike used on a road or road-related area in the past 28 days that doesn\'t meet the legal e-bike limits (over 500 W continuous, or assistance that continues above 25 km/h). An owner who wasn\'t riding and didn\'t know or agree to the illegal use can appeal within 14 days of seizure; otherwise the bike is forfeited to the Crown after 15 days.',
    },
    {
      date: '1 Mar 2029',
      color: 'slate',
      text: 'Tolerance for the 500 W class ends. From this date only <strong>EN 15194</strong> e-bikes are allowed on NSW roads.',
    },
  ],

  compliance: {
    powerLimitW: 500,
    powerLimitNote: "NSW's standard is 250W and EN 15194. The 500W class is tolerated until the end of 28 Feb 2029. From 1 Mar 2029 only EN 15194 bikes are allowed.",
    gracePeriod: {
      exists: true,
      text: 'NSW&apos;s standard is 250 W and EN 15194. The government tolerates the 500 W class until the <strong>end of 28 Feb 2029</strong>, as a transition for people who already own one. Over 500 W, or capable of more than 500 W but software-limited, is illegal. If buying new, choose an EN 15194 bike: from 1 Mar 2029 only those are allowed.',
    },
    enStandard: {
      mandatoryFromDate: '1 Mar 2029',
      text: 'Sellers need a Fair Trading Certificate of Approval and safety marking, and must show a green (EN 15194) or red (not EN 15194) tag on each e-bike. EN 15194 is required for all road use from 1 March 2029.',
    },
  },

  seizure: {
    show: true,
    billName: 'Road Transport Amendment (Non-registrable Motor Vehicles) Act 2026',
    description: 'Under the Road Transport Amendment (Non-registrable Motor Vehicles) Act 2026 (amending the Road Transport Act 2013), non-compliant bikes can be seized and <strong>crushed</strong>. NSW Police use portable <strong>Dyno Units</strong> to test whether motor power cuts out at 25 km/h — if it doesn\'t, the bike is illegal.',
  },

  realRisk: {
    stat: '4 deaths, 233 injuries (2025)',
    detail: 'Transport for NSW data reported 4 e-bike-related deaths and 233 injuries in the first seven months of 2025 — a 77% rise on the 226 injuries recorded across all of 2024, when there were no deaths at all.',
    url: 'https://cityhub.com.au/77-increase-in-injuries-4-lives-lost-public-concern-over-e-bikes-mounts/',
  },

  electricDirtBikes: {
    text: 'An electric motorbike that runs on the throttle alone is not a legal e-bike. NSW says e-bikes that work on a throttle without pedalling can only be ridden on private property, and motorcycles must be registered and insured, with a licensed rider, to use the road network. Police can seize illegal ones and have them crushed.',
    source: {
      label: 'NSW Government, E-bike FAQs',
      url: 'https://www.nsw.gov.au/driving-boating-and-transport/bikes-e-bikes-e-scooters/bicycles-electric-bikes/e-bike-faqs',
    },
  },

  reporting: {
    policeNonEmergency: '131 444',
    policeOnlineForm: null,
    fairTrading: {
      label: 'NSW Fair Trading — general complaint form',
      url: 'https://www.nsw.gov.au/departments-and-agencies/fair-trading/complaints-and-enquiries/how-nsw-fair-trading-handles-general-complaints/general-complaint-form',
      phone: '13 32 20',
    },
  },

  penalties: [
    { label: 'Unregistered Vehicle', cost: '$686–$2,200', desc: 'Illegal e-bikes classified as motor vehicles' },
    { label: 'Uninsured Vehicle', cost: '$686–$5,500', desc: 'Mandatory CTP insurance required' },
    { label: 'Unlicensed Rider', cost: 'Court', desc: 'Criminal record implications' },
    { label: 'Adult on Footpath', cost: '$144', desc: 'Adults may not ride on footpaths' },
    { label: 'No Helmet', cost: '$434', desc: 'Approved helmet mandatory' },
  ],

  minimumAge: {
    specified: false,
    notes: 'No minimum age is in force for e-bike riders in NSW. A minimum age is under consideration.',
  },

  footpathRule: {
    adultsAllowed: false,
    speedLimit: null,
    notes: 'Adults may not ride on footpaths (fine $144). Riders under 16, and some exempt riders, may.',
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
      question: "Is the motor rated at 500W or less (continuous, not peak) on the manufacturer's label?",
      info: "Check the frame or near the motor. A motor that can produce more than 500W but is limited by software is still illegal, and so is a bike that has been unlocked or modified. NSW's standard is 250W and EN 15194; a 251–500W bike is tolerated until 28 Feb 2029 only.",
    },
    {
      id: 'speed',
      question: "Does motor assistance cut out automatically at 25 km/h?",
      info: "If the motor keeps pushing past 25 km/h without pedalling, the bike is non-compliant regardless of its rated wattage.",
    },
  ],

  notices: [
    {
      date: '22 Dec 2026',
      title: '18 E-Bikes Seized in Newcastle and the Hunter Before Christmas',
      text: 'NSW Police and Transport for NSW seized 18 e-bikes and two e-scooters in an eight-hour Operation E-Voltage patrol on Tuesday 22 December. Police said none of them met NSW requirements, and 17 of the e-bikes had been modified to keep assisting the rider past 25 km/h. The operation led to seven charges, 23 penalty notices and 38 cautions. Police urged parents to make sure a bike complies with NSW standards, warned that illegal bikes can be seized and destroyed, and said patrols will continue over the holidays.',
      url: 'https://newy.com.au/2026/12/23/police-seize-18-e-bikes-across-newcastle-and-the-hunter-as-parents-warned-ahead-of-christmas/',
    },
    {
      date: '24 Nov 2026',
      title: '61 E-Bikes Seized in Two Days Across Southern and Eastern Sydney',
      text: 'NSW Police and Transport for NSW seized 61 e-bikes and seven e-scooters on 20 and 21 November in the South Sydney, Sutherland Shire, St George and Eastern Beaches areas. Police urged parents buying an e-bike for Christmas to make sure it complies with the law.',
      url: 'https://www.miragenews.com/68-e-bikes-seized-operation-trance-1782202/',
    },
    {
      date: '12 Nov 2026',
      title: 'Minimum Age for E-Bikes Delayed',
      text: 'Bicycle Network reports that details of NSW\'s proposed e-bike minimum age "have been further delayed until the state election in March 2027", with Transport Minister John Graham saying the immediate priority is seizing and crushing illegal and modified e-bikes. No minimum age has been set yet.',
      url: 'https://bicyclenetwork.com.au/newsroom/2026/11/12/nsw-delays-e-bike-age-laws-until-2027-election/',
    },
    {
      date: '5 Nov 2026',
      title: '10 Illegal E-Bikes Seized in Hunter Operation',
      text: 'A NSW Police and Transport for NSW joint operation around Maitland on 5 November seized 10 illegal e-bikes, plus two petrol-powered bicycles, two e-scooters and a trail bike, and issued 26 penalty notices. Police urged parents to check an e-bike complies before buying it.',
      url: 'https://www.police.nsw.gov.au/news/news_article?sq_content_src=%2BdXJsPWh0dHBzJTNBJTJGJTJGZWJpenByZC5wb2xpY2UubnN3Lmdvdi5hdSUyRm1lZGlhJTJGMTI5NTc2Lmh0bWwmYWxsPTE%3D',
    },
    {
      date: '16 Oct 2026',
      title: '22 More Illegal E-Bikes Seized Across Southern Sydney and the Illawarra',
      text: 'NSW Police and Transport for NSW ran a six-hour joint operation (2pm–8pm, Friday 16 Oct) across Cronulla, Wollongong and Shellharbour, seizing 22 non-compliant e-bikes, issuing 9 penalty notices and 4 cautions. One seized bike had been modified to travel at 50 km/h and several others to over 40 km/h. Police described it as the second operation since the new seizure laws took effect; Traffic and Highway Patrol Commander Assistant Commissioner David Driver warned that illegal or modified e-bikes may be seized, assessed and destroyed. During the operation a senior constable suffered a serious leg injury when allegedly struck by a rider who fled on an e-bike at Shell Cove; the officer was in a stable condition in hospital.',
      url: 'https://www.police.nsw.gov.au/news/news_article?sq_content_src=%2BdXJsPWh0dHBzJTNBJTJGJTJGZWJpenByZC5wb2xpY2UubnN3Lmdvdi5hdSUyRm1lZGlhJTJGMTI5MjM2Lmh0bWwmYWxsPTE%3D',
    },
    {
      date: '1 Oct 2026',
      title: '23 of the Northern Beaches E-Bikes Crushed; St Vincent\'s Reports 22% Rise in Injuries',
      text: 'NSW Police and Transport for NSW followed through on Operation E-Voltage, destroying 23 of the 36 high-powered e-bikes seized on the Northern Beaches in September — among them a bike capable of exceeding 90 km/h and others with overridden speed limiters. In the same report, St Vincent\'s Hospital Sydney said e-bike-related injury presentations rose 22% from January–July 2026 versus the same period in 2025, with 42% of those cases serious enough to require a trauma response.',
      url: 'https://www.abc.net.au/news/2026-10-01/nsw-illegal-ebikes-seized-and-destroyed-northern-beaches/107216370',
    },
    {
      date: '29 Sep 2026',
      title: 'Broadcaster Margaret Throsby Injured, Calls for Stricter Under-Age E-Bike Laws',
      text: 'Former ABC Classic presenter Margaret Throsby, 84, suffered a broken hip, broken thumb and head injuries after being struck by a large "fat bike" e-bike ridden by two teenage boys in the Illawarra. The riders apologised and stayed with her until emergency services arrived. Throsby has since called for stricter legislation on e-bike use by children, describing it as "civically irresponsible" to allow unlicensed minors to ride heavy, fast e-bikes.',
      url: 'https://www.abc.net.au/news/2026-09-29/margaret-throsby-injured-hit-by-e-bike/107204210',
    },
    {
      date: '11 Sep 2026',
      title: 'Operation E-Voltage — 36 Illegal E-Bikes Seized on Northern Beaches',
      text: 'NSW Police, Transport for NSW and the Bike Coordination and Training Unit ran a joint operation across Manly, Curl Curl, Dee Why, Warriewood and Avalon Beach, using drones to track riders and set up checkpoints. Result: 36 non-compliant e-bikes seized for destruction, 16 penalty notices and 46 caution notices (helmet and mobile phone offences). One e-bike seized from a 14-year-old at Warriewood was allegedly capable of exceeding 90 km/h. Owners have two weeks to appeal before their bikes are crushed.',
      url: 'https://www.theguardian.com/world/2026/sep/12/nsw-police-seize-illegal-ebikes-northern-beaches-crushed',
    },
    {
      date: '26 Aug 2026',
      title: 'NSW Productivity Commission Recommends Against Mandatory E-Bike Insurance',
      text: 'The NSW Productivity and Equality Commission published "Review of insurance settings for e-micromobility devices in NSW" (dated 26 August 2026), after the Minister for Transport asked it in June 2026 to review the appropriateness and effectiveness of current insurance settings for e-micromobility riders. Its key findings: mandatory insurance schemes would impose net costs on the NSW community of between $470 million and $1 billion, while measures that improve rider safety through education and enforcement would instead deliver a $55 million net benefit. Rather than introducing mandatory insurance requirements for private device owners, the Commission recommended prioritising expanded public education campaigns, targeted enforcement of existing road rules and device standards, greater coordination between government agencies, schools and community organisations, increased visibility of enforcement in high-risk areas, and data-driven compliance interventions — presenting six policy options in total to the Minister for Transport. NSW e-bike household ownership rose from around 2% of households in 2019 to approximately 8% in 2025.',
      url: 'https://www.nsw.gov.au/departments-and-agencies/nsw-productivity-and-equality-commission/document-library/review-of-insurance-settings-for-e-micromobility-devices-nsw',
    },
    {
      date: 'Mar 2026',
      title: 'Tweed Shire Enforcement Blitz',
      text: 'NSW Police and Transport for NSW ran a paired blitz in Tweed Shire: one week of pop-up education stalls, followed by one week of active fines. Fines issued: $410 (no helmet) · $136 (adult footpath riding) · from $723 (illegal modifications). This model is being rolled out to other known hotspot corridors.',
      url: 'https://www.tweed.nsw.gov.au/council/news-updates/latest-news/general-news/ebike-blitz',
    },
    {
      date: '21 May 2026',
      title: 'Operation Cyclesafe — 35 E-Bikes Crushed in Tweed/Byron, 23 More Before the Courts',
      text: 'Following almost a year of targeted enforcement under Operation Cyclesafe, Tweed/Byron Police District had 35 confiscated e-bikes destroyed — batteries removed, then dismantled at a waste management facility. Forfeiture applications for a further 23 e-bikes remained before the courts. Most bikes were confiscated over excessive speed, irresponsible behaviour and unsafe riding; officers engaged with hundreds of e-bike riders across the region during the operation.',
      url: 'https://www.abc.net.au/news/2026-06-24/e-bike-tweed-police-blitz/106831920',
    },
    {
      date: 'Feb 2026',
      title: 'Roadside Dyno Units Deployed',
      text: '3 portable dynamometer units — funded at $100,000 from the Community Road Safety Fund — are trialling roadside testing at known illegal e-bike hotspots. Units verify whether the motor cuts out at 25 km/h. The NRMA has noted 3 units is insufficient for the scale of the problem. The approach is modelled on WA\'s Operation Moorhead (Jan 2026), which ultimately seized 76 e-rideables and charged 76 offenders — 61 juveniles and 15 adults — across 183 offences in Perth.',
      url: 'https://www.mynrma.com.au/open-road/news/2026/tighter-laws-for-e-bikes',
    },
    {
      date: '2024–2025',
      title: 'Northern Beaches "Know the Code" Campaign',
      text: 'Australia\'s first behavioural-change e-bike safety campaign, targeting teenage riders and parents. Delivered via 60 signage locations, school posters, social media, and partnerships with Bicycle NSW and local police. Council reports a reduction in complaints. Important limitation: councils have no enforcement power — education only. Northern Beaches Council has formally lobbied the NSW Government for enforcement powers to be transferred to councils.',
      url: 'https://www.northernbeaches.nsw.gov.au/council/news/media-releases/stronger-approach-to-use-e-bikes-and-e-scooters-welcome',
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
      { label: 'Road Rules 2014 (NSW)', url: 'https://legislation.nsw.gov.au/view/html/inforce/current/sl-2014-0758' },
      { label: 'Road Transport Act 2013 (NSW)', url: 'https://legislation.nsw.gov.au/view/html/inforce/current/act-2013-018' },
      { label: 'Road Vehicle Standards Act 2018 (Cth)', url: 'https://www.legislation.gov.au/Series/C2018A00061' },
    ],
    safety: [
      { label: 'TfNSW: E-bike Safety & Compliance', url: 'https://www.transport.nsw.gov.au/roadsafety/bicycle-riders/ebikes' },
      { label: 'NSW Government: E-Bike FAQs', url: 'https://www.nsw.gov.au/driving-boating-and-transport/bikes-e-bikes-e-scooters/bicycles-electric-bikes/e-bike-faqs' },
      { label: 'Safety on Wheels — Parents & Carers Guide (TfNSW PDF)', url: 'https://www.transport.nsw.gov.au/system/files/media/documents/2025/crs_safety_on_wheels.pdf' },
    ],
  },

  flyer: {
    available: false,
    pdfPath: '/ebike_national_flyer.pdf',
  },
}
