import { useState } from 'react'
import { useTodos } from './useTodos'
import { useTagsList } from './useTags'
import { TodoItem } from './TodoItem'
import { FilterBar } from './FilterBar'
import { CreateTodoModal } from './CreateTodoModal'
import { CreateTagModal } from './CreateTagModal'
import { TagFilter } from '../../components/tags/TagFilter'
import type { Priority, Status, Tag } from '../../api/types'

interface Props {
  listId: number
}

export function TodoBoard({ listId }: Props) {
  const [priority, setPriority] = useState<Priority | ''>('')
  const [status, setStatus] = useState<Status | ''>('')
  const [showModal, setShowModal] = useState(false)
  const [showTagModal, setShowTagModal] = useState(false)
  const [selectedTag, setSelectedTag] = useState<Tag | null>(null)

  const filters = {
    ...(priority ? { priority } : {}),
    ...(status ? { status } : {}),
  }

  const { data: todos, isLoading } = useTodos(listId, filters)
  const { data: tags } = useTagsList()

  const visible = selectedTag
    ? (todos ?? []).filter(t => t.tags.some(tag => tag.id === selectedTag.id))
    : todos

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h1 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: '#201d1d' }}>Todos</h1>
        <button
          onClick={() => setShowModal(true)}
          style={{ background: '#201d1d', color: '#fdfcfc', border: 'none', borderRadius: 4, padding: '4px 12px', cursor: 'pointer', fontFamily: 'inherit', fontSize: 14, lineHeight: 2 }}
        >
          [+] New Todo
        </button>
      </div>

      <FilterBar
        priority={priority}
        status={status}
        onPriorityChange={setPriority}
        onStatusChange={setStatus}
      />

      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
        <div style={{ flex: 1 }}>
          <TagFilter
            tags={tags}
            selectedTagId={selectedTag?.id ?? null}
            onSelectTag={(tagId) => {
              if (tagId === null) {
                setSelectedTag(null)
              } else {
                const tag = (tags ?? []).find(t => t.id === tagId) ?? null
                setSelectedTag(tag)
              }
            }}
          />
        </div>
        <button
          data-testid="new-tag-btn"
          onClick={() => setShowTagModal(true)}
          style={{ background: 'none', border: '1px dashed rgba(15,0,0,0.2)', borderRadius: 4, padding: '4px 10px', fontSize: 12, color: '#9a9898', cursor: 'pointer', fontFamily: 'inherit', whiteSpace: 'nowrap', marginTop: 1 }}
        >
          + new tag
        </button>
      </div>

      {isLoading && <p style={{ color: '#9a9898', fontSize: 14 }}>Loading…</p>}
      {visible?.length === 0 && !isLoading && (
        <p style={{ color: '#9a9898', fontSize: 14 }}>No todos yet. Create one above.</p>
      )}
      {visible?.map(todo => <TodoItem key={todo.id} todo={todo} listId={listId} />)}

      {showModal && <CreateTodoModal listId={listId} onClose={() => setShowModal(false)} />}
      {showTagModal && <CreateTagModal onClose={() => setShowTagModal(false)} />}
    </div>
  )
}
