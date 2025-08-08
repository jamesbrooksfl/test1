export type RiskLevel = 'Critical' | 'High' | 'Medium' | 'Low' | 'Informational'

export interface LookalikeDomain {
  id: string
  domainName: string
  originalDomain?: string
  riskLevel: RiskLevel
  threatType?: string
  discoveredDate: string
  externalRiskScore?: string | number
  suspicionScore?: 'High' | 'Medium' | 'Low'
  riskExplanation?: string
  recommendation?: string
}
