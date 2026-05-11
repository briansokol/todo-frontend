import { useState } from 'react'
import { useCreateTodo } from './useTodos'
import type { Priority } from '../../api/types'

interface Props {
  listId: number
  onClose: () => void
}

export function CreateTodoModal({ listId, onClose }: Props) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState<Priority>('medium')
  const [dueDate, setDueDate] = useState('')
  const createTodo = useCreateTodo(listId)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    createTodo.mutate({
      title: title.trim(),
      description: description.trim() || null,
      priority,
      due_date: dueDate || null,
    }, { onSuccess: onClose })
  }

  const inputStyle = { display: 'block', width: '100%', marginTop: 4, padding: '6px 8px', border: '1px solid rgba(15,0,0,0.12)', borderRadius: 4, boxSizing: 'border-box' as const, background: '#f8f7f7', color: '#201d1d', fontFamily: 'inherit', fontSize: 14, outline: 'none' }

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
      <form onSubmit={handleSubmit} style={{ background: '#fdfcfc', borderRadius: 0, padding: 24, minWidth: 400, border: '1px solid rgba(15,0,0,0.12)' }}>
        <h2 style={{ margin: '0 0 16px', fontSize: 16, fontWeight: 700, color: '#201d1d' }}>New Todo</h2>
        <label style={{ display: 'block', marginBottom: 12, fontSize: 14, color: '#646262', fontWeight: 500 }}>
          Title
          <input value={title} onChange={e => setTitle(e.target.value)} style={inputStyle} autoFocus />
        </label>
        <label style={{ display: 'block', marginBottom: 12, fontSize: 14, color: '#646262', fontWeight: 500 }}>
          Description
          <textarea value={description} onChange={e => setDescription(e.target.value)} style={{ ...inputStyle, height: 80, resize: 'vertical' }} />
        </label>
        <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
          <label style={{ flex: 1, fontSize: 14, color: '#646262', fontWeight: 500 }}>
            Priority
            <select value={priority} onChange={e => setPriority(e.target.value as Priority)} style={{ ...inputStyle, marginTop: 4 }}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </label>
          <label style={{ flex: 1, fontSize: 14, color: '#646262', fontWeight: 500 }}>
            Due date
            <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} style={inputStyle} />
          </label>
        </div>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
          <button type="button" onClick={onClose} style={{ padding: '6px 16px', background: 'transparent', border: '1px solid rgba(15,0,0,0.12)', borderRadius: 4, color: '#424245', cursor: 'pointer', fontFamily: 'inherit', fontSize: 14 }}>Cancel</button>
          <button type="submit" disabled={!title.trim()} style={{ padding: '6px 16px', background: '#201d1d', color: '#fdfcfc', border: 'none', borderRadius: 4, cursor: 'pointer', fontFamily: 'inherit', fontSize: 14 }}>
            Create
          </button>
        </div>
      </form>
    </div>
  )
}
