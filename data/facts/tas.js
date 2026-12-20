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
      accessed_on: null
    },
    {
      id: "src.tas.power-assisted-bicycles",
      url: "https://www.transport.tas.gov.au/road_safety_and_rules/power_assisted_bicycles_e-bikes",
      publisher: "Department of State Growth (Tas)",
      title: "Power assisted bicycles (e-bikes)",
      tier: "official",
      published_on: "2026-07-20",
      accessed_on: "2026-12-20"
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
          id: "src.tas.road-rules-2019"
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
          id: "src.tas.road-rules-2019"
        },
        {
          id: "src.tas.power-assisted-bicycles",
          quote: "is cut off when a speed of 25 km/h is reached, or the cyclist is not pedaling and the travel speed exceeds 6 km/h."
        }
      ]
    }
  ]
}
