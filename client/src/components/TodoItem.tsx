import { Card, CardContent, Typography, Button, Stack, IconButton, CardActions, Chip, Box, ToggleButton } from "@mui/material";
import todoApi from "../apis/todoApi";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { useToggleTodoStatus } from "../customHooks/useToggleTodoStatus";
interface TodoItemProps {
  todo: {
    id: string;
    title: string;
    description: string;
    done: boolean;
  };
  setDeleteDialog: React.Dispatch<React.SetStateAction<{
    open: boolean;
    id: string;
  }>>
}
export default function TodoItem({ todo, setDeleteDialog }: TodoItemProps) {

  const navigate = useNavigate();
  const { toggleStatus, isLoading: isToggling } = useToggleTodoStatus();
  return (
    <Card
      elevation={3}
      sx={{
        borderRadius: 3,
        transition: "0.25s",
        "&:hover": {
          boxShadow: 6,
          transform: "translateY(-4px)",
        },
      }}
    >
      <CardContent>
        <Stack direction="row" spacing={2} alignItems="flex-start">
          <ToggleButton
            value="check"
            selected={todo.done}
            disabled={isToggling}
            onChange={async () => {
              toggleStatus(todo.id);
            }}
            sx={{
              transition: "0.3s",
              "&.Mui-selected": {
                backgroundColor: "success.main",
                color: "white",
                "&:hover": { backgroundColor: "success.dark" },
              },
              "&:hover": { backgroundColor: "grey.100" },
              borderRadius: 2,
              p: 1,
            }}
          >
            {todo.done ? (
              <CheckCircleIcon fontSize="medium" />
            ) : (
              <RadioButtonUncheckedIcon fontSize="medium" />
            )}
          </ToggleButton>

          {/* Text Content */}
          <Box flexGrow={1}>
            <Typography
              variant="h6"
              sx={{
                textDecoration: todo.done ? "line-through" : "none",
                color: todo.done ? "text.secondary" : "text.primary",
                mb: 1,
              }}
            >
              {todo.title}
            </Typography>

            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              {todo.description}
            </Typography>

            {/* Chips */}
            <Stack direction="row" spacing={1} flexWrap="wrap">
              <Chip
                label={todo.done ? "done" : "Pending"}
                size="small"
                color={todo.done ? "success" : "default"}
                variant="outlined"
              />
            </Stack>
          </Box>
        </Stack>
      </CardContent>

      {/* Actions */}
      <CardActions sx={{ justifyContent: "flex-end", px: 2, pb: 2 }}>
        <IconButton
          onClick={() => navigate(`/edit/${todo.id}`)}
          color="primary"
          size="small"
        >
          <EditIcon />
        </IconButton>

        <IconButton
          onClick={() => setDeleteDialog({ open: true, id: todo.id })}
          color="error"
          size="small"
        >
          <DeleteIcon />
        </IconButton>
      </CardActions>
    </Card>
  );
}
