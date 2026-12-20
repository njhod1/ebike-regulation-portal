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
      accessed_on: null
    },
    {
      id: "src.sa.riding-power-assisted-bicycle",
      url: "https://www.sa.gov.au/topics/driving-and-transport/other-forms-of-transport/cycling/riding-a-power-assisted-bicycle",
      publisher: "Government of South Australia",
      title: "Riding a power-assisted bicycle",
      tier: "official",
      published_on: "2026-08-16",
      accessed_on: "2026-12-20"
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
          id: "src.sa.australian-road-rules"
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
          id: "src.sa.australian-road-rules"
        },
        {
          id: "src.sa.riding-power-assisted-bicycle",
          quote: "Cuts off once the cycle reaches 25 km/h or the cyclist is not pedalling and the travel speed exceeds 6 km/h."
        }
      ]
    }
  ]
}
