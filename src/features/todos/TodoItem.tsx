import { useUpdateTodo, useDeleteTodo } from './useTodos'
import { TagBadge } from '../../components/tags/TagBadge'
import { TagPicker } from '../../components/tags/TagPicker'
import type { Todo, Status } from '../../api/types'

interface Props {
  todo: Todo
  listId: number
}

const priorityBg: Record<string, string> = {
  low:    'rgba(48,209,88,0.12)',
  medium: 'rgba(255,159,10,0.12)',
  high:   'rgba(255,59,48,0.12)',
}

const priorityText: Record<string, string> = {
  low:    '#30d158',
  medium: '#ff9f0a',
  high:   '#ff3b30',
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
      border: '1px solid rgba(15,0,0,0.12)',
      borderRadius: 0,
      padding: '12px 16px',
      marginBottom: 4,
      background: todo.status === 'done' ? '#f8f7f7' : '#fdfcfc',
      opacity: todo.status === 'done' ? 0.65 : 1,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <span style={{ fontSize: 12, padding: '1px 6px', borderRadius: 4, background: priorityBg[todo.priority], color: priorityText[todo.priority], fontWeight: 500, lineHeight: 1.6 }}>
              {todo.priority}
            </span>
            <span style={{ fontWeight: 500, textDecoration: todo.status === 'done' ? 'line-through' : 'none', color: '#201d1d', fontSize: 14 }}>
              {todo.title}
            </span>
          </div>
          {todo.description && (
            <p style={{ margin: '0 0 4px', fontSize: 13, color: '#646262' }}>{todo.description}</p>
          )}
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
            {todo.due_date && (
              <span style={{ fontSize: 12, color: '#9a9898' }}>Due {todo.due_date}</span>
            )}
            {todo.tags.map(tag => <TagBadge key={tag.id} tag={tag} />)}
            <TagPicker todoId={todo.id} attachedTags={todo.tags} />
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginLeft: 12 }}>
          <button
            onClick={cycleStatus}
            style={{ fontSize: 12, padding: '2px 8px', border: '1px solid rgba(15,0,0,0.12)', borderRadius: 4, cursor: 'pointer', background: '#fdfcfc', color: '#424245', fontFamily: 'inherit' }}
          >
            {statusLabels[todo.status]}
          </button>
          <button
            onClick={() => deleteTodo.mutate(todo.id)}
            style={{ background: 'none', border: 'none', color: '#9a9898', cursor: 'pointer', fontSize: 13, fontFamily: 'inherit', padding: '0 2px', lineHeight: 1 }}
          >
            [x]
          </button>
        </div>
      </div>
    </div>
  )
}
