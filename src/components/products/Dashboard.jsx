import { useId, useState } from 'react'
import { Arrow } from '../ui/index.jsx'

const configurations = {
  flowdesk: { name: 'flowdesk', heading: 'Your work, in a good place.', subtitle: 'A little clarity for your next big thing.', metric: '24', metricLabel: 'Active projects', second: '86%', secondLabel: 'On-time completion', rows: ['Website redesign', 'Mobile app launch', 'Brand guidelines', 'Customer onboarding'], color: '#c3e7ab' },
  hrms: { name: 'atlas', heading: 'Good morning, Alex.', subtitle: 'Your people. A clearer picture.', metric: '128', metricLabel: 'Team members', second: '96%', secondLabel: 'Attendance today', rows: ['Design team', 'Engineering team', 'Product team', 'Operations team'], color: '#b8b8ec' },
  analytics: { name: 'insightboard', heading: 'The bigger picture.', subtitle: 'Your business signals, brought together.', metric: '$48,250', metricLabel: 'Monthly revenue', second: '12.8%', secondLabel: 'Conversion rate', rows: ['Organic search', 'Direct traffic', 'Social campaigns', 'Partner referrals'], color: '#e9bb94' },
}

export default function Dashboard({ type = 'flowdesk', interactive = false }) {
  const config = configurations[type] || configurations.flowdesk
  const chartId = useId().replaceAll(':', '')
  const [period, setPeriod] = useState('This month')
  const [view, setView] = useState('Overview')
  const [completedRows, setCompletedRows] = useState(() => new Set())
  const [filter, setFilter] = useState('')
  const rows = config.rows
    .map((name, index) => ({ id: `${type}-${index}`, name, index }))
    .filter((row) => row.name.toLowerCase().includes(filter.toLowerCase()))
  const firstRow = rows[0]
  const firstRowComplete = firstRow ? completedRows.has(firstRow.id) : false
  const toggleFirstRow = () => {
    if (!firstRow) return
    setCompletedRows((previous) => {
      const next = new Set(previous)
      if (next.has(firstRow.id)) next.delete(firstRow.id)
      else next.add(firstRow.id)
      return next
    })
  }
  return <div className={`dashboard dashboard-${type} ${interactive ? 'is-interactive' : ''}`} style={{ '--dashboard-accent': config.color }}>
    <aside className="dashboard-sidebar"><div className="dashboard-brand"><span className="dashboard-logomark">✳</span>{config.name}<span className="dashboard-brand-dot">.</span></div><div className="dashboard-workspace"><span className="workspace-icon">N</span><div>Nex workspace<small>Concept workspace</small></div><span>⌄</span></div><p className="dashboard-menu-label">WORKSPACE</p><div className="dashboard-menu">{['Overview', 'Projects', 'Analytics', 'Team'].map((item, i) => interactive ? <button key={item} className={view === item ? 'selected' : ''} aria-pressed={view === item} onClick={() => setView(item)}><span>{['◫', '▤', '▥', '♧'][i]}</span>{item}{item === 'Projects' && <small>8</small>}</button> : <span key={item} className={i === 0 ? 'selected' : ''}><span>{['◫', '▤', '▥', '♧'][i]}</span>{item}</span>)}</div><div className="dashboard-sidebar-bottom"><span className="dashboard-avatar">AL</span><div>Alex Lee<small>Workspace admin</small></div><span>⌄</span></div></aside>
    <div className="dashboard-body"><div className="dashboard-topbar"><span>{view} <span className="dashboard-crumb">/ Workspace</span></span><div><span className="dashboard-demo">DEMO DATA</span><span className="dashboard-avatar small">AL</span></div></div>
      <div className="dashboard-content"><div className="dashboard-greeting"><div><p>MONDAY, OCTOBER 19</p><h3>{view === 'Overview' ? config.heading : `${view}, at a glance.`}</h3><span>{config.subtitle}</span></div>{interactive ? <select aria-label="Dashboard time period" value={period} onChange={(e) => setPeriod(e.target.value)}><option>This month</option><option>Last month</option><option>This year</option></select> : <span className="dashboard-period">This month ⌄</span>}</div>
        <div className="dashboard-metrics"><div><span>{config.metricLabel}<span>↗</span></span><strong>{period === 'Last month' ? (type === 'analytics' ? '$42,780' : '21') : period === 'This year' ? (type === 'analytics' ? '$386,120' : '156') : config.metric}</strong><small><i>↗ 12.5%</i> vs. previous period</small></div><div><span>{config.secondLabel}<span>↗</span></span><strong>{config.second}</strong><small><i>↗ 8.2%</i> vs. previous period</small></div><div className="dashboard-accent-metric"><span>{type === 'hrms' ? 'People first' : 'Team productivity'}<span>✳</span></span><strong>{type === 'hrms' ? '12' : '92.4%'}<span className="metric-sparkline">▁▂▁▃▂▄▃▅</span></strong><small>{type === 'hrms' ? 'New faces this month' : 'A little better, every day.'}</small></div></div>
        <div className="dashboard-chart-row"><div className="dashboard-chart"><div className="dashboard-panel-heading"><h4>{view === 'Team' ? 'Team activity' : 'Performance overview'}</h4><span>↗</span></div><div className="chart-legend"><span><i />{period} <strong>{type === 'analytics' ? '$48,250' : '142 hours'}</strong></span><span><i />Previous period</span></div><div className="dashboard-chart-plot"><div className="chart-y-axis"><span>100</span><span>75</span><span>50</span><span>25</span></div><svg viewBox="0 0 600 160" preserveAspectRatio="none" role="img" aria-label="Sample performance trend rising over the selected period"><defs><linearGradient id={`chart-fill-${chartId}`} x1="0" x2="0" y1="0" y2="1"><stop stopColor={config.color} stopOpacity=".28" /><stop offset="1" stopColor={config.color} stopOpacity="0" /></linearGradient></defs><path d="M0 140 C40 140 40 95 90 106 S140 155 185 111 S230 46 280 73 S350 99 390 60 S450 83 490 40 S555 55 600 12 V160 H0Z" fill={`url(#chart-fill-${chartId})`} /><path d="M0 130 C60 115 65 140 110 120 S180 100 220 118 S300 80 350 96 S440 60 485 80 S550 70 600 65" stroke="#666875" strokeWidth="2" strokeDasharray="5 5" fill="none" /><path d={period === 'Last month' ? 'M0 130 C60 115 65 140 110 100 S180 65 220 90 S300 80 350 60 S440 90 485 45 S550 65 600 30' : 'M0 140 C40 140 40 95 90 106 S140 155 185 111 S230 46 280 73 S350 99 390 60 S450 83 490 40 S555 55 600 12'} stroke={config.color} strokeWidth="3" fill="none" /></svg></div><div className="chart-x-axis">{['01', '05', '10', '15', '20', '25', '30'].map(d => <span key={d}>{d}</span>)}</div></div><div className="dashboard-goal"><div className="dashboard-panel-heading"><h4>Monthly goal</h4><span>···</span></div><div className="goal-donut"><span>78<small>%</small></span></div><strong>Looking good!</strong><p>You’re making steady progress.</p></div></div>
        <div className="dashboard-table"><div className="dashboard-panel-heading"><h4>{view === 'Team' ? 'Your teams' : 'Recent activity'}</h4>{interactive ? <input aria-label="Filter dashboard activity" placeholder="Search activity..." value={filter} onChange={e => setFilter(e.target.value)} /> : <span>View all ↗</span>}</div><div className="dashboard-table-header"><span>Name</span><span>Status</span><span>Progress</span><span>Due date</span></div>{rows.length ? rows.map((row) => <div className="dashboard-table-row" key={row.id}><span><i style={{ background: ['#beccba', '#c5b9d0', '#d5b9a2', '#a6bec9'][row.index] }}>{row.name[0]}</i>{row.name}</span><span className="status-dot">{completedRows.has(row.id) ? 'Complete' : row.index === 1 ? 'In review' : 'In progress'}</span><span className="row-progress"><i style={{ width: completedRows.has(row.id) ? '100%' : `${[72, 48, 85, 60][row.index]}%` }} /></span><span>{['Oct 24', 'Oct 28', 'Nov 02', 'Nov 06'][row.index]}</span></div>) : <p className="dashboard-no-results">No activity matches “{filter}”.</p>}{interactive && firstRow && <button className="dashboard-task-action" aria-label={`${firstRowComplete ? 'Reopen' : 'Complete'} ${firstRow.name}`} onClick={toggleFirstRow}>{firstRowComplete ? '↺ Reopen first task' : '✓ Mark first task complete'}<Arrow diagonal={false} size={13} /></button>}</div>
      </div>
    </div>
  </div>
}
