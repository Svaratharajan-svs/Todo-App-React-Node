import { useMutation, useQueryClient } from "@tanstack/react-query";
import API from "../apis/todoApi";
import { Todo } from "../interfaces/Todo";

export const useCreateTodo = () => {
  const queryClient = useQueryClient();

  const { mutate, isPending, isSuccess, isError, error } = useMutation({
    mutationFn: (todo: Partial<Todo>) => API.create(todo),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  return {
    createTodo: mutate,
    isLoading: isPending,
    isSuccess,
    isError,
    error,
  };
};
