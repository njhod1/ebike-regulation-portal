// Victoria facts with dated sources (fact kit, see FACT_KIT.md).
// Every fact cites at least one source with a short verbatim quote copied from the page when it was read.
// The weekly source check confirms each quote is still on its page. legal_status: reported | proposed |
// announced | enacted | withdrawn ("in force" and "starts later" come from the dates).
// Legislation sources have accessed_on: null until someone opens them (registers block automated fetches).

export const vicFacts = {
  jurisdiction: "vic",
  review: {
    reviewed_on: "2026-12-20",
    review_by: "2027-03-20"
  },
  sources: [
    {
      id: "src.vic.road-rules-2017",
      url: "https://www.legislation.vic.gov.au/in-force/statutory-rules/road-safety-road-rules-2017/",
      publisher: "Victorian Legislation",
      title: "Road Safety Road Rules 2017 (Vic)",
      tier: "primary",
      accessed_on: null
    },
    {
      id: "src.vic.police-ebike-safety",
      url: "https://www.police.vic.gov.au/e-bike-safety",
      publisher: "Victoria Police",
      title: "Electric bike (e-bike) safety",
      tier: "official",
      published_on: "2026-06-15",
      accessed_on: "2026-12-20"
    },
    {
      id: "src.vic.transport-electric-bikes",
      url: "https://transport.vic.gov.au/road-rules-and-safety/bicycles/electric-bikes",
      publisher: "Department of Transport and Planning (Vic)",
      title: "Electric bikes",
      tier: "official",
      accessed_on: "2026-12-20"
    }
  ],
  facts: [
    {
      id: "vic.power_limit",
      label: "Maximum motor power",
      value: "250 W continuous for a pedelec (EPAC), or 200 W for a power-assisted pedal cycle",
      legal_status: "enacted",
      sources: [
        {
          id: "src.vic.road-rules-2017"
        },
        {
          id: "src.vic.police-ebike-safety",
          quote: "a maximum continuous rated power output of no more than 250 watts"
        },
        {
          id: "src.vic.police-ebike-safety",
          quote: "PACs have one or more motors attached, with a combined maximum power output of up to 200 watts."
        }
      ]
    },
    {
      id: "vic.speed_cutoff",
      label: "Motor cuts out at",
      value: "25 km/h",
      legal_status: "enacted",
      sources: [
        {
          id: "src.vic.road-rules-2017"
        },
        {
          id: "src.vic.police-ebike-safety",
          quote: "The motor must cut off once you reach 25 kilometres per hour."
        }
      ]
    },
    {
      id: "vic.min_age",
      label: "Minimum age and licence",
      value: "No minimum age; no licence needed",
      legal_status: "enacted",
      sources: [
        {
          id: "src.vic.road-rules-2017"
        },
        {
          id: "src.vic.police-ebike-safety",
          quote: "People of any age can ride an e-bike without a licence in Victoria."
        }
      ]
    },
    {
      id: "vic.footpath",
      label: "Riding on the footpath",
      value: "Under 13 only (older riders only when accompanying a child under 13)",
      legal_status: "enacted",
      sources: [
        {
          id: "src.vic.road-rules-2017"
        },
        {
          id: "src.vic.police-ebike-safety",
          quote: "people 13 years and older cannot ride on the footpath, unless accompanying someone younger than 13."
        }
      ]
    },
    {
      id: "vic.illegal_ebike",
      label: "E-bikes over the limits",
      value: "Treated as unregistered motor vehicles; fines of over $1,000",
      legal_status: "enacted",
      sources: [
        {
          id: "src.vic.road-rules-2017"
        },
        {
          id: "src.vic.police-ebike-safety",
          quote: "You cannot register your e-bike as a vehicle in Victoria."
        },
        {
          id: "src.vic.transport-electric-bikes",
          quote: "significant fines of over $1000 apply."
        }
      ]
    }
  ]
}
