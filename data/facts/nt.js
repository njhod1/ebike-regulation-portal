// Northern Territory facts with dated sources (fact kit, see FACT_KIT.md).
// Every fact cites at least one source with a short verbatim quote copied from the page when it was read.
// The weekly source check confirms each quote is still on its page. legal_status: reported | proposed |
// announced | enacted | withdrawn ("in force" and "starts later" come from the dates).
// Legislation sources have accessed_on: null until someone opens them (registers block automated fetches).

export const ntFacts = {
  jurisdiction: "nt",
  review: {
    reviewed_on: "2026-12-20",
    review_by: "2027-03-20"
  },
  sources: [
    {
      id: "src.nt.traffic-regulations-1999",
      url: "https://legislation.nt.gov.au/en/Subordinate-Legislation/Traffic-Regulations-1999-SL-37",
      publisher: "NT Legislation",
      title: "Traffic Regulations 1999 (NT)",
      tier: "primary",
      accessed_on: null
    },
    {
      id: "src.nt.electric-scooters-and-bikes",
      url: "https://nt.gov.au/driving/safety/electric-scooters-and-bikes",
      publisher: "Northern Territory Government",
      title: "Electric scooters and bikes",
      tier: "official",
      published_on: "2026-08-25",
      accessed_on: "2026-12-20"
    }
  ],
  facts: [
    {
      id: "nt.ebike_types",
      label: "Legal e-bikes",
      value: "A pedelec (EPAC) meeting EN 15194, or a power-assisted bicycle of up to 200 W",
      legal_status: "enacted",
      sources: [
        {
          id: "src.nt.traffic-regulations-1999"
        },
        {
          id: "src.nt.electric-scooters-and-bikes",
          quote: "Electrically Power-Assisted Cycle (EPAC) – An e-bike that meets European safety standard EN 15194"
        },
        {
          id: "src.nt.electric-scooters-and-bikes",
          quote: "Power-assisted bicycle - An e-bike with a maximum power output of 200 watts"
        }
      ]
    },
    {
      id: "nt.illegal_ebike",
      label: "E-bikes outside these limits",
      value: "Treated as motor vehicles: riders can be fined for an unregistered or uninsured vehicle",
      legal_status: "enacted",
      sources: [
        {
          id: "src.nt.traffic-regulations-1999"
        },
        {
          id: "src.nt.electric-scooters-and-bikes",
          quote: "receive a fine for driving an unregistered or uninsured motor vehicle"
        }
      ]
    }
  ]
}
