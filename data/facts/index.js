// Sourced facts by state. A state is converted when its data file has a `facts` field
// (imported from data/facts/<state>.js), so adding a state never touches this file.
import { ALL_STATES } from '../index.js'

export const FACT_KITS = Object.fromEntries(ALL_STATES.filter((s) => s.facts).map((s) => [s.slug, s.facts]))
