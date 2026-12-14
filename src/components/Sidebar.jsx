const lists = ['Personal', 'Work', 'Ideas', 'Reading']

function Sidebar({ user, onLogout }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-mark small">T</div>
        <strong>ThoughtBox</strong>
      </div>

      <nav>
        <p>LISTS</p>
        {lists.map((list, index) => (
          <button type="button" className={index === 0 ? 'sidebar-list active' : 'sidebar-list'} key={list}>
            <span>{list}</span>
            <b>{index + 2}</b>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="user-avatar">{user.name[0]?.toUpperCase()}</div>
        <div>
          <strong>{user.name}</strong>
          <span>{user.email}</span>
        </div>
        <button type="button" onClick={onLogout} aria-label="Log out">×</button>
      </div>
    </aside>
  )
}

export default Sidebar
