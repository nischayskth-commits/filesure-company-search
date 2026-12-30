import { useEffect, useMemo, useRef, useState } from 'react'
import Fuse from 'fuse.js'
import Papa from 'papaparse'
import {
  Search, SlidersHorizontal, Building2, ArrowUpRight, Upload, X,
  ChevronDown, FileText, ShieldCheck, MapPin, RefreshCw, AlertCircle,
  CheckCircle2, Database, Sparkles, Command, Info
} from 'lucide-react'

const STORAGE_KEY = 'filesure-company-dataset-v1'
const MAX_QUERY_LENGTH = 120

const ALIASES = {
  name: ['company name', 'name', 'company_name', 'entity name', 'llp name', 'legal name'],
  oldName: ['old name', 'previous name', 'former name', 'old_company_name', 'previous_company_name', 'former name(s)'],
  number: ['cin', 'llpin', 'company number', 'registration number', 'corporate identification number', 'llp identification number', 'number'],
  state: ['state', 'registered state', 'roc state', 'state name'],
  status: ['status', 'company status', 'llp status', 'current status'],
  type: ['type', 'entity type', 'company type', 'category'],
  incorporation: ['date of incorporation', 'incorporation date', 'incorporated on', 'registration date'],
  address: ['registered office address', 'registered address', 'address', 'office address'],
  activity: ['activity', 'main activity', 'industry', 'business activity']
}

function normalizeHeader(value = '') {
  return String(value).trim().toLowerCase().replace(/[_-]+/g, ' ').replace(/\s+/g, ' ')
}

function pickField(row, aliases) {
  const entries = Object.entries(row || {})
  for (const alias of aliases) {
    const found = entries.find(([key, value]) => normalizeHeader(key) === normalizeHeader(alias) && value != null && String(value).trim())
    if (found) return String(found[1]).trim()
  }
  return ''
}

function normalizeRecord(row, index) {
  const clean = Object.fromEntries(Object.entries(row || {}).map(([k, v]) => [String(k).trim(), v]))
  return {
    id: `${index}-${pickField(clean, ALIASES.number) || pickField(clean, ALIASES.name)}`,
    name: pickField(clean, ALIASES.name),
    oldName: pickField(clean, ALIASES.oldName),
    number: pickField(clean, ALIASES.number),
    state: pickField(clean, ALIASES.state),
    status: pickField(clean, ALIASES.status),
    type: pickField(clean, ALIASES.type),
    incorporation: pickField(clean, ALIASES.incorporation),
    address: pickField(clean, ALIASES.address),
    activity: pickField(clean, ALIASES.activity),
    raw: clean
  }
}

function parseCsv(file) {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: 'greedy',
      transformHeader: h => String(h).replace(/^\uFEFF/, '').trim(),
      complete: result => {
        if (result.errors?.length && !result.data?.length) reject(new Error(result.errors[0].message))
        else resolve(result.data.map(normalizeRecord).filter(r => r.name || r.number))
      },
      error: reject
    })
  })
}

function CompanyCard({ company, query, onSelect }) {
  const initials = (company.name || 'CO').split(/\s+/).filter(Boolean).slice(0, 2).map(s => s[0]).join('').toUpperCase()
  return (
    <button className="company-card" onClick={() => onSelect(company)} type="button">
      <div className="company-avatar">{initials || 'CO'}</div>
      <div className="company-main">
        <div className="company-title-row">
          <h3>{company.name || 'Unnamed company'}</h3>
          <ArrowUpRight size={17} className="card-arrow" />
        </div>
        <div className="company-meta">
          {company.number && <span className="mono">{company.number}</span>}
          {company.type && <span>{company.type}</span>}
          {company.state && <span><MapPin size={12} />{company.state}</span>}
        </div>
        {company.oldName && <p className="old-name">Previously known as <strong>{company.oldName}</strong></p>}
      </div>
      <div className="company-status">
        <span className={`status-dot ${/active/i.test(company.status) ? 'active' : ''}`} />
        {company.status || 'Status not listed'}
      </div>
    </button>
  )
}

