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
      url: 'https://legislation.nsw.gov.au/view/html/inforce/current/sl-2014-0758',
      publisher: 'NSW Legislation',
      title: 'Road Rules 2014 (NSW)',
      tier: 'primary',
      accessed_on: null, // not opened yet: the cloud session cannot reach legislation.nsw.gov.au
    },
    {
      id: 'src.nsw.road-transport-act-2013',
      url: 'https://legislation.nsw.gov.au/view/html/inforce/current/act-2013-018',
      publisher: 'NSW Legislation',
      title: 'Road Transport Act 2013 (NSW)',
      tier: 'primary',
      accessed_on: null, // not opened yet, as above
    },
    {
      id: 'src.nsw.ebike-faqs',
      url: 'https://www.nsw.gov.au/driving-boating-and-transport/bikes-e-bikes-e-scooters/bicycles-electric-bikes/e-bike-faqs',
      publisher: 'NSW Government',
      title: 'E-bike FAQs',
      tier: 'official',
      published_on: '2026-09-23', // page modified date
      accessed_on: '2026-12-17',
    },
    {
      id: 'src.nsw.release-2026-05-28',
      url: 'https://www.nsw.gov.au/ministerial-releases/illegal-e-bike-riders-on-notice-over-seizures',
      publisher: 'NSW Government (ministerial release)',
      title: 'Fire up the crusher: Illegal e-bike riders on notice over seizures',
      tier: 'official',
      published_on: '2026-05-28',
      accessed_on: '2026-12-20',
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
        { id: 'src.nsw.road-rules-2014' },
        { id: 'src.nsw.ebike-faqs', quote: 'E-bikes powered up to 500W are currently legal to ride on NSW roads.' },
      ],
    },
    {
      id: 'nsw.en15194_required',
      label: 'EN 15194 needed to ride on the road',
      value: 'From 1 Mar 2029',
      legal_status: 'enacted',
      effective_from: '2029-03-01',
      sources: [
        { id: 'src.nsw.road-rules-2014' },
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
      effective_from: '2026-08-21', // commencement date still to be confirmed against the Act
      sources: [
        { id: 'src.nsw.road-transport-act-2013' },
        { id: 'src.nsw.release-2026-05-28', quote: 'If the bike is illegal, it can be seized and crushed.' },
      ],
    },
    {
      id: 'nsw.footpath_adults',
      label: 'Adults riding on the footpath',
      value: 'Not allowed (under 16s and some exempt riders may)',
      legal_status: 'enacted',
      sources: [
        { id: 'src.nsw.road-rules-2014' },
        { id: 'src.nsw.ebike-faqs', quote: 'adult riders are not allowed to ride on the footpath' },
      ],
    },
    {
      id: 'nsw.footpath_fine',
      label: 'Fine for an adult riding on the footpath',
      // The offence is in the Road Rules; the fine amount is likely set in the Road Transport (General)
      // Regulation 2021. Confirm and cite it at the legislation pass. Same for the helmet fine.
      value: '$140',
      legal_status: 'enacted',
      sources: [
        { id: 'src.nsw.road-rules-2014' },
        { id: 'src.nsw.ebike-faqs', quote: 'Riding on footpaths (adults): $140.' },
      ],
    },
    {
      id: 'nsw.helmet_fine',
      label: 'Fine for no helmet',
      value: 'From $423',
      legal_status: 'enacted',
      sources: [
        { id: 'src.nsw.road-rules-2014' },
        { id: 'src.nsw.ebike-faqs', quote: 'No helmet: from $423' },
      ],
    },
  ],
}
