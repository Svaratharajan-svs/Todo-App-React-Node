import { useMutation, useQueryClient } from "@tanstack/react-query";
import API from "../apis/todoApi";
import { Todo } from "../interfaces/Todo";

export const useUpdateTodo = (id:string) => {
  const queryClient = useQueryClient();

  const { mutate, isPending, isSuccess, isError, error } = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Todo> }) =>
      API.update(id, data),

    onSuccess: (data:{data:Todo}) => {
           // Invalidate only the cache for this specific todo
      queryClient.invalidateQueries({ queryKey: ["todo", id] });
      // Optionally also invalidate the list if needed
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  return {
    updateTodo: mutate,
    isLoading: isPending,
    isSuccess,
    isError,
    error,
  };
};
