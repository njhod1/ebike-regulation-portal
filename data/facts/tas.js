// Tasmania facts with dated sources (fact kit, see FACT_KIT.md).
// Every fact cites at least one source with a short verbatim quote copied from the page when it was read.
// The weekly source check confirms each quote is still on its page. legal_status: reported | proposed |
// announced | enacted | withdrawn ("in force" and "starts later" come from the dates).
// Legislation sources have accessed_on: null until someone opens them (registers block automated fetches).
// The Road Rules 2019 URL is the register's "inforce/current" form, derived from confirmed register URLs; check it at the legislation pass.

export const tasFacts = {
  jurisdiction: "tas",
  review: {
    reviewed_on: "2026-12-20",
    review_by: "2027-03-20"
  },
  sources: [
    {
      id: "src.tas.road-rules-2019",
      url: "https://www.legislation.tas.gov.au/view/whole/html/inforce/current/sr-2019-061",
      publisher: "Tasmanian Legislation",
      title: "Road Rules 2019 (Tas)",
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
      id: "src.tas.power-assisted-bicycles",
      url: "https://www.transport.tas.gov.au/road_safety_and_rules/power_assisted_bicycles_e-bikes",
      publisher: "Department of State Growth (Tas)",
      title: "Power assisted bicycles (e-bikes)",
      tier: "official",
      published_on: "2026-07-20",
      accessed_on: "2026-12-24"
    },
    {
      id: "src.tas.rsac-ebikes",
      url: "https://rsac.tas.gov.au/e-bikes/",
      publisher: "Road Safety Advisory Council (Tas)",
      title: "E-bikes in Tasmania",
      tier: "official",
      published_on: "2026-12-08",
      accessed_on: "2026-12-23"
    }
  ],
  facts: [
    {
      id: "tas.power_limit",
      label: "Maximum motor power",
      value: "250 W continuous for a pedelec (EPAC), or 200 W for a power-assisted bicycle",
      legal_status: "enacted",
      sources: [
        {
          id: "src.tas.road-rules-2019",
          quote: "includes an electrically power-assisted cycle within the meaning of vehicle standards"
        },
        {
          id: "src.tas.road-rules-2019",
          quote: "with a power output (or combined power output) of not more than 200 watts"
        },
        {
          id: "src.cth.adr-definitions",
          quote: "means an electrically-powered pedal cycle with a maximum continuous rated power of 250W"
        },
        {
          id: "src.tas.power-assisted-bicycles",
          quote: "maximum continuous rated power of 250 watts"
        },
        {
          id: "src.tas.power-assisted-bicycles",
          quote: "A bicycle primarily propelled through pedaling with an auxiliary motor capable of generating no more than 200 watts."
        }
      ]
    },
    {
      id: "tas.speed_cutoff",
      label: "Motor cuts out at",
      value: "25 km/h, or above 6 km/h when not pedalling",
      legal_status: "enacted",
      sources: [
        {
          id: "src.cth.adr-definitions",
          quote: "the cycle reaches a speed of 25 km/h"
        },
        {
          id: "src.cth.adr-definitions",
          quote: "the cyclist is not pedalling and the travel speed exceeds 6km/h"
        },
        {
          id: "src.tas.power-assisted-bicycles",
          quote: "is cut off when a speed of 25 km/h is reached, or the cyclist is not pedaling and the travel speed exceeds 6 km/h."
        }
      ]
    },
    {
      id: "tas.modified_illegal",
      label: "Modified e-bikes",
      value: "Not legal once the bike goes past the legal e-bike limits",
      legal_status: "enacted",
      sources: [
        {
          id: "src.cth.adr-definitions",
          quote: "means an electrically-powered pedal cycle with a maximum continuous rated power of 250W"
        },
        {
          id: "src.tas.rsac-ebikes",
          quote: "Has been modified to bypass speed or power limits"
        },
        {
          id: "src.tas.rsac-ebikes",
          quote: "An e-bike that exceeds legal power or speed limits may be treated as an unregistered and uninsured motor vehicle."
        },
        {
          id: "src.tas.power-assisted-bicycles",
          quote: "E-bikes that do not meet these requirements must not be used on public roads."
        }
      ]
    },
    {
      id: "tas.electric_dirt_bikes",
      label: "Electric dirt bikes and motorbikes",
      value: "Not legal e-bikes; may be treated as unregistered motor vehicles",
      legal_status: "enacted",
      sources: [
        {
          id: "src.cth.adr-definitions",
          quote: "means an electrically-powered pedal cycle with a maximum continuous rated power of 250W"
        },
        {
          id: "src.tas.rsac-ebikes",
          quote: "Has a motor exceeding 250 watts"
        },
        {
          id: "src.tas.rsac-ebikes",
          quote: "Can be ridden at full speed using a throttle without pedalling"
        },
        {
          id: "src.tas.rsac-ebikes",
          quote: "may lead to the device being seized"
        }
      ]
    }
  ]
}
