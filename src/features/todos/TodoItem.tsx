import { useUpdateTodo, useDeleteTodo } from './useTodos'
import type { Todo, Status } from '../../api/types'

interface Props {
  todo: Todo
  listId: number
}

const priorityColors: Record<string, string> = {
  low: '#d1fae5',
  medium: '#fef3c7',
  high: '#fee2e2',
}

const statusLabels: Record<Status, string> = {
  pending: 'Pending',
  in_progress: 'In Progress',
  done: 'Done',
}

export function TodoItem({ todo, listId }: Props) {
  const updateTodo = useUpdateTodo(listId)
  const deleteTodo = useDeleteTodo(listId)

  const cycleStatus = () => {
    const next: Record<Status, Status> = { pending: 'in_progress', in_progress: 'done', done: 'pending' }
    updateTodo.mutate({ todoId: todo.id, data: { status: next[todo.status] } })
  }

  return (
    <div style={{
      border: '1px solid #e5e7eb',
      borderRadius: 8,
      padding: '12px 16px',
      marginBottom: 8,
      background: todo.status === 'done' ? '#f9fafb' : 'white',
      opacity: todo.status === 'done' ? 0.7 : 1,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <span style={{ fontSize: 12, padding: '2px 8px', borderRadius: 12, background: priorityColors[todo.priority] }}>
              {todo.priority}
            </span>
            <span style={{ fontWeight: 500, textDecoration: todo.status === 'done' ? 'line-through' : 'none' }}>
              {todo.title}
            </span>
          </div>
          {todo.description && (
            <p style={{ margin: '0 0 4px', fontSize: 13, color: '#6b7280' }}>{todo.description}</p>
          )}
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
            {todo.due_date && (
              <span style={{ fontSize: 12, color: '#9ca3af' }}>Due {todo.due_date}</span>
            )}
            {/* Tags — not yet functional, TagBadge will be added in Task 10 */}
            {todo.tags.map(tag => (
              <span key={tag.id} style={{ fontSize: 11, padding: '1px 6px', borderRadius: 8, background: tag.color, color: 'white' }}>
                {tag.name}
              </span>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginLeft: 12 }}>
          <button
            onClick={cycleStatus}
            style={{ fontSize: 12, padding: '4px 10px', border: '1px solid #d1d5db', borderRadius: 4, cursor: 'pointer', background: 'white' }}
          >
            {statusLabels[todo.status]}
          </button>
          <button
            onClick={() => deleteTodo.mutate(todo.id)}
            style={{ background: 'none', border: 'none', color: '#9ca3af', cursor: 'pointer', fontSize: 18 }}
          >
            ×
          </button>
        </div>
      </div>
    </div>
  )
}
