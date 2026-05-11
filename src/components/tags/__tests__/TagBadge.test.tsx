import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { TagBadge } from '../TagBadge'
import type { Tag } from '../../../api/types'

const mockTag: Tag = {
  id: 1,
  name: 'urgent',
  color: '#ff3b30',
}

describe('TagBadge', () => {
  it('renders a span with the tag name as text content', () => {
    render(<TagBadge tag={mockTag} />)
    const badge = screen.getByTestId('tag-badge')
    expect(badge).toBeInTheDocument()
    expect(badge).toHaveTextContent('urgent')
  })

  it('applies backgroundColor matching tag.color inline style', () => {
    render(<TagBadge tag={mockTag} />)
    const badge = screen.getByTestId('tag-badge')
    expect(badge).toHaveStyle({ backgroundColor: '#ff3b30' })
  })

  it('renders correct text for a different tag', () => {
    const tag: Tag = { id: 2, name: 'feature', color: '#30d158' }
    render(<TagBadge tag={tag} />)
    const badge = screen.getByTestId('tag-badge')
    expect(badge).toHaveTextContent('feature')
    expect(badge).toHaveStyle({ backgroundColor: '#30d158' })
  })
})
