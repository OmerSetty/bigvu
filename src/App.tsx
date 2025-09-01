import { useEffect, useState } from "react";
import { ThemeProvider } from "@mui/material/styles";
import { Chip, Container, CssBaseline, Skeleton } from "@mui/material";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";

import { theme } from "./ThemeProviderConfig";
import CustomAppBar from "./components/CustomAppBar";
import InputText from "./components/InputText";
import { useUndoableText } from "./hooks/useUndoableText";
import { detectLanguage } from "./api/detectLanguage";

export type textIndices = {
  startIndex: number;
  endIndex: number;
}

export type Translation = {
  id: string;
  label: string;
  translatedText: string;
  textIndices: textIndices;
  status: "loading" | "done" | "error";
};

function App() {
  // const [inputText, setInputText] = useState('');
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
    console.log({indices});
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
          wordsAmount={inputText.split(' ').filter((w) => w != '').length}
          detectedLanguage={detectedLanguage}/>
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
              
            <InputText textBind={{ ...textBind, inputRef: textBind.inputRef as React.RefObject<HTMLTextAreaElement | HTMLInputElement> }} setTranslations={setTranslations} hoveredIndices={curHoveredTextIndices}/>

            <Typography variant="translationsHeadline" sx={{ mt: 3 }}>
              Translations
            </Typography>

              {translations.length === 0 ? (
                <Paper variant="translationBoxEmpty">
                  <Typography variant="translationTextHolder" color="text.secondary">
                    No translations, start by selecting a text
                  </Typography>
                </Paper>
              ) : (
                translations.map((translation) => {
                  const isHovered =
                    curHoveredTextIndices.endIndex !== 0 &&
                    translation.textIndices.startIndex === curHoveredTextIndices.startIndex &&
                    translation.textIndices.endIndex === curHoveredTextIndices.endIndex;
                  return (
                  <Box key={translation.id} sx={{ position: "relative", mt: 2 }}>
                    {translation.status !== "loading" && (
                      <Chip label={translation.label} sx={{ mb: 1 }} />
                    )}
                    <Paper
                      variant={translation.status === "loading" ? "translationBoxLoading" : "translationBoxNonEmpty"}
                      sx={{ p: 2, display: "flex", flexDirection: "column", gap: 1, ...(isHovered && {
                          backgroundColor: "#4481FD4D",
                          cursor: "url('/HoveredMouse.svg') 0 0, pointer",
                        })}}
                      onMouseEnter={() => handleHover(translation.textIndices)}
                      onMouseLeave={handleUnHover}
                      onMouseDown={(e) => e.preventDefault()}>
                      {translation.status === "loading" ? (
                        <>
                          <Skeleton variant="rounded" height={12} />
                          <Skeleton variant="rounded" width="80%" height={12} />
                        </>
                      ) : translation.status === "error" ? (
                        <Typography variant="translationTextHolder" color="error">
                          Translation error
                        </Typography>
                      ) : (
                        <Typography variant="translationTextHolder" color="text.secondary">
                          {translation.translatedText}
                        </Typography>
                      )}
                    </Paper>
                  </Box>
                )})
              )}


            </Box>
          </Container>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;
