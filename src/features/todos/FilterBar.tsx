import type { Priority, Status } from '../../api/types'

interface Props {
  priority: Priority | ''
  status: Status | ''
  onPriorityChange: (v: Priority | '') => void
  onStatusChange: (v: Status | '') => void
}

const selectStyle = { padding: '4px 8px', borderRadius: 4, border: '1px solid #d1d5db', fontSize: 13 }

export function FilterBar({ priority, status, onPriorityChange, onStatusChange }: Props) {
  return (
    <div style={{ display: 'flex', gap: 12, marginBottom: 16, alignItems: 'center' }}>
      <span style={{ fontSize: 13, color: '#6b7280' }}>Filter:</span>
      <select style={selectStyle} value={priority} onChange={e => onPriorityChange(e.target.value as Priority | '')}>
        <option value="">Any priority</option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <select style={selectStyle} value={status} onChange={e => onStatusChange(e.target.value as Status | '')}>
        <option value="">Any status</option>
        <option value="pending">Pending</option>
        <option value="in_progress">In Progress</option>
        <option value="done">Done</option>
      </select>
    </div>
  )
}
