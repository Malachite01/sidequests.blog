import { useEffect, useState } from 'react'

import Message from './Message'
import { getEntries } from './api'
import type { GuestbookEntry } from './api'

export default function Messages() {
  const [entries, setEntries] = useState<GuestbookEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false

    getEntries()
      .then(data => { if (!cancelled) setEntries(data) })
      .catch(() => { if (!cancelled) setError('Unable to load the guestbook :(') })
      .finally(() => { if (!cancelled) setLoading(false) })

    return () => { cancelled = true }
  }, [])

  return (
    <div className="guestbook-entries">
      {loading && <p>Loading…</p>}
      {error && <p>{error}</p>}

      {entries.map((entry) => (
        <Message key={entry.id} entry={entry} />
      ))}
    </div>
  )
}
