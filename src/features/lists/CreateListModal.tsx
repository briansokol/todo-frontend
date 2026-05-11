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
      <form onSubmit={handleSubmit} style={{ background: '#fdfcfc', borderRadius: 0, padding: 24, minWidth: 360, border: '1px solid rgba(15,0,0,0.12)' }}>
        <h2 style={{ margin: '0 0 16px', fontSize: 16, fontWeight: 700, color: '#201d1d' }}>New List</h2>
        <label style={{ display: 'block', marginBottom: 12, fontSize: 14, color: '#646262', fontWeight: 500 }}>
          Name
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="e.g. Work, Personal"
            style={{ display: 'block', width: '100%', marginTop: 4, padding: '6px 8px', border: '1px solid rgba(15,0,0,0.12)', borderRadius: 4, background: '#f8f7f7', color: '#201d1d', fontFamily: 'inherit', outline: 'none', fontSize: 14 }}
            autoFocus
          />
        </label>
        <label style={{ display: 'block', marginBottom: 16, fontSize: 14, color: '#646262', fontWeight: 500 }}>
          Description (optional)
          <input
            value={description}
            onChange={e => setDescription(e.target.value)}
            style={{ display: 'block', width: '100%', marginTop: 4, padding: '6px 8px', border: '1px solid rgba(15,0,0,0.12)', borderRadius: 4, background: '#f8f7f7', color: '#201d1d', fontFamily: 'inherit', outline: 'none', fontSize: 14 }}
          />
        </label>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
          <button type="button" onClick={onClose} style={{ padding: '6px 16px', background: 'transparent', border: '1px solid rgba(15,0,0,0.12)', borderRadius: 4, color: '#424245', cursor: 'pointer', fontFamily: 'inherit', fontSize: 14 }}>Cancel</button>
          <button type="submit" disabled={!name.trim()} style={{ padding: '6px 16px', background: '#201d1d', color: '#fdfcfc', border: 'none', borderRadius: 4, cursor: 'pointer', fontFamily: 'inherit', fontSize: 14 }}>
            Create
          </button>
        </div>
      </form>
    </div>
  )
}
