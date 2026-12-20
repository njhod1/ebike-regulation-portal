// Runs before every build (npm "prebuild"). Fails the build if a facts file is malformed,
// and prints freshness warnings without failing. No network.
import { FACT_KITS } from '../data/facts/index.js'
import { validateFacts, auditFacts } from '../lib/facts.js'

const today = new Date().toISOString().slice(0, 10)
let errors = 0
for (const kit of Object.values(FACT_KITS)) {
  for (const e of validateFacts(kit)) { console.error(`ERROR ${e}`); errors++ }
  for (const w of auditFacts(kit, today)) console.warn(`warn  ${w}`)
}
if (errors) { console.error(`${errors} fact error(s). Fix data/facts before building.`); process.exit(1) }
console.log(`Facts valid: ${Object.keys(FACT_KITS).join(', ')}`)
