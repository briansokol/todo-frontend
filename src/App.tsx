import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { useState } from 'react'
import { ListSidebar } from './features/lists/ListSidebar'
import { TodoBoard } from './features/todos/TodoBoard'

const queryClient = new QueryClient()

export default function App() {
  const [selectedListId, setSelectedListId] = useState<number | null>(null)

  return (
    <QueryClientProvider client={queryClient}>
      <div style={{ display: 'flex', height: '100vh', background: '#fdfcfc' }}>
        <ListSidebar selectedListId={selectedListId} onSelectList={setSelectedListId} />
        <main style={{ flex: 1, padding: '24px', overflowY: 'auto', background: '#fdfcfc', color: '#424245' }}>
          {selectedListId ? (
            <TodoBoard listId={selectedListId} />
          ) : (
            <p style={{ color: '#9a9898', fontSize: 14 }}>Select a list to get started.</p>
          )}
        </main>
      </div>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  )
}
