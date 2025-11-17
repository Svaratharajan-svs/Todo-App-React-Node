import axios, { AxiosResponse } from "axios";
import { Todo } from "../interfaces/Todo";

const API = axios.create({
  baseURL: "http://localhost:4000/api/todos",
});

export default {
  // GET / → returns Todo[]
  getAll: (): Promise<AxiosResponse<{ data: Todo[] }>> => API.get("/"),

  // GET /:id → returns a single Todo
  getById: (id: string): Promise<AxiosResponse<{ data: Todo }>> => API.get(`/${id}`),

  // POST / → returns the created Todo
  create: (data: Partial<Todo>): Promise<AxiosResponse<{ data: Todo }>> =>
    API.post("/", data),

  // PUT /:id → returns updated Todo
  update: (
    id: string,
    data: Partial<Todo>
  ): Promise<AxiosResponse<Todo>> => API.put(`/${id}`, data),

  // DELETE /:id → no content or { message }
  delete: (id: string): Promise<AxiosResponse<{ message: string }>> =>
    API.delete(`/${id}`),

  // PATCH /:id/toggle → returns updated Todo
  toggleStatus: (id: string): Promise<AxiosResponse<Todo>> =>
    API.patch(`/${id}/toggle`),
};
