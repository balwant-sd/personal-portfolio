import { useEffect, useMemo, useState } from 'react'

import {
  faCheck,
  faChevronDown,
  faExternalLinkAlt,
} from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

import { topics } from '../../content/interviewPrep'
import './index.scss'

// Hidden personal page (not linked anywhere): interview prep notes.
// Progress is kept only in this browser.

const STORAGE_KEY = 'learn-progress'

const loadProgress = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}
  } catch {
    return {}
  }
}

const saveProgress = (progress) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  } catch {
    // private window or storage blocked: progress just won't persist
  }
}

// keep this page out of search results
const useNoIndex = () => {
  useEffect(() => {
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex, nofollow'
    document.head.appendChild(meta)
    const previousTitle = document.title
    document.title = 'Learn | Balwant Singh'
    return () => {
      meta.remove()
      document.title = previousTitle
    }
  }, [])
}

const searchableText = (topicName, item) =>
  [
    topicName,
    item.kind,
    item.title,
    ...(item.notes || []),
    ...(item.links || []).map((l) => l.title),
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase()

const Learn = () => {
  useNoIndex()

  const [topic, setTopic] = useState('All')
  const [query, setQuery] = useState('')
  const [hideDone, setHideDone] = useState(false)
  const [done, setDone] = useState(loadProgress)
  const [open, setOpen] = useState({})

  const toggleDone = (id) => {
    setDone((current) => {
      const next = { ...current }
      if (next[id]) delete next[id]
      else next[id] = true
      saveProgress(next)
      return next
    })
  }

  const toggleOpen = (id) => setOpen((current) => ({ ...current, [id]: !current[id] }))

  const allItems = topics.flatMap((t) => t.items)
  const doneCount = allItems.filter((item) => done[item.id]).length

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return topics
      .filter((t) => topic === 'All' || t.name === topic)
      .map((t) => ({
        ...t,
        items: t.items.filter((item) => {
          if (hideDone && done[item.id]) return false
          return !q || searchableText(t.name, item).includes(q)
        }),
        links: (t.links || []).filter(
          (link) => !q || `${t.name} ${link.title}`.toLowerCase().includes(q)
        ),
      }))
      .filter((t) => t.items.length > 0 || t.links.length > 0)
  }, [topic, query, hideDone, done])

  return (
    <div className="container learn-page">
      <header className="learn-header">
        <h1>Learn</h1>
        <p>
          Interview prep: {doneCount} of {allItems.length} done
        </p>
        <div className="learn-progress" aria-hidden="true">
          <span
            style={{
              width: `${allItems.length ? (doneCount / allItems.length) * 100 : 0}%`,
            }}
          />
        </div>
      </header>

      {allItems.length === 0 ? (
        <p className="learn-empty">Nothing here yet.</p>
      ) : (
        <>
          <div className="learn-controls">
            <input
              type="search"
              placeholder="Search questions and notes"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <label className="hide-done">
              <input
                type="checkbox"
                checked={hideDone}
                onChange={(e) => setHideDone(e.target.checked)}
              />
              Hide done
            </label>
          </div>

          <div className="filter-container">
            {['All', ...topics.map((t) => t.name)].map((name) => (
              <button
                key={name}
                className={`filter-btn ${topic === name ? 'active' : ''}`}
                onClick={() => setTopic(name)}
              >
                {name}
              </button>
            ))}
          </div>

          {visible.length === 0 && <p className="learn-empty">Nothing matches.</p>}
        </>
      )}

      {visible.map((t) => (
        <section key={t.name} className="learn-topic">
          <h2>{t.name}</h2>
          {t.links.length > 0 && (
            <ul className="topic-links">
              {t.links.map((link) => (
                <li key={link.url}>
                  <a href={link.url} target="_blank" rel="noreferrer">
                    {link.title}
                    <FontAwesomeIcon icon={faExternalLinkAlt} />
                  </a>
                </li>
              ))}
            </ul>
          )}
          <ul>
            {t.items.map((item) => (
              <li key={item.id} className={done[item.id] ? 'is-done' : ''}>
                <div className="item-head">
                  <button
                    type="button"
                    className="done-toggle"
                    onClick={() => toggleDone(item.id)}
                    aria-pressed={!!done[item.id]}
                    aria-label={`Mark "${item.title}" as ${done[item.id] ? 'not done' : 'done'}`}
                  >
                    {done[item.id] && <FontAwesomeIcon icon={faCheck} />}
                  </button>
                  <button
                    type="button"
                    className="item-title"
                    onClick={() => toggleOpen(item.id)}
                    aria-expanded={!!open[item.id]}
                  >
                    {item.kind && <span className="item-kind">{item.kind}</span>}
                    <span>{item.title}</span>
                    <FontAwesomeIcon
                      icon={faChevronDown}
                      className={`chevron ${open[item.id] ? 'is-open' : ''}`}
                    />
                  </button>
                </div>

                {open[item.id] && (
                  <div className="item-body">
                    {(item.notes || []).map((note, idx) => (
                      <p key={idx}>{note}</p>
                    ))}
                    {item.links && item.links.length > 0 && (
                      <ul className="item-links">
                        {item.links.map((link) => (
                          <li key={link.url}>
                            <a href={link.url} target="_blank" rel="noreferrer">
                              {link.title}
                              <FontAwesomeIcon icon={faExternalLinkAlt} />
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

export default Learn
