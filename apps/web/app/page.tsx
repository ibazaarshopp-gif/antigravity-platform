export default function DashboardPage() {
  return (
    <div style={{display: 'flex', height: '100vh', backgroundColor: '#0D0D0D', color: 'white', fontFamily: 'sans-serif'}}>

      <aside style={{width: '260px', borderRight: '1px solid rgba(255,255,255,0.1)', display: 'flex', flexDirection: 'column'}}>
        <div style={{padding: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)'}}>
          <p style={{color: '#C9A84C', fontFamily: 'serif', fontSize: '1.25rem'}}>ANTIGRAVITY</p>
          <p style={{color: '#6B7280', fontSize: '0.75rem', marginTop: '0.25rem'}}>Administration</p>
        </div>
        <nav style={{padding: '1rem', flex: 1}}>
          {[
            {label: 'Tableau de bord', active: true},
            {label: 'Agenda'},
            {label: 'Clientes'},
            {label: 'Thérapeutes'},
            {label: 'Soins'},
            {label: 'Revenus'},
            {label: 'Marketing'},
            {label: 'Paramètres'},
          ].map((item) => (
            <a key={item.label} href="#" style={{display: 'block', padding: '0.75rem 1rem', marginBottom: '0.25rem', color: item.active ? '#C9A84C' : '#9CA3AF', backgroundColor: item.active ? 'rgba(201,168,76,0.1)' : 'transparent', borderLeft: item.active ? '2px solid #C9A84C' : '2px solid transparent', textDecoration: 'none', fontSize: '0.875rem'}}>
              {item.label}
            </a>
          ))}
        </nav>
      </aside>

      <main style={{flex: 1, overflow: 'auto'}}>
        <header style={{padding: '1rem 2rem', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <h1 style={{fontSize: '1.25rem'}}>Tableau de bord</h1>
          <span style={{color: '#9CA3AF', fontSize: '0.875rem'}}>6 Mai 2026</span>
        </header>

        <div style={{padding: '2rem'}}>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '2rem'}}>
            {[
              {label: "RDV Aujourd'hui", value: '12', delta: '+2 vs hier', color: '#4ADE80'},
              {label: 'Revenus du jour', value: '8 450 MAD', delta: '+15%', color: '#4ADE80'},
              {label: "Taux d'occupation", value: '87%', delta: '+5%', color: '#4ADE80'},
              {label: 'No-shows', value: '1', delta: '-2 vs hier', color: '#F87171'},
            ].map((kpi) => (
              <div key={kpi.label} style={{border: '1px solid rgba(255,255,255,0.1)', padding: '1.5rem', borderRadius: '4px'}}>
                <p style={{color: '#9CA3AF', fontSize: '0.875rem', marginBottom: '0.5rem'}}>{kpi.label}</p>
                <p style={{fontSize: '1.875rem', fontFamily: 'serif', marginBottom: '0.5rem'}}>{kpi.value}</p>
                <p style={{fontSize: '0.75rem', color: kpi.color}}>{kpi.delta}</p>
              </div>
            ))}
          </div>

          <div style={{border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px', marginBottom: '2rem'}}>
            <div style={{padding: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
              <h2 style={{fontSize: '1rem'}}>Rendez-vous du jour</h2>
              <button style={{backgroundColor: 'transparent', border: '1px solid #C9A84C', color: '#C9A84C', padding: '0.5rem 1rem', fontSize: '0.875rem', cursor: 'pointer'}}>+ Nouveau RDV</button>
            </div>
            <table style={{width: '100%', borderCollapse: 'collapse'}}>
              <thead>
                <tr>
                  {['Heure', 'Cliente', 'Soin', 'Thérapeute', 'Statut', 'Montant'].map((h) => (
                    <th key={h} style={{textAlign: 'left', padding: '0.75rem 1.5rem', color: '#6B7280', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: '1px solid rgba(255,255,255,0.1)'}}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  {time: '09:00', client: 'Sarah M.', soin: 'Massage Antigravité', therapist: 'Leila', status: 'Confirmé', amount: '850 MAD', color: '#4ADE80'},
                  {time: '10:30', client: 'Fatima Z.', soin: 'Soin Visage Premium', therapist: 'Nadia', status: 'En cours', amount: '650 MAD', color: '#60A5FA'},
                  {time: '12:00', client: 'Amina K.', soin: 'Hammam Royal', therapist: 'Sara', status: 'En attente', amount: '950 MAD', color: '#FBBF24'},
                  {time: '14:00', client: 'Kenza B.', soin: 'Massage Relaxant', therapist: 'Leila', status: 'Confirmé', amount: '550 MAD', color: '#4ADE80'},
                ].map((row) => (
                  <tr key={row.time} style={{borderBottom: '1px solid rgba(255,255,255,0.05)'}}>
                    <td style={{padding: '1rem 1.5rem', color: '#C9A84C', fontFamily: 'monospace', fontSize: '0.875rem'}}>{row.time}</td>
                    <td style={{padding: '1rem 1.5rem', fontSize: '0.875rem'}}>{row.client}</td>
                    <td style={{padding: '1rem 1.5rem', color: '#9CA3AF', fontSize: '0.875rem'}}>{row.soin}</td>
                    <td style={{padding: '1rem 1.5rem', color: '#9CA3AF', fontSize: '0.875rem'}}>{row.therapist}</td>
                    <td style={{padding: '1rem 1.5rem'}}><span style={{color: row.color, fontSize: '0.75rem'}}>{row.status}</span></td>
                    <td style={{padding: '1rem 1.5rem', fontSize: '0.875rem'}}>{row.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  )
}