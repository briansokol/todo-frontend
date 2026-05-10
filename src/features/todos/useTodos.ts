import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { apiClient } from '../../api/client'
import type { Todo, TodoCreate, TodoUpdate, Priority, Status } from '../../api/types'

interface TodoFilters {
  priority?: Priority
  status?: Status
  due_before?: string
}

export function useTodos(listId: number, filters: TodoFilters = {}) {
  return useQuery<Todo[]>({
    queryKey: ['todos', listId, filters],
    queryFn: async () => {
      const { data } = await apiClient.get(`/lists/${listId}/todos`, { params: filters })
      return data
    },
  })
}

export function useCreateTodo(listId: number) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (payload: TodoCreate) => {
      const { data } = await apiClient.post<Todo>(`/lists/${listId}/todos`, payload)
      return data
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['todos', listId], exact: false }),
  })
}

export function useUpdateTodo(listId: number) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({ todoId, data }: { todoId: number; data: TodoUpdate }) => {
      const { data: updated } = await apiClient.put<Todo>(`/todos/${todoId}`, data)
      return updated
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['todos', listId], exact: false }),
  })
}

export function useDeleteTodo(listId: number) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (todoId: number) => {
      await apiClient.delete(`/todos/${todoId}`)
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['todos', listId], exact: false }),
  })
}
