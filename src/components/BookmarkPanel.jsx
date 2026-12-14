import { useState } from 'react'

const inspirations = [
  {
    seed: 'mountain-sunrise',
    quote: 'The view is better after the climb.',
  },
  {
    seed: 'quiet-focus',
    quote: 'Small steps every day become great journeys.',
  },
  {
    seed: 'new-beginning',
    quote: 'Your next chapter starts with one brave move.',
  },
  {
    seed: 'forest-path',
    quote: 'Trust the process, even when the path feels uncertain.',
  },
  {
    seed: 'creative-desk',
    quote: 'Ideas grow when you give them time and attention.',
  },
  {
    seed: 'sunset-road',
    quote: 'Keep going. Your effort is creating a brighter future.',
  },
]

function BookmarkPanel() {
  const [bookmarks, setBookmarks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('thoughtbox-bookmarks')) || []
    } catch {
      return []
    }
  })

  function addImage() {
    const inspiration = inspirations[Math.floor(Math.random() * inspirations.length)]
    const seed = `${inspiration.seed}-${Date.now()}`
    const next = [
      ...bookmarks,
      {
        id: seed,
        title: inspiration.quote,
        author: 'Daily Motivation',
        image: `https://picsum.photos/seed/${seed}/600/420`,
      },
    ]
    setBookmarks(next)
    localStorage.setItem('thoughtbox-bookmarks', JSON.stringify(next))
  }

  function removeBookmark(id) {
    const next = bookmarks.filter((bookmark) => bookmark.id !== id)
    setBookmarks(next)
    localStorage.setItem('thoughtbox-bookmarks', JSON.stringify(next))
  }

  return (
    <aside className="bookmark-panel">
      <div className="bookmark-heading">
        <div>
          <p>VISUAL NOTES</p>
          <h2>Bookmarks</h2>
        </div>
        <button type="button" onClick={addImage}>+</button>
      </div>

      {bookmarks.length ? (
        <div className="bookmark-grid">
          {bookmarks.map((bookmark) => (
            <article className="bookmark-card" key={bookmark.id}>
              <div className="bookmark-image">
                <img src={bookmark.image} alt="Motivational bookmark inspiration" />
                <blockquote>{bookmark.title}</blockquote>
              </div>
              <div className="bookmark-caption">
                <span>{bookmark.author || 'Daily Motivation'}</span>
                <button type="button" onClick={() => removeBookmark(bookmark.id)} aria-label="Remove bookmark">×</button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-bookmarks">
          <span>□</span>
          <p>No bookmarks yet</p>
          <button type="button" onClick={addImage}>Add motivation</button>
        </div>
      )}
    </aside>
  )
}

export default BookmarkPanel
