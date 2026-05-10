import { useState } from 'react'
import { useTodos } from './useTodos'
import { TodoItem } from './TodoItem'
import { FilterBar } from './FilterBar'
import { CreateTodoModal } from './CreateTodoModal'
import { TagFilter } from '../../components/tags/TagFilter'
import type { Priority, Status } from '../../api/types'

interface Props {
  listId: number
}

export function TodoBoard({ listId }: Props) {
  const [priority, setPriority] = useState<Priority | ''>('')
  const [status, setStatus] = useState<Status | ''>('')
  const [showModal, setShowModal] = useState(false)

  const filters = {
    ...(priority ? { priority } : {}),
    ...(status ? { status } : {}),
  }

  const { data: todos, isLoading } = useTodos(listId, filters)

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h1 style={{ margin: 0, fontSize: 20 }}>Todos</h1>
        <button
          onClick={() => setShowModal(true)}
          style={{ background: '#3b82f6', color: 'white', border: 'none', borderRadius: 6, padding: '8px 16px', cursor: 'pointer' }}
        >
          + New Todo
        </button>
      </div>

      <FilterBar
        priority={priority}
        status={status}
        onPriorityChange={setPriority}
        onStatusChange={setStatus}
      />

      <TagFilter />

      {isLoading && <p style={{ color: '#9ca3af' }}>Loading…</p>}
      {todos?.length === 0 && !isLoading && (
        <p style={{ color: '#9ca3af' }}>No todos yet. Create one above.</p>
      )}
      {todos?.map(todo => <TodoItem key={todo.id} todo={todo} listId={listId} />)}

      {showModal && <CreateTodoModal listId={listId} onClose={() => setShowModal(false)} />}
    </div>
  )
}
