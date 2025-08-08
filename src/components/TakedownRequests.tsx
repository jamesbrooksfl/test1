import React from 'react'

type Request = { id: string; domain: string; status: 'Open' | 'Submitted' | 'Complete'; provider?: string }

export default function TakedownRequests({ requests = [] as Request[] }) {
  if (!requests.length) {
    requests = [
      { id: '1', domain: 'acm3-login.com', status: 'Open', provider: 'Registrar' },
      { id: '2', domain: 'pay-acme.net', status: 'Submitted', provider: 'Host' },
      { id: '3', domain: 'support-acme.help', status: 'Complete', provider: 'Registrar' },
    ]
  }
  return (
    <div className="rounded-2xl border p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold">Takedown Requests</h3>
      </div>
      <ul className="space-y-2 text-sm">
        {requests.map(r => (
          <li key={r.id} className="flex items-center justify-between rounded-xl border px-3 py-2">
            <span>{r.domain}</span>
            <span className="text-muted-foreground">{r.status} • {r.provider}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
