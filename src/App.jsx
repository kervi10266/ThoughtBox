import { useEffect, useState } from 'react'
import './App.css'
import Login from './components/Login'
import Sidebar from './components/Sidebar'
import TopTabs from './components/TopTabs'
import NoteEditor from './components/NoteEditor'
import BookmarkPanel from './components/BookmarkPanel'

const STORAGE_KEY = 'thoughtbox-state'

const starterTabs = () => [
  {
    id: Date.now(),
    title: 'My First Note',
    content: '',
    list: 'Personal',
  },
]

function App() {
  const [state, setState] = useState(() => {
    try {
      const savedState = JSON.parse(localStorage.getItem(STORAGE_KEY))
      if (savedState && Array.isArray(savedState.tabs)) {
        return {
          users: Array.isArray(savedState.users) ? savedState.users : [],
          currentUser: savedState.currentUser || null,
          tabs: savedState.tabs,
          activeTabId: savedState.activeTabId || savedState.tabs[0]?.id || null,
        }
      }
      return {
        users: [],
        currentUser: null,
        tabs: starterTabs(),
        activeTabId: null,
      }
    } catch {
      return { users: [], currentUser: null, tabs: starterTabs(), activeTabId: null }
    }
  })

  useEffect(() => {
    if (state.tabs.length && !state.activeTabId) {
      setState((current) => ({ ...current, activeTabId: current.tabs[0].id }))
    }
  }, [state.tabs, state.activeTabId])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  const activeTab =
    state.tabs.find((tab) => tab.id === state.activeTabId) || state.tabs[0] || null

  function handleLogin(user, isNewUser) {
    setState((current) => {
      const users = isNewUser
        ? [...current.users, user]
        : current.users
      return {
        ...current,
        users,
        currentUser: user,
        tabs: current.tabs.length ? current.tabs : starterTabs(),
        activeTabId: current.tabs[0]?.id || null,
      }
    })
  }

  function handleLogout() {
    setState((current) => ({ ...current, currentUser: null }))
  }

  function updateActiveTab(updates) {
    setState((current) => ({
      ...current,
      tabs: current.tabs.map((tab) =>
        tab.id === current.activeTabId ? { ...tab, ...updates } : tab,
      ),
    }))
  }

  function addTab() {
    const tab = {
      id: Date.now(),
      title: 'Untitled Note',
      content: '',
      list: 'Personal',
    }
    setState((current) => ({
      ...current,
      tabs: [...current.tabs, tab],
      activeTabId: tab.id,
    }))
  }

  function closeTab(tabId) {
    setState((current) => {
      const remaining = current.tabs.filter((tab) => tab.id !== tabId)
      if (!remaining.length) {
        const tab = { id: Date.now(), title: 'Untitled Note', content: '', list: 'Personal' }
        return { ...current, tabs: [tab], activeTabId: tab.id }
      }
      return {
        ...current,
        tabs: remaining,
        activeTabId: tabId === current.activeTabId ? remaining[0].id : current.activeTabId,
      }
    })
  }

  if (!state.currentUser) {
    return <Login users={state.users} onLogin={handleLogin} />
  }

  return (
    <div className="thoughtbox">
      <Sidebar user={state.currentUser} onLogout={handleLogout} />
      <main className="workspace">
        <TopTabs
          tabs={state.tabs}
          activeTabId={state.activeTabId}
          onSelectTab={(tabId) => setState((current) => ({ ...current, activeTabId: tabId }))}
          onAdd={addTab}
          onClose={closeTab}
        />
        <div className="workspace-grid">
          <NoteEditor tab={activeTab} onChange={updateActiveTab} />
          <BookmarkPanel />
        </div>
      </main>
    </div>
  )
}

export default App
