// Queensland facts with dated sources (fact kit, see FACT_KIT.md).
// Every fact cites at least one source with a short verbatim quote copied from the page when it was read.
// The weekly source check confirms each quote is still on its page. legal_status: reported | proposed |
// announced | enacted | withdrawn ("in force" and "starts later" come from the dates).
// Legislation sources have accessed_on: null until someone opens them (registers block automated fetches).

export const qldFacts = {
  jurisdiction: "qld",
  review: {
    reviewed_on: "2026-12-20",
    review_by: "2027-03-20"
  },
  sources: [
    {
      id: "src.qld.road-rules-reg-2009",
      url: "https://www.legislation.qld.gov.au/view/whole/html/inforce/current/sl-2009-0194",
      publisher: "Queensland Legislation",
      title: "Transport Operations (Road Use Management—Road Rules) Regulation 2009",
      tier: "primary",
      accessed_on: "2026-12-20"
    },
    {
      id: "src.qld.road-use-act-1995",
      url: "https://www.legislation.qld.gov.au/view/whole/html/inforce/current/act-1995-009",
      publisher: "Queensland Legislation",
      title: "Transport Operations (Road Use Management) Act 1995",
      tier: "primary",
      accessed_on: "2026-12-20"
    },
    {
      id: "src.qld.police-powers-act-2000",
      url: "https://www.legislation.qld.gov.au/view/whole/html/inforce/current/act-2000-005",
      publisher: "Queensland Legislation",
      title: "Police Powers and Responsibilities Act 2000",
      tier: "primary",
      accessed_on: "2026-12-20"
    },
    {
      id: "src.qld.ebike-rules",
      url: "https://www.qld.gov.au/transport/safety/rules/wheeled-devices/electric-bicycle-rules",
      publisher: "Queensland Government",
      title: "E-Bike rules in Queensland",
      tier: "official",
      published_on: "2026-11-02",
      accessed_on: "2026-12-18"
    }
  ],
  facts: [
    {
      id: "qld.power_limit",
      label: "Maximum motor power",
      value: "250 W continuous, meeting EN 15194 with a compliance label",
      legal_status: "enacted",
      sources: [
        {
          id: "src.qld.road-use-act-1995",
          quote: "complies with the EPAC standard in force when the vehicle was manufactured"
        },
        {
          id: "src.qld.road-rules-reg-2009",
          quote: "the standard prescribed is the standard titled 'EN 15194 Cycles – Electrically power assisted cycles"
        },
        {
          id: "src.qld.ebike-rules",
          quote: "have a motor with a maximum continuous rated power output of 250 watts"
        },
        {
          id: "src.qld.ebike-rules",
          quote: "meet the European Standard EN 15194 and display a compliance label."
        }
      ]
    },
    {
      id: "qld.speed_cutoff",
      label: "Motor assistance up to",
      value: "25 km/h",
      legal_status: "enacted",
      sources: [
        {
          id: "src.qld.road-rules-reg-2009",
          quote: "the standard prescribed is the standard titled 'EN 15194 Cycles – Electrically power assisted cycles"
        },
        {
          id: "src.qld.ebike-rules",
          quote: "be pedal powered with motor assistance up to 25 km/h"
        }
      ]
    },
    {
      id: "qld.age_licence",
      label: "Age and licence to ride",
      value: "16 or older, with at least a learner licence",
      legal_status: "enacted",
      effective_from: "2026-08-31",
      sources: [
        {
          id: "src.qld.road-use-act-1995",
          quote: "(a) is at least 16 years; and (b) holds either— (i) a valid Queensland driver licence"
        },
        {
          id: "src.qld.ebike-rules",
          quote: "As of 31 August 2026, you must be 16 and hold a valid driver licence (minimum Learner) to ride an e-bike in Queensland."
        }
      ]
    },
    {
      id: "qld.footpath_speed",
      label: "Speed limit on footpaths",
      value: "12 km/h",
      legal_status: "enacted",
      sources: [
        {
          id: "src.qld.road-rules-reg-2009",
          quote: "to which no path speed limit sign or speed limit path marking applies—12km/h"
        },
        {
          id: "src.qld.ebike-rules",
          quote: "On all footpaths, e-bike riders must keep to a speed of 12km/h maximum."
        }
      ]
    },
    {
      id: "qld.seizure",
      label: "Police can seize and destroy illegal devices",
      value: "From 1 Jul 2026",
      legal_status: "enacted",
      effective_from: "2026-07-01",
      sources: [
        {
          id: "src.qld.police-powers-act-2000",
          quote: "Seizure of prohibited bike on road, on road-related area or in public place"
        },
        {
          id: "src.qld.police-powers-act-2000",
          quote: "including by— (a) destroying the vehicle"
        },
        {
          id: "src.qld.ebike-rules",
          quote: "Police have the power to seize and destroy illegal devices from 1 July 2026."
        }
      ]
    },
    {
      id: "qld.parent_fines",
      label: "Parents can be fined",
      value: "For allowing a child to ride an illegal device, from 1 Jul 2026",
      legal_status: "enacted",
      effective_from: "2026-07-01",
      sources: [
        {
          id: "src.qld.road-use-act-1995",
          quote: "a parent of the child is taken to have also committed an offence against the provision"
        },
        {
          id: "src.qld.ebike-rules",
          quote: "From 1 July 2026, parents and guardians can be fined for allowing their child to ride an illegal device."
        }
      ]
    },
    {
      id: "qld.modified_illegal",
      label: "Modified e-bikes",
      value: "Illegal to ride in public",
      legal_status: "enacted",
      sources: [
        {
          id: "src.qld.road-use-act-1995",
          quote: "complies with the EPAC standard in force when the vehicle was manufactured"
        },
        {
          id: "src.qld.ebike-rules",
          quote: "The EN 15194 standard does not allow tampering of devices after being manufactured."
        },
        {
          id: "src.qld.ebike-rules",
          quote: "modifications like after-market conversion kits are not compliant with the standard"
        }
      ]
    },
    {
      id: "qld.electric_dirt_bikes",
      label: "Electric dirt bikes and motorbikes",
      value: "Electric motorcycles, not e-bikes; not allowed on paths",
      legal_status: "enacted",
      sources: [
        {
          id: "src.qld.road-use-act-1995",
          quote: "complies with the EPAC standard in force when the vehicle was manufactured"
        },
        {
          id: "src.qld.ebike-rules",
          quote: "Some electric vehicles look like e-bikes but are actually electric motorcycles."
        },
        {
          id: "src.qld.ebike-rules",
          quote: "these vehicles need registration, insurance, and a licence"
        },
        {
          id: "src.qld.ebike-rules",
          quote: "it cannot be used on roads, paths, or any public place"
        }
      ]
    }
  ]
}
