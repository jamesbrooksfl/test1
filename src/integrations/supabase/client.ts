// Very light mock of Supabase for StackBlitz demo.
// If you want to wire a real Supabase project, replace this file accordingly.
type Row = {
  Domain: string
  'Original Domain'?: string
  'Risk Level'?: string
  'Threat Type'?: string
  Discovered?: string
  'Creation Date'?: string
  'Hosting Provider'?: string
  'IP Address'?: string
  Registrar?: string
}

const MOCK_TABLE_3: Row[] = [
  { Domain: 'acm3-login.com', 'Original Domain': 'acme.com', 'Risk Level': 'High', 'Threat Type': 'Credential', Discovered: '2025-08-01', 'Creation Date': '2025-07-30' },
  { Domain: 'pay-acme.net', 'Original Domain': 'acme.com', 'Risk Level': 'Moderate', 'Threat Type': 'Payment', Discovered: '2025-08-03', 'Creation Date': '2025-07-29' },
  { Domain: 'support-acme.help', 'Original Domain': 'acme.com', 'Risk Level': 'Low', 'Threat Type': 'Impersonation', Discovered: 'N/A', 'Creation Date': '2025-07-15' },
  { Domain: 'acme-security-alerts.co', 'Original Domain': 'acme.com', 'Risk Level': 'Critical', 'Threat Type': 'Malware', Discovered: '2025-08-05', 'Creation Date': '2025-08-05' },
]

export const supabase = {
  from(table: string) {
    return {
      select() {
        if (table === 'Table 3') {
          return Promise.resolve({ data: MOCK_TABLE_3 as Row[], error: null })
        }
        return Promise.resolve({ data: null, error: { message: `Unknown table: ${table}` } })
      }
    }
  }
}
