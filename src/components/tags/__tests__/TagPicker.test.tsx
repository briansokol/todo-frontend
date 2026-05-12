import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { TagPicker } from '../TagPicker'
import type { Tag } from '../../../api/types'

vi.mock('../../../features/todos/useTags', () => ({
  useTagsList: vi.fn(),
  useAddTagToTodo: vi.fn(),
  useRemoveTagFromTodo: vi.fn(),
}))

import { useTagsList, useAddTagToTodo, useRemoveTagFromTodo } from '../../../features/todos/useTags'

const urgentTag: Tag = { id: 1, name: 'urgent', color: '#ff3b30' }
const featureTag: Tag = { id: 2, name: 'feature', color: '#30d158' }

const addMutate = vi.fn()
const removeMutate = vi.fn()

function renderWithQueryClient(ui: React.ReactElement) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return render(<QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>)
}

describe('TagPicker', () => {
  beforeEach(() => {
    addMutate.mockReset()
    removeMutate.mockReset()
    vi.mocked(useTagsList).mockReturnValue({
      data: [urgentTag, featureTag],
      isLoading: false,
    } as ReturnType<typeof useTagsList>)
    vi.mocked(useAddTagToTodo).mockReturnValue({ mutate: addMutate, isPending: false } as ReturnType<typeof useAddTagToTodo>)
    vi.mocked(useRemoveTagFromTodo).mockReturnValue({ mutate: removeMutate, isPending: false } as ReturnType<typeof useRemoveTagFromTodo>)
  })

  it('renders the +tag trigger button', () => {
    renderWithQueryClient(<TagPicker todoId={1} attachedTags={[]} />)
    expect(screen.getByTestId('tag-picker-btn')).toBeInTheDocument()
    expect(screen.getByTestId('tag-picker-btn')).toHaveTextContent('+tag')
  })

  it('renders null when no tags exist', () => {
    vi.mocked(useTagsList).mockReturnValue({ data: [], isLoading: false } as ReturnType<typeof useTagsList>)
    const { container } = renderWithQueryClient(<TagPicker todoId={1} attachedTags={[]} />)
    expect(container.firstChild).toBeNull()
  })

  it('opens dropdown with all tags on button click', async () => {
    renderWithQueryClient(<TagPicker todoId={1} attachedTags={[]} />)
    await userEvent.click(screen.getByTestId('tag-picker-btn'))
    expect(screen.getByTestId('tag-picker-dropdown')).toBeInTheDocument()
    const options = screen.getAllByTestId('tag-picker-option')
    expect(options).toHaveLength(2)
    expect(options[0]).toHaveTextContent('urgent')
    expect(options[1]).toHaveTextContent('feature')
  })

  it('shows checkmark on already-attached tags', async () => {
    renderWithQueryClient(<TagPicker todoId={1} attachedTags={[urgentTag]} />)
    await userEvent.click(screen.getByTestId('tag-picker-btn'))
    const options = screen.getAllByTestId('tag-picker-option')
    expect(options[0]).toHaveTextContent('✓')
    expect(options[1]).not.toHaveTextContent('✓')
  })

  it('calls useAddTagToTodo when clicking an unattached tag', async () => {
    renderWithQueryClient(<TagPicker todoId={5} attachedTags={[]} />)
    await userEvent.click(screen.getByTestId('tag-picker-btn'))
    const options = screen.getAllByTestId('tag-picker-option')
    await userEvent.click(options[0])
    expect(addMutate).toHaveBeenCalledWith({ todoId: 5, tagId: 1 })
    expect(removeMutate).not.toHaveBeenCalled()
  })

  it('calls useRemoveTagFromTodo when clicking an attached tag', async () => {
    renderWithQueryClient(<TagPicker todoId={5} attachedTags={[urgentTag]} />)
    await userEvent.click(screen.getByTestId('tag-picker-btn'))
    const options = screen.getAllByTestId('tag-picker-option')
    await userEvent.click(options[0])
    expect(removeMutate).toHaveBeenCalledWith({ todoId: 5, tagId: 1 })
    expect(addMutate).not.toHaveBeenCalled()
  })

  it('closes dropdown after selecting a tag', async () => {
    renderWithQueryClient(<TagPicker todoId={1} attachedTags={[]} />)
    await userEvent.click(screen.getByTestId('tag-picker-btn'))
    expect(screen.getByTestId('tag-picker-dropdown')).toBeInTheDocument()
    await userEvent.click(screen.getAllByTestId('tag-picker-option')[0])
    expect(screen.queryByTestId('tag-picker-dropdown')).not.toBeInTheDocument()
  })
})
