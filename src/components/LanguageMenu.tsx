import React from "react";
import { Menu, MenuItem, Box, Divider } from "@mui/material";
import { ParentEntry } from "../hooks/useMenuLanguages";

interface LanguageMenuProps {
  open: boolean;
  anchorPos: { top: number; left: number } | null;
  loading: boolean;
  error: boolean;
  parents: ParentEntry[];
  groups: Record<string, any[]>;
  openSubmenu: (e: React.MouseEvent<HTMLElement>, hasVariants: boolean, parent: ParentEntry) => void;
  onClose: () => void;
}

const LanguageMenu: React.FC<LanguageMenuProps> = ({
  open,
  anchorPos,
  loading,
  error,
  parents,
  groups,
  openSubmenu,
  onClose,
}) => (
  <Menu
    open={open}
    onClose={onClose}
    anchorReference="anchorPosition"
    anchorPosition={anchorPos ? { top: anchorPos.top, left: anchorPos.left } : undefined}
    disableAutoFocus
    disableEnforceFocus
    disableRestoreFocus
  >
    {loading && <MenuItem disabled>Loading languages…</MenuItem>}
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
);

export default LanguageMenu;