function DetailModal({ company, onClose }) {
  if (!company) return null
  const details = [
    ['Company / LLP number', company.number],
    ['Current status', company.status],
    ['Registered state', company.state],
    ['Entity type', company.type],
    ['Date of incorporation', company.incorporation],
    ['Previous name', company.oldName],
    ['Registered address', company.address],
    ['Business activity', company.activity],
  ].filter(([, value]) => value)
  return (
    <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && onClose()}>
      <section className="detail-modal" role="dialog" aria-modal="true" aria-labelledby="detail-title">
        <div className="modal-top">
          <div className="company-avatar large">{(company.name || 'CO').slice(0, 2).toUpperCase()}</div>
          <button className="icon-button" onClick={onClose} aria-label="Close details"><X size={19} /></button>
        </div>
        <div className="modal-eyebrow">COMPANY RECORD</div>
        <h2 id="detail-title">{company.name}</h2>
        <p className="modal-number">{company.number || 'Registration number not available'}</p>
        <div className="detail-grid">
          {details.map(([label, value]) => <div className="detail-field" key={label}><span>{label}</span><strong>{value}</strong></div>)}
        </div>
        <div className="modal-note"><Info size={15} /> This is a demonstration search interface using the supplied dataset. Verify official filings against the source record.</div>
        <button className="primary-button full" onClick={onClose}>Done</button>
      </section>
    </div>
  )
}

