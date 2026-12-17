import '../../style.css'
import type { GuestbookEntry } from './api'
import { safeSiteUrl } from './api'

const dateFormatter = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeStyle: 'short' })

export default function Message({ entry }: { entry: GuestbookEntry }) {
  const siteHref = safeSiteUrl(entry.url)
  const siteLabel = siteHref ? new URL(siteHref).hostname.replace(/^www\./, '') : ''

  return (
    <article className="guestbook-entry">
      <div className="guestbook-entry-header">
        <strong>󰀄 {entry.name}:</strong>
        <time dateTime={entry.created_at}>{dateFormatter.format(new Date(entry.created_at))}</time>
      </div>
      {siteHref && (
        <a
          className="guestbook-entry-site"
          href={siteHref}
          target="_blank"
          rel="noopener noreferrer nofollow ugc"
        >
          {siteLabel}
        </a>
      )}
      <p>{entry.message}</p>

      {entry.answer && (
        <div className="guestbook-entry-answer">
          <strong>↳ Malachite01(Author):</strong>
          <p>{entry.answer}</p>
        </div>
      )}
    </article>
  )
}
