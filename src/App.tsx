import { useMemo, useState } from 'react'
import {
  Activity, AudioWaveform, Bell, ChevronDown, CircleHelp, Cpu, Database,
  Download, Gauge, LayoutDashboard, Menu, Moon, Radio, Search, Settings,
  ShieldCheck, Sun, Users, Wifi, X, Play, Square, Clock3, ArrowUpRight,
  CheckCircle2, AlertTriangle, SlidersHorizontal, History, Monitor,
} from 'lucide-react'
import {
  Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis,
  BarChart, Bar,
} from 'recharts'

type Page = 'Overview' | 'Live monitoring' | 'AI analytics' | 'Session history' | 'Sensors' | 'Privacy & consent' | 'Settings'
const navItems: { label: Page; icon: typeof LayoutDashboard }[] = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'Live monitoring', icon: Activity },
  { label: 'AI analytics', icon: Gauge },
  { label: 'Session history', icon: History },
  { label: 'Sensors', icon: Radio },
  { label: 'Privacy & consent', icon: ShieldCheck },
  { label: 'Settings', icon: Settings },
]
const signalData = [
  { time: '09:00', signal: 31, motion: 12 }, { time: '09:05', signal: 38, motion: 18 },
  { time: '09:10', signal: 34, motion: 14 }, { time: '09:15', signal: 52, motion: 32 },
  { time: '09:20', signal: 45, motion: 26 }, { time: '09:25', signal: 61, motion: 43 },
  { time: '09:30', signal: 49, motion: 30 }, { time: '09:35', signal: 67, motion: 51 },
  { time: '09:40', signal: 56, motion: 37 }, { time: '09:45', signal: 72, motion: 58 },
  { time: '09:50', signal: 63, motion: 44 }, { time: '09:55', signal: 78, motion: 62 },
]
const bars = [
  { name: 'Still', value: 42 }, { name: 'Walking', value: 28 },
  { name: 'Other motion', value: 18 }, { name: 'Unknown', value: 12 },
]

function Skeleton() {
  return <svg className="skeleton" viewBox="0 0 260 330" role="img" aria-label="Illustrative digital skeleton graphic">
    <defs><filter id="glow"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
    <g fill="none" stroke="#46c9ff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" filter="url(#glow)">
      <circle cx="130" cy="39" r="20" />
      <path d="M130 59 L130 143 M130 78 L88 105 L64 151 M130 78 L172 105 L196 151 M130 143 L98 205 L83 282 M130 143 L162 205 L177 282" />
      <path d="M109 75 Q130 65 151 75 M108 89 L152 89 M112 119 L148 119 M98 205 L162 205" stroke="#8b9cff" />
      <path d="M130 143 L112 158 L130 173 L148 158 Z M112 158 L98 205 M148 158 L162 205" stroke="#8b9cff"/>
      {[[130,39],[130,78],[88,105],[64,151],[172,105],[196,151],[130,143],[98,205],[162,205],[83,282],[177,282]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="5" fill="#b5f0ff" stroke="none"/>)}
    </g>
    <g fill="#5ed8ff" opacity=".12"><circle cx="130" cy="39" r="32"/><circle cx="130" cy="143" r="42"/></g>
  </svg>
}

function Metric({ title, value, sub, icon: Icon, tone = 'blue' }: { title: string; value: string; sub: string; icon: typeof Activity; tone?: string }) {
  return <div className="metric card">
    <div className={`metric-icon ${tone}`}><Icon size={19}/></div>
    <div className="metric-copy"><span>{title}</span><strong>{value}</strong><small>{sub}</small></div>
    <ArrowUpRight className="metric-arrow" size={16}/>
  </div>
}

