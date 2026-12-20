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
      url: "https://legislation.act.gov.au/sl/2017-43/",
      publisher: "ACT Legislation Register",
      title: "Road Transport (Road Rules) Regulation 2017",
      tier: "primary",
      accessed_on: null
    },
    {
      id: "src.act.cycling-in-canberra",
      url: "https://www.transport.act.gov.au/travel-options/walking-and-cycling/cycling",
      publisher: "Transport Canberra",
      title: "Cycling in Canberra",
      tier: "official",
      published_on: "2026-12-14",
      accessed_on: "2026-12-18"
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
          id: "src.act.road-rules-reg-2017"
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
          id: "src.act.road-rules-reg-2017"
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
          id: "src.act.road-rules-reg-2017"
        },
        {
          id: "src.act.cycling-in-canberra",
          quote: "When riding on a footpath or shared path, please keep to the left and give way to pedestrians."
        }
      ]
    }
  ]
}
