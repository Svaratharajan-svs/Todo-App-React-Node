import { useMutation, useQueryClient } from "@tanstack/react-query";
import API from "../apis/todoApi";
import { Todo } from "../interfaces/Todo";

export const useToggleTodoStatus = () => {
  const queryClient = useQueryClient();

  const { mutate, isPending, isSuccess, isError, error } = useMutation({
    mutationFn: (id: string) => API.toggleStatus(id),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  return {
    toggleStatus: mutate,
    isLoading: isPending,
    isSuccess,
    isError,
    error,
  };
};
