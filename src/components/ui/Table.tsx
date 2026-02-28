import { ReactNode } from 'react'

interface TableProps {
  headers: string[]
  children: ReactNode
}

export function Table({ headers, children }: TableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b border-gold/30">
            {headers.map((h) => (
              <th key={h} className="text-left py-3 px-4 text-gold font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  )
}

export function TableRow({ children }: { children: ReactNode }) {
  return <tr className="border-b border-white/10 hover:bg-white/5">{children}</tr>
}

export function TableCell({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <td className={`py-3 px-4 text-white ${className}`}>{children}</td>
}
