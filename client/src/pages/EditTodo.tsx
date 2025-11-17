import { useParams } from "react-router-dom";
import TodoForm from "../components/TodoForm";

export default function EditTodo() {
  const { id } = useParams();

  return (
    <>
      <h2>Edit Todo</h2>
      <TodoForm editId={id} />
    </>
  );
}
