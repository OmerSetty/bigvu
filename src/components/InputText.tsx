import React, { useState, useEffect } from "react";
import { Box } from "@mui/material";
import { translate } from "../api/translate";
import { textIndices, Translation } from "../App";
import { ParentEntry, useMenuLanguages } from "../hooks/useMenuLanguages";
import InputTextField from "./InputTextField";
import LanguageMenu from "./LanguageMenu";
import LanguageSubMenu from "./LanguageSubMenu";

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
  const inputRef = textBind.inputRef;
  const inputText = textBind.value;

  const [menuOpen, setMenuOpen] = useState(false);
  const [anchorPos, setAnchorPos] = useState<{ top: number; left: number } | null>(null);
  const [selectedText, setSelectedText] = useState<{ text: string; start: number; end: number }>({ text: "", start: 0, end: 0 });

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
  }, [hoveredIndices, inputRef]);

  useEffect(() => {
    if ((menuOpen || submenuAnchor) && inputRef.current && selectedText.start !== selectedText.end) {
      inputRef.current.focus({ preventScroll: true });
      inputRef.current.setSelectionRange?.(selectedText.start, selectedText.end);
    }
  }, [menuOpen, submenuAnchor, inputRef, selectedText]);

  const handleOpenMenu = (e: React.MouseEvent) => {
    const el = inputRef.current as HTMLTextAreaElement | null;
    if (!el) return;
    const i1 = el.selectionStart ?? 0;
    const i2 = el.selectionEnd ?? 0;
    const start = Math.min(i1, i2);
    const end = Math.max(i1, i2);

    if (end !== start) {
      const newSelectedText = inputText.slice(start, end);
      setSelectedText({ text: newSelectedText, start, end });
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
      setTranslations((prev) => [
        ...prev,
        {
          id,
          label,
          translatedText: "",
          textIndices: { startIndex: selectedText.start, endIndex: selectedText.end },
          status: "loading",
        },
      ]);
      const translatedText = await translate({
        text: selectedText.text,
        to: code,
      });
      setTranslations((prev) =>
        prev.map((translation) =>
          translation.id === id ? { ...translation, translatedText, status: "done" } : translation
        )
      );
    } catch (e) {
      setTranslations((prev) =>
        prev.map((t) => (t.id && t.status === "loading" ? { ...t, status: "error" } : t))
      );
    }
  };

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
      <InputTextField
        textBind={textBind}
        hoveredIndices={hoveredIndices}
        onMouseUp={handleOpenMenu}
      />
      <LanguageMenu
        open={menuOpen}
        anchorPos={anchorPos}
        loading={loading}
        error={Boolean(error)}
        parents={parents}
        groups={groups}
        openSubmenu={openSubmenu}
        onClose={() => setMenuOpen(false)}
      />
      <LanguageSubMenu
        open={Boolean(submenuAnchor)}
        anchorEl={submenuAnchor}
        submenuFor={submenuFor}
        groups={groups}
        onSelect={handleLanguageClicked}
        onClose={closeSubmenu}
      />
    </Box>
  );
};

export default InputText;