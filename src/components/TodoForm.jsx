import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";

const emptyForm = { title: "", description: "" };

export default function TodoForm({ open, initialValue, onClose, onSubmit, submitting }) {
  const [form, setForm] = useState(emptyForm);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (open) {
      setForm(initialValue ? { title: initialValue.title, description: initialValue.description || "" } : emptyForm);
      setTouched(false);
    }
  }, [open, initialValue]);

  const titleError = touched && form.title.trim().length === 0;
  const isEditing = Boolean(initialValue);

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched(true);
    if (form.title.trim().length === 0) return;
    onSubmit({ title: form.title.trim(), description: form.description.trim() });
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{
        sx: {
          borderRadius: 2,
          backgroundColor: "#F7F4ED",
          backgroundImage:
            "linear-gradient(180deg, rgba(201,162,39,0.06), transparent 120px)",
        },
      }}
    >
      <DialogTitle sx={{ pr: 6 }}>
        <Typography variant="h5" sx={{ color: "#1B1F27" }}>
          {isEditing ? "Edit entry" : "New entry"}
        </Typography>
        <IconButton onClick={onClose} sx={{ position: "absolute", right: 12, top: 12 }}>
          <CloseRoundedIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <Box component="form" onSubmit={handleSubmit} noValidate>
          <Stack spacing={2.5} sx={{ mt: 1 }}>
            <TextField
              autoFocus
              label="Title"
              placeholder="What needs doing?"
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              onBlur={() => setTouched(true)}
              error={titleError}
              helperText={titleError ? "A title is required - it can't be empty." : " "}
              fullWidth
            />
            <TextField
              label="Description"
              placeholder="Add details (optional)"
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              fullWidth
              multiline
              minRows={3}
            />
            <Stack direction="row" spacing={1.5} justifyContent="flex-end">
              <Button onClick={onClose} color="inherit">
                Cancel
              </Button>
              <Button type="submit" variant="contained" color="primary" disabled={submitting}>
                {submitting ? "Saving..." : isEditing ? "Save changes" : "Add entry"}
              </Button>
            </Stack>
          </Stack>
        </Box>
      </DialogContent>
    </Dialog>
  );
}
