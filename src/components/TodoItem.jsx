import React from "react";
import { Box, Checkbox, IconButton, Stack, Tooltip, Typography } from "@mui/material";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";

export default function TodoItem({ todo, onToggle, onEdit, onDelete }) {
  const isDone = todo.completed;

  return (
    <Box
      sx={{
        position: "relative",
        display: "flex",
        alignItems: "flex-start",
        gap: 1.5,
        backgroundColor: "#F7F4ED",
        borderRadius: 1.5,
        pl: 2,
        pr: 1.5,
        py: 1.75,
        overflow: "hidden",
        boxShadow: "0 1px 0 rgba(0,0,0,0.04)",
        transition: "transform 120ms ease, box-shadow 120ms ease",
        "&:hover": {
          transform: "translateX(2px)",
          boxShadow: "0 4px 14px rgba(0,0,0,0.18)",
        },
        "&::before": {
          content: '""',
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: 4,
          backgroundColor: isDone ? "#2F6F4E" : "#C9A227",
        },
      }}
    >
      <Checkbox
        checked={isDone}
        onChange={() => onToggle(todo)}
        color="success"
        sx={{ mt: -0.25 }}
      />
      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
        <Typography
          variant="subtitle1"
          sx={{
            fontWeight: 600,
            color: "#1B1F27",
            textDecoration: isDone ? "line-through" : "none",
            opacity: isDone ? 0.55 : 1,
            wordBreak: "break-word",
          }}
        >
          {todo.title}
        </Typography>
        {todo.description ? (
          <Typography
            variant="body2"
            sx={{
              color: "#5B6270",
              mt: 0.25,
              opacity: isDone ? 0.55 : 1,
              wordBreak: "break-word",
            }}
          >
            {todo.description}
          </Typography>
        ) : null}
        <Typography
          variant="caption"
          sx={{
            display: "inline-block",
            mt: 0.75,
            fontFamily: "monospace",
            color: isDone ? "#2F6F4E" : "#C9A227",
            fontWeight: 600,
            letterSpacing: 0.4,
          }}
        >
          {isDone ? "DONE" : "OPEN"}
          {todo.created_at ? ` · logged ${new Date(todo.created_at).toLocaleDateString()}` : ""}
        </Typography>
      </Box>
      <Stack direction="row" spacing={0.5}>
        <Tooltip title="Edit">
          <IconButton size="small" onClick={() => onEdit(todo)}>
            <EditRoundedIcon fontSize="small" />
          </IconButton>
        </Tooltip>
        <Tooltip title="Delete">
          <IconButton size="small" onClick={() => onDelete(todo)} color="error">
            <DeleteOutlineRoundedIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </Stack>
    </Box>
  );
}
