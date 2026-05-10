import { useState } from 'react'
import { useLists, useDeleteList } from './useLists'
import { CreateListModal } from './CreateListModal'

interface Props {
  selectedListId: number | null
  onSelectList: (id: number) => void
}

export function ListSidebar({ selectedListId, onSelectList }: Props) {
  const { data: lists, isLoading } = useLists()
  const deleteList = useDeleteList()
  const [showModal, setShowModal] = useState(false)

  return (
    <aside style={{ width: 240, borderRight: '1px solid #e5e7eb', padding: '16px', overflowY: 'auto', background: '#f9fafb' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <h2 style={{ margin: 0, fontSize: 16 }}>Lists</h2>
        <button
          onClick={() => setShowModal(true)}
          style={{ background: '#3b82f6', color: 'white', border: 'none', borderRadius: 4, padding: '4px 10px', cursor: 'pointer' }}
        >
          +
        </button>
      </div>

      {isLoading && <p style={{ color: '#9ca3af', fontSize: 14 }}>Loading…</p>}

      {lists?.map(list => (
        <div
          key={list.id}
          onClick={() => onSelectList(list.id)}
          style={{
            padding: '8px 12px',
            borderRadius: 6,
            cursor: 'pointer',
            marginBottom: 4,
            background: list.id === selectedListId ? '#dbeafe' : 'transparent',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span style={{ fontWeight: list.id === selectedListId ? 600 : 400 }}>{list.name}</span>
          <button
            onClick={e => { e.stopPropagation(); deleteList.mutate(list.id) }}
            style={{ background: 'none', border: 'none', color: '#9ca3af', cursor: 'pointer', fontSize: 16, padding: '0 4px' }}
          >
            ×
          </button>
        </div>
      ))}

      {lists?.length === 0 && !isLoading && (
        <p style={{ color: '#9ca3af', fontSize: 13 }}>No lists yet.</p>
      )}

      {showModal && <CreateListModal onClose={() => setShowModal(false)} />}
    </aside>
  )
}
