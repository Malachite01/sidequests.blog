import { useEffect, useState } from 'react'

import Message from './Message'
import { getEntries } from './api'
import type { GuestbookEntry } from './api'
import avatar from '../../assets/msn-icon.png'

export default function Messages() {
  const GUEST_ASCII = [                                                                              
    ' ▗▄              ▗  ▐           ▐  ', 
    '▗▘ ▘▗ ▗  ▄▖  ▄▖ ▗▟▄ ▐▄▖  ▄▖  ▄▖ ▐ ▗', 
    '▐ ▗▖▐ ▐ ▐▘▐ ▐ ▝  ▐  ▐▘▜ ▐▘▜ ▐▘▜ ▐▗▘',
    '▐  ▌▐ ▐ ▐▀▀  ▀▚  ▐  ▐ ▐ ▐ ▐ ▐ ▐ ▐▜ ',
    ' ▚▄▘▝▄▜ ▝▙▞ ▝▄▞  ▝▄ ▐▙▛ ▝▙▛ ▝▙▛ ▐ ▚' 
  ].join('\n');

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
      <div id="guestbook-logo">
        <img src={avatar} alt="MSN Icon" width={120} />
        <pre id="guest-ascii">{GUEST_ASCII}</pre>
      </div>

      {loading && <p>Loading…</p>}
      {error && <p>{error}</p>}

      {entries.map((entry) => (
        <Message key={entry.id} entry={entry} />
      ))}
    </div>
  )
}
