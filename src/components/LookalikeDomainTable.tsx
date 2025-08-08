import React from 'react'
import { useTable, Column } from 'react-table'
import { LookalikeDomain } from '@/types/domain'

export default function LookalikeDomainTable({ data }: { data: LookalikeDomain[] }) {
  const columns = React.useMemo<Column<LookalikeDomain>[]>(() => [
    { Header: 'Domain', accessor: 'domainName' },
    { Header: 'Original Domain', accessor: 'originalDomain' },
    { Header: 'Risk Level', accessor: 'riskLevel' },
    { Header: 'Threat Type', accessor: 'threatType' },
    { Header: 'Discovered Date', accessor: 'discoveredDate' },
    { Header: 'Suspicion Score', accessor: 'suspicionScore' },
    { Header: 'Recommendation', accessor: 'recommendation' },
  ], [])

  const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } = useTable<LookalikeDomain>({
    columns,
    data: data || [],
  })

  return (
    <div className="overflow-x-auto">
      <table {...getTableProps()} className="min-w-full table-auto">
        <thead>
          {headerGroups.map(headerGroup => (
            <tr {...headerGroup.getHeaderGroupProps()}>
              {headerGroup.headers.map(column => (
                <th {...column.getHeaderProps()} className="px-4 py-2 text-left text-xs text-muted-foreground">
                  {column.render('Header')}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody {...getTableBodyProps()}>
          {rows.map(row => {
            prepareRow(row)
            return (
              <tr {...row.getRowProps()} className="border-b last:border-0">
                {row.cells.map(cell => (
                  <td {...cell.getCellProps()} className="px-4 py-2 text-sm">{cell.render('Cell')}</td>
                ))}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