export default function App() {
  const [companies, setCompanies] = useState([])
  const [query, setQuery] = useState('')
  const [stateFilter, setStateFilter] = useState('All states')
  const [statusFilter, setStatusFilter] = useState('All statuses')
  const [selected, setSelected] = useState(null)
  const [loading, setLoading] = useState(true)
  const [source, setSource] = useState('')
  const [error, setError] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const [sortMode, setSortMode] = useState('relevance')
  const [uploadMessage, setUploadMessage] = useState('')
  const inputRef = useRef(null)
  const fileRef = useRef(null)

  useEffect(() => {
    let cancelled = false
    async function loadInitialData() {
      try {
        const cached = localStorage.getItem(STORAGE_KEY)
        if (cached) {
          const parsed = JSON.parse(cached)
          if (Array.isArray(parsed) && parsed.length) {
            if (!cancelled) { setCompanies(parsed); setSource('Your uploaded dataset'); setLoading(false) }
            return
          }
        }
        const response = await fetch('/companies.csv')
        if (response.ok) {
          const text = await response.text()
          const parsed = Papa.parse(text, { header: true, skipEmptyLines: 'greedy' })
          const records = (parsed.data || []).map(normalizeRecord).filter(r => r.name || r.number)
          if (records.length && !cancelled) {
            setCompanies(records); setSource('Provided company dataset')
          }
        }
      } catch {
        // The upload flow remains available when no bundled CSV exists.
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    loadInitialData()
    return () => { cancelled = true }
  }, [])

  const states = useMemo(() => [...new Set(companies.map(c => c.state).filter(Boolean))].sort((a,b) => a.localeCompare(b)), [companies])
  const statuses = useMemo(() => [...new Set(companies.map(c => c.status).filter(Boolean))].sort((a,b) => a.localeCompare(b)), [companies])

  const fuse = useMemo(() => new Fuse(companies, {
    keys: [
      { name: 'name', weight: 0.55 },
      { name: 'oldName', weight: 0.23 },
      { name: 'number', weight: 0.18 },
      { name: 'state', weight: 0.02 },
      { name: 'status', weight: 0.02 }
    ],
    threshold: 0.38,
    ignoreLocation: true,
    minMatchCharLength: 2,
    includeScore: true
  }), [companies])

  const results = useMemo(() => {
    let found = query.trim() ? fuse.search(query.trim()).map(x => ({ ...x.item, score: x.score ?? 1 })) : companies.map(c => ({ ...c, score: 0 }))
    if (stateFilter !== 'All states') found = found.filter(c => c.state === stateFilter)
    if (statusFilter !== 'All statuses') found = found.filter(c => c.status === statusFilter)
    if (sortMode === 'name') found.sort((a,b) => a.name.localeCompare(b.name))
    else if (sortMode === 'state') found.sort((a,b) => a.state.localeCompare(b.state) || a.name.localeCompare(b.name))
    else found.sort((a,b) => a.score - b.score)
    return found
  }, [companies, fuse, query, stateFilter, statusFilter, sortMode])

  const tooLong = query.length > MAX_QUERY_LENGTH
  const activeFilters = (stateFilter !== 'All states' ? 1 : 0) + (statusFilter !== 'All statuses' ? 1 : 0)

  async function handleUpload(file) {
    if (!file) return
    setError('')
    setUploadMessage('')
    if (!file.name.toLowerCase().endsWith('.csv')) {
      setError('Please choose a CSV file. The company list must be in .csv format.')
      return
    }
    try {
      const records = await parseCsv(file)
      if (!records.length) throw new Error('No usable company records were found. Check that the CSV includes a company name or registration number column.')
      setCompanies(records)
      setSource(file.name)
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(records)) } catch { setUploadMessage('Dataset loaded for this session. Browser storage is full, so it may need to be uploaded again next time.') }
      if (!uploadMessage) setUploadMessage(`${records.length.toLocaleString('en-IN')} company records loaded successfully.`)
      setQuery('')
      setStateFilter('All states')
      setStatusFilter('All statuses')
    } catch (e) {
      setError(e.message || 'We could not read this CSV. Please check the file and try again.')
    }
  }

  function clearSearch() {
    setQuery('')
    setStateFilter('All states')
    setStatusFilter('All statuses')
    inputRef.current?.focus()
  }

  const hasSearch = query.trim().length > 0

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="FileSure home">
          <span className="brand-mark"><ShieldCheck size={21} strokeWidth={2.3} /></span>
          <span>file<span>sure</span></span>
        </a>
        <nav className="topnav"><a className="nav-active" href="#search">Company search</a><a href="#about">About FileSure</a></nav>
        <div className="topbar-right"><span className="secure-label"><span className="secure-dot" />Records workspace</span><span className="avatar-small">NS</span></div>
      </header>

      <main>
        <section className="hero" id="search">
          <div className="hero-inner">
            <div className="eyebrow"><span className="eyebrow-line" /> INDIA'S COMPANY RECORDS, MADE SEARCHABLE</div>
            <h1>Find the right company.<br /><span>Without knowing its exact name.</span></h1>
            <p className="hero-copy">Search company and LLP records by name, previous name or registration number — even when the spelling isn't quite right.</p>
            <div className="search-panel">
              <Search size={21} className="search-icon" />
              <input
                ref={inputRef}
                value={query}
                onChange={e => setQuery(e.target.value)}
                onKeyDown={e => e.key === 'Escape' && clearSearch()}
                placeholder="Try a company name, CIN, LLPIN or old name..."
                aria-label="Search companies"
                maxLength={MAX_QUERY_LENGTH + 20}
              />
              {query && <button className="clear-query" onClick={() => setQuery('')} aria-label="Clear search"><X size={17} /></button>}
              <kbd><Command size={12} /> K</kbd>
              <button className="search-button" onClick={() => inputRef.current?.focus()}>Search</button>
            </div>
            <div className="search-hints"><span>Popular searches</span><button onClick={() => setQuery('Technologies')}>“Technologies”</button><button onClick={() => setQuery('Private Limited')}>“Private Limited”</button><button onClick={() => setQuery('LLP')}>“LLP”</button></div>
            {tooLong && <div className="inline-warning"><AlertCircle size={15} /> Search is too long. Try a shorter company name or number (maximum {MAX_QUERY_LENGTH} characters).</div>}
          </div>
        </section>

        <section className="results-section">
          <div className="results-wrap">
            <div className="results-heading">
              <div><div className="section-kicker">DIRECTORY</div><h2>{hasSearch ? 'Search results' : 'Explore company records'}</h2><p>{hasSearch ? `Showing matches for “${query.trim()}”` : 'Browse the dataset or start with a company name or registration number.'}</p></div>
              <button className={`filter-toggle ${showFilters ? 'selected' : ''}`} onClick={() => setShowFilters(v => !v)}><SlidersHorizontal size={16} /> Filters {activeFilters > 0 && <span className="filter-count">{activeFilters}</span>}<ChevronDown size={15} /></button>
            </div>

            {showFilters && <div className="filter-panel">
              <label>Registered state<select value={stateFilter} onChange={e => setStateFilter(e.target.value)}><option>All states</option>{states.map(s => <option key={s}>{s}</option>)}</select></label>
              <label>Company status<select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}><option>All statuses</option>{statuses.map(s => <option key={s}>{s}</option>)}</select></label>
              <label>Sort by<select value={sortMode} onChange={e => setSortMode(e.target.value)}><option value="relevance">Best match</option><option value="name">Company name</option><option value="state">State</option></select></label>
              <button className="reset-filters" onClick={() => {setStateFilter('All states');setStatusFilter('All statuses');setSortMode('relevance')}}>Reset filters</button>
            </div>}

            <div className="results-toolbar">
              <div className="result-count">{loading ? 'Loading records…' : <><strong>{results.length.toLocaleString('en-IN')}</strong> {results.length === 1 ? 'record' : 'records'} {hasSearch ? 'found' : 'available'}</>}</div>
              <div className="data-source"><Database size={14} /> {companies.length ? source : 'Dataset not loaded'}</div>
            </div>

            {error && <div className="notice error"><AlertCircle size={17} /><span>{error}</span><button onClick={() => setError('')}><X size={15}/></button></div>}
            {uploadMessage && <div className="notice success"><CheckCircle2 size={17}/><span>{uploadMessage}</span><button onClick={() => setUploadMessage('')}><X size={15}/></button></div>}

            {!loading && companies.length === 0 && <div className="empty-state dataset-empty">
              <div className="empty-icon"><Upload size={25}/></div>
              <h3>Load the FileSure company list</h3>
              <p>Upload the CSV provided with your assignment to start searching. Your data stays in this browser and is not sent to a server.</p>
              <button className="primary-button" onClick={() => fileRef.current?.click()}><Upload size={16}/> Choose companies.csv</button>
              <span className="helper-text">CSV format · Company name and/or registration number required</span>
            </div>}

            {!loading && companies.length > 0 && results.length === 0 && <div className="empty-state">
              <div className="empty-icon"><Search size={25}/></div>
              <h3>No companies found</h3>
              <p>We couldn't find a close match{hasSearch ? ` for “${query.trim()}”` : ''}. Try one of these:</p>
              <ul><li>Check the spelling, or use fewer words.</li><li>Search using the CIN or LLPIN.</li><li>Try the company's previous registered name.</li></ul>
              {activeFilters > 0 && <button className="text-button" onClick={() => {setStateFilter('All states');setStatusFilter('All statuses')}}>Clear filters</button>}
              <button className="secondary-button" onClick={clearSearch}>Clear search</button>
            </div>}

            {!loading && results.length > 0 && <div className="company-list">
              {results.slice(0, 100).map(company => <CompanyCard key={company.id} company={company} query={query} onSelect={setSelected}/>)}
              {results.length > 100 && <div className="list-footer">Showing the first 100 results. Refine your search to narrow the list.</div>}
            </div>}

            <div className="upload-strip">
              <div><span className="upload-icon"><FileText size={17}/></span><span><strong>{companies.length ? 'Using a different dataset?' : 'Have the company CSV ready?'}</strong><small>Load or replace the local company list at any time.</small></span></div>
              <button onClick={() => fileRef.current?.click()}><Upload size={15}/> Upload CSV</button>
              {companies.length > 0 && <button className="subtle-button" onClick={() => {localStorage.removeItem(STORAGE_KEY);setCompanies([]);setSource('');setQuery('')}}><RefreshCw size={14}/> Remove data</button>}
            </div>
          </div>
        </section>

        <section className="trust-band" id="about">
          <div><ShieldCheck size={18}/><span>Built for professionals who need clarity.</span></div>
          <p>For chartered accountants, legal teams and business owners.</p>
        </section>
      </main>

      <footer className="footer"><a className="brand footer-brand" href="#"><span className="brand-mark"><ShieldCheck size={17}/></span><span>file<span>sure</span></span></a><span>Company search concept · Independent take-home project</span><span>© 2026 FileSure concept</span></footer>

      <input ref={fileRef} type="file" accept=".csv,text/csv" hidden onChange={e => {handleUpload(e.target.files?.[0]);e.target.value=''}} />
      <DetailModal company={selected} onClose={() => setSelected(null)} />
    </div>
  )
}