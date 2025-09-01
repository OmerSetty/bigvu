import React, { useState, useRef, useEffect } from "react";
import { Box, TextField, Menu, MenuItem, Divider } from "@mui/material";
import { translate } from "../api/translate";
import { textIndices, Translation } from "../App";
import { ParentEntry, useMenuLanguages } from "../hooks/useMenuLanguages";

type TextBind = {
  value: string;
  inputRef: React.RefObject<HTMLTextAreaElement | HTMLInputElement>;
  onChange: React.ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement>;
  inputProps: {
    onKeyDown: React.KeyboardEventHandler<HTMLInputElement | HTMLTextAreaElement>;
    onPaste: React.ClipboardEventHandler<HTMLInputElement | HTMLTextAreaElement>;
    onCut: React.ClipboardEventHandler<HTMLInputElement | HTMLTextAreaElement>;
    onSelect: React.FormEventHandler<HTMLInputElement | HTMLTextAreaElement>;
    onCompositionStart: React.CompositionEventHandler<HTMLInputElement | HTMLTextAreaElement>;
    onCompositionEnd: React.CompositionEventHandler<HTMLInputElement | HTMLTextAreaElement>;
  };
};

interface InputTextProps {
  textBind: TextBind;
  setTranslations: React.Dispatch<React.SetStateAction<Translation[]>>;
  hoveredIndices: textIndices;
}

const InputText: React.FC<InputTextProps> = ({ textBind, setTranslations, hoveredIndices }) => {
  const inputRef = textBind.inputRef;                   // <-- use the hook ref
  const inputText = textBind.value;

  const [menuOpen, setMenuOpen] = useState(false);
  const [anchorPos, setAnchorPos] = useState<{ top: number; left: number } | null>(null);
  const [selectedText, setSelectedText] = useState<{ text: string; start: number; end: number }>({ text: "", start: 0, end: 0 });
  
  // const inputRef = useRef<HTMLTextAreaElement | HTMLInputElement | null>(null);

  const { loading, error, parents, groups } = useMenuLanguages();
  const [submenuAnchor, setSubmenuAnchor] = useState<null | HTMLElement>(null);
  const [submenuFor, setSubmenuFor] = useState<string | null>(null);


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

  // const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
  //   setInputText(e.target.value);
  //   setTranslations([]);
  // };

  const openSubmenu = (e: React.MouseEvent<HTMLElement>, hasVariants: boolean, parent: ParentEntry) => {
    if (hasVariants) {
      setSubmenuFor(parent.base);
      setSubmenuAnchor(e.currentTarget);
    } else {
      handleLanguageClicked(parent.label, parent.code);
    }

  };
  const closeSubmenu = () => {
    setSubmenuFor(null);
    setSubmenuAnchor(null);
  };

  return (
    <Box>
      <TextField
        multiline
        fullWidth
        placeholder="Write your text here"
        variant="outlined"
        // value={inputText}
        // inputRef={inputRef}
        // onChange={handleInputChange}
        onMouseUp={handleOpenMenu}
        value={textBind.value}
        onChange={textBind.onChange}
        inputRef={textBind.inputRef}
        inputProps={textBind.inputProps}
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
        {loading && <MenuItem disabled>Loading languages…</MenuItem>}
        {/* {error && !loading && <MenuItem disabled>Failed to load languages</MenuItem>} */}

        {!loading &&
          !error &&
          parents.map((parent, i) => {
            const variants = groups[parent.base] || [];
            const hasVariants = variants.length > 1;

            return (
              <Box key={`${parent.base}-${i}`}>
                <MenuItem
                  onClick={(e) => openSubmenu(e, hasVariants, parent)}
                  sx={{ justifyContent: "space-between" }}
                >
                  {parent.label}
                  {hasVariants && (
                    <Box component="span" sx={{ color: "#4481FD", fontWeight: "bold" }}>
                      ▸
                    </Box>
                  )}
                </MenuItem>
                {i < parents.length - 1 && (
                  <Box>
                    <Divider sx={{ borderBottomWidth: 2, margin: 0 }} />
                  </Box>
                )}
              </Box>
            );
          })}
      </Menu>

      <Menu
        open={Boolean(submenuAnchor)}
        anchorEl={submenuAnchor}
        onClose={closeSubmenu}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "left" }}
        sx={{ml: '8px'}}
      >
        {(submenuFor ? groups[submenuFor] : []).map((v, j, arr) => (
          <Box>
            <MenuItem
              key={`${v.code}-${j}`}
              onClick={() => {
                handleLanguageClicked(v.language, v.code);
                closeSubmenu();
              }}
              divider={j < arr.length - 1}
            >
              {v.language}
            </MenuItem>
            {j < arr.length - 1 && (
              <Box>
                <Divider sx={{ borderBottomWidth: 1, margin: 0 }} />
              </Box>
            )}
          </Box>
        ))}
      </Menu>
    </Box>
  );
};

export default InputText;
