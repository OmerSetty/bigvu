import React, { useState, useRef, useEffect } from "react";
import { Box, TextField, Menu, MenuItem, Divider } from "@mui/material";
import { translate } from "../api/translate";
import { textIndices, Translation } from "../App";


interface InputTextProps {
  inputText: string;
  setInputText: (value: string) => void;
  setTranslations: React.Dispatch<React.SetStateAction<Translation[]>>;
  hoveredIndices: textIndices;
}

const LANGS = [
  { label: "English", code: "en" },
  { label: "French", code: "fr" },
  { label: "Spanish", code: "es" },
  { label: "Chinese", code: "zh-CN" },
  { label: "Yiddish", code: "yi" },
];

const InputText: React.FC<InputTextProps> = ({inputText,setInputText,setTranslations, hoveredIndices}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [anchorPos, setAnchorPos] = useState<{ top: number; left: number } | null>(null);
  const [selectedText, setSelectedText] = useState<{ text: string; start: number; end: number }>({ text: "", start: 0, end: 0 });
  
  const inputRef = useRef<HTMLTextAreaElement | HTMLInputElement | null>(null);

  useEffect(() => {
    const el = inputRef.current as HTMLTextAreaElement | null;
    if (!el) return;

    const { startIndex, endIndex } = hoveredIndices;

    if (endIndex !== 0) {
      el.focus({ preventScroll: true });
      (el as any).setSelectionRange?.(startIndex, endIndex);

    } else {
      const pos = el.selectionEnd ?? 0;
      (el as any).setSelectionRange?.(pos, pos);
    }
  }, [hoveredIndices]);

  const handleOpenMenu = (e: React.MouseEvent) => {
    const el = inputRef.current as HTMLTextAreaElement | null;
    if (!el) return;
    const i1 = el.selectionStart ?? 0;
    const i2 = el.selectionEnd ?? 0;
    const start = Math.min(i1, i2);
    const end = Math.max(i1, i2);
    
    if (end !== start) {
      const newSelectedText = inputText.slice(start, end);
      setSelectedText({text: newSelectedText, start, end});
      setMenuOpen(true);
      setAnchorPos({
        top: e.clientY + window.scrollY,
        left: e.clientX + window.scrollX,
      });
      requestAnimationFrame(() => el.focus());
    } else {
      setMenuOpen(false);
    }
  };

  const handleLanguageClicked = async (label: string, code: string) => {
    try {
      setMenuOpen(false);
      if (!selectedText.text.trim()) return;

      const id = (crypto as any)?.randomUUID?.() ?? String(Date.now());
      setTranslations((prev) => [...prev, { id, label, translatedText: "", textIndices: {startIndex: selectedText.start, endIndex: selectedText.end}, status: "loading" }]);

      const translatedText = await translate({
        text: selectedText.text,
        to: code,
      });

      setTranslations((prev) =>
        prev.map((translation) => (translation.id === id ? { ...translation, translatedText, status: "done" } : translation))
      );
      
    } catch (e) {
      console.error("translate failed:", e);
      setTranslations((prev) =>
        prev.map((t) => (t.id && t.status === "loading" ? { ...t, status: "error" } : t))
      );
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
    setInputText(e.target.value);
    setTranslations([]);
  };

  return (
    <Box>
      <TextField
        multiline
        fullWidth
        placeholder="Write your text here"
        variant="outlined"
        value={inputText}
        inputRef={inputRef}
        onChange={handleInputChange}
        onMouseUp={handleOpenMenu}
        onDragStart={(e) => e.preventDefault()}
        sx={
          hoveredIndices.endIndex !== 0
            ? {
                "& .MuiInputBase-input::selection": {
                  backgroundColor: "#FF86BC4D",
                },
              }
            : undefined
        }
      />

      <Menu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        anchorReference="anchorPosition"
        anchorPosition={
          anchorPos ? { top: anchorPos.top, left: anchorPos.left } : undefined
        }
        disableAutoFocus
        disableEnforceFocus
        disableRestoreFocus
      >
        {LANGS.map((lang, i) => (
          <React.Fragment key={lang.code}>
            <MenuItem onClick={() => handleLanguageClicked(lang.label, lang.code)}>
              {lang.label}
            </MenuItem>
            {i < LANGS.length - 1 && (
              <Box>
                <Divider sx={{ borderBottomWidth: 2, margin: 0 /* or 3, etc. */ }} />
              </Box>
            )}
          </React.Fragment>
        ))}
      </Menu>
    </Box>
  );
};

export default InputText;
