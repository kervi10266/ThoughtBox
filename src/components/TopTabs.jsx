function TopTabs({ tabs, activeTabId, onSelectTab, onAdd, onClose }) {
  return (
    <div className="top-tabs">
      <div className="tab-list">
        {tabs.map((tab) => (
          <div className={tab.id === activeTabId ? 'top-tab active' : 'top-tab'} key={tab.id}>
            <button type="button" onClick={() => onSelectTab(tab.id)}>
              {tab.title || 'Untitled Note'}
            </button>
            <button className="close-tab" type="button" onClick={() => onClose(tab.id)} aria-label="Close tab">
              ×
            </button>
          </div>
        ))}
      </div>
      <button className="add-tab" type="button" onClick={onAdd} aria-label="Add note tab">+</button>
    </div>
  )
}

export default TopTabs
