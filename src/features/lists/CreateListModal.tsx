import { useState } from 'react'
import { useCreateList } from './useLists'

interface Props {
  onClose: () => void
}

export function CreateListModal({ onClose }: Props) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const createList = useCreateList()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    createList.mutate({ name: name.trim(), description: description.trim() || null }, {
      onSuccess: onClose,
    })
  }

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
      <form onSubmit={handleSubmit} style={{ background: 'white', borderRadius: 8, padding: 24, minWidth: 360 }}>
        <h2 style={{ margin: '0 0 16px' }}>New List</h2>
        <label style={{ display: 'block', marginBottom: 12 }}>
          Name
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="e.g. Work, Personal"
            style={{ display: 'block', width: '100%', marginTop: 4, padding: '6px 8px', border: '1px solid #d1d5db', borderRadius: 4 }}
            autoFocus
          />
        </label>
        <label style={{ display: 'block', marginBottom: 16 }}>
          Description (optional)
          <input
            value={description}
            onChange={e => setDescription(e.target.value)}
            style={{ display: 'block', width: '100%', marginTop: 4, padding: '6px 8px', border: '1px solid #d1d5db', borderRadius: 4 }}
          />
        </label>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
          <button type="button" onClick={onClose} style={{ padding: '6px 16px' }}>Cancel</button>
          <button type="submit" disabled={!name.trim()} style={{ padding: '6px 16px', background: '#3b82f6', color: 'white', border: 'none', borderRadius: 4 }}>
            Create
          </button>
        </div>
      </form>
    </div>
  )
}
