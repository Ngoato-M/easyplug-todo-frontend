import React from "react";
import { Alert, Box, CircularProgress, Stack, Tab, Tabs, Typography } from "@mui/material";
import TodoItem from "./TodoItem";

export default function TodoList({
  todos,
  loading,
  error,
  filter,
  onFilterChange,
  onToggle,
  onEdit,
  onDelete,
}) {
  const counts = {
    all: todos.length,
    open: todos.filter((t) => !t.completed).length,
    done: todos.filter((t) => t.completed).length,
  };

  const filtered = todos.filter((t) => {
    if (filter === "open") return !t.completed;
    if (filter === "done") return t.completed;
    return true;
  });

  return (
    <Box>
      <Tabs
        value={filter}
        onChange={(_, v) => onFilterChange(v)}
        textColor="inherit"
        sx={{
          mb: 2.5,
          minHeight: 36,
          "& .MuiTabs-indicator": { backgroundColor: "#C9A227", height: 2 },
          "& .MuiTab-root": {
            minHeight: 36,
            color: "#8B92A1",
            fontWeight: 600,
            fontSize: 13,
          },
          "& .Mui-selected": { color: "#F7F4ED !important" },
        }}
      >
        <Tab value="all" label={`All  ${counts.all}`} />
        <Tab value="open" label={`Open  ${counts.open}`} />
        <Tab value="done" label={`Done  ${counts.done}`} />
      </Tabs>

      {loading && (
        <Stack alignItems="center" sx={{ py: 6 }}>
          <CircularProgress size={28} sx={{ color: "#C9A227" }} />
          <Typography variant="body2" sx={{ mt: 1.5, color: "#8B92A1" }}>
            Fetching your tasks...
          </Typography>
        </Stack>
      )}

      {!loading && error && (
        <Alert severity="error" sx={{ borderRadius: 1.5 }}>
          {error}
        </Alert>
      )}

      {!loading && !error && filtered.length === 0 && (
        <Box
          sx={{
            textAlign: "center",
            py: 7,
            border: "1px dashed #3A4150",
            borderRadius: 2,
          }}
        >
          <Typography variant="h6" sx={{ color: "#E7E2D6", fontFamily: "'Fraunces', serif" }}>
            {filter === "all" ? "Your page is blank" : `Nothing ${filter} yet`}
          </Typography>
          <Typography variant="body2" sx={{ color: "#8B92A1", mt: 0.5 }}>
            {filter === "all"
              ? "Add your first task to start today's entry."
              : "Switch tabs or add a new task to fill this in."}
          </Typography>
        </Box>
      )}

      {!loading && !error && filtered.length > 0 && (
        <Stack spacing={1.25}>
          {filtered.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={onToggle}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </Stack>
      )}
    </Box>
  );
}
