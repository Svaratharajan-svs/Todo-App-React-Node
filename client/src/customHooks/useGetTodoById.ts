import { useQuery } from "@tanstack/react-query";
import API from "../apis/todoApi";
import { Todo } from "../interfaces/Todo";

export const useGetTodoById = (id: string | null) => {
  return useQuery({
    queryKey: ["todo", id],
    queryFn: async () => {
      if (!id) return null; // Prevent API call if id is missing
      const res = await API.getById(id);
      return res.data.data as Todo;
    },
    enabled: !!id, // Only run the query when id exists
  });
};
