import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { TagFilter } from '../TagFilter'
import type { Tag } from '../../../api/types'

const tags: Tag[] = [
  { id: 1, name: 'urgent', color: '#ff3b30' },
  { id: 2, name: 'feature', color: '#30d158' },
]

describe('TagFilter', () => {
  it('renders nothing when tags list is empty', () => {
    const { container } = render(<TagFilter tags={[]} onSelectTag={vi.fn()} />)
    expect(container.firstChild).toBeNull()
  })

  it('renders a button for each tag', () => {
    render(<TagFilter tags={tags} onSelectTag={vi.fn()} />)
    const buttons = screen.getAllByTestId('tag-filter-btn')
    expect(buttons).toHaveLength(2)
    expect(buttons[0]).toHaveTextContent('urgent')
    expect(buttons[1]).toHaveTextContent('feature')
  })

  it('calls onSelectTag with tag.id when clicking a non-active tag', async () => {
    const onSelectTag = vi.fn()
    render(<TagFilter tags={tags} selectedTagId={null} onSelectTag={onSelectTag} />)
    const buttons = screen.getAllByTestId('tag-filter-btn')
    await userEvent.click(buttons[0])
    expect(onSelectTag).toHaveBeenCalledOnce()
    expect(onSelectTag).toHaveBeenCalledWith(1)
  })

  it('calls onSelectTag with null when clicking the already-active tag', async () => {
    const onSelectTag = vi.fn()
    // Tag with id=1 is active
    render(<TagFilter tags={tags} selectedTagId={1} onSelectTag={onSelectTag} />)
    const buttons = screen.getAllByTestId('tag-filter-btn')
    await userEvent.click(buttons[0]) // click the active tag
    expect(onSelectTag).toHaveBeenCalledOnce()
    expect(onSelectTag).toHaveBeenCalledWith(null)
  })

  it('calls onSelectTag with the correct id when clicking a different non-active tag', async () => {
    const onSelectTag = vi.fn()
    // Tag with id=1 is active; clicking id=2 should call with 2
    render(<TagFilter tags={tags} selectedTagId={1} onSelectTag={onSelectTag} />)
    const buttons = screen.getAllByTestId('tag-filter-btn')
    await userEvent.click(buttons[1]) // click the non-active tag
    expect(onSelectTag).toHaveBeenCalledOnce()
    expect(onSelectTag).toHaveBeenCalledWith(2)
  })
})
