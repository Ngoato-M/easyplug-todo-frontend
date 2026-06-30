import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Button,
  Container,
  InputAdornment,
  Snackbar,
  Alert,
  Stack,
  TextField,
  ThemeProvider,
  Typography,
  CssBaseline,
} from "@mui/material";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";

import theme from "./theme/theme";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import * as todoApi from "./api/todoApi";

const todayLabel = () =>
  new Date().toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

export default function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const [formOpen, setFormOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const [snack, setSnack] = useState({ open: false, message: "", severity: "success" });

  const showSnack = (message, severity = "success") =>
    setSnack({ open: true, message, severity });

  const fetchTodos = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await todoApi.getTodos();
      setTodos(res.data);
    } catch (err) {
      setError(
        err.response?.data?.error ||
          "Could not reach the server. Check that the backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const visibleTodos = useMemo(() => {
    if (!search.trim()) return todos;
    const q = search.trim().toLowerCase();
    return todos.filter((t) => t.title.toLowerCase().includes(q));
  }, [todos, search]);

  const openCreateForm = () => {
    setEditingTodo(null);
    setFormOpen(true);
  };

  const openEditForm = (todo) => {
    setEditingTodo(todo);
    setFormOpen(true);
  };

  const handleSubmit = async (payload) => {
    setSubmitting(true);
    try {
      if (editingTodo) {
        const res = await todoApi.updateTodo(editingTodo.id, payload);
        setTodos((prev) => prev.map((t) => (t.id === editingTodo.id ? res.data : t)));
        showSnack("Entry updated.");
      } else {
        const res = await todoApi.createTodo(payload);
        setTodos((prev) => [res.data, ...prev]);
        showSnack("Entry added.");
      }
      setFormOpen(false);
    } catch (err) {
      const details = err.response?.data?.details;
      showSnack(
        Array.isArray(details) ? details.join(" ") : err.response?.data?.error || "Something went wrong.",
        "error"
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggle = async (todo) => {
    const next = { ...todo, completed: !todo.completed };
    setTodos((prev) => prev.map((t) => (t.id === todo.id ? next : t))); // optimistic
    try {
      const res = await todoApi.updateTodo(todo.id, { completed: next.completed });
      setTodos((prev) => prev.map((t) => (t.id === todo.id ? res.data : t)));
    } catch (err) {
      setTodos((prev) => prev.map((t) => (t.id === todo.id ? todo : t))); // revert
      showSnack("Could not update that task.", "error");
    }
  };

  const handleDelete = async (todo) => {
    const prevTodos = todos;
    setTodos((prev) => prev.filter((t) => t.id !== todo.id)); // optimistic
    try {
      await todoApi.deleteTodo(todo.id);
      showSnack("Entry deleted.");
    } catch (err) {
      setTodos(prevTodos); // revert
      showSnack("Could not delete that task.", "error");
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: "100vh", pb: 8 }}>
        <Container maxWidth="sm" sx={{ pt: { xs: 5, sm: 8 } }}>
          <Stack spacing={0.5} sx={{ mb: 4 }}>
            <Typography
              variant="caption"
              sx={{ color: "#C9A227", fontWeight: 700, letterSpacing: 2 }}
            >
              EASYPLUG · DAYBOOK
            </Typography>
            <Typography variant="h3" sx={{ color: "#F7F4ED" }}>
              Today's tasks
            </Typography>
            <Typography variant="body2" sx={{ color: "#8B92A1" }}>
              {todayLabel()}
            </Typography>
          </Stack>

          <Stack direction="row" spacing={1.5} sx={{ mb: 3 }}>
            <TextField
              fullWidth
              placeholder="Search tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              size="small"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchRoundedIcon sx={{ color: "#8B92A1", fontSize: 20 }} />
                  </InputAdornment>
                ),
                sx: {
                  backgroundColor: "#1A1F29",
                  color: "#F7F4ED",
                  borderRadius: 1.5,
                  "& fieldset": { borderColor: "#3A4150" },
                },
              }}
            />
            <Button
              variant="contained"
              color="primary"
              startIcon={<AddRoundedIcon />}
              onClick={openCreateForm}
              sx={{ whiteSpace: "nowrap" }}
            >
              Add task
            </Button>
          </Stack>

          <TodoList
            todos={visibleTodos}
            loading={loading}
            error={error}
            filter={filter}
            onFilterChange={setFilter}
            onToggle={handleToggle}
            onEdit={openEditForm}
            onDelete={handleDelete}
          />
        </Container>
      </Box>

      <TodoForm
        open={formOpen}
        initialValue={editingTodo}
        onClose={() => setFormOpen(false)}
        onSubmit={handleSubmit}
        submitting={submitting}
      />

      <Snackbar
        open={snack.open}
        autoHideDuration={3000}
        onClose={() => setSnack((s) => ({ ...s, open: false }))}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity={snack.severity}
          variant="filled"
          onClose={() => setSnack((s) => ({ ...s, open: false }))}
        >
          {snack.message}
        </Alert>
      </Snackbar>
    </ThemeProvider>
  );
}
