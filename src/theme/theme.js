import { createTheme } from "@mui/material/styles";

// Daybook design tokens
// Ink navy ground, warm paper cards, forest green for "done", amber for "open"
const theme = createTheme({
  palette: {
    mode: "dark",
    background: {
      default: "#11151C",
      paper: "#F7F4ED",
    },
    primary: {
      main: "#C9A227", // amber - open tasks, primary actions
      contrastText: "#11151C",
    },
    success: {
      main: "#2F6F4E", // forest green - completed tasks
    },
    error: {
      main: "#B3492F",
    },
    text: {
      primary: "#1B1F27",
      secondary: "#5B6270",
    },
  },
  typography: {
    fontFamily: "'Inter', sans-serif",
    h1: { fontFamily: "'Fraunces', serif", fontWeight: 600 },
    h2: { fontFamily: "'Fraunces', serif", fontWeight: 600 },
    h3: { fontFamily: "'Fraunces', serif", fontWeight: 600 },
    h4: { fontFamily: "'Fraunces', serif", fontWeight: 600 },
    button: { textTransform: "none", fontWeight: 600 },
  },
  shape: {
    borderRadius: 4,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 6,
          paddingInline: 18,
          paddingBlock: 9,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
  },
});

export default theme;
