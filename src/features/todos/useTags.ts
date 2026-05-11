import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { apiClient } from '../../api/client'
import type { Tag } from '../../api/types'

interface TagCreate {
  name: string
  color: string // hex e.g. "#3b82f6"
}

interface TagMutationArgs {
  todoId: number
  tagId: number
}

export function useTagsList() {
  return useQuery<Tag[], Error>({
    queryKey: ['tags'],
    queryFn: async () => {
      const { data } = await apiClient.get<Tag[]>('/tags')
      return data
    },
  })
}

export function useCreateTag() {
  const queryClient = useQueryClient()
  return useMutation<Tag, Error, TagCreate>({
    mutationFn: async (payload: TagCreate) => {
      const { data } = await apiClient.post<Tag>('/tags', payload)
      return data
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['tags'] }),
  })
}

export function useAddTagToTodo() {
  const queryClient = useQueryClient()
  return useMutation<void, Error, TagMutationArgs>({
    mutationFn: async ({ todoId, tagId }: TagMutationArgs) => {
      await apiClient.post(`/todos/${todoId}/tags/${tagId}`)
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['todos'], exact: false }),
  })
}

export function useRemoveTagFromTodo() {
  const queryClient = useQueryClient()
  return useMutation<void, Error, TagMutationArgs>({
    mutationFn: async ({ todoId, tagId }: TagMutationArgs) => {
      await apiClient.delete(`/todos/${todoId}/tags/${tagId}`)
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['todos'], exact: false }),
  })
}
