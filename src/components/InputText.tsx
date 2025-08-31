import React, { useState, useRef } from "react";
import { Box, TextField, Menu, MenuItem, Divider } from "@mui/material";
import { translate } from "../api/translate";
import { Translation } from "../App";


interface InputTextProps {
  inputText: string;
  setInputText: (value: string) => void;
  setTranslations: React.Dispatch<React.SetStateAction<Translation[]>>;
}

const LANGS = [
  { label: "English", code: "en" },
  { label: "French", code: "fr" },
  { label: "Spanish", code: "es" },
  { label: "Chinese", code: "zh-CN" },
  { label: "Yiddish", code: "yi" },
];

const InputText: React.FC<InputTextProps> = ({inputText,setInputText,setTranslations}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [anchorPos, setAnchorPos] = useState<{ top: number; left: number } | null>(null);
  const [selectedText, setSelectedText] = useState("");
  const inputRef = useRef<HTMLTextAreaElement | HTMLInputElement | null>(null);

  const handleOpenMenu = (e: React.MouseEvent) => {
    const el = inputRef.current as HTMLTextAreaElement | null;
    if (!el) return;
    const start = el.selectionStart ?? 0;
    const end = el.selectionEnd ?? 0;

    if (end !== start) {
      const newSelectedText =
        start < end ? inputText.slice(start, end) : inputText.slice(end, start);
      setSelectedText(newSelectedText);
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
      if (!selectedText.trim()) return;

      const id = (crypto as any)?.randomUUID?.() ?? String(Date.now());
      setTranslations((prev) => [...prev, { id, label, translatedText: "", status: "loading" }]);

      const translatedText = await translate({
        text: selectedText,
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
          <MenuItem key={i} onClick={() => handleLanguageClicked(lang.label, lang.code)} divider={i < LANGS.length - 1}>
            {lang.label}
          </MenuItem>
        ))}
      </Menu>
    </Box>
  );
};

export default InputText;
