import { memo, useEffect, useRef, useState } from 'react'
import styled from 'styled-components'

/**
 * Styled task row — Week 2 example of styled-components instead of plain CSS classes.
 * Transient prop `$completed` avoids passing invalid DOM attributes.
 */
const TaskRow = styled.article`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.85rem 1rem;
  border-radius: 12px;
  background: ${(p) =>
    p.$completed
      ? 'color-mix(in srgb, var(--tm-surface) 85%, var(--tm-muted) 15%)'
      : 'var(--tm-surface)'};
  border: 1px solid var(--tm-border);
  box-shadow: var(--tm-shadow-sm);
  opacity: ${(p) => (p.$completed ? 0.88 : 1)};
  transition: box-shadow 0.2s ease, transform 0.15s ease;

  &:hover {
    box-shadow: var(--tm-shadow-md);
  }
`

const Checkbox = styled.button`
  flex-shrink: 0;
  width: 1.35rem;
  height: 1.35rem;
  border-radius: 6px;
  border: 2px solid var(--tm-accent);
  background: ${(p) => (p.$done ? 'var(--tm-accent)' : 'transparent')};
  cursor: pointer;
  display: grid;
  place-items: center;
  padding: 0;
  transition: background 0.15s ease, transform 0.1s ease;

  &:focus-visible {
    outline: 2px solid var(--tm-accent);
    outline-offset: 2px;
  }

  &:active {
    transform: scale(0.95);
  }
`

const CheckMark = styled.span`
  color: white;
  font-size: 0.75rem;
  font-weight: 700;
  line-height: 1;
  opacity: ${(p) => (p.$visible ? 1 : 0)};
`

const Title = styled.p`
  flex: 1;
  margin: 0;
  text-align: left;
  font-size: 1rem;
  line-height: 1.4;
  color: var(--tm-text);
  text-decoration: ${(p) => (p.$completed ? 'line-through' : 'none')};
  word-break: break-word;
`

const EditInput = styled.input`
  flex: 1;
  min-width: 0;
  margin: 0;
  padding: 0.35rem 0.5rem;
  font: inherit;
  font-size: 1rem;
  line-height: 1.4;
  color: var(--tm-text);
  background: var(--tm-bg);
  border: 1px solid var(--tm-accent);
  border-radius: 8px;

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px var(--tm-accent-dim);
  }
`

const ActionBtn = styled.button`
  flex-shrink: 0;
  padding: 0.4rem 0.65rem;
  font-size: 0.8rem;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;

  &:focus-visible {
    outline-offset: 2px;
  }
`

const EditBtn = styled(ActionBtn)`
  border: 1px solid color-mix(in srgb, var(--tm-accent) 45%, var(--tm-border));
  background: var(--tm-accent-dim);
  color: var(--tm-accent);

  &:hover {
    background: color-mix(in srgb, var(--tm-accent) 22%, transparent);
  }

  &:focus-visible {
    outline: 2px solid var(--tm-accent);
  }
`

const DeleteBtn = styled(ActionBtn)`
  border: 1px solid var(--tm-danger-border);
  background: var(--tm-danger-bg);
  color: var(--tm-danger);

  &:hover {
    background: color-mix(in srgb, var(--tm-danger) 12%, transparent);
  }

  &:focus-visible {
    outline: 2px solid var(--tm-danger);
  }
`

const SaveBtn = styled(ActionBtn)`
  border: 1px solid color-mix(in srgb, var(--tm-accent) 45%, var(--tm-border));
  background: var(--tm-accent);
  color: #0a1219;
  font-weight: 600;

  &:hover {
    filter: brightness(1.06);
  }

  &:focus-visible {
    outline: 2px solid var(--tm-accent);
  }
`

const CancelBtn = styled(ActionBtn)`
  border: 1px solid var(--tm-border);
  background: transparent;
  color: var(--tm-muted);

  &:hover {
    background: rgba(255, 255, 255, 0.06);
  }

  &:focus-visible {
    outline: 2px solid var(--tm-muted);
  }
`

const Actions = styled.div`
  display: flex;
  flex-shrink: 0;
  gap: 0.4rem;
  flex-wrap: wrap;
  justify-content: flex-end;
`

/**
 * Single task item — memoized so unchanged rows skip re-renders when siblings update.
 * Click **Edit** to change the title; **Enter** saves, **Escape** cancels.
 */
const Task = memo(function Task({ task, onToggle, onDelete, onUpdateTitle }) {
  const { id, title, completed } = task
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(title)
  const editInputRef = useRef(null)

  useEffect(() => {
    if (editing) editInputRef.current?.focus()
  }, [editing])

  const startEdit = () => {
    setDraft(title)
    setEditing(true)
  }

  const cancelEdit = () => {
    setDraft(title)
    setEditing(false)
  }

  const saveEdit = () => {
    const next = draft.trim()
    if (!next) {
      cancelEdit()
      return
    }
    onUpdateTitle(id, next)
    setEditing(false)
  }

  const onDraftKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      saveEdit()
    } else if (e.key === 'Escape') {
      e.preventDefault()
      cancelEdit()
    }
  }

  return (
    <TaskRow $completed={completed}>
      <Checkbox
        type="button"
        aria-pressed={completed}
        aria-label={completed ? 'Mark incomplete' : 'Mark complete'}
        $done={completed}
        onClick={() => onToggle(id)}
      >
        <CheckMark $visible={completed}>✓</CheckMark>
      </Checkbox>

      {editing ? (
        <>
          <EditInput
            ref={editInputRef}
            aria-label="Edit task title"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={onDraftKeyDown}
            maxLength={200}
          />
          <Actions>
            <SaveBtn type="button" onClick={saveEdit}>
              Save
            </SaveBtn>
            <CancelBtn type="button" onClick={cancelEdit}>
              Cancel
            </CancelBtn>
          </Actions>
        </>
      ) : (
        <>
          <Title $completed={completed}>{title}</Title>
          <Actions>
            <EditBtn type="button" onClick={startEdit}>
              Edit
            </EditBtn>
            <DeleteBtn type="button" onClick={() => onDelete(id)}>
              Remove
            </DeleteBtn>
          </Actions>
        </>
      )}
    </TaskRow>
  )
})

export default Task
