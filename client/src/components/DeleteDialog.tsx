import React, { Dispatch, SetStateAction } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
  Typography,
  Stack,
} from "@mui/material";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";

interface DeleteDialogProps {
  open: boolean;
  id: string | null;
  setDeleteDialog: Dispatch<
    SetStateAction<{
      open: boolean;
      id: string;
    }>
  >;
  handleDelete: (id: string | null) => void;
}

const DeleteDialog: React.FC<DeleteDialogProps> = ({
  open,
  id,
  setDeleteDialog,
  handleDelete,
}) => {
  return (
    <Dialog
      open={open}
      onClose={() => setDeleteDialog({ open: false, id: "" })}
      maxWidth="xs"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          p: 2,
          boxShadow: 6,
        },
      }}
    >
      <DialogTitle>
        <Stack direction="row" alignItems="center" spacing={1}>
          <DeleteForeverIcon color="error" fontSize="large" />
          <Typography variant="h6">Delete Todo</Typography>
        </Stack>
      </DialogTitle>

      <DialogContent>
        <DialogContentText sx={{ mt: 1, mb: 2, color: "text.secondary" }}>
          Are you sure you want to delete this todo? This action cannot be undone.
        </DialogContentText>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button
          onClick={() => setDeleteDialog({ open: false, id: "" })}
          color="inherit"
          variant="outlined"
          sx={{
            borderRadius: 2,
            textTransform: "none",
            "&:hover": { backgroundColor: "grey.100" },
          }}
        >
          Cancel
        </Button>

        <Button
          onClick={() => handleDelete(id)}
          color="error"
          variant="contained"
          sx={{
            borderRadius: 2,
            textTransform: "none",
            "&:hover": { backgroundColor: "error.dark" },
          }}
        >
          Delete
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeleteDialog;
