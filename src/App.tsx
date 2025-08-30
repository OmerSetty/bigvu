import React, { useState } from "react";
import { ThemeProvider } from "@mui/material/styles";
import { Container, CssBaseline } from "@mui/material";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Paper from "@mui/material/Paper";

import { theme } from "./ThemeProviderConfig";
import CustomAppBar from "./components/CustomAppBar";
import InputText from "./components/InputText";

function App() {

  const [inputText, setInputText] = useState('');
  const [translations, setTranslations] = useState<string[]>([]);
  

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ flexGrow: 1 }}>
        <CustomAppBar wordsAmount={inputText.split(' ').filter((w) => w != '').length}/>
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
              
            <InputText inputText={inputText} setInputText={setInputText} setTranslations={setTranslations}/>

            <Typography variant="translationsHeadline">Translations</Typography>

            {translations.length == 0 ? 
              <Paper variant='translationBoxEmpty'>
                <Typography variant="translationTextHolder" color="text.secondary">
                  No translations, start by selecting a text
                </Typography>
              </Paper> : translations.map(translation => (
              <Paper variant='translationBoxNonEmpty'>
                <Typography variant="translationTextHolder" color="text.secondary">
                  {translation}
                </Typography>
              </Paper>))
            }

            </Box>
          </Container>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;
