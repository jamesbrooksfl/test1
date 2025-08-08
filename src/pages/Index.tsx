import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { supabase } from '@/integrations/supabase/client'
import LookalikeDomainTable from '@/components/LookalikeDomainTable'
import TakedownRequests from '@/components/TakedownRequests'
import { LookalikeDomain, RiskLevel } from '@/types/domain'
import { Header } from '@/components/Header'
import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'
import { RefreshCw } from 'lucide-react'
import ThreatOverviewChart from '@/components/ThreatOverviewChart'
import { fetchVirustotalData, fetchPhishTankData } from '@/utils/threatApi'

const parseDate = (dateString: string | null): string => {
  if (!dateString || dateString === 'N/A' || dateString === '') return new Date().toISOString()
  try {
    const parsed = new Date(dateString)
    if (isNaN(parsed.getTime())) return new Date().toISOString()
    return parsed.toISOString()
  } catch {
    return new Date().toISOString()
  }
}

const fetchTable3Data = async (): Promise<LookalikeDomain[]> => {
  const { data: rawData, error } = await supabase
    .from('Table 3')
    .select(`
      Domain, 
      "Original Domain",
      "Risk Level",
      "Threat Type",
      Discovered,
      "Creation Date",
      "Hosting Provider",
      "IP Address",
      Registrar 
    `)

  if (error) throw new Error(error.message)
  if (!rawData) return []

  const enriched = await Promise.all(
    rawData.map(async (item: any, index: number) => {
      const domainName = item['Domain'] || 'Unknown Domain'
      const riskLevel: RiskLevel = item['Risk Level']?.toLowerCase() === 'moderate' ? 'Medium' : (item['Risk Level'] || 'Informational')
      const discoveredDate = parseDate(item['Discovered'])
      const creationDate = parseDate(item['Creation Date'])
      const finalDate = item['Discovered'] && item['Discovered'] !== 'N/A' ? discoveredDate : creationDate

      const virustotalData = await fetchVirustotalData(domainName)
      const phishTankData = await fetchPhishTankData(domainName)

      const externalRiskScore = (virustotalData?.score || phishTankData?.score || 'N/A') as string
      const suspicionScore = externalRiskScore === 'high' ? 'High' : externalRiskScore === 'medium' ? 'Medium' : 'Low'

      let recommendation = 'No action required'
      if (suspicionScore === 'High') recommendation = 'Flag for review and initiate takedown request.'
      else if (suspicionScore === 'Medium') recommendation = 'Review the domain manually for potential threats.'

      const riskExplanation = externalRiskScore === 'high' ? 'High risk based on external threat intelligence.' : 'Low risk based on external threat intelligence.'

      return {
        id: domainName + '-' + index,
        domainName,
        originalDomain: item['Original Domain'] || 'N/A',
        riskLevel,
        threatType: item['Threat Type'] || undefined,
        discoveredDate: finalDate,
        externalRiskScore,
        suspicionScore,
        riskExplanation,
        recommendation,
      } as LookalikeDomain
    })
  )

  return enriched
}

const mockTakedownRequests = [
  { id: '1', domain: 'acm3-login.com', status: 'Open', provider: 'Registrar' },
  { id: '2', domain: 'pay-acme.net', status: 'Submitted', provider: 'Host' },
  { id: '3', domain: 'support-acme.help', status: 'Complete', provider: 'Registrar' },
]

export default function Index() {
  const { data: domains, isLoading, error, refetch, isRefetching } = useQuery<LookalikeDomain[], Error>({
    queryKey: ['table3Data'],
    queryFn: fetchTable3Data,
  })

  if (isLoading || isRefetching) {
    return (
      <div className="min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-slate-50">
        <Header />
        <main className="container mx-auto py-8 px-4 sm:px-6 lg:px-8 space-y-4">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
        </main>
      </div>
    )
  }

  if (error && !isRefetching) {
    return (
      <div className="min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-slate-50">
        <Header />
        <main className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
          <div className="text-center text-red-500 dark:text-red-400 p-4 border border-red-500 dark:border-red-400 rounded-md bg-red-50 dark:bg-red-900/30">
            <p className="font-semibold">Error loading domains:</p>
            <p>{error.message}</p>
            <Button onClick={() => refetch()} disabled={isRefetching} className="mt-3" variant="outline">
              Retry
            </Button>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-slate-50">
      <Header />
      <main className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-center mb-2">
            <div className="text-center sm:text-left">
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-800 dark:text-slate-100">
                Domain Intelligence Dashboard
              </h1>
              <p className="mt-2 text-lg text-slate-600 dark:text-slate-300">
                Monitor and analyze domains based on data from "Table 3".
              </p>
            </div>
            <Button 
              onClick={() => refetch()} 
              disabled={isRefetching}
              variant="outline"
              className="mt-4 sm:mt-0"
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${isRefetching ? 'animate-spin' : ''}`} />
              {isRefetching ? 'Refreshing...' : 'Refresh Data'}
            </Button>
          </div>
        </div>

        <div className="space-y-8">
          <ThreatOverviewChart domains={domains} />
          <TakedownRequests requests={mockTakedownRequests as any} />
          <LookalikeDomainTable data={domains || []} />
        </div>

        {isRefetching && domains && (
          <p className="text-center text-slate-500 dark:text-slate-400 mt-4">Updating data...</p>
        )}
      </main>
      <footer className="text-center py-6 text-sm text-slate-500 dark:text-slate-400">
        © {new Date().getFullYear()} Your Brand Sentry. All rights reserved.
      </footer>
    </div>
  )
}
