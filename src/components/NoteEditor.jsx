const lists = ['Personal', 'Work', 'Ideas', 'Reading']

function NoteEditor({ tab, onChange }) {
  if (!tab) return null

  return (
    <section className="note-editor">
      <div className="editor-tools">
        <button type="button" aria-label="Bold"><b>B</b></button>
        <button type="button" aria-label="Italic"><i>I</i></button>
        <button type="button" aria-label="Bulleted list">•</button>
        <button type="button" aria-label="Heading">H</button>
      </div>
      <input
        className="note-title"
        value={tab.title}
        onChange={(event) => onChange({ title: event.target.value })}
        placeholder="Untitled note"
      />
      <div className="note-options">
        <label>
          List
          <select value={tab.list} onChange={(event) => onChange({ list: event.target.value })}>
            {lists.map((list) => <option key={list}>{list}</option>)}
          </select>
        </label>
      </div>
      <textarea
        className="note-content"
        value={tab.content}
        onChange={(event) => onChange({ content: event.target.value })}
        placeholder="Start writing your thoughts..."
      />
      <div className="editor-footer">
        <span>{tab.content.length} characters</span>
        <span>Saved locally</span>
      </div>
    </section>
  )
}

export default NoteEditor
