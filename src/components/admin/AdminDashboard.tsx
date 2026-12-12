'use client'
import { useState, useEffect, useCallback } from 'react'

interface Stats {
  total: number
  published: number
  pending: number
  leads: number
}

interface AdminListing {
  id: string
  businessName: string
  city: string
  state: string
  category: string[]
  published: boolean
  verified: boolean
  createdAt: string
}

function getToken(): string | null {
  return sessionStorage.getItem('ADMIN_TOKEN')
}

function authHeaders(): Record<string, string> {
  const token = getToken()
  return token ? { Authorization: `Bearer ${token}` } : {}
}

function adminFetch(url: string, init?: RequestInit): Promise<Response> {
  return fetch(url, {
    ...init,
    headers: { ...authHeaders(), ...init?.headers },
  })
}

export default function AdminDashboard() {
  const [authed, setAuthed] = useState(false)
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [stats, setStats] = useState<Stats | null>(null)
  const [listings, setListings] = useState<AdminListing[]>([])
  const [queue, setQueue] = useState<AdminListing[]>([])
  const [importJson, setImportJson] = useState('')
  const [importResult, setImportResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [queueLoading, setQueueLoading] = useState(false)

  useEffect(() => {
    if (getToken()) {
      setAuthed(true)
    }
  }, [])

  const loadQueue = useCallback(() => {
    setQueueLoading(true)
    adminFetch('/api/admin/listings?published=false')
      .then(r => { if (!r.ok) throw new Error(); return r.json() })
      .then(d => setQueue(d.listings || []))
      .catch(() => {})
      .finally(() => setQueueLoading(false))
  }, [])

  useEffect(() => {
    if (!authed) return
    adminFetch('/api/admin/stats').then(r => r.json()).then(setStats).catch(() => {})
    adminFetch('/api/admin/listings').then(r => r.json()).then(d => setListings(d.listings || [])).catch(() => {})
    loadQueue()
  }, [authed, loadQueue])

  async function login(e: React.FormEvent) {
    e.preventDefault()
    setLoginError('')
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })
      if (!res.ok) {
        setLoginError('Incorrect password')
        return
      }
      const { token } = await res.json()
      sessionStorage.setItem('ADMIN_TOKEN', token)
      setAuthed(true)
    } catch {
      setLoginError('Login failed — check your connection')
    }
  }

  function logout() {
    sessionStorage.removeItem('ADMIN_TOKEN')
    setAuthed(false)
  }

  async function togglePublish(id: string, published: boolean) {
    await adminFetch(`/api/admin/listings/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ published: !published }),
    })
    setListings(prev => prev.map(l => l.id === id ? { ...l, published: !published } : l))
    loadQueue()
    adminFetch('/api/admin/stats').then(r => r.json()).then(setStats).catch(() => {})
  }

  async function deleteListing(id: string) {
    if (!confirm('Delete this listing?')) return
    await adminFetch(`/api/admin/listings/${id}`, { method: 'DELETE' })
    setListings(prev => prev.filter(l => l.id !== id))
  }

  async function publishFromQueue(id: string) {
    await adminFetch(`/api/admin/listings/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ published: true }),
    })
    setQueue(prev => prev.filter(l => l.id !== id))
    adminFetch('/api/admin/listings').then(r => r.json()).then(d => setListings(d.listings || [])).catch(() => {})
    adminFetch('/api/admin/stats').then(r => r.json()).then(setStats).catch(() => {})
  }

  async function rejectFromQueue(id: string) {
    if (!confirm('Delete this listing permanently?')) return
    await adminFetch(`/api/admin/listings/${id}`, { method: 'DELETE' })
    setQueue(prev => prev.filter(l => l.id !== id))
    adminFetch('/api/admin/stats').then(r => r.json()).then(setStats).catch(() => {})
  }

  async function runImport() {
    setLoading(true)
    setImportResult('')
    try {
      const data = JSON.parse(importJson)
      const res = await adminFetch('/api/import/listings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const result = await res.json()
      setImportResult(JSON.stringify(result, null, 2))
      loadQueue()
      adminFetch('/api/admin/stats').then(r => r.json()).then(setStats).catch(() => {})
    } catch (e) {
      setImportResult('Error: ' + String(e))
    } finally {
      setLoading(false)
    }
  }

  if (!authed) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <form onSubmit={login} className="bg-white border border-[#e8e8e8] rounded-2xl p-8 w-full max-w-sm">
          <h1 className="text-[#1f1b16] text-xl mb-6" style={{ fontWeight: 500 }}>Admin Access</h1>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            className="w-full bg-[#f0f0f0] border border-[#e8e8e8] rounded-xl px-4 py-3 text-[#1f1b16] text-sm outline-none mb-4"
          />
          {loginError && (
            <p className="text-red-400 text-sm mb-4">{loginError}</p>
          )}
          <button type="submit" className="w-full bg-[#c07830] hover:bg-[#a8682a] text-white py-3 rounded-xl transition-colors duration-150" style={{ fontWeight: 500 }}>
            Login
          </button>
        </form>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-10">
          <h1 className="text-2xl text-[#1f1b16]" style={{ fontWeight: 500 }}>Admin Dashboard</h1>
          <button
            onClick={logout}
            className="text-[#5e554a] hover:text-[#1f1b16] text-sm transition-colors"
          >
            Logout
          </button>
        </div>

        {/* Stats */}
        {stats && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {[
              { label: 'Total Listings', value: stats.total },
              { label: 'Published', value: stats.published },
              { label: 'Pending Review', value: stats.pending },
              { label: 'Total Leads', value: stats.leads },
            ].map((s) => (
              <div key={s.label} className="bg-white border border-[#e8e8e8] rounded-xl p-5">
                <div className="text-3xl text-[#c07830]" style={{ fontWeight: 500 }}>{s.value}</div>
                <div className="text-[#5e554a] text-sm mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        )}

        {/* Review Queue */}
        <div className="bg-white border border-[#e8e8e8] rounded-2xl overflow-hidden mb-10">
          <div className="px-6 py-4 border-b border-[#e8e8e8] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h2 className="text-[#1f1b16]" style={{ fontWeight: 500 }}>Review Queue</h2>
              {queue.length > 0 && (
                <span className="text-[11px] font-semibold bg-amber-500/10 border border-amber-500/30 text-amber-400 px-2 py-0.5 rounded-full">
                  {queue.length} pending
                </span>
              )}
            </div>
            <button
              onClick={loadQueue}
              className="text-[#5e554a] hover:text-[#1f1b16] text-xs transition-colors"
            >
              Refresh
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#e8e8e8]">
                  <th className="text-left text-[#5e554a] font-medium px-6 py-3">Business</th>
                  <th className="text-left text-[#5e554a] font-medium px-4 py-3">Location</th>
                  <th className="text-left text-[#5e554a] font-medium px-4 py-3">Category</th>
                  <th className="text-left text-[#5e554a] font-medium px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {queueLoading ? (
                  <tr>
                    <td colSpan={4} className="text-[#7b7266] text-center py-8">Loading...</td>
                  </tr>
                ) : queue.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="text-[#7b7266] text-center py-8">Queue is empty — nothing to review</td>
                  </tr>
                ) : queue.map((l) => (
                  <tr key={l.id} className="border-b border-[#e8e8e8]/50 hover:bg-[#f5f5f5]">
                    <td className="px-6 py-3 text-[#1f1b16] font-medium">{l.businessName}</td>
                    <td className="px-4 py-3 text-[#5e554a]">{l.city}, {l.state}</td>
                    <td className="px-4 py-3 text-[#5e554a]">{l.category.join(', ')}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() => publishFromQueue(l.id)}
                          className="text-xs bg-emerald-600/20 hover:bg-emerald-600/40 border border-emerald-600/40 text-emerald-400 px-3 py-1.5 rounded-lg transition-colors"
                        >
                          Publish
                        </button>
                        <button
                          onClick={() => rejectFromQueue(l.id)}
                          className="text-xs bg-red-900/20 hover:bg-red-900/40 border border-red-700/40 text-red-400 px-3 py-1.5 rounded-lg transition-colors"
                        >
                          Reject / Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Listings table */}
        <div className="bg-white border border-[#e8e8e8] rounded-2xl overflow-hidden mb-10">
          <div className="px-6 py-4 border-b border-[#e8e8e8] flex items-center justify-between">
            <h2 className="text-[#1f1b16]" style={{ fontWeight: 500 }}>Listings</h2>
            <a href="/admin/listings" className="text-[#8b5a21] text-sm hover:underline">View all</a>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#e8e8e8]">
                  <th className="text-left text-[#5e554a] font-medium px-6 py-3">Business</th>
                  <th className="text-left text-[#5e554a] font-medium px-4 py-3">Location</th>
                  <th className="text-left text-[#5e554a] font-medium px-4 py-3">Category</th>
                  <th className="text-left text-[#5e554a] font-medium px-4 py-3">Status</th>
                  <th className="text-left text-[#5e554a] font-medium px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {listings.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-[#7b7266] text-center py-8">No listings found</td>
                  </tr>
                ) : listings.map((l) => (
                  <tr key={l.id} className="border-b border-[#e8e8e8]/50 hover:bg-[#f5f5f5]">
                    <td className="px-6 py-3 text-[#1f1b16] font-medium">{l.businessName}</td>
                    <td className="px-4 py-3 text-[#5e554a]">{l.city}, {l.state}</td>
                    <td className="px-4 py-3 text-[#5e554a]">{l.category.join(', ')}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-semibold px-2 py-1 rounded-full ${l.published ? 'text-emerald-400 bg-emerald-400/10' : 'text-amber-400 bg-amber-400/10'}`}>
                        {l.published ? 'Published' : 'Pending'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() => togglePublish(l.id, l.published)}
                          className="text-xs bg-[#eeeeee] hover:bg-gray-300 text-[#1f1b16] px-3 py-1.5 rounded-lg transition-colors"
                        >
                          {l.published ? 'Unpublish' : 'Publish'}
                        </button>
                        <button
                          onClick={() => deleteListing(l.id)}
                          className="text-xs bg-red-900/40 hover:bg-red-900/60 text-red-400 px-3 py-1.5 rounded-lg transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Import section */}
        <div className="bg-white border border-[#e8e8e8] rounded-2xl p-6">
          <h2 className="text-[#1f1b16] mb-2" style={{ fontWeight: 500 }}>Import Listings (JSON)</h2>
          <p className="text-[#5e554a] text-sm mb-4">
            Paste a JSON array of listings from Outscraper / Google Sheets export.
          </p>
          <textarea
            value={importJson}
            onChange={e => setImportJson(e.target.value)}
            rows={8}
            placeholder='[{"business_name": "...", "city": "...", "state": "...", "category": ["FIBER"], ...}]'
            className="w-full bg-[#f0f0f0] border border-[#e8e8e8] rounded-xl px-4 py-3 text-[#5e554a] font-mono text-xs outline-none mb-4 resize-none"
          />
          <button
            onClick={runImport}
            disabled={loading || !importJson.trim()}
            className="bg-[#c07830] hover:bg-[#a8682a] disabled:opacity-50 text-white px-6 py-2.5 rounded-xl text-sm transition-colors duration-150" style={{ fontWeight: 500 }}
          >
            {loading ? 'Importing...' : 'Run Import'}
          </button>
          {importResult && (
            <pre className="mt-4 bg-[#f8f8f8] border border-[#e8e8e8] rounded-xl p-4 text-xs text-[#5e554a] overflow-auto max-h-48">
              {importResult}
            </pre>
          )}
        </div>
      </div>
    </div>
  )
}
