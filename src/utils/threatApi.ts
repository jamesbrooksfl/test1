// Mock external threat lookups to keep StackBlitz self-contained.
// Swap these with real API calls (VirusTotal, PhishTank) when you have keys.
function randomScore() {
  const r = Math.random()
  if (r > 0.7) return 'high'
  if (r > 0.35) return 'medium'
  return 'low'
}

export async function fetchVirustotalData(domain: string) {
  await new Promise(res => setTimeout(res, 150)) // simulate latency
  return { vendor: 'VirusTotal', domain, score: randomScore() }
}

export async function fetchPhishTankData(domain: string) {
  await new Promise(res => setTimeout(res, 120))
  return { vendor: 'PhishTank', domain, score: randomScore() }
}

export async function fetchThreatData(domain: string) {
  const [vt, pt] = await Promise.all([fetchVirustotalData(domain), fetchPhishTankData(domain)])
  return { vt, pt }
}
