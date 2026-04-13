import { Fragment, memo } from 'react'
import Task from './Task'

/**
 * Renders the task collection. Uses React.Fragment to group heading + list
 * without inserting an extra wrapper node in the DOM.
 */
const TaskList = memo(function TaskList({
  tasks,
  onToggle,
  onDelete,
  onUpdateTitle,
}) {
  if (tasks.length === 0) {
    return (
      <Fragment>
        <p className="task-list-empty" role="status">
          No tasks yet. Add one above to get started.
        </p>
      </Fragment>
    )
  }

  return (
    <Fragment>
      <h2 className="task-list-title">Your tasks</h2>
      <ul className="task-list" aria-label="Task list">
        {tasks.map((task) => (
          <li key={task.id} className="task-list-item">
            <Task
              task={task}
              onToggle={onToggle}
              onDelete={onDelete}
              onUpdateTitle={onUpdateTitle}
            />
          </li>
        ))}
      </ul>
    </Fragment>
  )
})

export default TaskList
