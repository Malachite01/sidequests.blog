import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { PickerExample } from './PickerW95'
import type { EmojiClickData } from 'emoji-picker-react'
import { addEntry, normalizeSiteUrl } from './api'

import '../../style.css'
import Emoji from '../Emoji'
import emoji from '../../assets/emoji-icon.png'
import load from '../../assets/load.gif'

export default function Guestbook() {
  const [name, setName] = useState('')
  const [siteUrl, setSiteUrl] = useState('') // optional website
  const [message, setMessage] = useState('')
  const [website, setWebsite] = useState('') // honeypot

  const [sending, setSending] = useState(false)
  const [formError, setFormError] = useState('')
  const [success, setSuccess] = useState('')
  const [showPicker, setShowPicker] = useState(false)

  function handleEmojiClick(emojiData: EmojiClickData) {
    setMessage(prev => (prev + emojiData.emoji).slice(0, 1000))
    setShowPicker(false)
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending) return

    setFormError('')
    setSuccess('')

    const cleanName = name.trim()
    const cleanMessage = message.trim()

    if (!cleanName || !cleanMessage) {
      setFormError('Please fill in both fields.')
      return
    }

    let cleanSiteUrl: string
    try {
      // '' if left empty
      cleanSiteUrl = normalizeSiteUrl(siteUrl)
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Invalid website URL.')
      return
    }

    setSending(true)

    try {
      if (!website) await addEntry(cleanName, cleanMessage, cleanSiteUrl)

      setName('')
      setSiteUrl('')
      setMessage('')
      setWebsite('')
      setSuccess('Thank you! Your message will appear once it has been approved !')
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Something went wrong :(')
    } finally {
      setSending(false)
    }
  }

  return (
    <div>
      <header>
        <p>Send a message in the guestbook to leave a mark ! Thanks for the support :) <br/>(Messages manually approved by me <Emoji name="tf"/>) </p>
      </header>

      <form className="guestbook-form" onSubmit={handleSubmit}>

        <div className="guestbook-form-element">
          <label htmlFor="guestbook-name">Name</label>
          <input
            id="guestbook-name"
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            maxLength={40}
            autoComplete="nickname"
            placeholder="Your name/Anonymous"
            required
          />
        </div>

        <div className="guestbook-form-element">
          <label htmlFor="guestbook-site">Website (optional)</label>
          <input
            id="guestbook-site"
            type="text"
            inputMode="url"
            value={siteUrl}
            onChange={e => setSiteUrl(e.target.value)}
            maxLength={200}
            autoComplete="url"
            placeholder="https://your-site.com"
          />
        </div>

        <div className="guestbook-form-element">
          <label htmlFor="guestbook-message">Message</label>
          <div className="guestbook-message-layout">
            <div className="guestbook-message-input">
              <textarea
                id="guestbook-message"
                value={message}
                onChange={e => setMessage(e.target.value)}
                maxLength={1000}
                rows={4}
                placeholder="Write something nice"
                required
              />
              <small id="guestbook-message-length">{message.length}/{1000}</small>
            </div>
            <div className="guestbook-message-tools">
              <div
                className="guestbook-tool"
                title="Insert an emoji"
                onClick={() => setShowPicker(v => !v)}
              >
                <img src={emoji} alt="emoji" width="25" />
              </div>
              <div className="guestbook-tool" title="Delete what you've written" onClick={() => setMessage('')}></div>
            </div>

            {showPicker && (
              <div className="guestbook-emoji-picker">
                <PickerExample className="w95-picker" onEmojiClick={handleEmojiClick} emojiStyle="facebook"/>
              </div>
            )}
          </div>
        </div>

        <div className="guestbook-honeypot" aria-hidden="true">
          <label htmlFor="guestbook-website">Leave this field empty</label>
          <input
            id="guestbook-website"
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={e => setWebsite(e.target.value)}
          />
        </div>

        <button type="submit" disabled={sending} id="guestbook-submit" className="tUnderline">{sending && <img src={load} alt="Loading" width="20"/>}{sending ? 'Sending…' : ' Send'}</button>

        {formError && <p>{formError}</p>}
        {success && <p>{success}</p>}
      </form>

    </div>
  )
}