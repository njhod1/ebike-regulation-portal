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
      url: "https://content.legislation.vic.gov.au/sites/default/files/2026-10/17-41sra027-authorised.pdf",
      publisher: "Victorian Legislation",
      title: "Road Safety Road Rules 2017 (Vic)",
      tier: "primary",
      accessed_on: "2026-12-20"
    },
    {
      id: "src.cth.adr-definitions",
      url: "https://www.legislation.gov.au/F2005L03850/2025-12-06/2025-12-06/text/original/epub/OEBPS/document_1/document_1.html",
      publisher: "Federal Register of Legislation",
      title: "Vehicle Standard (Australian Design Rule – Definitions and Vehicle Categories) 2005 (Cth), compilation C16 (6 Dec 2025)",
      tier: "primary",
      accessed_on: "2026-12-24"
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
      url: "https://transport.vic.gov.au/road-and-active-transport/active-transport/bicycles/electric-bikes",
      publisher: "Department of Transport and Planning (Vic)",
      title: "Electric bikes",
      tier: "official",
      accessed_on: "2026-12-24"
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
          id: "src.vic.road-rules-2017",
          quote: "includes a power-assisted pedal cycle within the meaning of vehicle standards"
        },
        {
          id: "src.cth.adr-definitions",
          quote: "means an electrically-powered pedal cycle with a maximum continuous rated power of 250W"
        },
        {
          id: "src.cth.adr-definitions",
          quote: "with a combined maximum power output not exceeding 200 watts"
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
          id: "src.cth.adr-definitions",
          quote: "the cycle reaches a speed of 25 km/h"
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
          id: "src.vic.road-rules-2017",
          quote: "The rider of a bicycle who is 13 years old or older must not ride on a footpath except"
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
          id: "src.vic.road-rules-2017",
          quote: "any vehicle with an auxiliary motor capable of generating a power output over 200 watts"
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
    },
    {
      id: "vic.modified_illegal",
      label: "Modified e-bikes",
      value: "Illegal to ride in public as a bicycle",
      legal_status: "enacted",
      sources: [
        {
          id: "src.cth.adr-definitions",
          quote: "means an electrically-powered pedal cycle with a maximum continuous rated power of 250W"
        },
        {
          id: "src.vic.police-ebike-safety",
          quote: "E-bikes with the following modifications are illegal to ride on public roads and areas as a bicycle"
        },
        {
          id: "src.vic.police-ebike-safety",
          quote: "toggle switches to override the power and wattage limits"
        },
        {
          id: "src.vic.transport-electric-bikes",
          quote: "have toggle switches or other tampering that allows the e-bike to override the legal power and wattage limits"
        }
      ]
    },
    {
      id: "vic.electric_dirt_bikes",
      label: "Electric dirt bikes and motorbikes",
      value: "Non-compliant motor vehicles; private property only",
      legal_status: "enacted",
      sources: [
        {
          id: "src.cth.adr-definitions",
          quote: "means an electrically-powered pedal cycle with a maximum continuous rated power of 250W"
        },
        {
          id: "src.vic.police-ebike-safety",
          quote: "These are considered non-compliant motor vehicles and cannot be legally registered."
        },
        {
          id: "src.vic.police-ebike-safety",
          quote: "You can only ride these types bikes on private property."
        }
      ]
    }
  ]
}
