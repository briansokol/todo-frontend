import type { Tag } from '../../api/types'

interface TagFilterProps {
  tags?: Tag[]
  selectedTagId?: number | null
  onSelectTag?: (tagId: number | null) => void
}

export function TagFilter({
  tags = [],
  selectedTagId = null,
  onSelectTag = () => {},
}: TagFilterProps) {
  if (tags.length === 0) {
    return null
  }

  return (
    <div
      data-testid="tag-filter"
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 6,
        padding: '8px 0',
        marginBottom: 12,
      }}
    >
      {tags.map(tag => {
        const isActive = tag.id === selectedTagId
        return (
          <button
            key={tag.id}
            data-testid="tag-filter-btn"
            onClick={() => onSelectTag(isActive ? null : tag.id)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '2px 10px',
              borderRadius: 12,
              border: isActive ? `2px solid ${tag.color}` : '1px solid rgba(0,0,0,0.15)',
              background: isActive ? tag.color : 'transparent',
              color: isActive ? '#fff' : '#201d1d',
              opacity: isActive ? 1 : 0.7,
              cursor: 'pointer',
              fontFamily: 'inherit',
              fontSize: 12,
              fontWeight: isActive ? 600 : 400,
              transition: 'all 0.15s ease',
            }}
          >
            {tag.name}
          </button>
        )
      })}
    </div>
  )
}
