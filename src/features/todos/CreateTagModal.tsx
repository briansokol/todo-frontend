import { useState } from 'react'
import { useCreateTag } from './useTags'

interface Props {
  onClose: () => void
}

export function CreateTagModal({ onClose }: Props) {
  const [name, setName] = useState('')
  const [color, setColor] = useState('#3b82f6')
  const createTag = useCreateTag()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    createTag.mutate({ name: name.trim(), color }, { onSuccess: onClose })
  }

  const inputStyle = {
    display: 'block',
    width: '100%',
    marginTop: 4,
    padding: '6px 8px',
    border: '1px solid rgba(15,0,0,0.12)',
    borderRadius: 4,
    boxSizing: 'border-box' as const,
    background: '#f8f7f7',
    color: '#201d1d',
    fontFamily: 'inherit',
    fontSize: 14,
    outline: 'none',
  }

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
      <form
        data-testid="create-tag-modal"
        onSubmit={handleSubmit}
        style={{ background: '#fdfcfc', borderRadius: 0, padding: 24, minWidth: 320, border: '1px solid rgba(15,0,0,0.12)' }}
      >
        <h2 style={{ margin: '0 0 16px', fontSize: 16, fontWeight: 700, color: '#201d1d' }}>New Tag</h2>
        <label style={{ display: 'block', marginBottom: 12, fontSize: 14, color: '#646262', fontWeight: 500 }}>
          Name
          <input
            data-testid="tag-name-input"
            value={name}
            onChange={e => setName(e.target.value)}
            style={inputStyle}
            autoFocus
          />
        </label>
        <label style={{ display: 'block', marginBottom: 20, fontSize: 14, color: '#646262', fontWeight: 500 }}>
          Color
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 4 }}>
            <input
              data-testid="tag-color-input"
              type="color"
              value={color}
              onChange={e => setColor(e.target.value)}
              style={{ width: 40, height: 32, padding: 2, border: '1px solid rgba(15,0,0,0.12)', borderRadius: 4, cursor: 'pointer', background: '#f8f7f7' }}
            />
            <span style={{ fontSize: 13, color: '#9a9898', fontFamily: 'monospace' }}>{color}</span>
          </div>
        </label>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
          <button
            type="button"
            onClick={onClose}
            style={{ padding: '6px 16px', background: 'transparent', border: '1px solid rgba(15,0,0,0.12)', borderRadius: 4, color: '#424245', cursor: 'pointer', fontFamily: 'inherit', fontSize: 14 }}
          >
            Cancel
          </button>
          <button
            type="submit"
            data-testid="create-tag-submit"
            disabled={!name.trim() || createTag.isPending}
            style={{ padding: '6px 16px', background: '#201d1d', color: '#fdfcfc', border: 'none', borderRadius: 4, cursor: 'pointer', fontFamily: 'inherit', fontSize: 14, opacity: !name.trim() ? 0.5 : 1 }}
          >
            Create
          </button>
        </div>
      </form>
    </div>
  )
}
