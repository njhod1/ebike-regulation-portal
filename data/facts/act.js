// Australian Capital Territory facts with dated sources (fact kit, see FACT_KIT.md).
// Every fact cites at least one source with a short verbatim quote copied from the page when it was read.
// The weekly source check confirms each quote is still on its page. legal_status: reported | proposed |
// announced | enacted | withdrawn ("in force" and "starts later" come from the dates).
// Legislation sources have accessed_on: null until someone opens them (registers block automated fetches).

export const actFacts = {
  jurisdiction: "act",
  review: {
    reviewed_on: "2026-12-20",
    review_by: "2027-03-20"
  },
  sources: [
    {
      id: "src.act.road-rules-reg-2017",
      url: "https://legislation.act.gov.au/View/sl/2017-43/current/html/2017-43.html",
      publisher: "ACT Legislation Register",
      title: "Road Transport (Road Rules) Regulation 2017, republication R17 (effective 3 Nov 2025)",
      tier: "primary",
      accessed_on: "2026-12-20" // opened in a real browser; the register's firewall blocks automated fetches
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
      id: "src.act.cycling-in-canberra",
      url: "https://www.transport.act.gov.au/travel-options/walking-and-cycling/cycling",
      publisher: "Transport Canberra",
      title: "Cycling in Canberra",
      tier: "official",
      published_on: "2026-12-14",
      accessed_on: "2026-12-24"
    },
    {
      id: "src.act.policing-2026-06-12",
      url: "https://police.act.gov.au/news/2026-media-releases/june/act-policing-to-target-trailbike-and-e-rideable-compliance",
      publisher: "ACT Policing",
      title: "ACT Policing to target trailbike and e-rideable compliance",
      tier: "official",
      published_on: "2026-06-12",
      accessed_on: "2026-12-24"
    }
  ],
  facts: [
    {
      id: "act.power_limit",
      label: "Maximum motor power",
      value: "250 W for a pedelec (EPAC), or 200 W for a power-assisted pedal cycle",
      legal_status: "enacted",
      sources: [
        {
          id: "src.cth.adr-definitions",
          quote: "means an electrically-powered pedal cycle with a maximum continuous rated power of 250W"
        },
        {
          id: "src.cth.adr-definitions",
          quote: "with a combined maximum power output not exceeding 200 watts"
        },
        {
          id: "src.act.cycling-in-canberra",
          quote: "Over 250 watts means the bike is NOT a EPAC."
        },
        {
          id: "src.act.cycling-in-canberra",
          quote: "Over 200 watts means the bike is NOT a PAPC."
        }
      ]
    },
    {
      id: "act.speed_cutoff",
      label: "Motor cuts out at",
      value: "25 km/h while pedalling, 6 km/h without pedalling",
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
          id: "src.act.cycling-in-canberra",
          quote: "While pedalling – 25 km/h"
        },
        {
          id: "src.act.cycling-in-canberra",
          quote: "No pedalling – 6 km/h"
        }
      ]
    },
    {
      id: "act.footpath",
      label: "Riding on footpaths",
      value: "Allowed: keep left and give way to pedestrians",
      legal_status: "enacted",
      sources: [
        {
          id: "src.act.road-rules-reg-2017",
          quote: "The rider of a bicycle riding on a footpath or shared path must"
        },
        {
          id: "src.act.road-rules-reg-2017",
          quote: "give way to any pedestrian on the footpath or shared path"
        },
        {
          id: "src.act.cycling-in-canberra",
          quote: "When riding on a footpath or shared path, please keep to the left and give way to pedestrians."
        }
      ]
    },
    {
      id: "act.modified_illegal",
      label: "Modified e-bikes",
      value: "Not legal once the bike goes past the legal e-bike limits",
      legal_status: "enacted",
      sources: [
        {
          id: "src.cth.adr-definitions",
          quote: "means an electrically-powered pedal cycle with a maximum continuous rated power of 250W"
        },
        {
          id: "src.act.cycling-in-canberra",
          quote: "do not meet ACT requirements may be classified as motor vehicles"
        },
        {
          id: "src.act.policing-2026-06-12",
          quote: "trailbikes or modified e-bikes will be seized and charges laid if inappropriate or illegal use is determined"
        }
      ]
    },
    {
      id: "act.electric_dirt_bikes",
      label: "Electric dirt bikes and motorbikes",
      value: "Not permitted in suburban parks, reserves or ovals",
      legal_status: "enacted",
      sources: [
        {
          id: "src.cth.adr-definitions",
          quote: "means an electrically-powered pedal cycle with a maximum continuous rated power of 250W"
        },
        {
          id: "src.act.policing-2026-06-12",
          quote: "riding motorcycles (electric or petrol) in suburban off-road areas such as parks, reserves and ovals is not permitted"
        }
      ]
    }
  ]
}
