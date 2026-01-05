import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: { main: "#5f8ae7ff" },
    secondary: { main: "#4bb8abff" },
    background: { default: "#F8FAFC", paper: "#FFFFFF" },
    text: { primary: "#1F2937", secondary: "#6B7280" },
    success: { main: "#22C55E" },
    error: { main: "#EF4444" },
  },
  typography: { fontFamily: "Inter, Roboto, sans-serif" },
});

export default theme;
