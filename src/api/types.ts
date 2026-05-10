// Types derived from todo-contracts/openapi.yaml
// To regenerate: npm run generate-api (runs openapi-ts)

export type Priority = 'low' | 'medium' | 'high'
export type Status = 'pending' | 'in_progress' | 'done'

export interface Tag {
  id: number
  name: string
  color: string
}

export interface TodoList {
  id: number
  name: string
  description: string | null
  created_at: string
}

export interface TodoListCreate {
  name: string
  description?: string | null
}

export interface Todo {
  id: number
  list_id: number
  title: string
  description: string | null
  status: Status
  priority: Priority
  due_date: string | null
  created_at: string
  tags: Tag[]  // always [] until tags feature is implemented
}

export interface TodoCreate {
  title: string
  description?: string | null
  priority?: Priority
  due_date?: string | null
}

export interface TodoUpdate {
  title?: string
  description?: string | null
  status?: Status
  priority?: Priority
  due_date?: string | null
}
