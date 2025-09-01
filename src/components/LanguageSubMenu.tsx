import React from "react";
import { Menu, MenuItem, Box, Divider } from "@mui/material";

interface LanguageSubMenuProps {
  open: boolean;
  anchorEl: HTMLElement | null;
  submenuFor: string | null;
  groups: Record<string, any[]>;
  onSelect: (label: string, code: string) => void;
  onClose: () => void;
}

const LanguageSubMenu: React.FC<LanguageSubMenuProps> = ({
  open,
  anchorEl,
  submenuFor,
  groups,
  onSelect,
  onClose,
}) => (
  <Menu
    open={open}
    anchorEl={anchorEl}
    onClose={onClose}
    anchorOrigin={{ vertical: "top", horizontal: "right" }}
    transformOrigin={{ vertical: "top", horizontal: "left" }}
    sx={{ ml: "8px" }}
  >
    {(submenuFor ? groups[submenuFor] : []).map((v, j, arr) => (
      <Box key={`${v.code}-${j}`}>
        <MenuItem
          onClick={() => {
            onSelect(v.language, v.code);
            onClose();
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
);

export default LanguageSubMenu;