import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { apiClient } from '../../api/client'
import type { TodoList, TodoListCreate } from '../../api/types'

export function useLists() {
  return useQuery<TodoList[]>({
    queryKey: ['lists'],
    queryFn: async () => {
      const { data } = await apiClient.get('/lists')
      return data
    },
  })
}

export function useCreateList() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (payload: TodoListCreate) => {
      const { data } = await apiClient.post<TodoList>('/lists', payload)
      return data
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['lists'] }),
  })
}

export function useDeleteList() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (listId: number) => {
      await apiClient.delete(`/lists/${listId}`)
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['lists'] }),
  })
}
