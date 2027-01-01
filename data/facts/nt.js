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
      url: "https://legislation.nt.gov.au/api/sitecore/Act/PDF?id=12346",
      publisher: "NT Legislation",
      title: "Traffic Regulations 1999 (NT), Schedule 3: Australian Road Rules (reprint REPT009R1)",
      tier: "primary",
      accessed_on: "2027-01-01"
    },
    {
      id: "src.cth.adr-definitions",
      url: "https://www.legislation.gov.au/F2005L03850/2025-12-06/2025-12-06/text/original/epub/OEBPS/document_1/document_1.html",
      publisher: "Federal Register of Legislation",
      title: "Vehicle Standard (Australian Design Rule – Definitions and Vehicle Categories) 2005 (Cth), compilation C16 (6 Dec 2025)",
      tier: "primary",
      accessed_on: "2027-01-01"
    },
    {
      id: "src.nt.electric-scooters-and-bikes",
      url: "https://nt.gov.au/driving/safety/electric-scooters-and-bikes",
      publisher: "Northern Territory Government",
      title: "Electric scooters and bikes",
      tier: "official",
      published_on: "2026-08-25",
      accessed_on: "2027-01-01"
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
          id: "src.nt.traffic-regulations-1999",
          quote: "includes a power-assisted pedal cycle within the meaning of vehicle standards"
        },
        {
          id: "src.nt.traffic-regulations-1999",
          quote: "The definition includes vehicles referred to as pedalecs."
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
          id: "src.nt.traffic-regulations-1999",
          quote: "with an auxiliary motor capable of generating a power output over 200 watts"
        },
        {
          id: "src.nt.electric-scooters-and-bikes",
          quote: "receive a fine for driving an unregistered or uninsured motor vehicle"
        }
      ]
    },
    {
      id: "nt.modified_illegal",
      label: "Modified e-bikes",
      value: "Not legal once the bike goes past the legal e-bike limits",
      legal_status: "enacted",
      sources: [
        {
          id: "src.cth.adr-definitions",
          quote: "means an electrically-powered pedal cycle with a maximum continuous rated power of 250W"
        },
        {
          id: "src.nt.electric-scooters-and-bikes",
          quote: "exceeds these limits or does not meet one of the definitions above"
        },
        {
          id: "src.nt.electric-scooters-and-bikes",
          quote: "You can't ride a non-complying motor vehicle on roads, paths or other public places"
        }
      ]
    },
    {
      id: "nt.electric_dirt_bikes",
      label: "Electric dirt bikes and motorbikes",
      value: "Non-complying motor vehicles; not allowed on roads, paths or public places without an exemption",
      legal_status: "enacted",
      sources: [
        {
          id: "src.cth.adr-definitions",
          quote: "means an electrically-powered pedal cycle with a maximum continuous rated power of 250W"
        },
        {
          id: "src.nt.electric-scooters-and-bikes",
          quote: "You can't ride a non-complying motor vehicle on roads, paths or other public places"
        },
        {
          id: "src.nt.electric-scooters-and-bikes",
          quote: "receive a fine for driving unlicensed if you do not hold a driver licence or learner licence"
        }
      ]
    }
  ]
}
