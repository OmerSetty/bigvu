import React from "react";
import { ThemeProvider } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Paper from "@mui/material/Paper";

import { theme } from "./ThemeProviderConfig";
import CustomAppBar from "./components/CustomAppBar";

function App() {
  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ flexGrow: 1 }}>
        <CustomAppBar />

        {/* Main Content */}
        <Box sx={{ p: 3 }}>
          <TextField
            fullWidth
            placeholder="Write your text here"
            variant="outlined"
            sx={{ mb: 3 }}
          />

          <Typography variant="h6" sx={{ mb: 1 }}>
            Translations
          </Typography>
          <Paper elevation={1} sx={{ p: 2, backgroundColor: "#f8f9fa", color: "#6c757d" }}>
            No translations, start by selecting a text
          </Paper>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;
