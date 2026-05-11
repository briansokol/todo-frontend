import type { Tag } from '../../api/types'

interface Props {
  tag: Tag
}

export function TagBadge({ tag }: Props) {
  return (
    <span
      data-testid="tag-badge"
      style={{
        backgroundColor: tag.color,
        color: '#fff',
        borderRadius: 12,
        padding: '2px 8px',
        fontSize: 12,
        fontWeight: 500,
        lineHeight: 1.6,
        display: 'inline-block',
      }}
    >
      {tag.name}
    </span>
  )
}
