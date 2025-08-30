import React, { useState, useRef } from "react";
import { Box, TextField, Menu, MenuItem, Divider } from "@mui/material";


interface InputTextProps {
  inputText: string;
  setInputText: (value: string) => void;
  setTranslations: (value: string[] | ((prev: string[]) => string[])) => void;
}

const InputText: React.FC<InputTextProps> = ({ inputText, setInputText, setTranslations }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [anchorPos, setAnchorPos] = React.useState<{ top: number; left: number } | null>(null);
  const [selectedText, setSelectedText] = useState('');
  const inputRef = useRef<HTMLTextAreaElement | HTMLInputElement | null>(null);

  const handleOpenMenu = (e: React.MouseEvent) => {
    console.log("in handleOpenMenu");
    const el = inputRef.current as HTMLTextAreaElement | null;
    if (!el) return;
    const start = el.selectionStart ?? 0;
    const end = el.selectionEnd ?? 0;
    if (end != start) {
      const newSelectedText = start < end ? inputText.slice(start, end) : inputText.slice(end, start);
      setSelectedText(newSelectedText);
      setMenuOpen(true);
      setAnchorPos({ top: e.clientY + window.scrollY, left: e.clientX + window.scrollX });
      requestAnimationFrame(() => el.focus());

    } else {
      setMenuOpen(false);
    }
  };

  const handleLanguageClicked = (language: string) => {
    const el = inputRef.current as HTMLTextAreaElement | null;
    if (!el) return;
    console.log("in handleLanguageClicked");
    console.log("language: " + language);
    setTranslations((prevTranslations: string[]) => [...prevTranslations, selectedText + ' ' + language]);
    setMenuOpen(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
    setInputText(e.target.value)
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
          <MenuItem onClick={() => handleLanguageClicked('UPPERCASE')}>
            UPPERCASE
          </MenuItem>
          <Divider />
          <MenuItem onClick={() => handleLanguageClicked('lowercase')}>
            lowercase
          </MenuItem>
          <Divider />
          <MenuItem onClick={() => handleLanguageClicked('Title Case')}>
            Title Case
          </MenuItem>
          <Divider />
          <MenuItem onClick={() => handleLanguageClicked('Wrap with **bold**')}>
            Wrap with **bold**
          </MenuItem>
          <Divider />
          <MenuItem onClick={() => handleLanguageClicked('Delete selection')}>
            Delete selection
          </MenuItem>
        </Menu>
      </Box>
  );
};

export default InputText;
