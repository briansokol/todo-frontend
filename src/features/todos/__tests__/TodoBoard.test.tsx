import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { TodoBoard } from '../TodoBoard'
import type { Todo, Tag } from '../../../api/types'

// Mock useTodos and useTagsList hooks so no HTTP calls are made
vi.mock('../useTodos', () => ({
  useTodos: vi.fn(),
  useCreateTodo: vi.fn(() => ({ mutate: vi.fn(), isPending: false })),
  useUpdateTodo: vi.fn(() => ({ mutate: vi.fn(), isPending: false })),
  useDeleteTodo: vi.fn(() => ({ mutate: vi.fn(), isPending: false })),
}))

vi.mock('../useTags', () => ({
  useTagsList: vi.fn(),
  useCreateTag: vi.fn(() => ({ mutate: vi.fn(), isPending: false })),
  useAddTagToTodo: vi.fn(() => ({ mutate: vi.fn(), isPending: false })),
  useRemoveTagFromTodo: vi.fn(() => ({ mutate: vi.fn(), isPending: false })),
}))

// Import the mocked hooks so we can configure return values per test
import { useTodos } from '../useTodos'
import { useTagsList } from '../useTags'

const urgentTag: Tag = { id: 1, name: 'urgent', color: '#ff3b30' }

const taggedTodo: Todo = {
  id: 10,
  list_id: 1,
  title: 'Tagged Todo',
  description: null,
  status: 'pending',
  priority: 'high',
  due_date: null,
  created_at: '2024-01-01T00:00:00Z',
  tags: [urgentTag],
}

const untaggedTodo: Todo = {
  id: 11,
  list_id: 1,
  title: 'Untagged Todo',
  description: null,
  status: 'pending',
  priority: 'low',
  due_date: null,
  created_at: '2024-01-01T00:00:00Z',
  tags: [],
}

function renderWithQueryClient(ui: React.ReactElement) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  })
  return render(
    <QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>
  )
}

describe('TodoBoard tag filtering', () => {
  beforeEach(() => {
    // Default: return both todos and the urgent tag
    vi.mocked(useTodos).mockReturnValue({
      data: [taggedTodo, untaggedTodo],
      isLoading: false,
    } as ReturnType<typeof useTodos>)

    vi.mocked(useTagsList).mockReturnValue({
      data: [urgentTag],
      isLoading: false,
    } as ReturnType<typeof useTagsList>)
  })

  it('shows all todos when no tag is selected', () => {
    renderWithQueryClient(<TodoBoard listId={1} />)
    expect(screen.getByText('Tagged Todo')).toBeInTheDocument()
    expect(screen.getByText('Untagged Todo')).toBeInTheDocument()
  })

  it('shows only tagged todo after selecting the tag', async () => {
    renderWithQueryClient(<TodoBoard listId={1} />)

    // Both todos visible initially
    expect(screen.getByText('Tagged Todo')).toBeInTheDocument()
    expect(screen.getByText('Untagged Todo')).toBeInTheDocument()

    // Click the 'urgent' tag filter button
    const filterBtn = screen.getByTestId('tag-filter-btn')
    await userEvent.click(filterBtn)

    // Only tagged todo should be visible
    expect(screen.getByText('Tagged Todo')).toBeInTheDocument()
    expect(screen.queryByText('Untagged Todo')).not.toBeInTheDocument()
  })

  it('shows both todos again after deselecting the tag', async () => {
    renderWithQueryClient(<TodoBoard listId={1} />)

    // Select the tag
    const filterBtn = screen.getByTestId('tag-filter-btn')
    await userEvent.click(filterBtn)

    // Filtered: only tagged todo visible
    expect(screen.getByText('Tagged Todo')).toBeInTheDocument()
    expect(screen.queryByText('Untagged Todo')).not.toBeInTheDocument()

    // Deselect the same tag
    await userEvent.click(filterBtn)

    // Both todos should be visible again
    expect(screen.getByText('Tagged Todo')).toBeInTheDocument()
    expect(screen.getByText('Untagged Todo')).toBeInTheDocument()
  })

  it('renders the TagFilter component when tags exist', () => {
    renderWithQueryClient(<TodoBoard listId={1} />)
    expect(screen.getByTestId('tag-filter')).toBeInTheDocument()
    expect(screen.getByTestId('tag-filter-btn')).toBeInTheDocument()
    expect(screen.getByTestId('tag-filter-btn')).toHaveTextContent('urgent')
  })
})
