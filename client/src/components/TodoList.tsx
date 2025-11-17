import { useEffect, useState } from "react";
import todoApi from "../apis/todoApi";
import TodoItem from "./TodoItem";
import { Stack } from "@mui/material";
import DeleteDialog from "./DeleteDialog";
import { useQuery } from "@tanstack/react-query";
import { useGetTodos } from "../customHooks/useGetTodos";
import { useDeleteTodo } from "../customHooks/useDeleteTodo";

export default function TodoList() {
 const [deleteDialog, setDeleteDialog] = useState({ open: false, id: "" });
  const { todos, isLoading, isError } = useGetTodos();
  const { deleteTodo , isLoading: isDeleting } = useDeleteTodo();
  if (isLoading) {
    return <div>Loading...</div>;
  }
  return (
    <Stack spacing={2}>
      {todos?.map((todo) => (
        <TodoItem  setDeleteDialog={setDeleteDialog} key={todo.id} todo={todo}/>
      ))}
     <DeleteDialog
      open={deleteDialog.open}
      id={deleteDialog.id}
      setDeleteDialog={setDeleteDialog}
      handleDelete={async (id) => {
        if (id) {
          deleteTodo(id);
          setDeleteDialog({ open: false, id: "" });
        }
      }}
    />
    </Stack>
  );
}
