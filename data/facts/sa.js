// South Australia facts with dated sources (fact kit, see FACT_KIT.md).
// Every fact cites at least one source with a short verbatim quote copied from the page when it was read.
// The weekly source check confirms each quote is still on its page. legal_status: reported | proposed |
// announced | enacted | withdrawn ("in force" and "starts later" come from the dates).
// Legislation sources have accessed_on: null until someone opens them (registers block automated fetches).

export const saFacts = {
  jurisdiction: "sa",
  review: {
    reviewed_on: "2026-12-20",
    review_by: "2027-03-20"
  },
  sources: [
    {
      id: "src.sa.australian-road-rules",
      url: "https://www.legislation.sa.gov.au/_legislation-documents/lz/c/r/australian-road-rules/current/2014.205.un.rtf",
      publisher: "South Australian Legislation",
      title: "Australian Road Rules (SA)",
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
      id: "src.sa.riding-power-assisted-bicycle",
      url: "https://www.sa.gov.au/topics/driving-and-transport/other-forms-of-transport/cycling/riding-a-power-assisted-bicycle",
      publisher: "Government of South Australia",
      title: "Riding a power-assisted bicycle",
      tier: "official",
      published_on: "2026-08-16",
      accessed_on: "2027-01-01"
    },
    {
      id: "src.sa.police-2026-12-09",
      url: "https://www.police.sa.gov.au/sa-police-news-assets/front-page-news/gifting-an-e-bike-this-christmas-make-sure-its-legal",
      publisher: "South Australia Police",
      title: "Gifting an e-bike this Christmas? Make sure it's legal",
      tier: "official",
      published_on: "2026-12-09",
      accessed_on: "2027-01-01"
    }
  ],
  facts: [
    {
      id: "sa.power_limit",
      label: "Maximum motor power",
      value: "250 W continuous for a pedelec (EPAC), or 200 W for a power-assisted bicycle",
      legal_status: "enacted",
      sources: [
        {
          id: "src.sa.australian-road-rules",
          quote: "power assisted pedal cycle (within the meaning of vehicle standards determined under the"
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
          id: "src.sa.riding-power-assisted-bicycle",
          quote: "Has a maximum continuous power of 250 watts"
        },
        {
          id: "src.sa.riding-power-assisted-bicycle",
          quote: "The maximum power output of the motor(s) cannot exceed 200 watts."
        }
      ]
    },
    {
      id: "sa.speed_cutoff",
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
          id: "src.sa.riding-power-assisted-bicycle",
          quote: "Cuts off once the cycle reaches 25 km/h or the cyclist is not pedalling and the travel speed exceeds 6 km/h."
        }
      ]
    },
    {
      id: "sa.modified_illegal",
      label: "Modified e-bikes",
      value: "Not legal once the bike goes past the legal e-bike limits",
      legal_status: "enacted",
      sources: [
        {
          id: "src.cth.adr-definitions",
          quote: "means an electrically-powered pedal cycle with a maximum continuous rated power of 250W"
        },
        {
          id: "src.sa.riding-power-assisted-bicycle",
          quote: "are also illegal and cannot be ridden on South Australian roads"
        }
      ]
    },
    {
      id: "sa.electric_dirt_bikes",
      label: "Electric dirt bikes and motorbikes",
      value: "Not legal e-bikes; illegal on roads and road-related areas",
      legal_status: "enacted",
      sources: [
        {
          id: "src.cth.adr-definitions",
          quote: "means an electrically-powered pedal cycle with a maximum continuous rated power of 250W"
        },
        {
          id: "src.sa.riding-power-assisted-bicycle",
          quote: "are also illegal and cannot be ridden on South Australian roads"
        },
        {
          id: "src.sa.police-2026-12-09",
          quote: "not every device marketed as an e-bike is legal to ride on South Australian roads and paths"
        },
        {
          id: "src.sa.police-2026-12-09",
          quote: "high-powered devices that are being marketed as e-bikes despite performing more like motorcycles"
        }
      ]
    }
  ]
}