export default function App() {
  const [page, setPage] = useState<Page>('Overview')
  const [dark, setDark] = useState(true)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [monitoring, setMonitoring] = useState(false)
  const [consent, setConsent] = useState(false)
  const [showConsent, setShowConsent] = useState(false)
  const [query, setQuery] = useState('')
  const [notice, setNotice] = useState('')
  const [range, setRange] = useState('Last hour')

  const filteredNav = useMemo(() => navItems.filter(n => n.label.toLowerCase().includes(query.toLowerCase())), [query])
  const startMonitoring = () => {
    if (!consent) { setShowConsent(true); return }
    setMonitoring(true); setNotice('Demo monitoring session started. Simulated data only.')
  }
  const stopMonitoring = () => { setMonitoring(false); setNotice('Monitoring session stopped.') }

  return <div className={dark ? 'app dark' : 'app light'}>
    <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
      <div className="brand">
        <div className="brand-mark"><AudioWaveform size={23}/></div>
        <div><b>DensePose<span>AI</span></b><small>WIRELESS SENSING LAB</small></div>
        <button className="icon-btn close-nav" onClick={() => setMobileOpen(false)} aria-label="Close menu"><X size={18}/></button>
      </div>
      <div className="workspace"><div className="workspace-dot"/> Research Workspace <ChevronDown size={14}/></div>
      <div className="nav-caption">WORKSPACE</div>
      <nav>{filteredNav.map(({ label, icon: Icon }) => <button key={label} onClick={() => {setPage(label);setMobileOpen(false)}} className={`nav-link ${page === label ? 'active' : ''}`}><Icon size={18}/><span>{label}</span>{label === 'Live monitoring' && <i className="nav-live"/>}</button>)}</nav>
      <div className="sidebar-bottom">
        <div className="help-card"><div className="help-icon"><CircleHelp size={17}/></div><b>Research guide</b><p>Learn about CSI sensing, model status and demo data.</p><button onClick={() => setPage('Settings')}>View documentation <ArrowUpRight size={13}/></button></div>
        <div className="profile"><div className="avatar">R</div><div><b>Researcher</b><small>Local demo workspace</small></div><ChevronDown size={15}/></div>
      </div>
    </aside>

    {mobileOpen && <button className="scrim" onClick={() => setMobileOpen(false)} aria-label="Close navigation"/>}
    <main className="main">
      <header className="topbar">
        <div className="top-left"><button className="icon-btn mobile-menu" onClick={() => setMobileOpen(true)} aria-label="Open menu"><Menu/></button><div className="breadcrumb">Workspace <span>/</span> <b>{page}</b></div></div>
        <div className="top-actions"><div className="demo-pill"><span/> DEMO ENVIRONMENT</div><button className="icon-btn" onClick={() => setDark(!dark)} aria-label="Toggle theme">{dark ? <Sun size={18}/> : <Moon size={18}/>}</button><button className="icon-btn notification" aria-label="Notifications"><Bell size={18}/><i/></button><div className="top-avatar">R</div></div>
      </header>

      <div className="content">
        {notice && <div className="notice"><CheckCircle2 size={16}/>{notice}<button onClick={() => setNotice('')}><X size={15}/></button></div>}
        <div className="page-heading">
          <div><div className="eyebrow"><span className="eyebrow-line"/> WIRELESS INTELLIGENCE PLATFORM</div><h1>{page === 'Overview' ? 'Research overview' : page}</h1><p>{page === 'Overview' ? 'Monitor your sensing environment and explore AI-generated motion insights.' : `Explore ${page.toLowerCase()} for your consent-based wireless sensing research.`}</p></div>
          <div className="heading-actions"><button className="btn secondary" onClick={() => setPage('Sensors')}><Wifi size={16}/> Sensor status</button><button className="btn primary" onClick={monitoring ? stopMonitoring : startMonitoring}>{monitoring ? <Square size={15}/> : <Play size={15}/>} {monitoring ? 'Stop session' : 'Start monitoring'}</button></div>
        </div>

        {page === 'Overview' && <>
          <div className="status-banner"><div className="status-symbol"><AlertTriangle size={19}/></div><div><b>Demo mode is active</b><p>All readings and motion visuals on this page are simulated. No Wi-Fi CSI hardware is connected.</p></div><span className="status-tag">SIMULATED DATA</span></div>
          <section className="metrics-grid">
            <Metric title="Estimated occupancy" value="02" sub="Illustrative demo estimate" icon={Users}/>
            <Metric title="Motion activity" value="Moderate" sub="Demo classification" icon={Activity} tone="purple"/>
            <Metric title="Signal quality" value="94%" sub="Simulated signal score" icon={Wifi} tone="green"/>
            <Metric title="AI inference" value="24 ms" sub="Illustrative pipeline latency" icon={Cpu} tone="orange"/>
          </section>
          <section className="overview-grid">
            <div className="card signal-card">
              <div className="card-head"><div><h2>Signal activity</h2><p>Illustrative signal variation over time</p></div><select value={range} onChange={e => setRange(e.target.value)}><option>Last hour</option><option>Last 6 hours</option><option>Last 24 hours</option></select></div>
              <div className="chart-legend"><span><i className="legend-blue"/> Signal variation</span><span><i className="legend-purple"/> Motion score</span></div>
              <div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={signalData}><defs><linearGradient id="sig" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#38bdf8" stopOpacity={.25}/><stop offset="100%" stopColor="#38bdf8" stopOpacity={0}/></linearGradient><linearGradient id="mot" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#9b8cff" stopOpacity={.18}/><stop offset="100%" stopColor="#9b8cff" stopOpacity={0}/></linearGradient></defs><CartesianGrid strokeDasharray="3 5" stroke="var(--grid)"/><XAxis dataKey="time" tick={{fill:'var(--muted)',fontSize:11}} axisLine={false} tickLine={false}/><YAxis tick={{fill:'var(--muted)',fontSize:11}} axisLine={false} tickLine={false}/><Tooltip contentStyle={{background:'var(--panel)',border:'1px solid var(--border)',borderRadius:10,color:'var(--text)'}}/><Area type="monotone" dataKey="signal" stroke="#38bdf8" fill="url(#sig)" strokeWidth={2.5}/><Area type="monotone" dataKey="motion" stroke="#9b8cff" fill="url(#mot)" strokeWidth={2}/></AreaChart></ResponsiveContainer></div>
              <div className="chart-foot"><span><i className="pulse-dot"/> Sample stream: simulated</span><span>Updated just now</span></div>
            </div>
            <div className="card pose-card">
              <div className="card-head"><div><h2>Pose visualization</h2><p>Illustrative skeleton overlay</p></div><span className="mini-chip">PREVIEW</span></div>
              <div className="pose-stage"><div className="pose-grid"/><div className="pose-rings"/><Skeleton/><span className="pose-label top">SUBJECT A · DEMO</span><span className="pose-label bottom">NOT A REAL PERSON TRACK</span></div>
              <div className="pose-foot"><span><i className="pulse-dot"/> Visualization preview</span><span>Model: placeholder</span></div>
            </div>
          </section>
          <section className="lower-grid">
            <div className="card activity-card"><div className="card-head"><div><h2>Motion classification</h2><p>Demo category distribution</p></div><button className="text-btn" onClick={() => setPage('AI analytics')}>View analytics <ArrowUpRight size={14}/></button></div><div className="bar-chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={bars} layout="vertical" margin={{left:12,right:16}}><CartesianGrid horizontal={false} stroke="var(--grid)"/><XAxis type="number" hide/><YAxis type="category" dataKey="name" width={95} tick={{fill:'var(--muted)',fontSize:11}} axisLine={false} tickLine={false}/><Tooltip contentStyle={{background:'var(--panel)',border:'1px solid var(--border)',borderRadius:10,color:'var(--text)'}}/><Bar dataKey="value" fill="#4c9fff" radius={[0,6,6,0]} barSize={13}/></BarChart></ResponsiveContainer></div></div>
            <div className="card sensor-card"><div className="card-head"><div><h2>Connected hardware</h2><p>Sensor availability</p></div><button className="icon-btn" onClick={() => setPage('Sensors')}><ArrowUpRight size={16}/></button></div><div className="sensor-row"><div className="sensor-icon"><Radio size={19}/></div><div className="sensor-info"><b>CSI receiver</b><small>Hardware adapter not configured</small></div><span className="offline">Offline</span></div><div className="sensor-row"><div className="sensor-icon"><Database size={19}/></div><div className="sensor-info"><b>Local demo stream</b><small>Sample data provider</small></div><span className="online">Ready</span></div><button className="btn full secondary" onClick={() => setPage('Sensors')}>Manage sensors</button></div>
          </section>
        </>}

        {page === 'Live monitoring' && <div className="card page-card"><div className="section-title"><div><h2>Live monitoring session</h2><p>Start a consent-based demonstration session.</p></div><span className={monitoring ? 'online' : 'offline'}>{monitoring ? 'Demo running' : 'Stopped'}</span></div><div className="monitor-layout"><div className="monitor-visual"><div className="pose-stage large"><div className="pose-grid"/><div className="pose-rings"/><Skeleton/><span className="pose-label top">DEMO SUBJECT</span><span className="pose-label bottom">SIMULATED POSE VISUALIZATION</span></div><p className="disclaimer">Illustrative visualization only. This interface does not identify people or reconstruct a real body pose.</p></div><div className="monitor-details"><div className="detail-box"><small>SESSION STATUS</small><b>{monitoring ? 'Running · Demo' : 'Not running'}</b></div><div className="detail-box"><small>DATA SOURCE</small><b>Simulated sample stream</b></div><div className="detail-box"><small>HARDWARE</small><b>Not connected</b></div><div className="consent-check"><ShieldCheck size={18}/><span>Consent is required before every monitoring session.</span></div><label className="check-label"><input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)}/> I confirm that all participants have given informed consent for this demo session.</label><button className="btn primary full" onClick={monitoring ? stopMonitoring : startMonitoring}>{monitoring ? <Square size={16}/> : <Play size={16}/>} {monitoring ? 'Stop session' : 'Start demo session'}</button></div></div></div>}

        {page === 'AI analytics' && <div className="analytics-page"><div className="metrics-grid"><Metric title="Model state" value="Demo" sub="No trained model loaded" icon={Cpu}/><Metric title="Sample confidence" value="0.82" sub="Illustrative only" icon={Gauge} tone="purple"/><Metric title="Sample classes" value="04" sub="Placeholder categories" icon={Activity} tone="green"/></div><div className="card page-card"><div className="card-head"><div><h2>Motion pattern analysis</h2><p>Example classification output, not measured data</p></div><span className="mini-chip">DEMO MODEL</span></div><div className="analytics-bars">{bars.map((b,i)=><div className="analytics-row" key={b.name}><div><span>{b.name}</span><b>{b.value}%</b></div><div className="progress"><i style={{width:`${b.value}%`,background:['#4ca7ff','#9b8cff','#35c9a0','#e5a34d'][i]}}/></div></div>)}</div><div className="note-box"><AlertTriangle size={18}/><span>These percentages are placeholder examples. No validated machine-learning model or live CSI stream is currently connected.</span></div></div></div>}

        {page === 'Session history' && <div className="card page-card"><div className="card-head"><div><h2>Session history</h2><p>Locally displayed sample records</p></div><button className="btn secondary" onClick={() => setNotice('History export is not connected in this demo build.')}><Download size={15}/> Export</button></div><div className="table-wrap"><table><thead><tr><th>SESSION</th><th>DATE</th><th>SOURCE</th><th>DURATION</th><th>STATUS</th></tr></thead><tbody>{[['DEMO-0042','Today, 09:55','Simulated','12 min','Complete'],['DEMO-0041','Yesterday, 16:20','Simulated','08 min','Complete'],['DEMO-0040','Yesterday, 11:10','Simulated','15 min','Complete']].map(r=><tr key={r[0]}>{r.map((v,i)=><td key={i}>{i===4?<span className="online">{v}</span>:v}</td>)}</tr>)}</tbody></table></div><p className="table-note">Sample records only. No actual monitoring sessions have been recorded.</p></div>}

        {page === 'Sensors' && <div className="card page-card"><div className="card-head"><div><h2>Sensor management</h2><p>Hardware connection and data-source status</p></div><span className="mini-chip">ADAPTER REQUIRED</span></div><div className="sensor-detail"><div className="sensor-large-icon"><Wifi size={27}/></div><div className="sensor-info"><h3>Wi-Fi CSI receiver</h3><p>No compatible CSI hardware adapter is configured.</p><span className="offline">Not connected</span></div></div><div className="note-box"><AlertTriangle size={18}/><span>Standard browser and Android Wi-Fi APIs do not expose raw CSI measurements. A supported external CSI device, documented firmware interface and secure backend are required for real data.</span></div><div className="sensor-config"><h3>Integration checklist</h3>{['Verify chipset and CSI support in official documentation','Confirm compatible firmware and data format','Implement a dedicated hardware adapter','Validate signal quality using consent-based test data','Connect an authenticated backend stream'].map((s,i)=><div className="check-row" key={s}><span>{i+1}</span>{s}</div>)}</div></div>}

        {page === 'Privacy & consent' && <div className="card page-card"><div className="privacy-hero"><div className="privacy-icon"><ShieldCheck size={28}/></div><div><h2>Privacy by design</h2><p>Monitoring must be transparent, consensual and easy to stop.</p></div></div><div className="privacy-list">{[['Explicit consent','Obtain informed consent from every participant before starting a session.'],['Visible monitoring status','Keep a clear on-screen indicator while a session is active.'],['Data minimization','Collect only the data required for the stated research purpose.'],['Local-first processing','Prefer on-device processing where technically feasible.'],['Retention and deletion','Define retention periods and provide deletion controls.'],['Secure communication','Use authenticated APIs and HTTPS for any remote connection.']].map(([a,b])=><div className="privacy-item" key={a}><CheckCircle2 size={18}/><div><b>{a}</b><p>{b}</p></div></div>)}</div><div className="note-box"><ShieldCheck size={18}/><span>This demo website does not access Wi-Fi CSI, camera, microphone, or location data.</span></div></div>}

        {page === 'Settings' && <div className="card page-card"><div className="card-head"><div><h2>Workspace settings</h2><p>Customize your research dashboard</p></div></div><div className="settings-row"><div><b>Appearance</b><p>Choose your preferred dashboard theme.</p></div><button className="btn secondary" onClick={() => setDark(!dark)}>{dark ? <Sun size={16}/> : <Moon size={16}/>} Switch to {dark ? 'light' : 'dark'}</button></div><div className="settings-row"><div><b>Data environment</b><p>Current environment is permanently labelled as a frontend demo.</p></div><span className="mini-chip">DEMO ONLY</span></div><div className="settings-row"><div><b>Application version</b><p>WiFi DensePose AI · Web starter 1.0.0</p></div><span className="online">Ready</span></div><div className="settings-row"><div><b>Documentation</b><p>Read the repository README for setup and deployment.</p></div><button className="btn secondary" onClick={() => setNotice('See README.md in the GitHub repository for setup instructions.')}>View guide <ArrowUpRight size={14}/></button></div></div>}
        <footer><span>© 2026 WiFi DensePose AI</span><span><i className="footer-dot"/> Research demo interface <span className="footer-sep">·</span> Privacy-first design</span></footer>
      </div>
    </main>

    {showConsent && <div className="modal-backdrop"><div className="modal"><div className="modal-icon"><ShieldCheck size={24}/></div><h2>Consent required</h2><p>Before starting a monitoring session, confirm that every participant has been informed and has freely agreed to take part.</p><div className="modal-actions"><button className="btn secondary" onClick={() => setShowConsent(false)}>Cancel</button><button className="btn primary" onClick={() => {setConsent(true);setMonitoring(true);setShowConsent(false);setNotice('Consent confirmed. Demo session started using simulated data.')}}>Confirm consent & start</button></div></div></div>}
  </div>
}