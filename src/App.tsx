import { useEffect, useState } from "react";
import { ThemeProvider } from "@mui/material/styles";
import { Container, CssBaseline, Box, Typography } from "@mui/material";

import { theme } from "./ThemeProviderConfig";
import CustomAppBar from "./components/CustomAppBar";
import InputText from "./components/InputText";
import TranslationsList from "./components/TranslationsList";
import { useUndoableText } from "./hooks/useUndoableText";
import { detectLanguage } from "./api/detectLanguage";

export type textIndices = {
  startIndex: number;
  endIndex: number;
};

export type Translation = {
  id: string;
  label: string;
  translatedText: string;
  textIndices: textIndices;
  status: "loading" | "done" | "error";
};

function App() {
  const [translations, setTranslations] = useState<Translation[]>([]);
  const [curHoveredTextIndices, setCurHoveredTextIndices] = useState<textIndices>({ startIndex: 0, endIndex: 0 });
  const [detectedLanguage, setDetectedLanguage] = useState<string>("");

  const {
    value: inputText,
    bind: textBind,
    undo, redo,
    canUndo, canRedo,
    setFromOutside,
  } = useUndoableText("", {
    debounceMs: 300,
    onUserEdit: () => {
      setTranslations([]);
    },
  });

  useEffect(() => {
    const handler = setTimeout(() => {
      if (inputText.trim()) {
        detectLanguage(inputText)
          .then(setDetectedLanguage)
          .catch(() => setDetectedLanguage("Error"));
      } else {
        setDetectedLanguage("");
      }
    }, 500);
    return () => clearTimeout(handler);
  }, [inputText]);

  const handleHover = (indices: textIndices) => {
    setCurHoveredTextIndices(indices);
  };

  const handleUnHover = () => {
    setCurHoveredTextIndices({ startIndex: 0, endIndex: 0 });
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ flexGrow: 1 }}>
        <CustomAppBar
          onUndo={undo}
          onRedo={redo}
          undoDisabled={!canUndo}
          redoDisabled={!canRedo}
          wordsAmount={inputText.split(' ').filter((w) => w !== '').length}
          detectedLanguage={detectedLanguage}
        />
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
              <InputText
                textBind={{
                  ...textBind,
                  inputRef: textBind.inputRef as React.RefObject<HTMLTextAreaElement | HTMLInputElement>,
                }}
                setTranslations={setTranslations}
                hoveredIndices={curHoveredTextIndices}
              />

              <Typography variant="translationsHeadline" sx={{ mt: 3 }}>
                Translations
              </Typography>

              <TranslationsList
                translations={translations}
                curHoveredTextIndices={curHoveredTextIndices}
                onHover={handleHover}
                onUnHover={handleUnHover}
              />
            </Box>
          </Container>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;