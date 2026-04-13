import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react'
import TaskList from './TaskList'

const STORAGE_KEY = 'task-manager-week2-tasks'

function loadTasksFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

/**
 * Main container: uses useState for tasks and input, useEffect for mount/update
 * logging and persisting to localStorage, useRef to focus the input and scroll
 * the list region when tasks change.
 */
export default function TaskManager() {
  const [tasks, setTasks] = useState(loadTasksFromStorage)
  const [newTitle, setNewTitle] = useState('')
  const inputRef = useRef(null)
  const listSectionRef = useRef(null)

  // Side effect: log lifecycle and persist tasks
  useEffect(() => {
    console.info('[TaskManager] mounted')
    inputRef.current?.focus()
    return () => console.info('[TaskManager] unmounting')
  }, [])

  useEffect(() => {
    console.info('[TaskManager] tasks updated, count:', tasks.length)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
    } catch (e) {
      console.warn('[TaskManager] could not save tasks', e)
    }
  }, [tasks])

  const addTask = useCallback(
    (e) => {
      e.preventDefault()
      const title = newTitle.trim()
      if (!title) return
      const id =
        typeof crypto !== 'undefined' && crypto.randomUUID
          ? crypto.randomUUID()
          : `task-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
      setTasks((prev) => [...prev, { id, title, completed: false }])
      setNewTitle('')
      // DOM: scroll list into view after adding (refs)
      requestAnimationFrame(() => {
        listSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
      })
    },
    [newTitle],
  )

  const toggleTask = useCallback((id) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t,
      ),
    )
  }, [])

  const deleteTask = useCallback((id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }, [])

  /** Update a task’s title after inline edit (trimmed; empty updates are ignored). */
  const updateTaskTitle = useCallback((id, nextTitle) => {
    const title = nextTitle.trim()
    if (!title) return
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, title } : t)),
    )
  }, [])

  const pendingCount = tasks.filter((t) => !t.completed).length

  return (
    <section className="task-manager" aria-labelledby="task-manager-heading">
      <header className="task-manager-header">
        <h1 id="task-manager-heading">Task Manager</h1>
        <p className="task-manager-subtitle">
          {tasks.length === 0
            ? 'Stay organized — add your first task below.'
            : `${pendingCount} open · ${tasks.length} total`}
        </p>
      </header>

      <form className="task-form" onSubmit={addTask}>
        <label htmlFor="new-task" className="sr-only">
          New task title
        </label>
        <input
          ref={inputRef}
          id="new-task"
          className="task-input"
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="What needs to be done?"
          maxLength={200}
          autoComplete="off"
        />
        <button type="submit" className="task-submit">
          Add task
        </button>
      </form>

      <div ref={listSectionRef} className="task-list-section">
        <TaskList
          tasks={tasks}
          onToggle={toggleTask}
          onDelete={deleteTask}
          onUpdateTitle={updateTaskTitle}
        />
      </div>
    </section>
  )
}
