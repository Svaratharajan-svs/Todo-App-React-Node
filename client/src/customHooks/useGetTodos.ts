import { useQuery } from "@tanstack/react-query";
import API from "../apis/todoApi";
import { Todo } from "../interfaces/Todo";

export const useGetTodos = () => {
  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["todos"],
    queryFn: async () => {
      const res = await API.getAll();
      return res.data.data as Todo[];
    },
  });

  return {
    todos: data,
    isLoading,
    isError,
    error,
    refetch,
  };
};
