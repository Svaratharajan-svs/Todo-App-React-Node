import { useEffect, useState } from "react";
import { TextField, Button, Stack } from "@mui/material";
import { data, useNavigate } from "react-router-dom";
import todoApi from "../apis/todoApi";
import * as Yup from "yup";
import { useCreateTodo } from "../customHooks/useCreateTodo";
import { useUpdateTodo } from "../customHooks/useUpdateTodo";
import { Field, Form, Formik } from "formik";
import { useGetTodoById } from "../customHooks/useGetTodoById";

interface TodoFormProps {
  editId?: string;
}

export default function TodoForm({ editId }: TodoFormProps) {
  const navigate = useNavigate();
  const TodoSchema = Yup.object().shape({
    title: Yup.string().max(50).required("Title is required"),
    description: Yup.string().max(200, "Description can't be longer than 200 characters"),
  });
  const { createTodo, isLoading: isCreating } = useCreateTodo();
  const { updateTodo, isLoading: isUpdating } = useUpdateTodo(editId || "");
  const { data: todo, isLoading: isGetting } = useGetTodoById(editId || null);

  if (isGetting && editId && !todo) {
    return <div>Loading...</div>;
  }

  return (
    <Formik
      initialValues={{ title: todo?.title ?? "", description: todo?.description ?? "" }}
      validationSchema={TodoSchema}
      onSubmit={async (values, { resetForm, setErrors }) => {
        if (editId) {
          await updateTodo({
            id: editId,
            data: {
              title: values.title,
              description: values.description,
            }
          });
        } else {
          await createTodo({
            title: values.title,
            description: values.description,
          });
        }
        resetForm();
        navigate("/");
      }}
    >
      {({ errors, touched }) => (
        <Form>
          <Stack spacing={2}>
            <Field
              name="title"
              as={TextField}
              label="Title"
              fullWidth
              error={touched.title && Boolean(errors.title)}
              helperText={touched.title && (errors.title)}
            />

            <Field
              name="description"
              as={TextField}
              label="Description"
              fullWidth
              multiline
              rows={3}
            />

            <Button loading={isCreating || isUpdating} type="submit" variant="contained">
              {editId ? "Update Todo" : "Create Todo"}
            </Button>
          </Stack>
        </Form>
      )}
    </Formik>
  );
}
