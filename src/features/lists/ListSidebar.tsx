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
    <aside style={{ width: 240, borderRight: '1px solid rgba(15,0,0,0.12)', padding: '16px', overflowY: 'auto', background: '#f8f7f7' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <h2 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: '#201d1d' }}>Lists</h2>
        <button
          onClick={() => setShowModal(true)}
          style={{ background: '#201d1d', color: '#fdfcfc', border: 'none', borderRadius: 4, padding: '4px 10px', cursor: 'pointer', fontFamily: 'inherit', fontSize: 14, lineHeight: 1 }}
        >
          [+]
        </button>
      </div>

      {isLoading && <p style={{ color: '#9a9898', fontSize: 14 }}>Loading…</p>}

      {lists?.map(list => (
        <div
          key={list.id}
          onClick={() => onSelectList(list.id)}
          style={{
            padding: '8px 12px',
            borderRadius: 0,
            cursor: 'pointer',
            marginBottom: 2,
            background: list.id === selectedListId ? '#f1eeee' : 'transparent',
            borderLeft: list.id === selectedListId ? '2px solid #201d1d' : '2px solid transparent',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span style={{ fontWeight: list.id === selectedListId ? 700 : 400, color: '#201d1d', fontSize: 14 }}>{list.name}</span>
          <button
            onClick={e => { e.stopPropagation(); deleteList.mutate(list.id) }}
            style={{ background: 'none', border: 'none', color: '#9a9898', cursor: 'pointer', fontSize: 14, padding: '0 4px', fontFamily: 'inherit', lineHeight: 1 }}
          >
            [x]
          </button>
        </div>
      ))}

      {lists?.length === 0 && !isLoading && (
        <p style={{ color: '#9a9898', fontSize: 14 }}>No lists yet.</p>
      )}

      {showModal && <CreateListModal onClose={() => setShowModal(false)} />}
    </aside>
  )
}
