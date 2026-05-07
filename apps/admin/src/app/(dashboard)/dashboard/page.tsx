import { verifySession } from '@/lib/dal'
import { prisma } from '@antigravity/database'
import { Calendar, Users, CreditCard, TrendingUp } from 'lucide-react'

async function getStats() {
  const now = new Date()
  const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0)
  const endOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999)

  const [totalClients, todayAppointments, pendingPayments, revenueResult] = await Promise.all([
    prisma.client.count({ where: { deletedAt: null } }),
    prisma.appointment.count({
      where: { startTime: { gte: startOfDay, lt: endOfDay } },
    }),
    prisma.payment.count({ where: { status: 'PENDING' } }),
    prisma.payment.aggregate({
      where: { status: 'SUCCEEDED' },
      _sum: { amount: true },
    }),
  ])

  return {
    totalClients,
    todayAppointments,
    pendingPayments,
    totalRevenue: revenueResult._sum.amount ?? 0,
  }
}

type Stats = Awaited<ReturnType<typeof getStats>>

const statCards: Array<{
  label: string
  key: keyof Stats
  icon: React.FC<{ className?: string }>
  color: string
  format?: (v: number) => string
}> = [
  { label: "Today's Appointments", key: 'todayAppointments', icon: Calendar, color: 'bg-violet-100 text-violet-700' },
  { label: 'Total Clients', key: 'totalClients', icon: Users, color: 'bg-blue-100 text-blue-700' },
  { label: 'Pending Payments', key: 'pendingPayments', icon: CreditCard, color: 'bg-amber-100 text-amber-700' },
  {
    label: 'Total Revenue',
    key: 'totalRevenue',
    icon: TrendingUp,
    color: 'bg-green-100 text-green-700',
    format: (v) => `£${(v / 100).toLocaleString('en-GB', { minimumFractionDigits: 2 })}`,
  },
]

export default async function DashboardPage() {
  const session = await verifySession()
  const stats = await getStats()

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">
          Good {greeting()}, {session.firstName}
        </h1>
        <p className="text-gray-500 mt-1">Here&apos;s what&apos;s happening at the spa today.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map(({ label, key, icon: Icon, color, format }) => {
          const value = stats[key]
          return (
            <div key={key} className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm font-medium text-gray-600">{label}</p>
                <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${color}`}>
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <p className="text-3xl font-bold text-gray-900">
                {format !== undefined ? format(value as number) : String(value)}
              </p>
            </div>
          )
        })}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h2 className="text-base font-semibold text-gray-900 mb-4">Recent Appointments</h2>
          <RecentAppointments />
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h2 className="text-base font-semibold text-gray-900 mb-4">Recent Activity</h2>
          <RecentActivity />
        </div>
      </div>
    </div>
  )
}

async function RecentAppointments() {
  const appointments = await prisma.appointment.findMany({
    take: 5,
    orderBy: { startTime: 'desc' },
    include: {
      client: { select: { firstName: true, lastName: true } },
      treatment: { select: { name: true } },
    },
  })

  if (appointments.length === 0) {
    return <p className="text-sm text-gray-400">No appointments yet.</p>
  }

  return (
    <ul className="space-y-3">
      {appointments.map((apt) => {
        const statusClass =
          apt.status === 'CONFIRMED'
            ? 'bg-green-100 text-green-700'
            : apt.status === 'PENDING'
              ? 'bg-amber-100 text-amber-700'
              : apt.status === 'CANCELLED'
                ? 'bg-red-100 text-red-700'
                : 'bg-gray-100 text-gray-600'

        return (
          <li key={apt.id} className="flex items-center justify-between text-sm">
            <div>
              <p className="font-medium text-gray-800">
                {apt.client.firstName} {apt.client.lastName}
              </p>
              <p className="text-gray-500">{apt.treatment.name}</p>
            </div>
            <div className="text-right">
              <p className="text-gray-700">
                {apt.startTime.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
              </p>
              <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${statusClass}`}>
                {apt.status}
              </span>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

async function RecentActivity() {
  const logs = await prisma.auditLog.findMany({
    take: 5,
    orderBy: { createdAt: 'desc' },
    include: { admin: { select: { firstName: true, lastName: true } } },
  })

  if (logs.length === 0) {
    return <p className="text-sm text-gray-400">No activity recorded yet.</p>
  }

  return (
    <ul className="space-y-3">
      {logs.map((log) => {
        const initials = `${log.admin.firstName.charAt(0)}${log.admin.lastName.charAt(0)}`
        return (
          <li key={log.id} className="flex items-start gap-3 text-sm">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gray-100 text-xs font-semibold text-gray-600">
              {initials}
            </div>
            <div>
              <p className="text-gray-800">
                <span className="font-medium">
                  {log.admin.firstName} {log.admin.lastName}
                </span>{' '}
                {log.action.toLowerCase().replace(/_/g, ' ')} {log.entityType.toLowerCase()}
              </p>
              <p className="text-gray-400 text-xs">
                {log.createdAt.toLocaleDateString('en-GB', {
                  day: 'numeric',
                  month: 'short',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

function greeting(): string {
  const h = new Date().getHours()
  if (h < 12) return 'morning'
  if (h < 17) return 'afternoon'
  return 'evening'
}
