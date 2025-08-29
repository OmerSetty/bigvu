import React from "react";
import { ThemeProvider } from "@mui/material/styles";
import { Container, CssBaseline } from "@mui/material";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Paper from "@mui/material/Paper";

import { theme } from "./ThemeProviderConfig";
import CustomAppBar from "./components/CustomAppBar";

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ flexGrow: 1 }}>
        <CustomAppBar />

        <Box sx={{ py: 3, display: "flex", justifyContent: "center" }}>
          <Container maxWidth="sm" disableGutters>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "stretch",
                gap: 1.5,
              }}
            >
              <TextField multiline fullWidth placeholder="Write your text here" variant="outlined" />

              <Typography variant="translationsHeadline">Translations</Typography>

              <Paper variant='translationBox'>
                  <Typography variant="translationTextHolder" color="text.secondary">
                    No translations, start by selecting a text
                  </Typography>
              </Paper>

            </Box>
          </Container>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;
