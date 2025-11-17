import { useMutation, useQueryClient } from "@tanstack/react-query";
import API from "../apis/todoApi"; // update path

export const useDeleteTodo = () => {
  const queryClient = useQueryClient();

  const { mutate, isPending, isSuccess, isError, error } = useMutation({
    mutationFn: (id: string) => API.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  return {
    deleteTodo: mutate,
    isLoading: isPending,
    isSuccess,
    isError,
    error,
  };
};
