export default function DashboardPage() {
    return (
        <div className="flex h-screen bg-[#0D0D0D]">

            {/* SIDEBAR */}
            <aside className="w-64 border-r border-white/10 flex flex-col">
                <div className="p-6 border-b border-white/10">
                    <p className="text-[#C9A84C] font-serif text-xl">ANTIGRAVITY</p>
                    <p className="text-gray-500 text-xs mt-1">Administration</p>
                </div>
                <nav className="flex-1 p-4 space-y-1">
                    {[
                        { label: "Tableau de bord", icon: "📊", active: true },
                        { label: "Agenda", icon: "📅" },
                        { label: "Rendez-vous", icon: "🗓️" },
                        { label: "Clientes", icon: "👥" },
                        { label: "Thérapeutes", icon: "💆" },
                        { label: "Soins", icon: "✨" },
                        { label: "Revenus", icon: "💰" },
                        { label: "Marketing", icon: "📢" },
                        { label: "Paramètres", icon: "⚙️" },
                    ].map((item) => (

                        key = { item.label }
              href = "#"
              className = {`flex items-center gap-3 px-4 py-3 rounded text-sm transition-colors ${item.active
                                ? "bg-[#C9A84C]/10 text-[#C9A84C] border-l-2 border-[#C9A84C]"
                                : "text-gray-400 hover:text-white hover:bg-white/5"
                            }`}
            >
                    <span>{item.icon}</span>
                    <span>{item.label}</span>
                </a>
          ))}
            </nav>
            <div className="p-4 border-t border-white/10">
                <p className="text-gray-500 text-xs">Admin • Claude Pro</p>
            </div>
        </aside>

      {/* MAIN CONTENT */ }
    <main className="flex-1 overflow-auto">

        {/* HEADER */}
        <header className="border-b border-white/10 px-8 py-4 flex justify-between items-center">
            <h1 className="text-white text-xl">Tableau de bord</h1>
            <div className="flex items-center gap-4">
                <span className="text-gray-400 text-sm">Aujourd'hui — 6 Mai 2026</span>
                <div className="w-8 h-8 bg-[#C9A84C] rounded-full flex items-center justify-center text-black text-sm font-bold">A</div>
            </div>
        </header>

        <div className="p-8">

            {/* KPI CARDS */}
            <div className="grid grid-cols-4 gap-6 mb-8">
                {[
                    { label: "RDV Aujourd'hui", value: "12", delta: "+2 vs hier", color: "text-green-400" },
                    { label: "Revenus du jour", value: "8 450 MAD", delta: "+15%", color: "text-green-400" },
                    { label: "Taux d'occupation", value: "87%", delta: "+5%", color: "text-green-400" },
                    { label: "No-shows", value: "1", delta: "-2 vs hier", color: "text-red-400" },
                ].map((kpi) => (
                    <div key={kpi.label} className="border border-white/10 p-6 rounded">
                        <p className="text-gray-400 text-sm mb-2">{kpi.label}</p>
                        <p className="text-white text-3xl font-serif mb-2">{kpi.value}</p>
                        <p className={`text-xs ${kpi.color}`}>{kpi.delta}</p>
                    </div>
                ))}
            </div>

            {/* APPOINTMENTS TABLE */}
            <div className="border border-white/10 rounded mb-8">
                <div className="p-6 border-b border-white/10 flex justify-between items-center">
                    <h2 className="text-white">Rendez-vous du jour</h2>
                    <button className="text-[#C9A84C] text-sm border border-[#C9A84C] px-4 py-2 hover:bg-[#C9A84C] hover:text-black transition-colors">
                        + Nouveau RDV
                    </button>
                </div>
                <table className="w-full">
                    <thead>
                        <tr className="border-b border-white/10">
                            {["Heure", "Cliente", "Soin", "Thérapeute", "Statut", "Montant"].map((h) => (
                                <th key={h} className="text-left text-gray-500 text-xs uppercase tracking-wider px-6 py-3">{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {[
                            { time: "09:00", client: "Sarah M.", soin: "Massage Antigravité", therapist: "Leila", status: "Confirmé", amount: "850 MAD", statusColor: "text-green-400" },
                            { time: "10:30", client: "Fatima Z.", soin: "Soin Visage Premium", therapist: "Nadia", status: "En cours", amount: "650 MAD", statusColor: "text-blue-400" },
                            { time: "12:00", client: "Amina K.", soin: "Hammam Royal", therapist: "Sara", status: "En attente", amount: "950 MAD", statusColor: "text-yellow-400" },
                            { time: "14:00", client: "Kenza B.", soin: "Massage Relaxant", therapist: "Leila", status: "Confirmé", amount: "550 MAD", statusColor: "text-green-400" },
                        ].map((row) => (
                            <tr key={row.time} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                <td className="px-6 py-4 text-[#C9A84C] font-mono text-sm">{row.time}</td>
                                <td className="px-6 py-4 text-white text-sm">{row.client}</td>
                                <td className="px-6 py-4 text-gray-400 text-sm">{row.soin}</td>
                                <td className="px-6 py-4 text-gray-400 text-sm">{row.therapist}</td>
                                <td className="px-6 py-4">
                                    <span className={`text-xs ${row.statusColor}`}>{row.status}</span>
                                </td>
                                <td className="px-6 py-4 text-white text-sm">{row.amount}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* BOTTOM GRID */}
            <div className="grid grid-cols-2 gap-6">

                {/* TOP TREATMENTS */}
                <div className="border border-white/10 rounded p-6">
                    <h2 className="text-white mb-6">Top Soins ce mois</h2>
                    {[
                        { name: "Massage Antigravité", count: 45, percent: 90 },
                        { name: "Hammam Royal", count: 38, percent: 76 },
                        { name: "Soin Visage Premium", count: 32, percent: 64 },
                        { name: "Massage Relaxant", count: 28, percent: 56 },
                    ].map((item) => (
                        <div key={item.name} className="mb-4">
                            <div className="flex justify-between text-sm mb-1">
                                <span className="text-gray-400">{item.name}</span>
                                <span className="text-white">{item.count} RDV</span>
                            </div>
                            <div className="h-1 bg-white/10 rounded">
                                <div className="h-1 bg-[#C9A84C] rounded" style={{ width: `${item.percent}%` }}></div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* THERAPISTS */}
                <div className="border border-white/10 rounded p-6">
                    <h2 className="text-white mb-6">Performance Thérapeutes</h2>
                    {[
                        { name: "Leila B.", rdv: 18, ca: "12 400 MAD", note: "4.9" },
                        { name: "Nadia K.", rdv: 15, ca: "10 200 MAD", note: "4.8" },
                        { name: "Sara M.", rdv: 14, ca: "9 800 MAD", note: "4.9" },
                        { name: "Yasmine A.", rdv: 12, ca: "8 100 MAD", note: "4.7" },
                    ].map((t) => (
                        <div key={t.name} className="flex items-center justify-between py-3 border-b border-white/5">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-[#C9A84C]/20 rounded-full flex items-center justify-center text-[#C9A84C] text-sm">
                                    {t.name[0]}
                                </div>
                                <span className="text-white text-sm">{t.name}</span>
                            </div>
                            <div className="flex gap-6 text-xs text-gray-400">
                                <span>{t.rdv} RDV</span>
                                <span>{t.ca}</span>
                                <span className="text-[#C9A84C]">★ {t.note}</span>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    </main>
    </div >
  )
}