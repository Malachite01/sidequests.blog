// Types
export interface GuestbookEntry {
  id: string
  name: string
  message: string
  created_at: string
  url?: string
  answer?: string
}

interface ApiResponse<T> {
  ok: boolean
  data?: T
  error?: string
}

type SubmissionStatus = 'pending' | 'approved' | 'rejected' | 'not_found' | 'invalid'



// Config
const API_URL = import.meta.env.VITE_GUESTBOOK_API_URL as string | undefined

const REQUEST_TIMEOUT_MS = 10_000
const STATUS_POLL_ATTEMPTS = 12
const STATUS_POLL_DELAY_MS = 750
const MAX_SITE_URL = 200

const sleep = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))

// Website URL validation
function parseHttpUrl(raw: string): URL | null {
  try {
    const url = new URL(raw)
    const isHttp = url.protocol === 'http:' || url.protocol === 'https:'
    if (!isHttp || url.username || url.password || !url.hostname.includes('.')) return null
    return url
  } catch {
    return null
  }
}

// Used by the form '' if empty, clean else 
export function normalizeSiteUrl(raw: string): string {
  const value = raw.trim()
  if (!value) return ''

  // "mysite.com" -> "https://mysite.com"
  const withScheme = /^[a-z][a-z0-9+.-]*:/i.test(value) ? value : `https://${value}`
  const url = parseHttpUrl(withScheme)

  if (!url) throw new Error('Invalid website URL (example: https://mysite.com).')
  if (url.href.length > MAX_SITE_URL) throw new Error('Website URL is too long.')

  return url.href
}

// Used when displaying an entry: returns a safe href, or null.
export function safeSiteUrl(raw: string | undefined): string | null {
  if (!raw) return null
  return parseHttpUrl(raw)?.href ?? null
}

// JSONP
// Apps Script can't configure CORS so we read the responses via a <script> tag
function jsonp<T>(params: Record<string, string>): Promise<T> {
  return new Promise((resolve, reject) => {
    if (!API_URL) {
      reject(new Error('Missing VITE_GUESTBOOK_API_URL'))
      return
    }

    const callbackName = `__guestbook_cb_${crypto.randomUUID().replace(/-/g, '')}`
    const url = new URL(API_URL)

    Object.entries(params).forEach(([key, value]) => url.searchParams.set(key, value))
    url.searchParams.set('callback', callbackName)

    const script = document.createElement('script')
    const callbacks = window as unknown as Record<string, unknown>

    const timeout = setTimeout(() => {
      cleanup()
      reject(new Error('Guestbook request timed out'))
    }, REQUEST_TIMEOUT_MS)

    function cleanup() {
      clearTimeout(timeout)
      script.remove()
      delete callbacks[callbackName]
    }

    callbacks[callbackName] = (response: ApiResponse<T>) => {
      cleanup()

      if (!response.ok || response.data === undefined) {
        reject(new Error(response.error || 'API error'))
        return
      }

      resolve(response.data)
    }

    script.onerror = () => {
      cleanup()
      reject(new Error('Could not connect to guestbook API'))
    }

    script.src = url.toString()
    document.head.appendChild(script)
  })
}

// public API
// Approved messages, from most recent to oldest.
export function getEntries(): Promise<GuestbookEntry[]> {
  return jsonp<GuestbookEntry[]>({ action: 'list' })
}

function getSubmissionStatus(id: string) {
  return jsonp<{ status: SubmissionStatus }>({ action: 'status', id })
}

//send a message (status "pending") and wait for confirmation of its registration.
// The POST is done in `no-cors`. We can't see the response, so we then check via JSONP.
export async function addEntry(name: string, message: string, siteUrl = ''): Promise<void> {
  if (!API_URL) throw new Error('Missing VITE_GUESTBOOK_API_URL')

  const requestId = crypto.randomUUID()

  const body = new URLSearchParams({
    request_id: requestId,
    name,
    message,
    site_url: siteUrl,
    website: '' // honeypot is always empty for a true user
  })

  try {
    await fetch(API_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
      body
    })
  } catch {
    throw new Error('Could not send your message. Check your connection and try again.')
  }

  for (let attempt = 0; attempt < STATUS_POLL_ATTEMPTS; attempt++) {
    try {
      const { status } = await getSubmissionStatus(requestId)
      if (status === 'pending' || status === 'approved') return
    } catch {
      // Network error: we retry.
    }

    await sleep(STATUS_POLL_DELAY_MS)
  }

  throw new Error('Your message was sent ? Could not confirm it was saved, try again later :(')
}
