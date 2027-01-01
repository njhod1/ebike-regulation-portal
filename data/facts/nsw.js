// NSW facts with dated sources. Pilot for the fact kit (see FACT_KIT.md).
// Every fact cites at least one source with a short verbatim quote copied from the page when it was read.
// The weekly source check (scripts/check-sources.mjs) confirms each quote is still on its page.
// legal_status: reported | proposed | announced | enacted | withdrawn. "Effective" and "scheduled" are worked
// out from the dates, never stored. A merged pull request that changes this file is the approval record.

export const nswFacts = {
  jurisdiction: 'nsw',
  review: { reviewed_on: '2026-12-20', review_by: '2027-03-20' },

  sources: [
    {
      id: 'src.nsw.road-rules-2014',
      url: 'https://legislation.nsw.gov.au/view/whole/html/inforce/current/sl-2014-0758',
      publisher: 'NSW Legislation',
      title: 'Road Rules 2014 (NSW), version in force from 16 Dec 2026',
      tier: 'primary',
      accessed_on: '2026-12-20', // opened in a real browser; the register blocks automated fetches (Cloudflare)
    },
    {
      id: 'src.nsw.road-transport-act-2013',
      url: 'https://legislation.nsw.gov.au/view/whole/html/inforce/current/act-2013-018',
      publisher: 'NSW Legislation',
      title: 'Road Transport Act 2013 (NSW)',
      tier: 'primary',
      accessed_on: '2026-12-20', // opened in a real browser, as above
    },
    {
      id: 'src.nsw.road-transport-general-reg-2021',
      url: 'https://legislation.nsw.gov.au/view/whole/html/inforce/current/sl-2021-0487',
      publisher: 'NSW Legislation',
      title: 'Road Transport (General) Regulation 2021 (NSW): penalty levels (s 134) and penalty notice offences (Sch 5)',
      tier: 'primary',
      accessed_on: '2026-12-20', // opened in a real browser, as above
    },
    {
      id: 'src.nsw.ebike-faqs',
      url: 'https://www.nsw.gov.au/driving-boating-and-transport/bikes-e-bikes-e-scooters/bicycles-electric-bikes/e-bike-faqs',
      publisher: 'NSW Government',
      title: 'E-bike FAQs',
      tier: 'official',
      published_on: '2026-09-23', // page modified date
      accessed_on: '2027-01-01',
    },
    {
      id: 'src.nsw.release-2026-05-28',
      url: 'https://www.nsw.gov.au/ministerial-releases/illegal-e-bike-riders-on-notice-over-seizures',
      publisher: 'NSW Government (ministerial release)',
      title: 'Fire up the crusher: Illegal e-bike riders on notice over seizures',
      tier: 'official',
      published_on: '2026-05-28',
      accessed_on: '2027-01-01',
    },
  ],

  facts: [
    {
      id: 'nsw.power_limit',
      label: 'Maximum motor power',
      value: '500 W continuous (250 W to 500 W tolerated until the end of 28 Feb 2029)',
      legal_status: 'enacted',
      effective_to: '2029-03-01',
      sources: [
        { id: 'src.nsw.road-rules-2014', quote: 'the vehicle has a maximum continuous rated power of 500 watts' },
        { id: 'src.nsw.road-rules-2014', quote: 'are repealed on 28 February 2029 at the end of the day' },
        { id: 'src.nsw.ebike-faqs', quote: 'E-bikes powered up to 500W are currently legal to ride on NSW roads.' },
      ],
    },
    {
      id: 'nsw.modified_illegal',
      label: 'Modified e-bikes',
      value: 'Illegal once the bike no longer meets the legal e-bike definition',
      legal_status: 'enacted',
      sources: [
        { id: 'src.nsw.road-rules-2014', quote: 'the vehicle has a maximum continuous rated power of 500 watts' },
        { id: 'src.nsw.ebike-faqs', quote: 'If an e-bike is modified so that it no longer complies with the definition of a legal type of e-bike' },
        { id: 'src.nsw.ebike-faqs', quote: 'limited by software to operate at 500 watts or lower, it is still illegal' },
      ],
    },
    {
      id: 'nsw.en15194_required',
      label: 'EN 15194 needed to ride on the road',
      value: 'From 1 Mar 2029',
      legal_status: 'enacted',
      effective_from: '2029-03-01',
      sources: [
        { id: 'src.nsw.road-rules-2014', quote: 'electrically power-assisted cycle or EPAC means a vehicle that complies with the requirements of EN 15194' },
        { id: 'src.nsw.road-rules-2014', quote: 'are repealed on 28 February 2029 at the end of the day' },
        { id: 'src.nsw.ebike-faqs', quote: 'To be used on NSW roads e-bikes must comply with EN 15194 standard from 1 March 2029.' },
      ],
    },
    {
      id: 'nsw.power_cap_250w',
      label: 'Power limit cut from 500 W to 250 W',
      value: 'Government policy, in line with other states',
      legal_status: 'announced',
      sources: [
        { id: 'src.nsw.release-2026-05-28', quote: 'Reducing the 500-watt e-bike power limit to 250-watts' },
      ],
    },
    {
      id: 'nsw.seizure_powers',
      label: 'Police can seize and crush illegal e-bikes',
      value: 'In force from 21 Aug 2026',
      legal_status: 'enacted',
      // s 79A was inserted by the Road Transport Amendment (Non-registrable Motor Vehicles) Act 2026: it is absent
      // from the point-in-time version for 20 Aug 2026 and present from 21 Aug 2026.
      effective_from: '2026-08-21',
      sources: [
        { id: 'src.nsw.road-transport-act-2013', quote: 'Power to seize non-registrable motor vehicles' },
        { id: 'src.nsw.road-transport-act-2013', quote: 'A police officer or another authorised officer may seize a motor vehicle if the officer has a reasonable suspicion that' },
        { id: 'src.nsw.release-2026-05-28', quote: 'If the bike is illegal, it can be seized and crushed.' },
      ],
    },
    {
      id: 'nsw.footpath_adults',
      label: 'Adults riding on the footpath',
      value: 'Not allowed (under 16s and some exempt riders may)',
      legal_status: 'enacted',
      sources: [
        { id: 'src.nsw.road-rules-2014', quote: 'The rider of a bicycle who is 16 years old or older must not ride on a footpath unless' },
        { id: 'src.nsw.ebike-faqs', quote: 'adult riders are not allowed to ride on the footpath' },
      ],
    },
    {
      id: 'nsw.footpath_fine',
      label: 'Fine for an adult riding on the footpath',
      // The offence is rule 250 of the Road Rules. Sch 5 of the General Regulation puts rule 250 at penalty Level 2,
      // and s 134 sets Level 2 at $144. The NSW FAQ still says $140 (an older amount), so the FAQ is not cited here.
      value: '$144',
      legal_status: 'enacted',
      sources: [
        { id: 'src.nsw.road-rules-2014', quote: 'The rider of a bicycle who is 16 years old or older must not ride on a footpath unless' },
        { id: 'src.nsw.road-transport-general-reg-2021', quote: '247B, 248, 249, 250, 251, 252, 253' },
        { id: 'src.nsw.road-transport-general-reg-2021', quote: 'Level 2 means a penalty of $144' },
      ],
    },
    {
      id: 'nsw.helmet_fine',
      label: 'Fine for no helmet',
      // Rule 256 is at penalty Level 5 in Sch 5; s 134 sets Level 5 at $434. The NSW FAQ still says from $423.
      value: '$434',
      legal_status: 'enacted',
      sources: [
        { id: 'src.nsw.road-rules-2014', quote: 'The rider of a bicycle must wear an approved bicycle helmet securely fitted and fastened' },
        { id: 'src.nsw.road-transport-general-reg-2021', quote: 'Rules 254, 256 and 262–9' },
        { id: 'src.nsw.road-transport-general-reg-2021', quote: 'Level 5 means a penalty of $434' },
      ],
    },
    {
      id: 'nsw.electric_dirt_bikes',
      label: 'Electric dirt bikes and motorbikes',
      value: 'Not legal e-bikes; motorcycles need registration, insurance and a licensed rider',
      legal_status: 'enacted',
      sources: [
        { id: 'src.nsw.road-rules-2014', quote: 'the vehicle has a maximum continuous rated power of 500 watts' },
        { id: 'src.nsw.ebike-faqs', quote: 'must be registered and insured, and require a licensed rider to be legally ridden on the road network' },
        { id: 'src.nsw.ebike-faqs', quote: 'are illegal and can only be ridden on private property' },
      ],
    },
  ],
}
