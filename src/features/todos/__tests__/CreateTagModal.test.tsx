import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { CreateTagModal } from '../CreateTagModal'

vi.mock('../useTags', () => ({
  useTagsList: vi.fn(() => ({ data: [], isLoading: false })),
  useCreateTag: vi.fn(),
  useAddTagToTodo: vi.fn(() => ({ mutate: vi.fn(), isPending: false })),
  useRemoveTagFromTodo: vi.fn(() => ({ mutate: vi.fn(), isPending: false })),
}))

import { useCreateTag } from '../useTags'

const createMutate = vi.fn()

function renderWithQueryClient(ui: React.ReactElement) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return render(<QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>)
}

describe('CreateTagModal', () => {
  const onClose = vi.fn()

  beforeEach(() => {
    vi.mocked(useCreateTag).mockReturnValue({
      mutate: createMutate,
      isPending: false,
    } as ReturnType<typeof useCreateTag>)
    onClose.mockReset()
    createMutate.mockReset()
  })

  it('renders name input, color input, and submit button', () => {
    renderWithQueryClient(<CreateTagModal onClose={onClose} />)
    expect(screen.getByTestId('tag-name-input')).toBeInTheDocument()
    expect(screen.getByTestId('tag-color-input')).toBeInTheDocument()
    expect(screen.getByTestId('create-tag-submit')).toBeInTheDocument()
  })

  it('submit button is disabled when name is empty', () => {
    renderWithQueryClient(<CreateTagModal onClose={onClose} />)
    expect(screen.getByTestId('create-tag-submit')).toBeDisabled()
  })

  it('submit button is enabled after typing a name', async () => {
    renderWithQueryClient(<CreateTagModal onClose={onClose} />)
    await userEvent.type(screen.getByTestId('tag-name-input'), 'urgent')
    expect(screen.getByTestId('create-tag-submit')).not.toBeDisabled()
  })

  it('calls useCreateTag with trimmed name and current color on submit', async () => {
    renderWithQueryClient(<CreateTagModal onClose={onClose} />)
    await userEvent.type(screen.getByTestId('tag-name-input'), '  urgent  ')
    await userEvent.click(screen.getByTestId('create-tag-submit'))
    expect(createMutate).toHaveBeenCalledWith(
      { name: 'urgent', color: '#3b82f6' },
      expect.objectContaining({ onSuccess: expect.any(Function) })
    )
  })

  it('calls onClose when Cancel is clicked', async () => {
    renderWithQueryClient(<CreateTagModal onClose={onClose} />)
    await userEvent.click(screen.getByRole('button', { name: /cancel/i }))
    expect(onClose).toHaveBeenCalledOnce()
  })

  it('does not submit when name is whitespace only', async () => {
    renderWithQueryClient(<CreateTagModal onClose={onClose} />)
    await userEvent.type(screen.getByTestId('tag-name-input'), '   ')
    await userEvent.click(screen.getByTestId('create-tag-submit'))
    expect(createMutate).not.toHaveBeenCalled()
  })
})
