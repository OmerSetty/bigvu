import { useCallback, useEffect, useRef, useState } from "react";

export type HistoryEntry = {
  value: string;
  selStart: number;
  selEnd: number;
  ts: number;
};

type Options = {
  max?: number;
  debounceMs?: number;
  onUserEdit?: () => void;
};

export function useUndoableText(initial: string, opts: Options = {}) {
  const { max = 200, debounceMs = 300, onUserEdit } = opts;

  const inputRef = useRef<HTMLTextAreaElement | HTMLInputElement | null>(null);
  const [present, setPresent] = useState<HistoryEntry>(() => ({
    value: initial,
    selStart: initial.length,
    selEnd: initial.length,
    ts: Date.now(),
  }));
  const pastRef = useRef<HistoryEntry[]>([]);
  const futureRef = useRef<HistoryEntry[]>([]);

  const typingTimer = useRef<number | null>(null);
  const composingRef = useRef(false);

  const clampPushPast = useCallback((entry: HistoryEntry) => {
    pastRef.current.push(entry);
    if (pastRef.current.length > max) {
      pastRef.current.shift();
    }
  }, [max]);

  const restoreSelection = useCallback((e: HistoryEntry) => {
    const el = inputRef.current;
    if (!el) return;
    requestAnimationFrame(() => {
      el.focus({ preventScroll: true });
      (el as any).setSelectionRange?.(e.selStart, e.selEnd);
    });
  }, []);

  const commitCheckpointNow = useCallback(() => {
    if (!inputRef.current) return;
    const { value } = present;
    const el = inputRef.current;
    clampPushPast({ ...present });
    futureRef.current = [];
    setPresent((p) => ({ ...p, ts: Date.now() }));
  }, [present, clampPushPast]);

  const scheduleTypingBatch = useCallback(() => {
    if (typingTimer.current) {
      window.clearTimeout(typingTimer.current);
      typingTimer.current = null;
    }
    typingTimer.current = window.setTimeout(() => {
      commitCheckpointNow();
      typingTimer.current = null;
    }, debounceMs) as any;
  }, [commitCheckpointNow, debounceMs]);

  const onCompositionStart = () => { composingRef.current = true; };
  const onCompositionEnd = () => { composingRef.current = false; };

  const setFromOutside = useCallback((text: string) => {
    setPresent({
      value: text,
      selStart: text.length,
      selEnd: text.length,
      ts: Date.now(),
    });
    futureRef.current = [];
    pastRef.current = [];
  }, []);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const el = e.target;
    const newValue = el.value;

    setPresent(p => ({
      value: newValue,
      selStart: el.selectionStart ?? newValue.length,
      selEnd: el.selectionEnd ?? el.selectionStart ?? newValue.length,
      ts: p.ts,
    }));

    if (!composingRef.current) {
      onUserEdit?.();
      scheduleTypingBatch();
    }
  }, [onUserEdit, scheduleTypingBatch]);

  const onKeyDown = useCallback((e: React.KeyboardEvent) => {
    const meta = e.metaKey || e.ctrlKey;
    if (!meta) return;

    if (e.key.toLowerCase() === "z") {
      e.preventDefault();
      if (e.shiftKey) {
        if (futureRef.current.length) {
          const next = futureRef.current.pop()!;
          clampPushPast({ ...present });
          setPresent(next);
          restoreSelection(next);
        }
      } else {
        if (typingTimer.current) {
          window.clearTimeout(typingTimer.current);
          typingTimer.current = null;
        }
        if (pastRef.current.length) {
          const prev = pastRef.current.pop()!;
          futureRef.current.push({ ...present });
          setPresent(prev);
          restoreSelection(prev);
        }
      }
    }
  }, [present, clampPushPast, restoreSelection]);

  const onPaste = useCallback(() => {
    commitCheckpointNow();
    onUserEdit?.();
  }, [commitCheckpointNow, onUserEdit]);

  const onCut = useCallback(() => {
    commitCheckpointNow();
    onUserEdit?.();
  }, [commitCheckpointNow, onUserEdit]);

  const canUndo = pastRef.current.length > 0;
  const canRedo = futureRef.current.length > 0;

  const undo = useCallback(() => {
    if (!pastRef.current.length) return;
    if (typingTimer.current) {
      window.clearTimeout(typingTimer.current);
      typingTimer.current = null;
    }
    const prev = pastRef.current.pop()!;
    futureRef.current.push({ ...present });
    setPresent(prev);
    restoreSelection(prev);
  }, [present, restoreSelection]);

  const redo = useCallback(() => {
    if (!futureRef.current.length) return;
    const next = futureRef.current.pop()!;
    clampPushPast({ ...present });
    setPresent(next);
    restoreSelection(next);
  }, [present, clampPushPast, restoreSelection]);

  const onSelect = useCallback((e: React.SyntheticEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const el = e.target as HTMLInputElement | HTMLTextAreaElement;
    setPresent(p => ({
      ...p,
      selStart: el.selectionStart ?? p.selStart,
      selEnd: el.selectionEnd ?? p.selEnd,
    }));
  }, []);

  return {
    value: present.value,
    setFromOutside,
    inputRef,
    canUndo,
    canRedo,
    undo,
    redo,
    bind: {
      value: present.value,
      inputRef,
      onChange: handleChange,
      inputProps: {
        onKeyDown,
        onPaste,
        onCut,
        onSelect,
        onCompositionStart,
        onCompositionEnd,
    },
    },
  };
}
