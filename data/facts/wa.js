// Western Australia facts with dated sources (fact kit, see FACT_KIT.md).
// Every fact cites at least one source with a short verbatim quote copied from the page when it was read.
// The weekly source check confirms each quote is still on its page. legal_status: reported | proposed |
// announced | enacted | withdrawn ("in force" and "starts later" come from the dates).
// Legislation sources have accessed_on: null until someone opens them (registers block automated fetches).
// The Road Safety Commission source is a PDF: the weekly check confirms the link but cannot read its quotes.

export const waFacts = {
  jurisdiction: "wa",
  review: {
    reviewed_on: "2026-12-20",
    review_by: "2027-03-20"
  },
  sources: [
    {
      id: "src.wa.road-traffic-code-2000",
      url: "https://www.legislation.wa.gov.au/legislation/statutes.nsf/RedirectURL?OpenAgent&query=mrdoc_49388.htm",
      publisher: "WA Legislation",
      title: "Road Traffic Code 2000 (WA), version 05-aa0-00",
      tier: "primary",
      accessed_on: "2026-12-24"
    },
    {
      id: "src.wa.road-traffic-admin-regs-2014",
      url: "https://www.legislation.wa.gov.au/legislation/statutes.nsf/RedirectURL?OpenAgent&query=mrdoc_49740.htm",
      publisher: "WA Legislation",
      title: "Road Traffic (Administration) Regulations 2014 (WA), version 00-ay0-00",
      tier: "primary",
      accessed_on: "2026-12-24"
    },
    {
      id: "src.wa.rsc-ebike-rules",
      url: "https://www.wa.gov.au/system/files/2025-12/road_safety_commission_ebike_rules.pdf",
      publisher: "Road Safety Commission (WA)",
      title: "eBike rules (PDF)",
      tier: "official",
      accessed_on: "2026-12-24"
    },
    {
      id: "src.wa.orv-guide",
      url: "https://www.wa.gov.au/government/publications/road-vehicles-western-australia-information-trail-bike-and-quad-bike-riders",
      publisher: "Government of Western Australia",
      title: "Off-road Vehicles in Western Australia: Information for trail bike and quad bike riders",
      tier: "official",
      accessed_on: "2026-12-28"
    }
  ],
  facts: [
    {
      id: "wa.power_limit",
      label: "Maximum motor power",
      value: "250 W for a pedalec meeting EN 15194, or 200 W for a power-assisted pedal cycle",
      legal_status: "enacted",
      sources: [
        {
          id: "src.wa.road-traffic-admin-regs-2014",
          quote: "for a pedalec — 250 W"
        },
        {
          id: "src.wa.road-traffic-admin-regs-2014",
          quote: "for any other kind of power assisted pedal cycle — 200 W"
        },
        {
          id: "src.wa.road-traffic-admin-regs-2014",
          quote: "pedalec means a vehicle that meets the standard of the European Committee for Standardization entitled EN 15194"
        },
        {
          id: "src.wa.rsc-ebike-rules",
          quote: "Electric motor up to 250 watts"
        },
        {
          id: "src.wa.rsc-ebike-rules",
          quote: "Pedalecs (EN 15194 standard)"
        },
        {
          id: "src.wa.rsc-ebike-rules",
          quote: "Electric or petrol motor up to 200 watts total"
        }
      ]
    },
    {
      id: "wa.speed_cutoff",
      label: "Motor cuts out at",
      value: "25 km/h",
      legal_status: "enacted",
      sources: [
        {
          id: "src.wa.road-traffic-admin-regs-2014",
          quote: "pedalec means a vehicle that meets the standard of the European Committee for Standardization entitled EN 15194"
        },
        {
          id: "src.wa.rsc-ebike-rules",
          quote: "Motor cuts out at 25km/h"
        }
      ]
    },
    {
      id: "wa.min_age",
      label: "Minimum age",
      value: "16",
      legal_status: "enacted",
      sources: [
        {
          id: "src.wa.road-traffic-code-2000",
          quote: "A person who is under 16 years of age must not ride a power assisted pedal cycle with the power assistance engaged."
        },
        {
          id: "src.wa.rsc-ebike-rules",
          quote: "except you must be 16 or older to use an eBike."
        }
      ]
    },
    {
      id: "wa.modified_illegal",
      label: "Modified e-bikes",
      value: "Not legal once the bike goes past the legal e-bike limits",
      legal_status: "enacted",
      sources: [
        {
          id: "src.wa.road-traffic-admin-regs-2014",
          quote: "for a pedalec — 250 W"
        },
        {
          id: "src.wa.rsc-ebike-rules",
          quote: "If your eBike doesn’t meet WA rules, it is illegal to use on public roads or paths."
        }
      ]
    },
    {
      id: "wa.electric_dirt_bikes",
      label: "Electric dirt bikes and motorbikes",
      value: "Not legal e-bikes; unlicensed riders only in permitted off-road areas or on private property",
      legal_status: "enacted",
      sources: [
        {
          id: "src.wa.road-traffic-admin-regs-2014",
          quote: "for a pedalec — 250 W"
        },
        {
          id: "src.wa.orv-guide",
          quote: "can only be legally ridden in permitted ORV areas"
        },
        {
          id: "src.wa.orv-guide",
          quote: "There are fines of up to $2000 for the unauthorised use of a vehicle on public land."
        },
        {
          id: "src.wa.orv-guide",
          quote: "police can confiscate trail or quad bikes"
        }
      ]
    }
  ]
}
