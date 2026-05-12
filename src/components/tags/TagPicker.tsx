import { useState, useRef, useEffect } from 'react'
import { useTagsList, useAddTagToTodo, useRemoveTagFromTodo } from '../../features/todos/useTags'
import type { Tag } from '../../api/types'

interface Props {
  todoId: number
  attachedTags: Tag[]
}

export function TagPicker({ todoId, attachedTags }: Props) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const { data: allTags = [] } = useTagsList()
  const addTag = useAddTagToTodo()
  const removeTag = useRemoveTagFromTodo()

  useEffect(() => {
    if (!open) return
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [open])

  if (allTags.length === 0) return null

  const attachedIds = new Set(attachedTags.map(t => t.id))

  const toggle = (tag: Tag) => {
    if (attachedIds.has(tag.id)) {
      removeTag.mutate({ todoId, tagId: tag.id })
    } else {
      addTag.mutate({ todoId, tagId: tag.id })
    }
    setOpen(false)
  }

  return (
    <div ref={ref} style={{ position: 'relative', display: 'inline-block' }}>
      <button
        data-testid="tag-picker-btn"
        onClick={() => setOpen(o => !o)}
        style={{
          background: 'none',
          border: '1px dashed rgba(15,0,0,0.2)',
          borderRadius: 10,
          padding: '1px 7px',
          fontSize: 11,
          color: '#9a9898',
          cursor: 'pointer',
          fontFamily: 'inherit',
          lineHeight: 1.6,
        }}
      >
        +tag
      </button>
      {open && (
        <div
          data-testid="tag-picker-dropdown"
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            marginTop: 4,
            background: '#fdfcfc',
            border: '1px solid rgba(15,0,0,0.12)',
            borderRadius: 4,
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            zIndex: 50,
            minWidth: 130,
            padding: 4,
          }}
        >
          {allTags.map(tag => {
            const attached = attachedIds.has(tag.id)
            return (
              <button
                key={tag.id}
                data-testid="tag-picker-option"
                onClick={() => toggle(tag)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  width: '100%',
                  padding: '4px 8px',
                  background: attached ? 'rgba(0,0,0,0.04)' : 'transparent',
                  border: 'none',
                  borderRadius: 3,
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  fontSize: 12,
                  color: '#201d1d',
                  textAlign: 'left',
                }}
              >
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: tag.color, flexShrink: 0 }} />
                <span>{tag.name}</span>
                {attached && (
                  <span style={{ marginLeft: 'auto', color: '#30d158', fontSize: 11 }}>✓</span>
                )}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
